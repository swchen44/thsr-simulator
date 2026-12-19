import { Vector3, type Object3D } from 'three'
import { clamp, mix, sectionAt, smooth, stations, type Service } from '../rail.ts'
import { halfSpacing, routeLane, stationNear } from '../layout.ts'
import { sceneFile } from './problems.ts'

const step = 50,
  offset = 600
function spline(a: number, b: number, c: number, d: number, t: number) {
  return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (-a + 3 * b - 3 * c + d)))
}

export class TrackPoint {
  position: Vector3
  yaw: number
  grade: number
  rightX: number
  rightZ: number
  constructor(p: Vector3, f: Vector3) {
    this.position = p
    this.yaw = Math.atan2(-f.x, -f.z)
    this.grade = Math.atan2(f.y, Math.hypot(f.x, f.z))
    this.rightX = Math.cos(this.yaw)
    this.rightZ = -Math.sin(this.yaw)
  }
  at(lateral = 0, lift = 0, ahead = 0) {
    return new Vector3(
      this.position.x + this.rightX * lateral + this.rightZ * ahead,
      this.position.y + lift + this.grade * ahead,
      this.position.z + this.rightZ * lateral - this.rightX * ahead,
    )
  }
  shifted(x: number, y: number) {
    return new TrackPoint(this.at(x, y), new Vector3(this.rightZ, Math.tan(this.grade), -this.rightX))
  }
}

export class Alignment {
  keys: Int32Array
  terrain: Uint8Array
  use: Uint8Array
  index: Int32Array
  features: Int16Array
  plaza: number[]
  constructor(center: ArrayBuffer, height: ArrayBuffer, use?: ArrayBuffer, corridor?: ArrayBuffer) {
    if (corridor) {
      const size = new Int32Array(corridor, 0, 1)[0]
      this.index = new Int32Array(corridor, 4, size + 1)
      this.features = new Int16Array(corridor, (size + 2) * 4)
    } else {
      this.index = new Int32Array()
      this.features = new Int16Array()
    }
    this.keys = new Int32Array(center)
    this.terrain = new Uint8Array(height)
    this.use = use ? new Uint8Array(use) : new Uint8Array()
    // Match street level to the platform slab. The first four stops
    // are underground and the southern terminus is at grade.
    this.plaza = stations.map(({ m }, i) => this.point(m).y + (i < 4 ? 14 : i === 11 ? -2.8 : -14.2))
  }
  static async load(stationOnly = false, signal?: AbortSignal) {
    // Tours use the rail centre line and distant terrain. Their ground
    // cover and street data are fetched separately for just one station.
    const files = stationOnly ? ['centre', 'height'] : ['centre', 'height', 'use', 'corridor']
    const sources = await Promise.all(
      files.map((name) =>
        sceneFile(
          './terrain/' + name + '.bin',
          async (res) => {
            const bytes = await res.arrayBuffer()
            const n = bytes.byteLength
            const last = stations.at(-1)!.m + offset
            if (
              (name === 'centre' && (n % 12 || n / 12 < last / step)) ||
              (name === 'height' && n !== 867 * 1200) ||
              (name === 'use' && (n % 113 || n / 113 < last / 40)) ||
              (name === 'corridor' &&
                (n < 8 || n % 2 || (new DataView(bytes).getUint32(0, true) + 2) * 4 > n))
            )
              throw new RangeError('Invalid terrain file length (' + n + ' bytes)')
            return bytes
          },
          signal,
        ),
      ),
    )
    return new Alignment(sources[0], sources[1], sources[2], sources[3])
  }
  // TWD97 TM2 to a right-handed local frame. Camera movement uses real metres.
  point(m: number) {
    const a = this.keys,
      u = clamp((m + offset) / step, 1, a.length / 3 - 2.01),
      j = Math.floor(u) * 3,
      t = u % 1
    function at(k: number) {
      return 0.01 * spline(a[k - 3], a[k], a[k + 3], a[k + 6], t)
    }
    return new Vector3(at(j) - 250000, at(j + 1), 2650000 - at(j + 2))
  }
  frame(m: number) {
    const p = this.point(m),
      f = this.point(m + 2).sub(this.point(m - 2))
    const frame = new TrackPoint(p, f)
    // The source geometry follows the southbound rail. Move to the midpoint.
    frame.position = frame.at(halfSpacing)
    return frame
  }
  track(m: number, service: Service) {
    const lane = routeLane(m, service)
    return this.frame(m).at(lane.x, lane.y)
  }
  place(obj: Object3D, m: number, s: Service, reverse = false) {
    const sign = s.dir * (reverse ? -1 : 1)
    const forward = this.track(m + sign * 8, s).sub(this.track(m - sign * 8, s))
    const frame = new TrackPoint(this.track(m, s), forward)
    obj.position.copy(frame.position)
    obj.rotation.set(frame.grade, frame.yaw, 0, 'YXZ')
    return frame
  }
  height(x: number, z: number) {
    const u = clamp((x + 125000) / 300, 0, 865.99)
    const v = clamp((190000 - z) / 300, 0, 1198.99)
    const i = Math.floor(v) * 867 + Math.floor(u)
    const h = this.terrain
    const lo = mix(h[i], h[i + 1], u % 1),
      hi = mix(h[i + 867], h[i + 868], u % 1)
    return (mix(lo, hi, v % 1) / 4) ** 2
  }
  ground(m: number, lateral: number, f = this.frame(m)) {
    const p = f.at(lateral)
    const raw = this.height(p.x, p.z)
    const edge = sectionAt(m)
    // The local ground mesh must leave a cut through the ridge. In particular
    // a quad straddling a tunnel portal must never cross the running rails.
    if (edge[2] === 'tunnel') {
      const { lower } = stationNear(m)
      return Math.abs(lateral) <= 30 ? p.y - 11 + lower : Math.max(raw, p.y + 10)
    }
    const clearance = edge[2] === 'bridge' ? clamp(p.y - raw, 8, 48) : 2.8
    const ground = mix(p.y - clearance, raw, smooth((Math.abs(lateral) - 22) / 180))
    const { i, d } = stationNear(m)
    if (i < 4) return ground
    return mix(this.plaza[i] - 0.09, ground, smooth((Math.max(d, Math.abs(lateral)) - 835) / 185))
  }
  // Roads and stream banks sit on the same two triangles per cell as the
  // visible terrain. Direct DEM samples can otherwise bury a road in a slope.
  surface(m: number, x: number) {
    const a = Math.floor(m / 40) * 40,
      b = Math.floor(x / 40) * 40
    const f = this.frame(a),
      g = this.frame(a + 40)
    const z = (m - a) / 40
    let left = b,
      right = b + 40
    if (b === 0 || b === -40) {
      const edge = stationNear(a).d < 650 ? 29 : 14
      const split = b === 0 ? edge : -edge
      if (x > split) left = split
      else right = split
    }
    const u = (x - left) / (right - left)
    const lo = this.ground(a, left, f),
      hi = this.ground(a + 40, right, g)
    return u >= z
      ? lo * (1 - u) + this.ground(a, right, f) * (u - z) + hi * z
      : lo * (1 - z) + this.ground(a + 40, left, g) * (z - u) + hi * u
  }
  land(m: number, x: number) {
    const k = clamp(Math.round((m + offset) / 40), 0, Math.floor(this.use.length / 113) - 1)
    return this.use[k * 113 + clamp(Math.round(x / 40) + 56, 0, 112)]
  }
}
