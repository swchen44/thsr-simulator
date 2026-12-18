import track from './data/track.json' with { type: 'json' }
import levels from './data/levels.json' with { type: 'json' }
import loops from './data/loops.json' with { type: 'json' }
import snapshot from './data/schedule.json' with { type: 'json' }

export const stations = track.stations
export const end = stations.at(-1)!.m
export const tracks = [track.north, track.south]
export const sections = track.sections as [number, number, 'tunnel' | 'bridge' | 'surface', number][]
export const tunnels = sections.filter((s) => s[2] === 'tunnel')
export const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (n: number) => {
  const t = clamp(n, 0, 1)
  return t * t * (3 - 2 * t)
}
export const pad = (n: number) => String(n).padStart(2, '0')
export const clockText = (t: number, seconds = false) => {
  const s = Math.floor(t + 86400)
  return (
    pad(Math.floor(s / 3600) % 24) + ':' + pad(Math.floor(s / 60) % 60) + (seconds ? ':' + pad(s % 60) : '')
  )
}
export function taipei(now = Date.now()) {
  const local = now + 8 * 3600000
  const day = Math.floor((local - 3 * 3600000) / 86400000)
  return { date: new Date(day * 86400000).toISOString().slice(0, 10), time: local / 1000 - day * 86400 }
}

export function lowerIndex<T>(data: ArrayLike<T>, value: number, key: (v: T) => number) {
  let low = 0,
    high = data.length
  while (low + 1 < high) {
    const mid = (low + high) >> 1
    if (key(data[mid]) <= value) low = mid
    else high = mid
  }
  return low
}

function positionOn(path: number[][], m: number) {
  const i = Math.min(
    path.length - 2,
    lowerIndex(path, m, (p) => p[0]),
  )
  const [s, lon, lat] = path[i],
    [e, x, y] = path[i + 1]
  const t = clamp((m - s) / (e - s), 0, 1)
  return { lon: mix(lon, x, t), lat: mix(lat, y, t) }
}
export const geoAt = (m: number, dir = 1) => positionOn(tracks[dir > 0 ? 1 : 0], m)

export function servicePosition(m: number, s: Service) {
  const i = nearestStation(m)
  const path = loops[s.dir > 0 ? 0 : 1][i - 3]
  if (path && m >= path[0][0] && m <= path.at(-1)![0] && s.stops.some((st) => st.i === i))
    return positionOn(path, m)
  return geoAt(m, s.dir)
}
export const sectionAt = (m: number) => sections[lowerIndex(sections, m, (s) => s[0])]
export const speedLimit = (m: number) => (m > 346000 ? 130 : sectionAt(m)[3])
export const nearestStation = (m: number) =>
  stations.reduce((i, s, k) => (Math.abs(s.m - m) < Math.abs(stations[i].m - m) ? k : i), 0)
export type Direction = 1 | -1
export type RawSchedule = typeof snapshot
export interface Stop {
  i: number
  m: number
  arr: number
  dep: number
}
export interface Service {
  id: string
  dir: Direction
  from: number
  to: number
  start: number
  finish: number
  stops: Stop[]
}
// Only scheduled stops have published times. Attach possible passing windows
// to express legs, without retaining past schedules when the feed refreshes.
interface PassWindow {
  m: number
  arrival: number
  departure: number
}
const callsAlongLeg = new WeakMap<Stop, PassWindow[]>()
export function services(day: RawSchedule): Service[] {
  const result = day.services.map<Service>(({ id, stops: items }) => {
    const stops = items.map(([i, arr, dep]) => ({ i, m: stations[i].m, arr: arr * 60, dep: dep * 60 }))
    const from = stops[0].i,
      to = stops.at(-1)!.i
    return { id, dir: to > from ? 1 : -1, from, to, start: stops[0].dep, finish: stops.at(-1)!.arr, stops }
  })
  for (const dir of [1, -1]) {
    const trains = result.filter((s) => s.dir === dir)
    const calls = stations.map(() => [] as Stop[])
    for (const train of trains) for (const stop of train.stops.slice(1, -1)) calls[stop.i].push(stop)
    for (const train of trains)
      for (let i = 1; i < train.stops.length; i++) {
        const a = train.stops[i - 1],
          b = train.stops[i]
        const windows: PassWindow[] = []
        for (let j = a.i + dir; j !== b.i; j += dir) {
          if (!calls[j]) break
          for (const stop of calls[j])
            if (stop.arr > a.dep && stop.dep < b.arr && stop.dep - stop.arr >= 30) {
              windows.push({ m: stop.m, arrival: stop.arr - a.dep, departure: stop.dep - a.dep })
            }
        }
        if (windows.length) callsAlongLeg.set(a, windows)
      }
  }
  return result
}
export const offlineSchedule = snapshot
export const offlineServices = services(snapshot)

// Map boards and 3D signs share the same departure list. Terminal arrivals
// never appear as departures, and express trains only appear where they call.
type Departure = { s: Service; t: number; next: number }
const departureLists = new WeakMap<Service[], Departure[][]>()
export function departuresAt(schedule: Service[], i: number, dir = 0, after = -Infinity) {
  let lists = departureLists.get(schedule)
  if (!lists) {
    lists = stations.map(() => [])
    for (const s of schedule)
      for (let k = 0; k < s.stops.length - 1; k++) {
        const stop = s.stops[k]
        lists[stop.i].push({ s, t: stop.dep, next: s.stops[k + 1].i })
      }
    for (const list of lists) list.sort((a, b) => a.t - b.t)
    departureLists.set(schedule, lists)
  }
  return lists[i].filter(({ s, t }) => t >= after && (!dir || s.dir === dir))
}

export const runningAt = (trains: Service[], t: number) =>
  trains.filter((s) => s.start - 60 <= t && t < s.finish + 20)
export function chooseTrain(active: Service[], time: number) {
  // Prefer a central, moving service with ample time left for a first ride.
  const score = (s: Service) => {
    const state = stateAt(s, time)
    return (
      Math.min(50, state.v) -
      Math.abs(state.m - 145000) * 0.0002 +
      (s.dir > 0 ? 9 : 0) -
      (sectionAt(state.m)[2] === 'tunnel' ? 28 : 0) +
      Math.min(12, (s.finish - time) / 180)
    )
  }
  return active.reduce((best, train) => (score(train) > score(best) ? train : best))
}

export interface TrainState {
  service: Service
  m: number
  v: number
  a: number
  /** Index in service.stops of the last stop reached, including while dwelling. */
  stop: number
  next: Stop
  dwelling: boolean
  ended: boolean
  doors: number
}

interface Profile {
  dx: number
  speed: Float64Array
  sec: Float64Array
}
const profiles = new Map<string, Profile>()
const fitted = new WeakMap<Stop, Profile>()
const byWindow = new Map<string, Profile>()
const identity = (n: number) => n
// Nominal 2 km/h/s starting effort, limited by power and drag at high speed.
export const resistance = (v: number) => 0.012 + 0.000014 * v * v
export const traction = (v: number) => Math.min(0.57, 24 / Math.max(v, 1))
export function elevation(m: number) {
  const u = clamp((m + 600) / 50, 0, levels.length - 1.001)
  const i = Math.floor(u)
  return mix(levels[i], levels[i + 1], u - i) * 0.01
}
// Average slope under all twelve cars, positive uphill in the direction of travel.
export const grade = (m: number, dir: number) => (dir * (elevation(m + 152) - elevation(m - 152))) / 304
export const drag = (v: number, m: number, dir: number) => resistance(v) + 9.80665 * grade(m, dir)
// Fit a continuous profile to both published endpoints. Reuse the terrain
// and line limit samples if a passing window requires a different cruise curve.
function profileSolver(from: Stop, to: Stop) {
  const duration = to.arr - from.dep
  const length = Math.abs(to.m - from.m)
  const size = Math.ceil(length / 80)
  const dx = length / size,
    sign = Math.sign(to.m - from.m)
  const speed = new Float64Array(size + 1)
  const sec = new Float64Array(size + 1)
  const gravity = Float64Array.from(speed, (_, i) => 9.80665 * grade(from.m + sign * (i + 0.5) * dx, sign))
  const allowed = Float64Array.from(speed, (_, i) => {
    const m = from.m + sign * i * dx
    return Math.min(speedLimit(m), speedLimit(m - dx), speedLimit(m + dx)) / 3.6
  })
  // On long runs accelerate to line speed on the open section, then coast
  // back down. Vary the speed gently across the leg to preserve arrival time.
  const bias = Float64Array.from(speed, (_, i) => {
    const u = i / size
    return (
      1 +
      clamp((length - 30000) / 100000, 0, 1) *
        (0.115 * Math.sin(2 * Math.PI * (u - 0.07)) - 0.04 * Math.cos(4 * Math.PI * u))
    )
  })
  function integrate(cap: number, effort: number) {
    for (let i = 1; i < size; i++) {
      const u = speed[i - 1]
      const accel = effort * traction(u) - resistance(u) - gravity[i - 1]
      speed[i] = Math.min(allowed[i], cap * bias[i], Math.sqrt(u * u + 2 * accel * dx))
    }
    for (let i = size - 1; i > 0; i--) {
      const w = speed[i + 1]
      speed[i] = Math.min(speed[i], Math.sqrt(w * w + 2 * (0.68 * effort + gravity[i]) * dx))
    }
    for (let i = 1; i <= size; i++) sec[i] = sec[i - 1] + (2 * dx) / (speed[i - 1] + speed[i])
    return sec[size]
  }
  // Find a cruise speed that meets the published arrival time. Allow for
  // minute-rounded timetable entries before using a bounded time correction.
  let effort = 1
  while (integrate(105, effort) > duration && effort < 1.5) effort += 0.04
  function fit() {
    let lo = 0,
      hi = 165
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2
      if (integrate(mid, effort) > duration) lo = mid
      else hi = mid
    }
    const factor = integrate(hi, effort) / duration
    for (let i = 0; i <= size; i++) {
      sec[i] /= factor
      speed[i] *= factor
    }
  }
  const original = bias.slice()
  const result = { dx, speed, sec }
  return (tilt: number) => {
    for (let i = 0; i <= size; i++) bias[i] = original[i] * (1 + tilt * ((2 * i) / size - 1))
    fit()
    return result
  }
}

function profile(from: Stop, to: Stop): Profile {
  const assigned = fitted.get(from)
  if (assigned) return assigned
  const key = [from.i, to.i, to.arr - from.dep].join('/')
  let regular = profiles.get(key)
  if (!regular) {
    regular = profileSolver(from, to)(0)
    profiles.set(key, regular)
  }
  const windows = callsAlongLeg.get(from)
  const result = windows ? passingProfile(from, to, key, regular, windows) : regular
  fitted.set(from, result)
  return result
}
function passingProfile(from: Stop, to: Stop, key: string, regular: Profile, windows: PassWindow[]) {
  function timeAt(p: Profile, stop: PassWindow) {
    const index = Math.abs(stop.m - from.m) / p.dx
    const i = Math.floor(index)
    return mix(p.sec[i], p.sec[i + 1], index - i)
  }
  // The operator does not publish non-stop passage times. Where a faster
  // service catches up just before a station, favour a pass while the local
  // is stopped. Redistribute spare time from late in the leg to early on.
  const targets = windows.filter((w) => {
    const t = timeAt(regular, w)
    return t >= w.arrival - 120 && t < w.arrival + 15
  })
  if (!targets.length) return regular
  const pattern = key + JSON.stringify(windows)
  const cached = byWindow.get(pattern)
  if (cached) return cached
  const solve = profileSolver(from, to)
  let start = 0,
    finish = 0.48
  for (let i = 0; i < 10; i++) {
    const mid = (start + finish) / 2
    const trial = solve(mid)
    if (targets.some((w) => timeAt(trial, w) < w.arrival + 15)) start = mid
    else finish = mid
  }
  const adjusted = solve(finish)
  const clear = windows.every((w) => {
    const before = timeAt(regular, w),
      after = timeAt(adjusted, w)
    return before > w.departure || after < w.departure - 6
  })
  const result = clear ? adjusted : regular
  if (byWindow.size >= 128) byWindow.clear()
  byWindow.set(pattern, result)
  return result
}
export function stateAt(service: Service, t: number): TrainState {
  const { stops, dir } = service
  const stop = lowerIndex(stops, t, (s) => s.arr)
  const last = stops[stop],
    next = stops[Math.min(stops.length - 1, stop + 1)]
  const ended = t >= service.finish
  if (t < last.dep || ended) {
    const open = stop === 0 ? 1 : smooth((t - last.arr - 1) / 2)
    const close = ended ? 1 : smooth((last.dep - t - 3) / 2.1)
    return { service, m: last.m, v: 0, a: 0, stop, next, dwelling: true, ended, doors: Math.min(open, close) }
  }
  const { dx, speed, sec } = profile(last, next)
  const elapsed = t - last.dep
  const i = Math.min(speed.length - 2, lowerIndex(sec, elapsed, identity))
  const dt = elapsed - sec[i]
  const a = (speed[i + 1] - speed[i]) / (sec[i + 1] - sec[i])
  const distance = dx * i + speed[i] * dt + 0.5 * a * dt * dt
  return {
    service,
    m: last.m + distance * dir,
    v: speed[i] + a * dt,
    a,
    stop,
    next,
    dwelling: false,
    ended: false,
    doors: 0,
  }
}

/** Match a player's actual location to the same leg of the published service. */
export function timetableTimeAt(p: TrainState) {
  const { service, m, stop, dwelling, ended, next } = p
  const here = service.stops[stop]
  if (ended) return service.finish + 4
  if (dwelling) return here.dep - (p.doors > 0 ? 8 : 1)
  let lo = here.dep,
    hi = next.arr
  for (let i = 0; i < 27; i++) {
    const mid = (lo + hi) / 2
    if ((stateAt(service, mid).m - m) * service.dir < 0) lo = mid
    else hi = mid
  }
  return lo
}
