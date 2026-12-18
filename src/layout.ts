import { mix, nearestStation, smooth, stateAt, stations, type Service, type TrainState } from './rail.ts'

export const halfGauge = 0.7175
export const halfSpacing = 2.25
export const platformWidth = 8.17
export const platformOffset = 6.02
export const stationZone = 310
export const levelsApart = 9.8
export const boreStart = 1040

type Layout = 'terminal' | 'island' | 'stacked' | 'side' | 'passing'
interface StationPlan {
  kind: Layout
  underground: boolean
  roof: number
  spread: number
  north: number
  south: number
}

// Track arrangements follow the station descriptions in THSRC's published
// plan and cross sections of OSM rail ways. Turnouts are eased to preserve
// clearances where the individual ways do not survey a switch precisely.
function plan(kind: Layout, roof: number, spread: number, north: number, south: number): StationPlan {
  return { kind, underground: roof === 0, roof, spread, north, south }
}
export const stationInfo = [
  plan('terminal', 0, 4.6, 580, 620), // Nangang
  plan('island', 0, 0, 375, 365), // Taipei
  plan('stacked', 0, 0, 520, 520), // Banqiao
  plan('side', 0, 8.6, 398, 398), // Taoyuan
  plan('side', 1, 4.82, 805, 567), // Hsinchu
  plan('side', 2, 6.44, 671, 535), // Miaoli
  plan('passing', 3, 5.75, 839, 1040), // Taichung
  plan('side', 4, 6.35, 712, 474), // Changhua
  plan('side', 5, 4.48, 610, 488), // Yunlin
  plan('side', 6, 5.6, 538, 532), // Chiayi
  plan('side', 6, 6.57, 488, 492), // Tainan
  plan('terminal', 7, 4.7, 594, 543), // Zuoying
]
export function stationNear(m: number) {
  const i = nearestStation(m),
    delta = m - stations[i].m,
    d = Math.abs(delta),
    info = stationInfo[i]
  const { kind, spread } = info
  const endpoint = delta < 0 ? info.north : info.south
  const ease = smooth((endpoint - d) / (endpoint - 228))
  const split = kind === 'stacked' && d < boreStart
  const separation = kind === 'stacked' ? smooth((1190 - d) / 150) : 0
  const mouth = kind === 'stacked' ? 3.64 * (1 - smooth((520 - d) / 210)) : 0
  const lower = kind === 'stacked' ? -levelsApart * smooth((boreStart - d) / 520) : 0
  const main =
    kind === 'terminal'
      ? mix(halfSpacing, platformOffset, ease)
      : kind === 'stacked'
        ? mix(mix(halfSpacing, 3.64, separation), platformOffset, ease)
        : halfSpacing
  const branch = spread * ease
  const stop = main + branch
  const island = kind === 'terminal' || kind === 'island' || kind === 'passing'
  const outerEase = island ? smooth((Math.min(endpoint, 476) - d) / (Math.min(endpoint, 476) - 224)) : 0
  const outer = stop + 2 * platformOffset * outerEase
  const width = outer + 3.45
  return { i, d, delta, info, main, branch, stop, outer, width, split, mouth, lower }
}
export type StationSection = ReturnType<typeof stationNear>
export function routeLane(m: number, service: Service) {
  const { i, stop, main, lower } = stationNear(m)
  const stopping = service.stops.some((s) => s.i === i)
  return { x: -service.dir * (stopping ? stop : main), y: service.dir < 0 ? lower : 0 }
}

// The widest parts of two 700Ts must clear one another along the full
// overlap. A branch is narrowest at the end furthest from its station.
export function clearToPass(a: TrainState, b: TrainState) {
  if (a.service.dir !== b.service.dir) return true
  const start = Math.max(a.m, b.m) - 152
  const end = Math.min(a.m, b.m) + 152
  if (end < start) return true
  for (const m of [start, end]) {
    if (Math.abs(routeLane(m, a.service).x - routeLane(m, b.service).x) < 3.7) return false
  }
  return true
}

/** Nearest opposing service and any express/local on a parallel station track. */
export function nearbyTrains(state: TrainState, active: Service[], time: number) {
  const near = stationNear(state.m)
  const scheduledStop = state.service.stops.some((s) => s.i === near.i)
  const result: [TrainState?, TrainState?] = []
  const range = [1750, 1750]
  for (const service of active) {
    if (service.id === state.service.id) continue
    const lane = service.dir === state.service.dir ? 1 : 0
    if (
      lane &&
      (near.d > 1900 || !near.info.spread || service.stops.some((s) => s.i === near.i) === scheduledStop)
    )
      continue
    const other = stateAt(service, time)
    const distance = Math.abs(other.m - state.m)
    // Manual running can deviate from the timetable. Suppress conflicts
    // instead of drawing a scheduled service through the player's train.
    if (distance < range[lane] && clearToPass(state, other)) {
      result[lane] = other
      range[lane] = distance
    }
  }
  return result
}
export function platformsFor(i: number) {
  const { kind, spread } = stationInfo[i]
  const tracks = kind === 'terminal' ? platformOffset : halfSpacing
  const x = tracks + spread + platformOffset
  if (kind === 'stacked') return [0]
  if (kind === 'terminal') return [-x, 0, x]
  return [-x, x]
}
export function trackCentres(i: number) {
  const { kind, spread } = stationInfo[i]
  const main = kind === 'terminal' || kind === 'stacked' ? platformOffset : halfSpacing
  const x = main + spread
  const offsets =
    kind === 'terminal' || kind === 'passing'
      ? [main, x, x + 2 * platformOffset]
      : kind === 'island'
        ? [main, main + 2 * platformOffset]
        : kind === 'stacked'
          ? [main]
          : [main, x]
  return [...offsets.map((x) => -x).reverse(), ...offsets]
}
