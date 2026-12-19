import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { Raycaster, Scene, Texture, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { stationNear } from '../src/layout.ts'
import { offlineServices, stations } from '../src/rail.ts'
import { openReplay } from '../src/replay.ts'
import { Alignment } from '../src/scene/alignment.ts'
import { streetscape } from '../src/scene/district/city.ts'
import { buildDistrict, District, models } from '../src/scene/district/index.ts'
import { Site } from '../src/scene/district/kit.ts'
import { Materials, releaseGeometry } from '../src/scene/kit.ts'
import { Simulator } from '../src/sim.ts'
import { mapsURL, stationSlug, stationViews } from '../src/stationViews.ts'

globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
const resource = (name) => readFileSync(new URL('../public/' + name, import.meta.url))
const data = (name) => Uint8Array.from(resource(name)).buffer
const line = new Alignment(
  ...['centre', 'height', 'use', 'corridor'].map((k) => data('terrain/' + k + '.bin')),
)

class MockMaterials extends Materials {
  file() {
    return new Texture()
  }
  canvas(key) {
    if (!this.maps.has(key)) this.maps.set(key, new Texture())
    return this.maps.get(key)
  }
}

test('every station and named landmark can open without a selected ride', () => {
  assert.equal(stationViews.length, stations.length)
  assert.equal(new Set(stations.map((_, i) => stationSlug(i))).size, 12)
  const sim = new Simulator(true)
  for (const [i, station] of stations.entries()) {
    const url = new URL(mapsURL(i))
    assert.equal(url.hostname, 'www.google.com')
    assert.equal(url.searchParams.get('center'), station.lat + ',' + station.lon)
    assert.equal(url.searchParams.get('basemap'), 'satellite')
    assert.equal(stationViews[i].length, 5)
    assert.ok(stationViews[i][4].street)
    for (const [spot, v] of stationViews[i].entries()) {
      assert.ok(v.en && v.zh)
      if (spot > 1) {
        const map = new URL(mapsURL(i, spot))
        const [lat, lon] = map.searchParams.get('center').split(',').map(Number)
        assert.equal(map.searchParams.get('map_action'), 'map')
        assert.equal(map.searchParams.get('basemap'), 'satellite')
        if (v.street) {
          assert.equal(map.searchParams.get('zoom'), '19')
          assert.equal(map.searchParams.get('layer'), 'streetview')
          assert.ok(v.eye[1] >= 1.7 && v.eye[1] <= 2.02)
        } else assert.equal(map.searchParams.get('zoom'), '18')
        assert.ok(Math.abs(lat - station.lat) < 0.006 && Math.abs(lon - station.lon) < 0.006)
        assert.notEqual(map.searchParams.get('center'), url.searchParams.get('center'))
      }
      assert.ok(openReplay(sim, '?station=' + stationSlug(i) + '&spot=' + spot + '&lang=en&light=night'))
      assert.deepEqual(sim.visit, { i, spot, light: 'night', zoom: 1 })
      assert.equal(sim.mode, 'map')
      assert.equal(sim.zh, false)
    }
  }
  sim.leaveStation()
  assert.equal(sim.visit, undefined)
  assert.ok(!openReplay(sim, '?station=unknown'))
  assert.equal(sim.visit, undefined)
  assert.ok(openReplay(sim, '?station=台中&spot=96&light=invalid&lang=zh'))
  assert.deepEqual(sim.visit, { i: 6, spot: 0, light: 'day', zoom: 1 })
  assert.ok(sim.zh)
})

test('published station links reach the right station, view, lighting and quality', () => {
  const visited = new Set()
  for (const doc of ['README.md', 'docs/stations.md']) {
    const source = readFileSync(new URL('../' + doc, import.meta.url), 'utf8')
    for (const [, link] of source.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)) {
      const url = new URL(link)
      const query = url.searchParams
      if (!url.hostname.endsWith('.github.io') || !query.has('station')) continue
      assert.equal(url.origin + url.pathname, 'https://swchen44.github.io/thsr-simulator/')
      const sim = new Simulator(true)
      assert.ok(openReplay(sim, url.search), link)
      assert.equal(stationSlug(sim.visit.i), query.get('station'))
      assert.equal(sim.visit.spot, Number(query.get('spot') || 0))
      if (query.has('light')) assert.equal(sim.visit.light, query.get('light'))
      if (query.has('quality')) assert.equal(sim.quality, query.get('quality'))
      visited.add(sim.visit.i)
    }
  }
  assert.equal(visited.size, stations.length)
})

test('changing stations keeps eye level or aerial views and resets station-specific landmarks', () => {
  const sim = new Simulator(true)
  openReplay(sim, '?station=nangang&spot=4&light=sunset')
  sim.changeStation(-1)
  assert.deepEqual(sim.visit, { i: 11, spot: 4, light: 'sunset', zoom: 1 })
  sim.explore(11, 1)
  sim.changeStation(12)
  assert.equal(sim.visit.spot, 1)
  assert.equal(sim.visit.i, 0)
  sim.explore(0, 3)
  sim.changeStation(5)
  assert.equal(sim.visit.spot, 0)
})

test('a tour downloads only shared rail and terrain data before loading the local district', async (t) => {
  const paths = []
  t.mock.method(globalThis, 'fetch', async (path) => {
    paths.push(path)
    return { ok: true, arrayBuffer: () => data(path) }
  })
  const tour = await Alignment.load(true)
  assert.deepEqual(paths, ['./terrain/centre.bin', './terrain/height.bin'])
  assert.deepEqual(tour.plaza, line.plaza)
  assert.equal(tour.features.length, 0)
  const full = await Alignment.load()
  assert.equal(full.features.length, line.features.length)
  assert.equal(full.use.length, line.use.length)
})

test('visiting a station parks the selected train without replacing a drive or its clock', () => {
  const service = offlineServices.find((s) => s.stops.length === 12 && s.dir === 1)
  const sim = new Simulator(true)
  assert.ok(openReplay(sim, '?train=' + service.id + '&mode=drive&light=sunset'))
  sim.jump(3)
  const { driver, time, selected, lighting, camera } = sim
  assert.ok(driver && !sim.paused)
  sim.explore(3, 1)
  assert.ok(sim.paused && !sim.live)
  assert.equal(sim.visit.light, 'sunset')
  sim.visit.light = 'night'
  sim.visit.zoom = 1.5
  sim.explore(10, 2)
  assert.equal(sim.visit.light, 'night')
  assert.equal(sim.visit.zoom, 1)
  sim.leaveStation()
  assert.equal(sim.mode, 'drive')
  assert.ok(sim.paused)
  for (const [k, v] of Object.entries({ driver, time, selected, lighting, camera }))
    assert.equal(sim[k], v, k)
})

test('public district records are bounded, paired, and include the transfer railways', () => {
  for (const [i] of stations.entries()) {
    const name = stationSlug(i)
    const raw = resource('terrain/districts/' + name + '.json')
    assert.ok(raw.length < 200000)
    const district = JSON.parse(raw)
    assert.ok(district.buildings.length && district.roads.length && district.areas.length)
    for (const [layer, n] of Object.entries({ buildings: 3, roads: 2, areas: 1, rails: 2 })) {
      for (const row of district[layer]) {
        assert.equal((row.length - n) % 2, 0)
        assert.ok(row.length >= n + 4)
        assert.ok(row.every(Number.isInteger))
        assert.ok(row.slice(n).every((x) => Math.abs(x) < 3000))
      }
    }
    if ([4, 5, 6, 10, 11].includes(i)) assert.ok(district.rails.some(([kind]) => kind === 0))
    if ([2, 3, 6].includes(i)) assert.ok(district.rails.some(([kind]) => kind === 1))
    if (i === 9) assert.ok(district.rails.some(([kind]) => kind === 2))
    const grid = resource('terrain/cover/' + name + '.bin')
    assert.equal(grid.length, 256 * 256)
    assert.ok(grid.every((v) => [1, 2, 4, 5, 7, 8, 9, 10, 11].includes(v & 15)))
    assert.ok(grid.some((v) => v >> 4 >= 10) && grid.some((v) => v >> 4 === 0))
    if (i >= 4) {
      const m = stations[i].m
      assert.ok(Math.abs(line.ground(m, 40) - line.plaza[i]) < 0.11)
    }
  }
})

function cast(objects, a, b) {
  const direction = b.clone().sub(a),
    length = direction.length()
  return new Raycaster(a, direction.normalize(), 0, length).intersectObjects(objects, false)[0]
}

test('wide pedestrian streets retain their full width without vehicles or lane markings', () => {
  const { roads } = JSON.parse(resource('terrain/districts/taoyuan.json'))
  const path = roads.find(([width, lift]) => width <= -8 && !lift)
  assert.ok(path, 'Taoyuan should include pedestrian streets wider than a footpath')
  const bank = new MockMaterials()
  const site = new Site(bank, 3)
  const blocks = { roads: [[path[0], 0, -50, 0, 50, 0]], areas: [], buildings: [], rails: [] }
  streetscape(site, blocks, new Uint8Array(256 * 256).fill(7), false, false)
  const root = site.done()
  root.updateMatrixWorld(true)
  const meshes = []
  root.traverse((o) => {
    if (o.isMesh) meshes.push(o)
  })
  const height = (z) => cast(meshes, new Vector3(0, 3, z), new Vector3(0, -1, z)).point.y
  const edge = Math.abs(path[0]) / 4
  assert.ok(height(0) > 0.1)
  assert.equal(height(0), height(edge - 0.05))
  assert.ok(height(edge + 0.05) < height(0))
  for (const mesh of meshes) {
    mesh.geometry.computeBoundingBox()
    assert.ok(mesh.geometry.boundingBox.max.y < 0.2)
  }
  releaseGeometry(root)
  bank.dispose()
})

// A ray that starts inside a building can miss its back-facing walls.
function insideFootprint([x, y, z], [, height, , ...coords]) {
  if (y > height / 10) return false
  let inside = false
  for (let i = 0, j = coords.length - 2; i < coords.length; j = i, i += 2) {
    const ax = coords[i] / 2,
      az = coords[i + 1] / 2,
      bx = coords[j] / 2,
      bz = coords[j + 1] / 2
    if (az > z !== bz > z && x < ax + ((z - az) * (bx - ax)) / (bz - az)) inside = !inside
  }
  return inside
}

function checkApproach(i, objects) {
  const m = stations[i].m,
    origin = line.frame(m)
  const up = new Vector3(0, 1, 0)
  const local = (along, side, height, lane) => {
    const pt = line.frame(along).at(side * stationNear(along)[lane], height)
    pt.x -= origin.position.x
    pt.z -= origin.position.z
    pt.y -= line.plaza[i]
    return pt.applyAxisAngle(up, -origin.yaw)
  }
  for (const lane of ['main', 'stop'])
    for (const side of [-1, 1])
      for (const h of [0.28, 2.51, 4.1]) {
        for (let d = -800; d < (i === 11 ? 230 : 800); d += 100) {
          const hit = cast(objects, local(m + d, side, h, lane), local(m + d + 100, side, h, lane))
          assert.ok(!hit, stationSlug(i) + ' ' + lane + ' rail blocked near ' + d + ' m at ' + h + ' m')
        }
      }
}

test('station meshes have finite coordinates, unobstructed presets and clear through and stopping tracks', async () => {
  const loader = new GLTFLoader()
  for (const [i, station] of stations.entries()) {
    const bank = new MockMaterials()
    const name = stationSlug(i)
    const json = JSON.parse(resource('terrain/districts/' + name + '.json'))
    const cover = resource('terrain/cover/' + name + '.bin')
    const root = buildDistrict(bank, i, json, cover, false, true)
    if (models.has(name)) {
      const raw = data('models/' + name + '.glb')
      assert.ok(raw.byteLength < 1_200_000)
      const asset = await loader.parseAsync(raw, '')
      assert.ok(asset.scene.children.length > 2)
      root.add(asset.scene)
    }
    root.updateMatrixWorld(true)
    const meshes = []
    let triangles = 0
    root.traverse((child) => {
      if (!child.isMesh) return
      const g = child.geometry
      meshes.push(child)
      triangles += (g.index?.count ?? g.attributes.position.count) / 3
      for (const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite), station.en)
    })
    assert.ok(
      meshes.length < 56 && triangles < 230000,
      name + ' ' + meshes.length + ' meshes, ' + triangles + ' triangles',
    )
    for (const v of stationViews[i]) {
      assert.ok(
        !json.buildings.some((row) => insideFootprint(v.eye, row)),
        station.en + ' ' + v.en + ' is inside a building',
      )
      const eye = new Vector3(...v.eye),
        target = new Vector3(...v.aim)
      const hit = cast(meshes, eye, target)
      assert.ok(!hit || hit.distance > eye.distanceTo(target) * 0.55, station.en + ' ' + v.en + ' obstructed')
    }
    if (i >= 4) checkApproach(i, meshes)
    releaseGeometry(root)
    bank.dispose()
  }
})

test('late responses cannot replace the selected station or retain old signage', async (t) => {
  const scene = new Scene(),
    bank = new MockMaterials()
  const district = new District()
  const signals = []
  const pending = []
  t.mock.method(globalThis, 'fetch', (path, opts) => {
    signals.push(opts.signal)
    return new Promise((resolve) => pending.push(() => resolve(new Response(resource(path.slice(2))))))
  })
  district.select(2, bank, line, scene, true, true)
  district.select(3, bank, line, scene, true, true)
  assert.ok(signals[0].aborted)
  pending.reverse().forEach((done) => done())
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(district.id, 3)
  assert.equal(scene.children.length, 1)
  assert.ok(bank.items.has('station-atlas-3'))
  assert.ok(!bank.items.has('station-atlas-2'))
  assert.equal(district.root.position.y, line.plaza[3])
  district.clear(bank)
  assert.equal(scene.children.length, 0)
  assert.ok(!bank.items.has('station-atlas-3'))
  assert.ok(!bank.maps.has('land-cover-3'))
  bank.dispose()
})
