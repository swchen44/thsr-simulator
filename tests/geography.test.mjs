import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Alignment } from '../src/scene/alignment.ts'
import {
  stationNear,
  trackCentres,
  platformsFor,
  platformWidth,
  levelsApart,
  routeLane,
} from '../src/layout.ts'
import {
  tunnels,
  geoAt,
  tracks,
  sections,
  stations,
  end,
  offlineServices,
  elevation,
  grade,
} from '../src/rail.ts'

const line = new Alignment(
  ...['centre', 'height', 'use', 'corridor'].map(
    (name) =>
      Uint8Array.from(readFileSync(new URL('../public/terrain/' + name + '.bin', import.meta.url))).buffer,
  ),
)

test('both directions follow the station coordinates at monotonically increasing chainage', () => {
  for (const t of tracks) {
    assert.ok(t[0][0] <= 0 && t.at(-1)[0] >= end)
    for (let i = 1; i < t.length; i++) assert.ok(t[i][0] > t[i - 1][0])
  }
  assert.ok(end > 348000 && end < 350000)
  for (const dir of [1, -1])
    for (const st of stations) {
      const p = geoAt(st.m, dir)
      assert.ok(111500 * Math.hypot(st.lon - p.lon, st.lat - p.lat) < 16)
    }
  for (let i = 1; i < sections.length; i++) assert.equal(sections[i - 1][1], sections[i][0])
  const length = tunnels.reduce((total, [a, b]) => total + b - a, 0)
  assert.ok(tunnels.length >= 40 && length > 60000 && length < 70000)
})

test('3D alignment is metric and continuous, with a clear track at every portal', () => {
  for (const st of stations) assert.ok(Math.abs(grade(st.m, 1)) < 0.0005)
  for (let m = 0; m <= end; m += 50) {
    const f = line.frame(m),
      z = line.frame(m + 50)
    const d = f.position.distanceTo(z.position)
    assert.ok(d > 47 && d < 52)
    assert.ok(Math.abs(elevation(m) - f.position.y) < 0.001)
    assert.ok(Math.abs(f.grade) < 0.026)
    assert.ok(line.land(m, 0) >= 0 && line.land(m, 0) <= 7)
  }
  for (const [a, b] of tunnels)
    for (const portal of [a, b]) {
      if (portal < 0) continue
      for (let m = portal - 60; m < portal + 60; m += 5) {
        const f = line.frame(m)
        for (const x of [-14, 0, 14]) {
          assert.ok(f.position.y - line.ground(m, x, f) > 2.6, 'terrain clips track at ' + m)
        }
      }
    }
})

test('all twelve station layouts leave usable clearance on the boarding side', () => {
  const expected = [6, 4, 2, 4, 4, 4, 6, 4, 4, 4, 4, 6]
  for (const dir of [1, -1]) {
    const local = offlineServices.find((s) => s.dir === dir && s.stops.length === 12)
    for (const [i, st] of stations.entries()) {
      const lanes = trackCentres(i)
      const { x, y } = routeLane(st.m, local)
      assert.equal(lanes.length, expected[i])
      assert.ok(lanes.some((t) => Math.abs(t - x) < 1e-5))
      const boardingSide = i === 2 ? dir : -dir
      const width = platformsFor(i)
        .map((p) => (p - x) * boardingSide - platformWidth / 2)
        .filter((g) => g > 0)
      const gap = Math.min(...width) - 1.69
      assert.ok(gap > 0.1 && gap < 0.3, st.en + ' gap ' + gap)
      assert.equal(y || 0, i === 2 && dir < 0 ? -levelsApart : 0)
      const through = { ...local, stops: [] }
      if (stationNear(st.m).info.kind === 'side') {
        assert.ok(Math.abs(x - routeLane(st.m, through).x) > 4)
      }
      let prev = line.track(st.m - 1300, local)
      for (let m = st.m - 1290; m <= st.m + 1300; m += 10) {
        if (m < 0 || m > end) {
          prev = line.track(m, local)
          continue
        }
        const current = line.track(m, local)
        assert.ok(current.distanceTo(prev) < 10.6 && current.distanceTo(prev) > 9.4, st.en + ' at ' + m)
        prev = current
      }
    }
  }
})

test('scenery data has complete tile boundaries and valid feature records', () => {
  const { index, features } = line
  assert.equal(index[0], 0)
  assert.equal(index.at(-1), features.length)
  let count = 0
  for (let k = 0; k < index.length - 1; k++) {
    let pos = index[k]
    while (pos < index[k + 1]) {
      const len = features[pos],
        kind = features[pos + 1]
      assert.ok([1, 2, 3, 4, 5].includes(kind))
      assert.ok(kind === 4 ? len === 7 : kind === 5 ? (len - 2) % 6 === 0 : len >= 6 && len % 2 === 0)
      pos += len + 1
      count++
    }
    assert.equal(pos, index[k + 1])
  }
  assert.ok(count > 1000)
})
