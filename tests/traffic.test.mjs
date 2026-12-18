import test from 'node:test'
import assert from 'node:assert/strict'
import { offlineServices, runningAt, stateAt, clockText } from '../src/rail.ts'
import { clearToPass, nearbyTrains } from '../src/layout.ts'
import { audioFrame } from '../src/audio.ts'

test('the full 304 m of each timetabled train is clear at every overtake', () => {
  const overlaps = new Set()
  const last = Math.max(...offlineServices.map((s) => s.finish))
  for (let t = offlineServices[0].start; t < last + 20; t++) {
    const active = runningAt(offlineServices, t)
    const trains = active.map((s) => stateAt(s, t)).sort((a, b) => a.m - b.m)
    for (let i = 0; i < trains.length; i++)
      for (let j = i + 1; j < trains.length; j++) {
        const a = trains[i],
          b = trains[j]
        if (b.m - a.m > 304) break
        if (a.service.dir !== b.service.dir) continue
        const pair = [a.service.id, b.service.id].sort().join('/')
        assert.ok(clearToPass(a, b), pair + ' at ' + clockText(t, true) + ' near ' + Math.round(a.m))
        assert.equal(nearbyTrains(a, active, t)[1]?.service, b.service)
        overlaps.add(pair)
      }
  }
  assert.ok(overlaps.size >= 40)
})
test('a passing express produces sound alongside a stationary service', () => {
  for (const service of offlineServices) {
    for (const stop of service.stops.slice(1, -1)) {
      for (let time = stop.arr + 1; time < stop.dep; time++) {
        const active = runningAt(offlineServices, time)
        const current = stateAt(service, time)
        const express = nearbyTrains(current, active, time)[1]
        if (!express || Math.abs(current.m - express.m) > 50 || express.v < 50) continue
        const sim = {
          time,
          current,
          active: [service, express.service],
          mode: 'ride',
          camera: 'cab',
          sound: true,
          volume: 0.7,
        }
        assert.ok(audioFrame(sim).passing > 0.25)
        sim.active = [service]
        assert.equal(audioFrame(sim).passing, 0)
        assert.equal(clearToPass(current, { ...current, m: current.m + 100 }), false)
        return
      }
    }
  }
  assert.fail('No express found')
})
