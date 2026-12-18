import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { Simulator } from '../src/sim.ts'
import { openReplay } from '../src/replay.ts'
import { offlineSchedule, offlineServices, taipei } from '../src/rail.ts'

globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
const local = offlineServices.find((s) => s.stops.length === 12 && s.dir === 1)
const late = offlineServices.find((s) => s.finish > 86400)
const date = offlineSchedule.date

test('Pages mode keeps its service day and never polls a missing backend', (t) => {
  const now = Date.parse('2026-12-19T12:30:00+08:00')
  t.mock.method(Date, 'now', () => now)
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({}))
  const calls = []
  const browser = {
    window: {
      setInterval: () => calls.push('poll'),
      clearInterval: () => calls.push('stop'),
    },
    requestAnimationFrame: () => 39,
    cancelAnimationFrame: (id) => calls.push(id),
  }
  for (const [key, value] of Object.entries(browser)) {
    const saved = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (saved) Object.defineProperty(globalThis, key, saved)
      else delete globalThis[key]
    })
  }
  const sim = new Simulator(true)
  const stop = sim.start()
  assert.ok(!sim.loading && sim.active.length > 0)
  assert.ok(openReplay(sim, '?train=' + local.id + '&mode=drive'))
  assert.ok(sim.driver && sim.paused)
  sim.sync()
  assert.equal(sim.time, taipei(now).time)
  assert.ok(sim.live && !sim.realtime)
  assert.equal(sim.date, offlineSchedule.date)
  assert.equal(sim.schedule, offlineServices)
  stop()
  assert.equal(fetch.mock.callCount(), 0)
  assert.deepEqual(calls, [39])
})

test('the published README examples load the intended service, view and time', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8')
  const links = Array.from(readme.matchAll(/\]\((https:\/\/[^)\s]+)\)/g), (m) => new URL(m[1]))
  const site = 'https://swchen44.github.io/thsr-simulator/'
  assert.ok(links.some((url) => url.href === site))
  const replays = links.filter((url) => url.searchParams.has('train'))
  assert.ok(replays.some((url) => url.searchParams.get('mode') === 'drive'))
  assert.ok(replays.some((url) => url.searchParams.get('mode') === 'ride'))
  for (const url of replays) {
    const sim = new Simulator(true)
    const params = url.searchParams
    assert.equal(url.origin + url.pathname, site)
    assert.ok(openReplay(sim, url.search), url.href)
    assert.ok(sim.paused && !sim.live && !sim.current.ended)
    assert.equal(sim.selected.id, params.get('train'))
    assert.equal(sim.mode, params.get('mode'))
    if (params.has('view')) assert.equal(sim.camera, params.get('view'))
    if (params.has('seat')) assert.equal(sim.seat.car + '-' + sim.seat.row + sim.seat.letter, params.get('seat'))
    if (params.has('at')) {
      const [h, m, s = 0] = params.get('at').split(':').map(Number)
      assert.equal(sim.time % 86400, h * 3600 + m * 60 + s)
    }
  }
})

test('replay links select a train, clock, seat, camera and mode without autoplay', () => {
  const sim = new Simulator()
  const before = sim.selected
  assert.equal(openReplay(sim, '?train=xyz&mode=ride'), false)
  assert.equal(sim.selected, before)
  const at = local.stops[1].arr + 5
  const time = new Date(at * 1000).toISOString().slice(11, 19)
  const query = '?train=' + local.id + '&at=' + time
  assert.ok(openReplay(sim, query + '&mode=ride&view=window&seat=6-8a&light=sunset&lang=zh'))
  assert.equal(sim.current.service, local)
  assert.equal(sim.mode, 'ride')
  assert.ok(sim.paused && !sim.live && sim.zh)
  assert.equal(sim.time, at)
  assert.equal(sim.camera, 'window')
  assert.equal(sim.lighting, 'sunset')
  assert.deepEqual(sim.seat, { car: 6, row: 8, letter: 'A' })
  assert.ok(openReplay(sim, query + '&mode=drive&seat=99-1E'))
  assert.equal(sim.seat.car, 6)
  assert.equal(sim.camera, 'cab')
  assert.ok(sim.driver.atPlatform)
  assert.ok(openReplay(sim, '?train=' + local.id + '&at=80:99:47&mode=ride&view=bad'))
  assert.equal(sim.time, local.start - 12)
  assert.equal(sim.camera, 'cabin')
  if (late) {
    assert.ok(openReplay(sim, '?train=' + late.id + '&at=00:00:00'))
    assert.equal(sim.time, 86400)
  }
})

test('map, replay, cab, seat changes and rejoining the timetable keep the same train', () => {
  const sim = new Simulator()
  sim.open(local, true)
  assert.equal(sim.time, local.start - 12)
  assert.ok(!sim.live && sim.details)
  sim.setMode('ride')
  assert.equal(sim.camera, 'cabin')
  sim.chooseSeat({ car: 7, row: 14, letter: 'E' })
  assert.equal(sim.camera, 'window')
  sim.switchSide()
  assert.equal(sim.seat.letter, 'A')
  sim.switchClass()
  assert.equal(sim.seat.car, 6)
  sim.setMode('drive')
  assert.equal(sim.camera, 'cab')
  assert.ok(sim.driver.interlocked)
  sim.driver.toggleDoors()
  sim.driver.advance(5, (sim.time += 5))
  sim.driver.setNotch(4)
  sim.driver.advance(80, (sim.time += 80))
  const m = sim.current.m
  assert.ok(m > 1000)
  sim.setMode('ride')
  assert.ok(Math.abs(sim.current.m - m) < 0.01)
  assert.equal(sim.driver, null)
  sim.setMode('map')
  assert.equal(sim.selected, local)
  assert.ok(sim.trains.includes(local))
})

test('jumping to an intermediate station and the final approach works in both modes', () => {
  for (const mode of ['drive', 'ride']) {
    const sim = new Simulator()
    sim.open(local, true)
    sim.setMode(mode)
    sim.jump(5)
    assert.ok(sim.current.dwelling && sim.current.doors === 1)
    assert.equal(sim.current.stop, 5)
    sim.jump(local.stops.length - 1, true)
    assert.ok(!sim.current.dwelling)
    assert.equal(sim.current.next.i, local.to)
    assert.ok(sim.current.v > 0)
    sim.reset()
    assert.equal(sim.current.stop, 0)
    assert.equal(sim.time, local.start - 9)
  }
})

test('turning assist on at the platform starts boarding without interrupting an opening door', () => {
  const sim = new Simulator()
  sim.open(local, true)
  sim.setMode('drive')
  sim.setAssist(false)
  sim.seek(local.stops[1].arr - 2, true)
  sim.driver.advance(4, (sim.time += 4))
  assert.ok(sim.driver.needsBoarding && !sim.driver.opening)
  sim.setAssist(true)
  assert.ok(sim.driver.opening)
  sim.driver.advance(1, (sim.time += 1))
  sim.setAssist(false)
  sim.setAssist(true)
  sim.driver.advance(2, (sim.time += 2))
  assert.equal(sim.current.doors, 1)
  assert.ok(!sim.driver.needsBoarding)
})

test('night launch offers a daytime replay and syncing restores the Taiwan clock', (t) => {
  const now = Date.parse(date + 'T04:15:00+08:00')
  t.mock.method(Date, 'now', () => now)
  const sim = new Simulator()
  assert.ok(!sim.live && sim.active.length)
  sim.sync()
  assert.ok(sim.stopped && sim.live)
  assert.equal(sim.time, taipei(now).time)
  if (late) {
    sim.open(late, true)
    sim.seek(late.finish - 2, true)
    assert.equal(sim.selected, late)
    assert.ok(sim.time >= 86400 - 2)
  }
})

test('fresh status expires independently of timetable replay and camera controls', (t) => {
  const now = Date.parse(date + 'T13:00:00+08:00')
  t.mock.method(Date, 'now', () => now)
  const sim = new Simulator()
  sim.network = { checkedAt: now - 179000, normal: true, summary: '' }
  sim.scheduleChecked = now
  assert.ok(sim.realtime && sim.freshStatus)
  sim.togglePause()
  assert.ok(!sim.realtime && sim.paused)
  sim.setRate(10)
  assert.ok(!sim.paused && sim.rate === 10)
  sim.network.checkedAt -= 2000
  assert.equal(sim.freshStatus, null)
  sim.sync()
  assert.ok(sim.realtime && !sim.paused && sim.rate === 1)
})

test('an updated service day cannot change a replay until the clock is synced', async (t) => {
  const now = Date.parse(date + 'T13:00:00+08:00')
  t.mock.method(Date, 'now', () => now)
  const service = offlineSchedule.services.find((s) => s.id !== local.id)
  const daily = { date, services: [service] }
  t.mock.method(globalThis, 'fetch', async () => Response.json(daily))
  const sim = new Simulator()
  openReplay(sim, '?train=' + local.id + '&mode=ride&view=trackside')
  const before = sim.current
  await sim.readDay()
  assert.equal(sim.schedule, offlineServices)
  assert.deepEqual(sim.current, before)
  sim.sync()
  assert.equal(sim.mode, 'map')
  assert.equal(sim.schedule.length, 1)
  assert.equal(sim.schedule[0].id, service.id)
  assert.ok(sim.realtime)
})
