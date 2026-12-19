import { clamp, drag, sectionAt, smooth } from './rail.ts'
import { nearbyTrains } from './layout.ts'
import type { Simulator } from './sim.ts'
import { passengerPosition } from './seating.ts'
import { connectAnnouncements } from './announcements.ts'

type Effect = 'close' | 'open' | 'horn' | 'brake' | 'stop'
type SoundUpdate =
  | {
      v: number
      a: number
      tunnel: number
      outdoor: number
      pan: number
      gain: number
      announcing: boolean
      passing: number
      reset: boolean
    }
  | { event: Effect }
type Processor = {
  set: (message: SoundUpdate) => void
  render: (left: Float32Array, right: Float32Array) => void
}

async function output(context: AudioContext) {
  const url = (name: string) => new URL('./audio/' + name + '.js', document.baseURI).href
  if (context.audioWorklet) {
    try {
      await context.audioWorklet.addModule(url('processor'))
      const node = new AudioWorkletNode(context, 'thsr-audio', {
        numberOfInputs: 0,
        numberOfOutputs: 1,
        outputChannelCount: [2],
      })
      node.connect(context.destination)
      return { node, send: (data: SoundUpdate) => node.port.postMessage(data) }
    } catch {
      /* Local network HTTP and some WebViews require a legacy audio callback. */
    }
  }
  const { RailSound } = await import(/* @vite-ignore */ url('rail'))
  const source: Processor = new RailSound(context.sampleRate)
  const node = context.createScriptProcessor(2048, 0, 2)
  node.onaudioprocess = ({ outputBuffer: b }) => source.render(b.getChannelData(0), b.getChannelData(1))
  node.connect(context.destination)
  return { node, send: (data: SoundUpdate) => source.set(data) }
}

// Compare consecutive states so the same cues follow both timetable and manual runs.
export function audioFrame(sim: Simulator) {
  const p = sim.current
  const stop = p.service.stops[p.stop]
  const car =
    sim.camera === 'window' || sim.camera === 'cabin'
      ? passengerPosition(sim.seat, p.service.dir, sim.camera === 'window').offset
      : 138.5
  const opening =
    sim.driver?.opening ??
    (p.dwelling && (p.ended || sim.time < stop.dep - 6.9) && (p.stop === 0 || sim.time >= stop.arr + 1))
  const wayside = sim.camera === 'trackside'
  const ear = wayside ? sim.observerAt(p) : p.m + car * p.service.dir
  const ahead = (ear - p.m) * p.service.dir
  const gap = Math.max(0, Math.abs(ahead) - 148)
  const distanceGain = wayside ? 1 / (1 + gap * 0.025) : 1
  const shift = wayside ? 1 + (clamp(ahead / 152, -1, 1) * p.v) / 360 : 1
  let passing = 0
  if (sim.mode !== 'map' && sim.sound)
    for (const q of nearbyTrains(p, sim.active, sim.time)) {
      if (!q) continue
      const distance = Math.abs(q.m - ear)
      const relative = wayside ? q.v : Math.abs(p.v * p.service.dir - q.v * q.service.dir)
      const level = (1 - smooth((distance - 139) / 108)) * clamp(relative / (wayside ? 85 : 133), 0, 1)
      passing = Math.max(level, passing)
    }
  const effort = p.v > 0.01 ? p.a + drag(p.v, p.m, p.service.dir) : 0
  return {
    id: p.service.id,
    time: sim.time,
    opening,
    v: p.v * shift,
    a: effort,
    braking: p.v > 0.1 && effort < -0.2,
    tunnel: Number(sectionAt(ear)[2] === 'tunnel'),
    passing,
    outdoor:
      sim.mode === 'map'
        ? 0.12
        : sim.camera === 'exterior' || wayside
          ? 1
          : sim.camera === 'cab'
            ? 0.4
            : 0.16,
    pan: wayside ? clamp(ahead / 152, -1, 1) * 0.74 : sim.camera === 'window' ? sim.windowSide * 0.23 : 0,
    muted: !sim.sound,
    gain:
      sim.sound && !sim.paused && !sim.stopped
        ? clamp(sim.volume, 0, 1) * (sim.mode === 'map' ? 0.38 : distanceGain)
        : 0,
  }
}
type Snapshot = ReturnType<typeof audioFrame>
export function soundCues(prev: Snapshot, next: Snapshot): Effect[] {
  const cues: Effect[] = []
  if (prev.opening !== next.opening) cues.push(next.opening ? 'open' : 'close')
  if (!prev.braking && next.braking) cues.push('brake')
  if (prev.v > 0.1 && next.v <= 0.1) cues.push('stop')
  return cues
}

export function connectAudio(sim: Simulator) {
  let context: AudioContext | undefined
  let pa: ReturnType<typeof connectAnnouncements> | undefined
  let sink: Awaited<ReturnType<typeof output>> | undefined
  let pending: Promise<void> | undefined
  let previous: Snapshot | undefined
  let since = 1
  let alive = true

  const pump = (dt: number) => {
    if (!sink) return
    since += dt
    if (since < 0.025) return
    const next = audioFrame(sim)
    const reset =
      !previous ||
      previous.id !== next.id ||
      next.time < previous.time ||
      next.time - previous.time > Math.max(2, sim.rate * since * 1.6 + 0.3) ||
      (previous.muted && !next.muted) ||
      (previous.gain === 0 && next.gain > 0 && Math.abs(previous.v - next.v) > 2)
    sink.send({ ...next, reset, announcing: !!pa?.audible })
    if (previous && !reset && next.gain > 0)
      for (const event of soundCues(previous, next)) sink.send({ event })
    // The door controller accepts a command while paused. Its motor and
    // chime should begin with the animation, on the first frame after resume.
    previous = sim.paused && sim.driver && previous && !reset ? { ...next, opening: previous.opening } : next
    since = 0
  }
  function start() {
    if (!sim.sound || !alive) return
    if (typeof AudioContext === 'undefined' && typeof Audio !== 'undefined') {
      pa ??= connectAnnouncements(sim)
      return
    }
    if (!context) {
      try {
        previous = audioFrame(sim)
        context = new AudioContext({ latencyHint: 'interactive' })
      } catch {
        unavailable()
        return
      }
      pa = connectAnnouncements(sim, context)
      pending = output(context)
        .then((device) => {
          if (!alive) {
            device.node.disconnect()
            return
          }
          sink = device
          pump(1)
        })
        .catch(unavailable)
    }
    if (context.state !== 'running') void context.resume().catch(unavailable)
  }
  function unavailable() {
    if (!alive) return
    pa?.disconnect()
    pa = undefined
    sim.sound = false
    sim.message(sim.tr('Audio unavailable in this browser', '此瀏覽器無法播放音效'))
    context?.close().catch(() => {})
    context = undefined
    sink = undefined
  }
  function horn() {
    if (!sim.sound) {
      sim.message(sim.tr('Turn on sound to hear the horn', '請開啟音效以聽見鳴笛聲'))
      return
    }
    if (sim.paused) {
      sim.message(sim.tr('Resume to sound the horn', '請繼續行駛後鳴笛'))
      return
    }
    start()
    if (!context) {
      sim.message(sim.tr('The horn needs Web Audio', '此瀏覽器不支援鳴笛音效'))
      return
    }
    void pending?.then(() => sink?.send({ event: 'horn' }))
  }
  const remove = sim.frame(pump)
  sim.onGesture = start
  sim.horn = horn
  // A saved audio preference still needs a fresh user gesture after page load.
  window.addEventListener('pointerdown', start)
  // Touch may not grant activation until the finger is lifted.
  window.addEventListener('pointerup', start)
  window.addEventListener('keydown', start, true)
  return () => {
    alive = false
    remove()
    pa?.disconnect()
    sim.onGesture = sim.horn = undefined
    window.removeEventListener('pointerdown', start)
    window.removeEventListener('pointerup', start)
    window.removeEventListener('keydown', start, true)
    sink?.node.disconnect()
    context?.close().catch(() => {})
  }
}
