import test from 'node:test'
import assert from 'node:assert/strict'
import { sunDirection, skyState } from '../src/solar.ts'

test('Taipei sunlight moves east to west, with lower midday sun in winter', () => {
  const at = (date, hour) => sunDirection(date, hour * 3600, 25.048, 121.517)
  const dec = '2026-12-21'
  const summer = at('2026-06-21', 12),
    winter = at(dec, 12)
  assert.ok(winter.z > 0.7 && winter.y > 0.63 && winter.y < 0.72)
  assert.ok(summer.y > 0.995 && summer.z > 0)
  assert.ok(at(dec, 8).x > 0 && at(dec, 16).x < 0)
  for (let t = 3; t <= 27; t += 0.25) {
    const { x, y, z } = at(dec, t)
    assert.ok(Math.abs(Math.hypot(x, y, z) - 1) < 1e-6)
  }
})
test('the simulated date and corridor coordinates affect twilight without changing fixed presets', () => {
  const hot = '2026-06-21',
    cold = '2026-12-21'
  const dawn = 6 * 3600
  assert.ok(skyState('auto', hot, dawn, 0).night < 0.05)
  assert.ok(skyState('auto', cold, dawn, 0).night > 0.65)
  assert.notEqual(
    skyState('auto', cold, dawn, 0).direction.y,
    skyState('auto', cold, dawn, 348533).direction.y,
  )
  assert.equal(skyState('auto', cold, 24 * 3600, 0).night, 1)
  assert.equal(skyState('auto', hot, 12 * 3600, 0).golden, 0)
  assert.equal(skyState('sunset', hot, 4 * 3600, 0).golden, 1)
  assert.equal(skyState('day', cold, 24 * 3600, 0).night, 0)
})
