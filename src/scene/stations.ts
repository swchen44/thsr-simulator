import { clockText, departuresAt, stations, type Service } from '../rail.ts'
import type { TrackPoint } from './alignment.ts'
import { platformWidth, platformsFor, stationInfo, trackCentres } from '../layout.ts'
import { carCenter, cars, platformDoor } from '../seating.ts'
import { Batch, label, type Materials } from './kit.ts'
import { cladding } from './district/kit.ts'

const steel = 0x9ca8ac,
  white = 0xe4e7e6,
  enamel = 0x363f46
const accents = [
  0x608597, 0x8a969d, 0x44728d, 0x74a4ae, 0xbcc8cc, 0x759c96, 0xd3d5cf, 0xc2b990, 0xc2c7b8, 0xc4c4ae,
  0xa4b9b9, 0xbdbbbc,
]
function sign(bank: Materials, i: number, side: number) {
  const key = 'station' + i + ':' + side
  const board = bank.canvas(key, 1024, 256, (g) => {
    g.fillStyle = '#f8faf9'
    g.fillRect(0, 0, 1024, 256)
    g.fillStyle = '#ec6018'
    g.fillRect(0, 181, 1024, 75)
    const current = stations[i]
    label(g, current.zh.split('').join('  '), 512, 66, 96, '#121d25')
    label(g, current.en, 512, 148, 43, '#172329')
    for (const k of [-1, 1]) {
      const other = stations[i + k * side]
      if (!other) continue
      const align = k === -1 ? 'left' : 'right'
      label(g, other.zh, k === -1 ? 36 : 988, 82, 43, '#394047', align)
      label(g, other.en, k === -1 ? 36 : 988, 133, 31, '#394047', align)
      label(g, k === -1 ? '←' : '→', k === -1 ? 36 : 988, 209, 74, 'white', align)
    }
    label(g, '台 灣 高 鐵     T H S R', 512, 222, 32, '#ffffff')
  })
  return bank.pbr(key, { map: board, emissiveMap: board, emissive: 0xffffff, emissiveIntensity: 0.52 })
}
function carSign(bank: Materials, n: number) {
  const key = 'car-sign' + n
  const tex = bank.canvas(key, 192, 224, (g) => {
    g.fillStyle = '#18232c'
    g.fillRect(0, 0, 192, 224)
    g.fillStyle = '#068990'
    g.fillRect(0, 0, 192, 66)
    label(g, '車廂 CAR', 96, 36, 33, '#ffffff')
    label(g, String(n), 96, 142, 114, '#ffffff')
  })
  return bank.pbr(key, { map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.61 })
}

function tactile(bank: Materials) {
  const map = bank.canvas('dots', 128, 128, (g) => {
    g.fillStyle = '#f2b325'
    g.fillRect(0, 0, 128, 128)
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++) {
        const x = ((i + 0.5) * 128) / 6,
          y = ((j + 0.5) * 128) / 6
        const grad = g.createRadialGradient(x - 2, y - 2, 0, x, y, 6)
        grad.addColorStop(0, '#fff285')
        grad.addColorStop(0.69, '#f4ca2c')
        grad.addColorStop(1, '#a16b0f')
        g.fillStyle = grad
        g.beginPath()
        g.arc(x, y, 5.5, 0, Math.PI * 2)
        g.fill()
      }
    g.strokeStyle = '#ae8221'
    g.lineWidth = 2
    g.strokeRect(0, 0, 128, 128)
  })
  return bank.pbr('tactile', { map, bumpMap: map, bumpScale: 0.006, roughness: 0.75 })
}

function departures(bank: Materials, id: number, side: number) {
  const key = 'platform-board-' + id + '-' + side
  const map = bank.canvas(key, 1024, 256, () => {})
  map.userData.id = id
  map.userData.side = side
  return bank.flat(key, { map, toneMapped: false })
}

export function refreshDepartures(bank: Materials, i: number, time: number, schedule: Service[]) {
  for (const [key, map] of bank.maps) {
    if (!key.startsWith('platform-board-')) continue
    const { id, side } = map.userData
    const dir = i === 0 ? 1 : i === stations.length - 1 ? -1 : -side
    const stamp = i + '-' + Math.floor(time / 10)
    if (map.userData.stamp === stamp && map.userData.schedule === schedule) continue
    map.userData.stamp = stamp
    map.userData.schedule = schedule
    const next = departuresAt(schedule, i, dir, time - 30)[0]
    const text = [i, next?.s.id, next?.s.to, next?.t].join('/')
    if (map.userData.text === text) continue
    map.userData.text = text
    const g = map.image.getContext('2d') as CanvasRenderingContext2D
    g.fillStyle = '#101a22'
    g.fillRect(0, 0, 1024, 256)
    label(g, dir === 1 ? '南下   Southbound' : '北上   Northbound', 38, 47, 43, '#ebfafa', 'left')
    if (next) {
      const dest = stations[next.s.to]
      label(g, clockText(next.t), 744, 51, 60, '#edf7ea', 'right')
      label(g, next.s.id, 37, 147, 92, '#ffb94d', 'left')
      label(g, '→', 354, 144, 68, '#a4b8b5')
      label(g, dest.zh, 573, 139, 81, '#ffca70')
      label(g, dest.en, 573, 218, 45, '#deefdd')
      label(g, '車次   Train', 42, 219, 36, '#b3c5c6', 'left')
    } else {
      label(g, '本日末班車已開出', 36, 141, 57, '#ffca70', 'left')
      label(g, 'No more departures today', 38, 211, 43, '#deefdd', 'left')
    }
    g.fillStyle = '#007e85'
    g.fillRect(787, 0, 237, 256)
    label(g, '月台  Platform', 907, 46, 27, '#ffffff')
    label(g, String(id), 905, 158, 147, '#ffffff')
    map.needsUpdate = true
  }
}

function exitSign(bank: Materials) {
  const map = bank.canvas('exit-sign', 512, 128, (g) => {
    g.fillStyle = '#15191b'
    g.fillRect(0, 0, 512, 128)
    label(g, '↓  出口  Exit', 262, 64, 71, '#ffdc46')
  })
  return bank.flat('exit-sign', { map, toneMapped: false })
}

function canopy(
  b: Batch,
  p: TrackPoint,
  q: TrackPoint,
  m: number,
  i: number,
  detail: boolean,
  level: number,
) {
  const { metal, concrete, plain, whiteLight } = b.bank
  const { roof, underground } = stationInfo[i]
  const tracks = trackCentres(i)
  const centers = platformsFor(i)
  const width = Math.max(centers.at(-1)! + 5.78, tracks.at(-1)! + 3.45)
  const h = underground ? 7.26 : 9.6
  const rise = (x: number) => {
    const u = x / width
    switch (roof) {
      case 0:
        return 0
      case 1:
        return 3.15 * Math.abs(u)
      case 2:
        return 3.7 * (1 - u * u)
      case 3:
        return 3.9 * Math.cos(u * 1.67)
      case 4:
        return 2 * Math.sin(u * 3.14 + 1.5) + 2.3
      case 5:
        return 2.5 * Math.abs(Math.sin(u * 3.1))
      case 6:
        return 1.2 + 2.86 * Math.abs(u)
      default:
        return 4.1 - 3.15 * Math.abs(u)
    }
  }
  const n = underground ? 4 : 14
  const panels = underground ? concrete : cladding(b.bank, true)
  const glass = underground
    ? whiteLight
    : b.bank.pbr('platform-skylight', {
        roughness: 0.19,
        metalness: 0.46,
        envMapIntensity: 1.22,
        emissive: 0x213b43,
        emissiveIntensity: 0.33,
      })
  for (let j = 0; j < n; j++) {
    const x = width * ((2 * j) / n - 1),
      x2 = width * ((2 * (j + 1)) / n - 1)
    const a = h + rise(x),
      z = h + rise(x2)
    const skylight = !underground && (j === 2 || j === 11 || j === 6)
    b.quad(
      p.at(x, a),
      p.at(x2, z),
      q.at(x2, z),
      q.at(x, a),
      skylight ? 0x78939e : underground ? 0xa7acac : 0xe4e8e8,
      skylight ? glass : panels,
      [0, 0, underground ? 1 : 0.43, 2],
    )
    if (!underground) {
      if (j === 0 || j === n - 1) {
        const u = j === 0 ? x : x2,
          y = (j === 0 ? a : z) - 0.32
        b.beam(p.at(u, y), q.at(u, y), 0.45, 0.93, 0xd8dcdd, metal)
      }
      if (skylight) b.beam(p.at(x, a + 0.08), p.at(x2, z + 0.08), 0.16, 0.18, white, metal)
    }
    if (!detail) continue
    b.beam(p.at(x, a - 0.16), q.at(x, a - 0.16), 0.105, 0.31, steel, metal)
    b.beam(p.at(x, a - 0.12), p.at(x2, z - 0.12), 0.18, 0.38, white, metal)
    if (!underground) {
      b.beam(p.at(x, a - 1.03), p.at(x2, z - 1.03), 0.14, 0.14, white, metal)
      b.beam(p.at(x, a - 1), p.at(x2, z - 0.2), 0.072, 0.078, steel, metal)
      b.beam(p.at(x, a - 0.2), p.at(x2, z - 1), 0.072, 0.078, steel, metal)
    }
  }
  if (underground)
    for (const side of [-1, 1]) {
      b.beam(p.at(side * width, 3), q.at(side * width, 3), 0.35, h + 2.2, 0xc9cacc, concrete, 3)
      for (const height of [1.67, 3.2, 4.75])
        b.beam(
          p.at(side * (width - 0.2), height),
          q.at(side * (width - 0.2), height),
          0.12,
          0.25,
          accents[i],
          plain,
        )
      if (detail) {
        b.beam(
          p.at(side * (width - 0.29), 1.03),
          q.at(side * (width - 0.29), 1.03),
          0.24,
          0.13,
          0x272d30,
          metal,
        )
        for (let j = 0; j < 3; j++)
          b.beam(
            p.at(side * (width - 0.32), 0.93 - j * 0.143),
            q.at(side * (width - 0.32), 0.93 - j * 0.143),
            0.079,
            0.08,
            0x52473d,
            metal,
          )
      }
    }
  if (detail)
    for (const x of tracks) {
      b.beam(p.at(x, h + rise(x) - 0.52), p.at(x, 5.16), 0.064, 0.064, enamel, metal)
      b.beam(p.at(x - 0.33, 5.16), p.at(x + 0.33, 5.16), 0.073, 0.07, 0xbfc3c5, metal)
    }
  for (const [n, x] of centers.entries()) {
    const high = h + rise(x)
    const s = level || (x > 0 ? 1 : -1)
    b.box(
      p.at(x, (high + 1.05) / 2),
      0.72,
      high - 1.03,
      0.72,
      accents[i],
      underground ? plain : concrete,
      p.yaw,
      1.8,
    )
    b.box(p.at(x, 1.44), 0.83, 0.86, 0.83, 0x565b60, metal, p.yaw)
    if (!detail) continue
    b.box(p.at(x, 3.14), 0.75, 0.22, 0.75, accents[i], plain, p.yaw)
    if (!underground) {
      for (const k of [-1, 1])
        b.beam(p.at(x, high - 4.8), p.at(x + 3.5 * k, high - 1.01), 0.217, 0.3, white, metal)
    }
    for (const row of [x - 2.89, x + 2.89]) {
      const y = underground ? 4.98 : 6.3
      b.beam(p.at(row, y), q.at(row, y), 0.35, 0.15, steel, metal)
      b.beam(p.at(row, y - 0.105), p.at(row, y - 0.105, 9.68), 0.24, 0.064, 0xfff4dc, whiteLight)
      b.beam(p.at(row, y), p.at(row, h + rise(row)), 0.045, 0.045, steel, metal)
    }
    if (Math.abs(m - stations[i].m) > 208) continue
    if (m % 40 === 0 || Math.abs(m % 40) === 20) {
      const info = m % 40 !== 0
      for (const k of [-1, 1]) {
        b.beam(
          p.at(x + k * 1.05, 4.23, 3.2),
          p.at(x + k * 1.05, high - 0.2, 3.2),
          0.043,
          0.043,
          enamel,
          metal,
        )
      }
      b.box(p.at(x, 3.99, 3.2), 3.24, 0.87, 0.14, 0x20282d, metal, p.yaw)
      for (const k of [-1, 1]) {
        const panel = info ? departures(b.bank, level ? (level > 0 ? 2 : 1) : n + 1, s) : sign(b.bank, i, -k)
        b.panel(p.at(x, 3.99, 3.2 + k * 0.074), 3.17, 0.79, 0xffffff, panel, p.yaw + (k === 1 ? Math.PI : 0))
      }
    }
    if (m % 40 === 0) {
      b.box(p.at(x + 1.69 * s, 2.51), 0.144, 1.02, 4.09, 0x161d1f, metal, p.yaw)
      for (const k of [-1, 1]) {
        b.panel(
          p.at(x + 1.69 * s - 0.077 * k, 2.51),
          3.98,
          0.96,
          0xffffff,
          sign(b.bank, i, -k),
          p.yaw - (k * Math.PI) / 2,
        )
      }
      for (const k of [-1, 1])
        b.box(p.at(x + 1.69 * s, 1.76, 1.6 * k), 0.093, 1.14, 0.092, steel, metal, p.yaw)
    }
  }
}

// The car numbers are fixed along the line regardless of travel direction.
const entrances = cars.flatMap((car) => [
  { car, at: platformDoor(car, 1, 0) },
  { car, at: platformDoor(car, 1, 1) },
])

function boardingMarks(bank: Materials) {
  // One atlas lets a whole platform share the same geometry batch.
  const map = bank.canvas('boarding-marks', 1536, 384, (g) => {
    for (const car of cars) {
      const column = (car - 1) % 4
      const row = Math.floor((car - 1) / 4)
      g.save()
      g.translate(column * 384, row * 128)
      g.fillStyle = car === 7 ? '#1a5276' : '#373c3c'
      g.fillRect(0, 0, 384, 128)
      g.lineWidth = 3
      g.strokeStyle = '#e6ddbc'
      g.strokeRect(10, 10, 364, 108)
      label(g, '車 廂', 94, 45, 41, '#f6e5b3')
      label(g, 'C A R', 94, 90, 33, '#f6e5b3')
      label(g, String(car), 255, 66, 94, '#fff8ce')
      g.restore()
    }
  })
  return bank.pbr('boarding-marks', { map, roughness: 0.72 })
}

function platformEdge(b: Batch, p: TrackPoint, q: TrackPoint, m: number, i: number, x: number, side: number) {
  const { metal } = b.bank
  const edge = x + (side * platformWidth) / 2
  b.beam(p.at(edge, 1.14), q.at(edge, 1.14), 0.11, 0.22, 0xe6e4d9)
  b.beam(
    p.at(edge - 0.48 * side, 1.254),
    q.at(edge - 0.48 * side, 1.254),
    0.35,
    0.019,
    0xffffff,
    tactile(b.bank),
    0.35,
  )
  b.beam(p.at(edge - 0.79 * side, 1.255), q.at(edge - 0.79 * side, 1.255), 0.072, 0.02, white)
  b.beam(p.at(edge + 0.032 * side, 0.91), q.at(edge + 0.032 * side, 0.91), 0.119, 0.19, 0x74777b, metal)
  const red = b.bank.pbr('edge-lights', { emissive: 0xff2111, emissiveIntensity: 0.23, roughness: 0.24 })
  for (let j = 0; j < 4; j++)
    b.box(p.at(edge - side * 0.16, 1.261, j * 2.5), 0.096, 0.026, 0.23, 0x8d2017, red, p.yaw)
  const delta = m - stations[i].m
  for (const { car, at } of entrances) {
    const z = at - delta
    if (z < 0 || z >= 10) continue
    const u = ((car - 1) % 4) / 4
    const v = 1 - Math.floor((car - 1) / 4) / 3
    const floor = (inset: number, offset: number) => p.at(edge - inset * side, 1.252, z + offset * side)
    b.quad(
      floor(1.22, 0.5),
      floor(1.22, -0.5),
      floor(0.88, -0.5),
      floor(0.88, 0.5),
      0xffffff,
      boardingMarks(b.bank),
      [u, v - 1 / 3, u + 1 / 4, v],
    )
    // Leave a clear lane for alighting passengers between the two queue lines.
    for (const k of [-1, 1]) {
      b.beam(floor(0.88, 0.57 * k), floor(2.27, 0.89 * k), 0.05, 0.007, 0xea7229)
      b.beam(floor(2.27, 0.89 * k), floor(3.21, 0.89 * k), 0.05, 0.007, 0xea7229)
    }
  }
  // One hanging sign per car, aligned with each stopping position.
  for (let car = 1; car <= 12; car++) {
    const at = carCenter(car - 1)
    const z = at - delta
    if (z < 0 || z >= 10) continue
    const post = edge - 1.41 * side
    b.box(p.at(post, 3.87, z), 0.62, 0.72, 0.083, enamel, metal, p.yaw)
    for (const k of [-1, 1])
      b.panel(
        p.at(post, 3.87, z + k * 0.045),
        0.58,
        0.68,
        0xffffff,
        carSign(b.bank, car),
        p.yaw + (k === 1 ? Math.PI : 0),
      )
    b.beam(
      p.at(post, 4.2, z),
      p.at(post, stationInfo[i].underground ? 4.94 : 6.32, z),
      0.041,
      0.041,
      steel,
      metal,
    )
  }
}

function furniture(b: Batch, p: TrackPoint, m: number, i: number, x: number, side: number) {
  const { metal, rubber, whiteLight } = b.bank
  const delta = m - stations[i].m
  const z = Math.round(delta / 100) * 100 - delta
  if (z >= 0 && z < 10) {
    b.box(p.at(x, 2.35, z), 2.48, 2.21, 5.62, 0x44505b, metal, p.yaw)
    b.box(p.at(x, 3.51, z), 2.58, 0.14, 5.88, 0xd6d8da, metal, p.yaw)
    for (const k of [-1, 1]) {
      b.box(p.at(x + 1.246 * k, 2.87, z), 0.037, 0.147, 5.54, 0x88e7c1, whiteLight, p.yaw)
      b.box(p.at(x + 1.252 * k, 2.38, z), 0.035, 0.73, 4.86, 0x334a50, b.bank.glass, p.yaw)
      b.panel(
        p.at(x, 3.16, z + k * 2.821),
        1.94,
        0.485,
        0xffffff,
        exitSign(b.bank),
        p.yaw + (k === 1 ? Math.PI : 0),
      )
    }
  }
  if (Math.abs(m % 40) !== 20 || Math.abs(delta) < 8 || Math.abs(delta) > 188) return
  for (let j = 0; j < 5; j++) {
    const z = 2 + j * 0.62
    b.box(p.at(x - 1.11 * side, 1.72, z), 0.45, 0.09, 0.59, 0x8f989e, metal, p.yaw)
    b.box(p.at(x - 0.87 * side, 1.988, z), 0.072, 0.56, 0.59, 0xb5bdc0, metal, p.yaw)
    b.box(p.at(x - 1.05 * side, 1.48, z), 0.089, 0.44, 0.11, 0x3d4a55, metal, p.yaw)
    b.box(p.at(x - 1.1 * side, 1.868, z + 0.286), 0.36, 0.046, 0.043, 0x41474a, rubber, p.yaw)
  }
}

export function platforms(
  b: Batch,
  p: TrackPoint,
  q: TrackPoint,
  m: number,
  i: number,
  detail: boolean,
  level = 0,
) {
  const { metal, concrete, tile } = b.bank
  const { underground, kind } = stationInfo[i]
  const dist = Math.abs(m - stations[i].m)
  const centers = platformsFor(i)
  const width = Math.max(centers.at(-1)! + 5.78, trackCentres(i).at(-1)! + 3.45)
  b.beam(p.at(0, -1.27), q.at(0, -1.27), width * 2, 1.23, 0x999d9d, concrete, 5)
  if (!underground && m % 30 === 0) {
    for (const x of [centers[0], 0, centers.at(-1)!])
      b.box(p.at(x, -18), 3.46, 34, 3.56, 0xb5b6b3, concrete, p.yaw, 5)
  }
  if (underground || dist < 210) canopy(b, p, q, m, i, detail, level)
  if (dist > 208) return
  for (const x of centers) {
    const side = x > 0 ? 1 : -1
    b.beam(p.at(x, 0.37), q.at(x, 0.37), platformWidth, 1.62, 0xdad9d3, concrete, 3)
    b.beam(p.at(x, 1.202), q.at(x, 1.202), platformWidth + 0.09, 0.085, 0xc7c9c6, tile, 2.7)
    if (!detail) continue
    platformEdge(b, p, q, m, i, x, -side)
    if (kind !== 'side') platformEdge(b, p, q, m, i, x, side)
    else if (!underground) {
      const offset = x + 3.87 * side
      for (const y of [1.51, 2.04, 2.37]) b.beam(p.at(offset, y), q.at(offset, y), 0.063, 0.065, steel, metal)
      b.box(p.at(offset, 1.82), 0.09, 1.16, 0.09, steel, metal, p.yaw)
      b.quad(
        p.at(offset, 1.33),
        q.at(offset, 1.33),
        q.at(offset, 2.35),
        p.at(offset, 2.35),
        0x94a9b1,
        b.bank.pbr('barrier', {
          transparent: true,
          opacity: 0.36,
          depthWrite: false,
          roughness: 0.17,
          metalness: 0.42,
        }),
      )
    }
    furniture(b, p, m, i, x, side)
  }
}
