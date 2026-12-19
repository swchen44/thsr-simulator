import assert from 'node:assert/strict'
import test from 'node:test'
import { Simulator } from '../src/sim.ts'
import { openReplay } from '../src/replay.ts'
import {
  contextOptions,
  DrawBudget,
  FrameMeter,
  initialQuality,
  pixelRatio,
  resolveQuality,
} from '../src/scene/quality.ts'

function screen(t, { touch, portrait, compact }) {
  const callbacks = new Map()
  const media = new Map()
  const settings = new Map()
  let nextID = 1
  const browser = {
    localStorage: {
      getItem: (key) => settings.get(key) ?? null,
      setItem: (key, value) => settings.set(key, value),
    },
    matchMedia(query) {
      const type = query.includes('pointer') ? 'touch' : query.includes('portrait') ? 'portrait' : 'compact'
      if (!media.has(type)) {
        const listeners = new Set()
        media.set(type, {
          matches: { touch, portrait, compact }[type],
          addEventListener: (_, f) => listeners.add(f),
          removeEventListener: (_, f) => listeners.delete(f),
          change(matched) {
            this.matches = matched
            listeners.forEach((f) => f())
          },
          listeners,
        })
      }
      return media.get(type)
    },
    requestAnimationFrame(callback) {
      callbacks.set(nextID, callback)
      return nextID++
    },
    cancelAnimationFrame(id) {
      callbacks.delete(id)
    },
  }
  for (const [key, value] of Object.entries(browser)) {
    const saved = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (saved) Object.defineProperty(globalThis, key, saved)
      else delete globalThis[key]
    })
  }
  return {
    settings,
    set: (type, value) => media.get(type).change(value),
    active: () => callbacks.size,
    frame(now) {
      assert.equal(callbacks.size, 1)
      const [[id, callback]] = callbacks.entries()
      callbacks.delete(id)
      callback(now)
    },
    disposed() {
      assert.equal(callbacks.size, 0)
      for (const query of media.values()) assert.equal(query.listeners.size, 0)
    },
  }
}

test('portrait touch launch waits for landscape and starts a single clock', (t) => {
  const display = screen(t, { touch: true, portrait: true, compact: true })
  const sim = new Simulator(true)
  const stop = sim.start()
  assert.ok(sim.rotateRequired)
  assert.equal(display.active(), 0)
  display.set('compact', false)
  assert.equal(display.active(), 0)
  display.set('portrait', false)
  assert.ok(!sim.rotateRequired && !sim.small && sim.details && sim.drawer)
  assert.equal(display.active(), 1)
  display.set('compact', true)
  assert.ok(sim.small && !sim.details && !sim.drawer)
  assert.equal(display.active(), 1)
  stop()
  display.disposed()
})

test('rotation keeps the driver, braking notch, selected seat and paused clock until explicit resume', (t) => {
  const display = screen(t, { touch: true, portrait: false, compact: false })
  const sim = new Simulator(true)
  openReplay(sim, '?train=0803&at=07:10:15&mode=drive&view=exterior&seat=6-8A')
  const stop = sim.start()
  const driver = sim.driver
  sim.setRate(5)
  driver.setNotch(-3)
  sim.mutedUI = true
  display.frame(100)
  display.frame(150)
  const before = [sim.time, driver.m, driver.v, driver.notch]
  display.set('portrait', true)
  assert.equal(display.active(), 0)
  assert.ok(sim.paused && !sim.live && !sim.mutedUI)
  display.set('portrait', false)
  display.frame(60000)
  display.frame(60100)
  assert.deepEqual([sim.time, driver.m, driver.v, driver.notch], before)
  assert.equal(sim.driver, driver)
  assert.equal(sim.camera, 'exterior')
  assert.deepEqual(sim.seat, { car: 6, row: 8, letter: 'A' })
  sim.togglePause()
  display.frame(60200)
  assert.equal(sim.time, before[0] + 0.5)
  assert.ok(driver.m > before[1])
  stop()
  display.disposed()
})

test('a clock-synced ride stays at the same train and time when rotated', (t) => {
  const display = screen(t, { touch: true, portrait: false, compact: true })
  const sim = new Simulator(true)
  openReplay(sim, '?train=0108&at=08:14&mode=ride&view=window&seat=6-8A')
  sim.live = true
  sim.paused = false
  const stop = sim.start()
  const time = sim.time
  display.set('portrait', true)
  display.set('portrait', false)
  display.frame(360000)
  assert.equal(sim.selected.id, '0108')
  assert.ok(sim.paused && !sim.live)
  assert.equal(sim.time, time)
  assert.equal(sim.camera, 'window')
  stop()
  display.disposed()
})

test('a narrow desktop without a touch pointer stays playable in portrait', (t) => {
  const display = screen(t, { touch: false, portrait: true, compact: true })
  const sim = new Simulator(true)
  const stop = sim.start()
  assert.ok(!sim.rotateRequired)
  assert.equal(display.active(), 1)
  display.set('portrait', false)
  assert.equal(display.active(), 1)
  stop()
  display.disposed()
})

test('an Eco link works for the map, train or station without replacing the saved quality', (t) => {
  const { settings } = screen(t, { touch: true, portrait: false, compact: true })
  settings.set('thsr.quality', 'high')
  for (const query of [
    '?quality=eco',
    '?quality=eco&train=0803&mode=drive',
    '?quality=eco&station=hsinchu',
  ]) {
    const sim = new Simulator(true)
    assert.equal(sim.quality, 'high')
    openReplay(sim, query)
    assert.equal(sim.quality, 'eco')
    assert.equal(settings.get('thsr.quality'), 'high')
  }
  const sim = new Simulator(true)
  openReplay(sim, '?quality=unsupported&station=miaoli')
  assert.equal(sim.quality, 'high')
  sim.setQuality('eco')
  assert.equal(settings.get('thsr.quality'), 'eco')
})

test('touch screens start balanced and cap 3D pixels separately from desktop and manual High', () => {
  assert.equal(initialQuality(false, true, false), 'balanced')
  assert.equal(initialQuality(false, true, true), 'balanced')
  assert.equal(initialQuality(false, false, false), 'high')
  assert.equal(initialQuality(true, true, true), 'low')
  for (const [w, h, density] of [
    [667, 375, 2],
    [852, 393, 3],
    [1366, 1024, 2],
  ]) {
    const pixels = (q, software = false) => {
      const ratio = pixelRatio(w, h, density, q, true, software)
      return Math.floor(w * ratio) * Math.floor(h * ratio)
    }
    assert.ok(pixels('low', true) <= 340000)
    assert.ok(pixels('low') <= 560000)
    assert.ok(pixels('balanced') <= 1200000)
    assert.ok(pixels('high') <= 3100000)
    assert.ok(pixels('high') > pixels('balanced') && pixels('balanced') > pixels('low'))
  }
  assert.equal(pixelRatio(800, 600, 1, 'balanced', true, false), 1)
})

test('frame rate measures actual elapsed time and discards the previous preset or paused interval', () => {
  const meter = new FrameMeter()
  for (let i = 0; i <= 45; i++) meter.record((i * 1000) / 30, 'balanced')
  assert.equal(meter.fps, 30)
  meter.record(1510, 'low')
  assert.equal(meter.fps, undefined)
  meter.record(3010, 'low')
  assert.equal(meter.fps, 1)
  meter.reset('low')
  assert.equal(meter.fps, undefined)
  for (let i = 0; i <= 90; i++) meter.record(60000 + (i * 1000) / 60, 'low')
  assert.equal(meter.fps, 60)
  meter.reset()
  assert.equal(meter.preset, undefined)
})
test('Eco caps 3D draws independently of display refresh and does not catch up after suspension', () => {
  const budget = new DrawBudget()
  for (const hz of [60, 90, 120, 144]) {
    let frames = 0
    for (let i = 0; i < 10 * hz; i++) frames += Number(budget.due((i * 1000) / hz, 'eco'))
    assert.equal(frames, 300)
    assert.ok(budget.due(120000, 'eco'))
    assert.ok(!budget.due(120008, 'eco'))
    assert.ok(budget.due(120009, 'auto'))
  }
  assert.equal(contextOptions('eco').powerPreference, 'low-power')
  assert.equal(resolveQuality('eco', 'high'), 'low')
  assert.equal(resolveQuality('auto', 'balanced'), 'balanced')
})
