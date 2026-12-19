import test from 'node:test'
import assert from 'node:assert/strict'
import { RailSound } from '../public/audio/rail.js'
import { audioFrame, connectAudio, soundCues } from '../src/audio.ts'
import { Driver, atStop } from '../src/driving.ts'
import { offlineServices, stateAt } from '../src/rail.ts'

const s = offlineServices.find((s) => s.dir === 1 && s.stops.length === 12)
const input = { v: 0, a: 0, gain: 0.55, tunnel: 0, outdoor: 0.2, pan: 0 }
test('announcements duck the running noise smoothly and keep the horn audible', () => {
  const engine = new RailSound(44100)
  const moving = { ...input, v: 65 }
  engine.set(moving)
  measure(engine, 1)
  const normal = measure(engine, 0.8).rms
  engine.set({ ...moving, announcing: true })
  measure(engine, 0.45)
  const quiet = measure(engine, 0.8).rms
  assert.ok(quiet < normal * 0.4 && quiet > normal * 0.18)
  engine.set({ event: 'horn' })
  assert.ok(measure(engine, 0.6).rms > quiet * 2)
  engine.set(moving)
  measure(engine, 1.5)
  const restored = measure(engine, 0.8).rms
  assert.ok(restored > normal * 0.85 && restored < normal * 1.15)
})

function measure(engine, seconds) {
  const left = new Float32Array(Math.ceil(engine.sr * seconds)),
    right = new Float32Array(left.length)
  engine.render(left, right)
  let energy = 0,
    peak = 0,
    difference = 0
  for (let i = 0; i < left.length; i++) {
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]))
    energy += left[i] * left[i] + right[i] * right[i]
    difference += Math.abs(left[i] - right[i])
  }
  assert.ok(peak <= 1)
  return { rms: Math.sqrt((energy / left.length) * 0.5), stereo: difference / left.length }
}
test('stereo running sound follows speed, load and tunnel acoustics at multiple sample rates', () => {
  for (const sr of [44100, 48000, 96000]) {
    const engine = new RailSound(sr)
    engine.set(input)
    const idle = measure(engine, 0.32)
    engine.set({ ...input, v: 18, a: 0.55 })
    const accelerating = measure(engine, 0.42)
    assert.ok(accelerating.rms > idle.rms * 2)
    engine.set({ ...input, v: 82, a: 0.1 })
    const fast = measure(engine, 0.52)
    assert.ok(fast.rms > accelerating.rms && fast.stereo > 0.0005)
    engine.set({ ...input, v: 82, a: 0.1, tunnel: 1 })
    const tunnel = measure(engine, 0.62)
    assert.ok(tunnel.rms > fast.rms)
    engine.set({ ...input, gain: 0 })
    measure(engine, 0.68)
    assert.equal(measure(engine, 0.1).rms, 0)
  }
})
test('door slides, closure chime, brakes, stop and horn create distinct audible signals', () => {
  const levels = ['open', 'close', 'brake', 'stop', 'horn'].map((event) => {
    const engine = new RailSound(48000)
    engine.set(input)
    const idle = measure(engine, 0.4).rms
    engine.set({ event })
    const level = measure(engine, 0.8).rms
    assert.ok(level > idle * 1.5, event)
    return level
  })
  assert.equal(new Set(levels).size, levels.length)
})
test('door and brake cues use transitions so they do not retrigger every frame', () => {
  const sim = {
    time: s.start - 10,
    mode: 'ride',
    sound: true,
    volume: 0.6,
    paused: false,
    camera: 'cabin',
    seat: { car: 4, row: 14, letter: 'E' },
    driver: null,
    active: [],
    get current() {
      return this.driver?.snapshot() ?? stateAt(s, this.time)
    },
  }
  const open = audioFrame(sim)
  sim.time = s.start - 5.5
  const close = audioFrame(sim)
  assert.deepEqual(soundCues(open, close), ['close'])
  assert.deepEqual(soundCues(close, close), [])
  sim.driver = new Driver(atStop(s, 1))
  const manual = audioFrame(sim)
  sim.driver.toggleDoors()
  assert.deepEqual(soundCues(manual, audioFrame(sim)), ['close'])
  sim.driver = null
  sim.time = s.stops[1].arr - 2
  const approach = audioFrame(sim)
  assert.deepEqual(soundCues(close, approach), ['brake'])
  sim.time += 2
  const stop = audioFrame(sim)
  assert.deepEqual(soundCues(approach, stop), ['stop'])
  sim.time += 2
  assert.deepEqual(soundCues(stop, audioFrame(sim)), ['open'])
  sim.paused = true
  assert.equal(audioFrame(sim).gain, 0)
})

test('a door command entered during pause chimes once when simulation resumes', async (t) => {
  const events = []
  const keys = new EventTarget()
  const worklet = {
    port: {
      postMessage(data) {
        if (data.event) events.push(data.event)
      },
    },
    connect() {},
    disconnect() {},
  }
  const context = {
    audioWorklet: { async addModule() {} },
    state: 'running',
    async close() {},
  }
  const globals = {
    window: keys,
    document: Object.assign(new EventTarget(), { baseURI: 'http://localhost/' }),
    AudioContext: function () {
      return context
    },
    AudioWorkletNode: function () {
      return worklet
    },
  }
  for (const [key, value] of Object.entries(globals)) {
    const before = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (before) Object.defineProperty(globalThis, key, before)
      else delete globalThis[key]
    })
  }
  let step
  const sim = {
    driver: new Driver(atStop(s, 0)),
    time: s.start - 10,
    mode: 'drive',
    camera: 'cab',
    active: [],
    sound: true,
    paused: true,
    volume: 0.55,
    rate: 1,
    subscribe: () => () => {},
    get current() {
      return this.driver.snapshot()
    },
    frame(fn) {
      step = fn
      return () => {}
    },
  }
  const disconnect = connectAudio(sim)
  keys.dispatchEvent(new Event('keydown'))
  sim.driver.toggleDoors()
  await new Promise((resolve) => setImmediate(resolve))
  step(0.1)
  step(0.1)
  assert.deepEqual(events, [])
  sim.paused = false
  step(0.1)
  step(0.1)
  assert.deepEqual(events, ['close'])
  disconnect()
})
