import test from 'node:test'
import assert from 'node:assert/strict'
import {
  clockText,
  departuresAt,
  taipei,
  offlineServices,
  stateAt,
  stations,
  runningAt,
  chooseTrain,
  speedLimit,
  end,
} from '../src/rail.ts'

test('Taiwan operating day continues across local midnight until 03:00', () => {
  assert.deepEqual(taipei(Date.parse('2026-12-18T16:15:00Z')), { date: '2026-12-18', time: 87300 })
  assert.deepEqual(taipei(Date.parse('2026-12-18T19:00:00Z')), { date: '2026-12-19', time: 10800 })
  assert.equal(clockText(87300, true), '00:15:00')
  assert.equal(clockText(5 * 3600 + 1020), '05:17')
})

test('bundled service day includes distinct northbound, southbound, express and local trains', () => {
  const ids = new Set()
  const visited = new Set()
  for (const s of offlineServices) {
    assert.ok(!ids.has(s.id))
    ids.add(s.id)
    assert.match(s.id, /^\d+$/)
    assert.ok(s.stops.length >= 2)
    assert.ok(s.start < s.finish)
    assert.ok(s.dir === 1 || s.dir === -1)
    assert.ok(s.start >= 3 * 3600 && s.finish < 27 * 3600)
    for (const [i, stop] of s.stops.entries()) {
      visited.add(stop.i)
      assert.equal(stations[stop.i].m, stop.m)
      assert.ok(stop.dep >= stop.arr)
      if (i > 0) {
        assert.ok(stop.arr > s.stops[i - 1].dep)
        assert.ok((stop.m - s.stops[i - 1].m) * s.dir > 0)
      }
    }
  }
  assert.equal(visited.size, 12)
  assert.ok(ids.size > 100)
  for (const dir of [1, -1]) {
    assert.ok(offlineServices.some((s) => s.dir === dir && s.stops.length === 12))
    assert.ok(
      offlineServices.some((s) => s.dir === dir && s.stops.length <= 6 && Math.abs(s.to - s.from) === 11),
    )
  }
})

test('every scheduled arrival is reached at rest, with automatic door operation', () => {
  for (const s of offlineServices) {
    assert.equal(stateAt(s, s.start - 15).doors, 1)
    assert.equal(stateAt(s, s.start - 1).doors, 0)
    assert.equal(stateAt(s, s.start).m, stations[s.from].m)
    for (const [i, stop] of s.stops.entries()) {
      if (!i) continue
      const before = stateAt(s, stop.arr - 0.001)
      assert.ok(before.v < 0.01 && Math.abs(before.m - stop.m) < 0.001)
      const p = stateAt(s, stop.arr)
      assert.equal(p.m, stop.m)
      assert.equal(p.v, 0)
      assert.equal(p.stop, i)
      assert.equal(p.doors, 0)
      assert.equal(p.ended, i === s.stops.length - 1)
      if (p.ended || stop.dep - stop.arr > 15) {
        assert.equal(stateAt(s, stop.arr + 4).doors, 1)
      }
      if (!p.ended) {
        assert.equal(stateAt(s, stop.dep - 2).doors, 0)
        assert.equal(stateAt(s, stop.dep).m, stop.m)
      }
    }
  }
})

test('all timetable trajectories move monotonically within the line limits', () => {
  let fastest = 0
  for (const s of offlineServices) {
    let prev = stateAt(s, s.start)
    for (let t = s.start + 3; t < s.finish; t += 3) {
      const p = stateAt(s, t)
      assert.ok(Number.isFinite(p.a) && p.v >= 0)
      assert.ok(p.m >= -0.01 && p.m <= end + 0.01)
      assert.ok((p.m - prev.m) * s.dir >= -0.00001)
      assert.ok(Math.abs(p.m - prev.m) <= 250.01)
      assert.ok(
        p.v * 3.6 <= speedLimit(p.m) + 0.01,
        s.id + ' at ' + t + ' over limit by ' + (p.v * 3.6 - speedLimit(p.m)),
      )
      if (p.v > 0.1) assert.equal(p.doors, 0)
      prev = p
      fastest = Math.max(fastest, p.v * 3.6)
    }
  }
  assert.ok(fastest > 299.9 && fastest <= 300.01)
})

test('map selection is drawn from active services with explicit start and end margins', () => {
  const s = offlineServices[0]
  assert.deepEqual(runningAt([s], s.start - 61), [])
  assert.deepEqual(runningAt([s], s.start - 60), [s])
  assert.deepEqual(runningAt([s], s.finish + 19), [s])
  assert.deepEqual(runningAt([s], s.finish + 20), [])
  const active = runningAt(offlineServices, 12 * 3600)
  assert.ok(active.length > 1)
  assert.ok(active.includes(chooseTrain(active, 12 * 3600)))
  assert.deepEqual(runningAt(offlineServices, 4 * 3600), [])
})

test('station displays include every departure once and point at the actual next stop', () => {
  let count = 0
  for (let i = 0; i < stations.length; i++) {
    const rows = departuresAt(offlineServices, i)
    assert.ok(rows.length)
    assert.equal(departuresAt(offlineServices, i, 0, rows.at(-1).t + 1).length, 0)
    for (const [j, row] of rows.entries()) {
      const { s, t, next } = row
      assert.ok(!j || t >= rows[j - 1].t)
      const k = s.stops.findIndex((st) => st.i === i)
      assert.equal(t, s.stops[k].dep)
      assert.equal(next, s.stops[k + 1].i)
      assert.ok(!departuresAt(offlineServices, i, -s.dir).includes(row))
      count++
    }
  }
  assert.equal(
    count,
    offlineServices.reduce((n, s) => n + s.stops.length - 1, 0),
  )
})
