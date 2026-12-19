import script from './data/announcements.json' with { type: 'json' }
import { stations, type TrainState } from './rail.ts'
import type { Simulator } from './sim.ts'

type Language = 'zh' | 'en'
export type AnnouncementMode = 'both' | Language | 'off'
export type Caption = { language: Language; text: string }
const lines: Record<string, { zh: string; en: string; transfer?: string }> = script

export function announcementMode(value: string): AnnouncementMode {
  return value === 'zh' || value === 'en' || value === 'off' ? value : 'both'
}

export function announcementLines(p: TrainState, mode: AnnouncementMode) {
  const stop = stations[p.next.i].en.toLowerCase()
  const detail = p.next.i === p.service.to ? 'terminal' : lines[stop].transfer
  const languages: Language[] = mode === 'both' ? ['zh', 'en'] : mode === 'off' ? [] : [mode]
  return languages.flatMap((language) =>
    (detail ? [stop, detail] : [stop]).map((key) => ({
      language,
      text: lines[key][language],
      name: key === stop,
      file: key + '-' + language + '.mp3',
    })),
  )
}

// Real seconds left for speech, independent of playback speed. A driver may
// be early or late. Allow for braking at 0.7 m/s² after the coasting phase.
export function approach(p: TrainState, time: number, manual: boolean, rate: number) {
  const distance = (p.next.m - p.m) * p.service.dir
  if (p.dwelling || p.ended || p.v < 0.5 || distance < 25) return
  const coast = distance / p.v
  const remaining = manual ? coast + Math.min(coast, p.v / 1.4) : p.next.arr - time
  const leg = p.next.arr - p.service.stops[p.stop].dep
  const lead = Math.min(leg * 0.6, rate > 10 ? 7 * rate : Math.max(110, 18 * rate))
  return { seconds: remaining / rate, due: remaining <= lead }
}

type Clip = { duration: number; buffer?: AudioBuffer; element?: HTMLAudioElement }
type Voice = ReturnType<typeof announcementLines>[number] & { audio?: Clip }
type Segment = { audio?: Clip; caption?: Caption; start: number; end: number }

// Choose whole phrases at their recorded speed. Short replays may only have
// room for the station name. Keep captions even if an audio file is missing.
export function playlist(voices: Voice[], chime: Clip | undefined, seconds: number): Segment[] {
  const names = voices.filter((voice) => voice.name)
  for (const parts of [voices, names, names.slice(0, 1)]) {
    const result: Segment[] = chime ? [{ audio: chime, start: 0, end: chime.duration }] : []
    for (const caption of parts) {
      const last = result.at(-1)
      const gap = !last?.caption ? 0.07 : last.caption.language === caption.language ? 0.22 : 0.48
      const start = (last?.end ?? 0) + gap
      const end = start + (caption.audio?.duration ?? (caption.name ? 1.8 : 3.8))
      result.push({ audio: caption.audio, caption, start, end })
    }
    if (parts.length && result.at(-1)!.end + 0.35 <= seconds) return result
  }
  return []
}

// Web Audio is preferred for sample-accurate starts. Some embedded browsers
// can play MP3s through the native media element only.
function mediaClip(url: URL, signal: AbortSignal): Promise<Clip | undefined> {
  const element = new Audio()
  return new Promise((resolve) => {
    function finish(clip?: Clip) {
      element.onloadedmetadata = element.onerror = null
      signal.removeEventListener('abort', cancel)
      resolve(clip)
    }
    function cancel() {
      finish()
      element.removeAttribute('src')
      element.load()
    }
    signal.addEventListener('abort', cancel)
    element.onloadedmetadata = () => {
      const duration = element.duration
      finish(Number.isFinite(duration) && duration > 0 ? { element, duration } : undefined)
    }
    element.onerror = cancel
    element.preload = 'auto'
    element.src = url.href
  })
}

async function loadClip(
  context: AudioContext | undefined,
  file: string,
  signal: AbortSignal,
): Promise<Clip | undefined> {
  try {
    const url = new URL('./audio/pa/' + file, document.baseURI)
    if (!context) return await mediaClip(url, signal)
    const response = await fetch(url, { signal })
    if (!response.ok) return
    const buffer = await context.decodeAudioData(await response.arrayBuffer())
    return { buffer, duration: buffer.duration }
  } catch {
    // Missing or unsupported audio leaves the timed subtitle available.
    return
  }
}

// Schedule on the same audio clock as the rail sounds. Recreate only the
// unplayed portion on resume, including any gap between languages.
function playback(context: AudioContext | undefined, segments: Segment[], rate: number) {
  const now = () => context?.currentTime ?? performance.now() / 1000
  const gain = context?.createGain()
  if (context && gain) gain.connect(context.destination)
  let nodes: AudioBufferSourceNode[] = []
  let element: HTMLAudioElement | undefined
  let mediaEnd = 0
  let offset = 0
  let since: number | undefined
  function pause() {
    if (since === undefined) return
    offset += now() - since
    since = undefined
    element?.pause()
    element = undefined
    for (const source of nodes) {
      source.stop()
      source.disconnect()
    }
    nodes = []
  }
  function schedule(at: number, volume: number) {
    if (!context || !gain) return
    gain.gain.value = volume
    for (const part of segments) {
      if (!part.audio?.buffer || part.end <= offset) continue
      const node = context.createBufferSource()
      node.buffer = part.audio.buffer
      node.connect(gain)
      node.start(at + Math.max(0, part.start - offset), Math.max(0, offset - part.start))
      nodes.push(node)
    }
  }
  return {
    get audible() {
      return since !== undefined && segments.some((part) => part.audio)
    },
    update(sim: Simulator) {
      if (sim.paused && !sim.previewing) {
        pause()
        sim.caption = undefined
        return false
      }
      // The player can speed up mid-sentence. Drop phrases which would cross
      // the platform, including nodes already scheduled on the audio clock.
      if (!sim.previewing && sim.rate > rate) {
        const timing = approach(sim.current, sim.time, !!sim.driver, sim.rate)
        if (timing) {
          const t = offset + (since === undefined ? 0 : now() - since)
          const keep = segments.filter((s) => s.end <= t + timing.seconds - 0.35)
          if (!keep.some((s) => s.caption && s.end > t)) return true
          if (keep.length !== segments.length) {
            pause()
            segments = keep
          }
        }
      }
      rate = sim.rate
      if (since === undefined) {
        since = now()
        schedule(since, sim.volume)
      }
      const t = offset + now() - since
      const part = segments.findLast((s) => t >= s.start)
      if (context && gain) {
        if (gain.gain.value !== sim.volume) gain.gain.setTargetAtTime(sim.volume, context.currentTime, 0.02)
      } else {
        // Native media can take a fraction of a second to start. Allow the
        // tail to finish, but don't let stalled media hold the next call.
        if (element && !element.paused && !element.ended && t >= mediaEnd && t < mediaEnd + 0.4) return false
        if (element !== part?.audio?.element) {
          element?.pause()
          element = part?.audio?.element
          if (element && part) {
            mediaEnd = part.end
            element.volume = sim.volume
            void element.play().catch(() => {})
          }
        }
        if (element && element.volume !== sim.volume) element.volume = sim.volume
      }
      sim.caption = part?.caption
      return t >= segments.at(-1)!.end
    },
    close() {
      pause()
      gain?.disconnect()
    },
  }
}

export function connectAnnouncements(sim: Simulator, context?: AudioContext) {
  let prepared: { key: string; controller: AbortController; voices?: Voice[] } | undefined
  let playing: ReturnType<typeof playback> | undefined
  let chime: Clip | undefined

  function clear() {
    prepared?.controller.abort()
    prepared = undefined
    playing?.close()
    playing = undefined
    // Decoded buffers are reusable. A native media element retains seek and end state.
    if (chime?.element) chime = undefined
    sim.caption = undefined
  }
  function stop() {
    sim.previewing = false
    clear()
  }
  function update() {
    if (sim.overlay !== 'settings') sim.previewing = false
    const preview = sim.previewing
    if (
      !sim.sound ||
      !sim.volume ||
      sim.announcements === 'off' ||
      sim.rotateRequired ||
      document.hidden ||
      sim.visit ||
      (!preview && sim.mode === 'map')
    )
      return stop()
    const p = sim.current
    const leg = [sim.journeyRevision, sim.date, p.service.id, p.next.i, p.next.arr].join('/')
    const key = [leg, sim.announcements, preview].join('/')
    if (prepared?.key !== key) clear()
    if (!preview && (p.ended || (p.next.m - p.m) * p.service.dir <= 0)) return stop()
    if (playing) {
      if (playing.update(sim)) stop()
      return
    }
    if (!preview && (sim.paused || sim.announcedLeg === leg || sim.overlay === 'settings')) return
    const timing = preview ? { seconds: Infinity, due: true } : approach(p, sim.time, !!sim.driver, sim.rate)
    if (!timing) return
    if (!prepared) {
      const voices: Voice[] = announcementLines(p, sim.announcements)
      const controller = new AbortController()
      prepared = { key, controller }
      const timeout = window.setTimeout(() => controller.abort(), 12000)
      const clip = (file: string) => loadClip(context, file, controller.signal)
      void Promise.all([
        chime ?? clip('chime.mp3'),
        ...voices.map(async (v) => {
          v.audio = await clip(v.file)
        }),
      ]).then(([bell]) => {
        clearTimeout(timeout)
        // A decode may finish after a seek, mute, or a newer request for this stop.
        if (prepared?.controller !== controller) return
        chime = bell
        prepared.voices = voices
        sim.emit()
      })
    }
    if (!prepared.voices || !timing.due || (context && context.state !== 'running')) return
    const segments = playlist(prepared.voices, chime, timing.seconds)
    if (!segments.length) return
    if (!preview) sim.announcedLeg = leg
    playing = playback(context, segments, sim.rate)
    playing.update(sim)
  }
  const unsubscribe = sim.subscribe(update)
  document.addEventListener('visibilitychange', update)
  window.addEventListener('pagehide', stop)
  update()
  return {
    get audible() {
      return !!playing?.audible
    },
    disconnect() {
      unsubscribe()
      document.removeEventListener('visibilitychange', update)
      window.removeEventListener('pagehide', stop)
      stop()
    },
  }
}
