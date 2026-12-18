import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { decodeAtlas, visible } from '../src/cartography.ts'
import { geoAt, offlineServices, servicePosition, stations } from '../src/rail.ts'

function project({ lon, lat }) {
  return [
    ((lon + 180) * 262144) / 360 - 850 * 256,
    (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) * 131072 - 436 * 256,
  ]
}
function distance(a, b) {
  return Math.hypot((a.lon - b.lon) * 101300, (a.lat - b.lat) * 110790)
}

test('both map layers cover the 12 station areas with continuous railway geometry', () => {
  for (const close of [false, true]) {
    const path = close ? 'local' : 'detail'
    const data = Uint8Array.from(readFileSync(new URL('../public/terrain/' + path + '.bin', import.meta.url)))
    const atlas = decodeAtlas(data.buffer, close)
    for (const station of stations) {
      const [x, y] = project(station)
      const features = [...visible(atlas, x - 1, y - 1, x + 1, y + 1)]
      assert.ok(
        features.some((f) => f.kind === (close ? 6 : 7)),
        station.en,
      )
    }
    const entries = [...new Set([...atlas.values()].flat())]
    assert.ok(entries.length > 5000)
    for (const f of entries) assert.ok(f.x >= 0 && f.y >= 0 && f.right < 4096 && f.bottom < 4096)
    if (close) assert.ok(entries.filter((f) => f.kind === 7).length >= 24)
  }
  assert.throws(() => decodeAtlas(new Uint16Array([1, 50, 3, 4]).buffer, false))
})

test('stopping services follow the platform loops, expresses stay on the main line', () => {
  for (const dir of [1, -1]) {
    const local = offlineServices.find((s) => s.dir === dir && s.stops.length === 12)
    for (const st of stations.slice(3, 11)) {
      const main = geoAt(st.m, dir)
      const offset = distance(main, servicePosition(st.m, local))
      assert.ok(offset > 3 && offset < 11)
      const through = { ...local, stops: [local.stops[0], local.stops.at(-1)] }
      assert.deepEqual(main, servicePosition(st.m, through))
      for (let m = st.m - 1500; m < st.m + 1500; m += 3) {
        const d = distance(servicePosition(m, local), servicePosition(m + 3, local))
        assert.ok(d > 2.8 && d < 3.2)
      }
    }
  }
})
