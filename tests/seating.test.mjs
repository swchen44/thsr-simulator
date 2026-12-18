import assert from 'node:assert/strict'
import test from 'node:test'
import {
  cars,
  cabinPlan,
  carCenter,
  carIndex,
  doorPositions,
  platformDoor,
  isSeat,
  isSpace,
  letters,
  nearestSeat,
  passengerPosition,
  seatRows,
} from '../src/seating.ts'

test('published seat counts, aisle letters, luggage gaps and wheelchair spaces', () => {
  const counts = cars.map((car) =>
    seatRows(car).reduce((n, row) => n + letters.filter((l) => isSeat(car, row, l)).length, 0),
  )
  assert.deepEqual(counts, [63, 96, 85, 96, 80, 66, 61, 96, 85, 96, 85, 68])
  assert.equal(
    counts.reduce((n, v) => n + v, 0),
    977,
  )
  assert.deepEqual(
    seatRows(7).filter((row) => isSpace(7, row)),
    [13, 14],
  )
  assert.deepEqual(
    letters.filter((l) => isSeat(7, 14, l)),
    ['A', 'E'],
  )
  assert.deepEqual(
    letters.filter((l) => isSeat(6, 3, l)),
    ['A', 'C', 'D', 'E'],
  )
  assert.deepEqual(nearestSeat(6, 20, 'B'), { car: 6, row: 17, letter: 'C' })
  assert.deepEqual(nearestSeat(4, 1, 'E'), { car: 4, row: 2, letter: 'E' })
  assert.ok(!isSeat(13, 1, 'A') && !isSeat(2, 6.5, 'A') && !isSeat(7, 12, 'C'))
})

test('all seat cameras fit inside the same physical car in both directions', () => {
  for (const car of cars)
    for (const dir of [-1, 1]) {
      const { center, half } = cabinPlan(car, dir)
      const index = carIndex(car, dir)
      const head = carCenter(index)
      assert.equal(carCenter(carIndex(car, -dir)), -head)
      for (const row of seatRows(car))
        for (const letter of letters) {
          if (!isSeat(car, row, letter)) continue
          const options = { car, row, letter }
          const p = passengerPosition(options, dir, true),
            q = passengerPosition(options, -dir, true)
          assert.ok(Math.abs(p.z - center) < half - 0.3)
          assert.ok(Math.abs(p.x) < 1.5)
          assert.ok(Math.abs(p.offset) < 147)
          assert.ok(Math.abs(p.offset + q.offset) < 0.14)
          assert.equal(p.x, -q.x)
          assert.ok(Math.sign(p.x * dir) === (letter <= 'C' ? 1 : -1))
          assert.equal(Math.abs(p.angle) > 1, letter === 'A' || letter === 'E')
        }
    }
})

test('platform views align with the numbered car and an entrance in both directions', () => {
  for (const dir of [-1, 1])
    for (const car of cars) {
      const index = carIndex(car, dir)
      assert.equal(dir === 1 ? index + 1 : 12 - index, car)
      const nose = index === 0 || index === 11
      const relative = platformDoor(car, dir) - carCenter(index)
      const z = (nose ? 13.5 : 12.5) - relative * (index === 11 ? -1 : 1)
      assert.ok(doorPositions(nose).some((d) => Math.abs(d - z) < 0.001))
      assert.ok(Math.abs(platformDoor(car, dir)) < 144)
    }
})

test('external windows coincide with the cabin bays in the front, middle and rear cars', () => {
  for (const car of cars)
    for (const dir of [-1, 1]) {
      const { center, pitch, firstWindow, windows, bay } = cabinPlan(car, dir)
      const index = carIndex(car, dir)
      const lead = index === 0 || index === 11
      const halfLength = lead ? 13.5 : 12.5
      const [start, end] = doorPositions(lead)
      for (let row = 1; row <= windows; row++) {
        const inside = center + bay(row)
        const outside = halfLength + (index === 11 ? -1 : 1) * inside
        const window = Math.round((outside - firstWindow) / pitch)
        assert.ok(window >= 0 && window < windows)
        assert.ok(Math.abs(firstWindow + window * pitch - outside) < 0.001)
        assert.ok(outside > start + 0.77 && outside < end - 0.77)
      }
    }
})

test('all 24 doorways align with the same platform marks in both directions', () => {
  const offsets = (car, dir) => [0, 1].map((n) => dir * platformDoor(car, dir, n)).sort((a, b) => a - b)
  for (const car of cars) assert.deepEqual(offsets(car, 1), offsets(car, -1))
  const marks = cars.flatMap((car) => offsets(car, 1)).sort((a, b) => a - b)
  for (let n = 1; n < marks.length; n++) assert.ok(marks[n] - marks[n - 1] > 2)
})
