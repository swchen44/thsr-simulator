import assert from 'node:assert/strict'
import test from 'node:test'
import { Scene, Texture, Vector3 } from 'three'
import { offlineServices, runningAt, stateAt, stations } from '../src/rail.ts'
import { Cabin } from '../src/scene/cabin.ts'
import { Materials, releaseGeometry } from '../src/scene/kit.ts'
import { coachDetailRange, reducedGeometry } from '../src/scene/quality.ts'
import { Train, TrainModels } from '../src/scene/train.ts'
import { World } from '../src/scene/world.ts'

// Build the same meshes in Node without requiring WebGL or image decoders.
class GeometryMaterials extends Materials {
  file() {
    return new Texture()
  }
  canvas() {
    return new Texture()
  }
}

function cost(root) {
  let meshes = 0
  let triangles = 0
  root.traverseVisible((obj) => {
    if (!obj.isMesh) return
    meshes++
    const { index, attributes } = obj.geometry
    triangles += ((index?.count ?? attributes.position.count) / 3) * (obj.isInstancedMesh ? obj.count : 1)
  })
  return { meshes, triangles }
}

test('1563 at Miaoli can render 0295 overtaking with no opposing train in the first slot', () => {
  const service = offlineServices.find((s) => s.id === '1563')
  const bank = new GeometryMaterials()
  const models = new TrainModels(bank)
  const scene = new Scene()
  const world = Object.assign(Object.create(World.prototype), {
    scene,
    traffic: [],
    alignment: { place: (car, at) => car.position.set(0, 0, at - stations[5].m) },
  })
  const frame = (time) => {
    world.sim = { time, active: runningAt(offlineServices, time) }
    const visible = world.passing(stateAt(service, time), models)
    for (const train of visible) train.detail(new Vector3(), 50)
    return visible
  }
  const arrival = service.stops.find((s) => s.i === 5).arr
  assert.deepEqual(frame(arrival - 14), [])
  const visible = frame(arrival + 16)
  assert.equal(world.traffic[0], undefined)
  assert.equal(visible.length, 1)
  assert.equal(visible[0], world.traffic[1])
  assert.ok(visible[0].root.visible)
  assert.deepEqual(frame(arrival + 55), [])
  assert.ok(!visible[0].root.visible)
  releaseGeometry(scene)
  bank.dispose()
})

test('manual High and desktop Balanced retain full detail and zoom extends the detailed range', () => {
  assert.equal(coachDetailRange('high', true, 65), Infinity)
  assert.equal(coachDetailRange('balanced', false, 65), Infinity)
  assert.ok(reducedGeometry('balanced', true))
  assert.ok(reducedGeometry('low', false))
  assert.ok(!reducedGeometry('high', true))
  const range = (fov) => coachDetailRange('balanced', true, fov)
  assert.ok(range(20) > range(40) && range(40) > coachDetailRange('low', true, 40))
})

test('distant coaches keep both noses, follow the same sliding doors and restore full geometry', () => {
  const bank = new GeometryMaterials()
  const models = new TrainModels(bank)
  const m = stations[5].m
  const align = { place: (car, at) => car.position.set(0, 0, at - m) }
  for (const dir of [1, -1]) {
    const service = { dir, to: dir === 1 ? 11 : 0 }
    const train = new Train(models, service)
    const update = (doors) => train.update(align, { m, service, doors })
    update(0)
    const ends = () => [cost(train.cars[0]), cost(train.cars[11])]
    const noses = ends()
    const full = cost(train.root)
    const far = new Vector3(0, 0, 600)
    train.detail(far, 50)
    const simple = cost(train.root)
    assert.ok(simple.meshes < full.meshes / 2)
    assert.ok(simple.triangles < full.triangles / 2)
    assert.deepEqual(ends(), noses)
    const panels = train.doors.filter((d) => d.simple)
    assert.equal(panels.length, 40)
    for (const opening of [0.5, 1, 0]) {
      update(opening)
      for (const p of panels) assert.deepEqual(p.simple.position, p.door.position)
      assert.equal(panels.filter((p) => p.simple.position.z !== p.z).length, opening ? 20 : 0)
    }
    const car = train.cars[1]
    const approach = (distance) => train.detail(new Vector3(distance, 0, car.position.z), 50)
    const distant = cost(car)
    approach(49)
    assert.deepEqual(cost(car), distant)
    approach(42)
    assert.ok(cost(car).meshes > distant.meshes)
    approach(51)
    assert.ok(cost(car).meshes > distant.meshes)
    approach(59)
    assert.deepEqual(cost(car), distant)
    train.detail(far, Infinity)
    assert.deepEqual(cost(train.root), full)
    releaseGeometry(train.root)
  }
  bank.dispose()
})

test('lighter seats and window curves preserve seating plans and switch back in the same material cache', () => {
  const bank = new GeometryMaterials()
  for (const car of [6, 7]) {
    const build = (reduced) => {
      const cabin = new Cabin(bank, car, 1, reduced)
      const result = {
        ...cost(cabin.root),
        instances: cabin.root.children.filter((o) => o.isInstancedMesh).map((o) => o.count),
      }
      releaseGeometry(cabin.root)
      return result
    }
    const full = build(false)
    const reduced = build(true)
    assert.ok(full.instances.length > 0)
    assert.deepEqual(reduced.instances, full.instances)
    assert.ok(reduced.triangles < full.triangles * 0.6)
    assert.deepEqual(build(false), full)
  }
  bank.dispose()
})
