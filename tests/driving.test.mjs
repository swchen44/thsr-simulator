import assert from 'node:assert/strict'
import test from 'node:test'
import { offlineServices, stateAt } from '../src/rail.ts'
import { Driver, atStop, notchText } from '../src/driving.ts'

const local = offlineServices.find((s) => s.dir === 1 && s.stops.length === 12)
function origin() {
  return new Driver(atStop(local, 0))
}

test('door hold, interlock, reopening and departure', () => {
  const d = origin()
  d.setNotch(5)
  assert.equal(d.notch, 0)
  assert.ok(d.toggleDoors())
  d.advance(1, 1)
  assert.equal(d.doors, 1)
  d.advance(1.5, 2.5)
  assert.ok(d.interlocked && d.doors > 0 && d.doors < 1)
  assert.ok(d.toggleDoors())
  d.advance(3, 5.5)
  assert.equal(d.doors, 1)
  d.toggleDoors()
  d.advance(4, 9.5)
  assert.equal(d.interlocked, false)
  assert.equal(d.doors, 0)
  d.setNotch(10)
  d.advance(8, 17.5)
  assert.equal(d.notch, 5)
  assert.ok(d.m > 12 && d.v > 3.9)
  assert.ok(!d.toggleDoors())
  assert.equal(d.doors, 0)
})

test('manual arrivals require a full door cycle before the next departure', () => {
  const time = local.stops[1].arr
  const d = new Driver(stateAt(local, time - 2))
  d.assisted = false
  d.advance(4, time + 2)
  assert.ok(d.atPlatform && d.interlocked && d.needsBoarding && !d.opening)
  assert.equal(d.doors, 0)
  d.setNotch(5)
  d.advance(10, time + 12)
  assert.equal(d.v, 0)
  assert.equal(d.notch, 0)
  assert.ok(d.toggleDoors())
  d.advance(1, time + 13)
  assert.ok(d.doors > 0 && d.doors < 1)
  assert.equal(d.toggleDoors(), false)
  d.advance(2, time + 15)
  assert.equal(d.doors, 1)
  assert.ok(!d.needsBoarding && d.interlocked)
  assert.ok(d.toggleDoors())
  d.advance(4, time + 19)
  assert.ok(!d.interlocked)
  d.setNotch(5)
  d.advance(2, time + 21)
  assert.ok(!d.atPlatform && d.v > 0)
  assert.equal(d.results.length, 1)
})

test('terminal doors open automatically even with assist disabled', () => {
  const d = new Driver(stateAt(local, local.finish - 2))
  d.assisted = false
  d.advance(6, local.finish + 4)
  assert.ok(d.ended && d.opening && !d.needsBoarding)
  assert.equal(d.doors, 1)
})

test('emergency braking commands a complete stop without releasing doors', () => {
  const d = new Driver(stateAt(local, local.start + 160))
  const m = d.m,
    v = d.v
  assert.ok(v > 15 && !d.atPlatform)
  d.setNotch(-100)
  assert.equal(notchText(d.notch), 'EB')
  d.advance(1, local.start + 161)
  assert.ok(d.v < v - 1)
  d.advance(v, local.start + 161 + v)
  assert.equal(d.v, 0)
  assert.ok(d.m > m && d.distance > 8)
  assert.ok(!d.mayOpen)
  assert.equal(d.toggleDoors(), false)
  d.setNotch(0)
  assert.equal(notchText(d.notch), 'N')
  d.setNotch(3)
  d.advance(1, local.start + 162 + v)
  assert.equal(notchText(d.notch), 'P3')
  assert.ok(d.v > 0)
})

test('an unassisted overrun can be recovered at the missed station', () => {
  const d = new Driver(stateAt(local, local.stops[1].arr - 16))
  d.assisted = false
  d.setNotch(5)
  d.advance(48, local.stops[1].arr + 32)
  assert.ok(d.lateStop)
  assert.equal(d.v, 0)
  assert.ok(!d.mayOpen)
  d.recover(local.stops[1].arr + 32)
  assert.ok(d.results[0].recovered && d.results[0].error < -8)
  assert.equal(d.m, local.stops[1].m)
  assert.equal(d.stop, 1)
  assert.ok(d.atPlatform && d.opening)
  assert.equal(d.next.i, 2)
})

test('a coasting train slows uphill and gains speed on the same downhill section', () => {
  const sample = 24500
  const drivers = [1, -1].map((dir) => {
    const s = offlineServices.find((t) => t.dir === dir && t.stops.length === 12)
    const stop = s.stops.findIndex((st) => st.i === (dir === 1 ? 2 : 3))
    const d = new Driver(atStop(s, stop))
    d.m = sample
    d.v = 20
    d.opening = d.atPlatform = false
    d.doors = 0
    d.setNotch(0)
    d.advance(2, s.stops[stop].dep + 200)
    return d
  })
  assert.ok(drivers[0].v < 19.6 && drivers[1].v > 20.4)
  assert.ok(drivers[0].stoppingDistance < drivers[1].stoppingDistance)
  assert.ok(drivers[0].slope > 0 && drivers[1].slope < 0)
})

for (const dir of [1, -1])
  for (const type of ['local', 'express']) {
    test('assisted full journey ' + type + ' ' + (dir === 1 ? 'southbound' : 'northbound'), () => {
      const s = offlineServices.find(
        (s) =>
          s.dir === dir &&
          Math.abs(s.from - s.to) === 11 &&
          (type === 'local' ? s.stops.length === 12 : s.stops.length <= 6),
      )
      const d = new Driver(atStop(s, 0))
      let time = s.start
      for (const stop of s.stops.slice(1)) {
        assert.equal(d.next.i, stop.i)
        d.advance(3, (time += 3))
        assert.equal(d.doors, 1)
        d.toggleDoors()
        d.advance(4, (time += 4))
        d.setNotch(5)
        for (let j = 0; j < 2400; j++) {
          d.advance(2.5, (time += 2.5))
          assert.ok(d.v >= 0 && d.v * 3.6 <= 300.01)
          assert.ok(!d.lateStop)
          if (d.atPlatform) break
        }
        assert.equal(d.v, 0)
        assert.equal(d.m, stop.m)
        assert.ok(Math.abs(d.results.at(-1).error) <= 8)
        assert.equal(d.notch, 0)
      }
      assert.ok(d.ended)
      assert.equal(d.results.length, s.stops.length - 1)
    })
  }
