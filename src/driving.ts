import {
  clamp,
  drag,
  end,
  grade,
  speedLimit,
  stations,
  traction,
  type TrainState,
  type Service,
  type Stop,
} from './rail.ts'

export type StopResult = { index: number; error: number; delay: number; recovered: boolean }
export const brakeNames = ['N', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'EB']
export const notchText = (notch: number) => (notch > 0 ? 'P' + notch : brakeNames[-notch])

function limitAhead(m: number, dir: number) {
  let v = speedLimit(m) / 3.6
  // Braking envelope approaching a lower civil speed limit.
  for (let x = 50; x <= 7000; x += 50) {
    const ahead = speedLimit(m + x * dir) / 3.6
    if (ahead < v) v = Math.min(v, Math.sqrt(ahead * ahead + 2 * 0.58 * Math.max(0, x - 80)))
  }
  return v
}

/** Local driving session, separate from the time-based network. Metres, m/s, s. */
export class Driver {
  service: Service
  m: number
  v: number
  a = 0
  notch = 0
  stop: number
  next: Stop
  atPlatform: boolean
  ended: boolean
  doors: number
  opening: boolean
  needsBoarding = false
  hold = 0
  atc = false
  assisted = true
  lateStop = false
  results: StopResult[] = []
  constructor(initial: TrainState) {
    const { service, m, v, stop, next, dwelling, ended, doors } = initial
    this.service = service
    this.m = m
    this.v = v
    this.stop = stop
    this.next = next
    this.atPlatform = dwelling
    this.ended = ended
    this.doors = doors
    this.opening = doors > 0
    if (v > 0.1) {
      const effort = initial.a + drag(v, m, service.dir)
      this.notch = clamp(Math.round(effort > 0 ? (effort / traction(v)) * 5 : effort / 0.116), -7, 5)
    }
  }

  get distance() {
    return (this.next.m - this.m) * this.service.dir
  }
  get limit() {
    return speedLimit(this.m)
  }
  get interlocked() {
    return this.needsBoarding || this.opening || this.doors > 0 || this.hold > 0
  }
  get slope() {
    return grade(this.m, this.service.dir)
  }
  get stoppingDistance() {
    // Service brake at B5, with a short allowance for brake application.
    const brake = 5 * 0.116 + drag(this.v * 0.6, this.m, this.service.dir)
    return (this.v * this.v) / (2 * brake) + this.v * 1.2
  }
  get recommendedBrake() {
    if (this.atPlatform || this.v < 0.1) return 0
    if (this.distance <= 0) return -8
    const demand = (this.v * this.v) / (2 * this.distance) - drag(this.v, this.m, this.service.dir)
    return -clamp(Math.round(demand / 0.116), 0, 8)
  }
  get mayOpen() {
    return this.v < 0.05 && (this.atPlatform || Math.abs(this.distance) <= 8)
  }
  snapshot(): TrainState {
    return {
      service: this.service,
      m: this.m,
      v: this.v,
      a: this.a,
      stop: this.stop,
      next: this.next,
      dwelling: this.atPlatform,
      ended: this.ended,
      doors: this.doors,
    }
  }
  setNotch(notch: number) {
    this.notch = clamp(Math.round(notch), -8, this.interlocked ? 0 : 5)
  }
  toggleDoors() {
    if (!this.mayOpen || (this.needsBoarding && this.opening)) return false
    this.opening = !this.opening
    this.hold = this.opening ? 0 : 1.8
    this.notch = 0
    return true
  }
  recover(time: number) {
    if (!this.lateStop) return
    this.arrive(time, true)
  }
  private arrive(time: number, recovered = false) {
    const error = this.distance
    this.stop++
    this.results.push({ index: this.next.i, error, delay: time - this.next.arr, recovered })
    this.m = this.next.m
    this.a = this.v = this.notch = 0
    this.atPlatform = true
    this.lateStop = false
    this.ended = this.stop >= this.service.stops.length - 1
    this.next = this.service.stops[Math.min(this.stop + 1, this.service.stops.length - 1)]
    // Intermediate stops require a full opening cycle before power is released.
    this.needsBoarding = !recovered && !this.ended
    this.opening = this.assisted || !this.needsBoarding
  }
  advance(step: number, time: number) {
    // Even at 60x keep braking and stopping accurate to a fraction of a metre.
    const count = Math.max(1, Math.ceil(step / 0.05))
    for (let i = 0; i < count; i++) this.move(step / count, time - step + ((i + 1) * step) / count)
  }
  private move(dt: number, time: number) {
    if (dt <= 0) return
    this.hold = Math.max(0, this.hold - dt)
    if (this.opening || this.hold === 0)
      this.doors = clamp(this.doors + ((this.opening ? 1 : -1) * dt) / 2.1, 0, 1)
    if (this.doors === 1) this.needsBoarding = false
    this.atc = false
    if (this.interlocked || this.ended || this.lateStop) {
      this.a = 0
      return
    }
    const v = this.v,
      prev = this.m,
      dir = this.service.dir
    const control =
      this.notch > 0 ? (traction(v) * this.notch) / 5 : this.notch === -8 ? -1.1 : this.notch * 0.116
    let a = control - drag(v, prev, dir)
    if (v === 0 && control <= 0) a = 0
    const ceiling = limitAhead(prev, dir)
    if (v + a * dt > ceiling + 0.001) {
      a = Math.min(a, (ceiling - v) / dt)
      this.atc = true
    }
    // Station protection follows a constant deceleration curve. The player
    // can brake earlier, or turn the station assist off for precision stops.
    const remaining = this.distance
    const overrun = remaining <= -8
    if (!this.atPlatform && (this.assisted || overrun || this.next.i === this.service.to)) {
      const required = (v * v) / (2 * Math.max(0.15, remaining))
      if (overrun) {
        a = -1.1
        this.atc = true
      } else if (required > 0.61 || (remaining < 0.45 && v > 0)) {
        this.atc = a > -required
        a = Math.min(a, -Math.min(1.1, Math.max(required, 0.62)))
      }
    }
    this.v = clamp(v + clamp(a, -1.2, 0.82) * dt, 0, 300 / 3.6)
    this.a = (this.v - v) / dt
    if (this.v > 0.01) this.atPlatform = false
    this.m = clamp(prev + dir * (v + this.v) * dt * 0.5, 0, end)
    if (!this.atPlatform && (this.v < 0.05 || (this.next.i === this.service.to && this.distance <= 0))) {
      if (Math.abs(this.distance) <= 8) this.arrive(time)
      else if (this.distance < -8) {
        this.lateStop = true
        this.v = this.a = this.notch = 0
      }
    }
  }
}

export function atStop(service: Service, index: number): TrainState {
  const stop = service.stops[index]
  return {
    service,
    m: stations[stop.i].m,
    v: 0,
    a: 0,
    stop: index,
    next: service.stops[index + 1] ?? stop,
    ended: index === service.stops.length - 1,
    dwelling: true,
    doors: 1,
  }
}
