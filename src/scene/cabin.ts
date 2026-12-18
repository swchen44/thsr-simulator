import * as T from 'three'
import { clockText, stations, type TrainState } from '../rail.ts'
import type { Simulator } from '../sim.ts'
import { cabinPlan, isSeat, seatX, type CabinPlan, type Letter } from '../seating.ts'
import { Batch, label, Materials, random, V, type P } from './kit.ts'
import { windowGlass } from './glass.ts'

const shell = 0xe1dfd4,
  offWhite = 0xece8da,
  aluminum = 0xb1b3ae,
  black = 0x242a2a
const angle = Math.PI / 2
const lean = new T.Euler(0.108, 0, 0)
const origin = (x: number, y: number, z: number) => new V(x, y, z)
function weave(bank: Materials, business: boolean) {
  const key = business ? 'wine' : 'teal'
  const map = bank.canvas(key, 512, 512, (g) => {
    const rand = random(765)
    const colors = business
      ? ['#6f3337', '#773737', '#884341', '#823937', '#8e5553', '#91615a']
      : ['#234854', '#335b61', '#2d5561', '#365f69', '#416b70', '#4e7878']
    g.fillStyle = colors[2]
    g.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 3800; i++) {
      g.fillStyle = colors[Math.floor(rand() * colors.length)]
      g.fillRect(Math.floor(rand() * 64) * 8, Math.floor(rand() * 100) * 5, rand() * 69 + 4, 5)
    }
    for (let i = 0; i < 512; i += 3) {
      g.fillStyle = '#09030a29'
      g.fillRect(i, 0, 1, 512)
      g.fillStyle = '#cfefdf12'
      g.fillRect(0, i, 512, 1)
    }
  })
  return bank.pbr(key, {
    map,
    roughness: 0.97,
    emissiveMap: map,
    emissive: 0x606460,
    emissiveIntensity: 0.56,
  })
}
function cloth(bank: Materials) {
  const map = bank.canvas('cloth', 256, 256, (g) => {
    const r = random(494)
    const gradient = g.createLinearGradient(0, 0, 256, 0)
    gradient.addColorStop(0, '#bfc3bd')
    gradient.addColorStop(0.1, '#e6e6df')
    gradient.addColorStop(0.8, '#fcfaf6')
    gradient.addColorStop(1, '#c4c7c3')
    g.fillStyle = gradient
    g.fillRect(0, 0, 256, 256)
    for (let j = 0; j < 20000; j++) {
      g.fillStyle = r() < 0.5 ? '#08081510' : '#ffffff28'
      g.fillRect(r() * 256, r() * 256, 1, 1)
    }
    g.save()
    g.translate(78, 158)
    g.scale(1.1, 1.1)
    g.fillStyle = '#dd692d'
    for (let i = 0; i < 3; i++) g.fillRect(-11 + 3 * i, 7 - i * 6, 29 - i * 6, 4)
    g.restore()
    label(g, '台灣高鐵', 139, 157, 18, '#697279')
    label(g, 'TAIWAN HIGH SPEED RAIL', 140, 172, 6, '#67747b')
  })
  return bank.pbr('cloth', { map, roughness: 0.98, emissive: 0x343128, emissiveMap: map })
}
function seats(bank: Materials, plan: CabinPlan, west: boolean, reduced: boolean) {
  const { car, business, dir } = plan
  const b = new Batch(bank)
  if (reduced) b.roundSegments = 1
  const { metal, plain, rubber } = bank
  const fabric = weave(bank, business)
  const mark = cloth(bank)
  const places: Letter[] = west ? (business ? ['A', 'C'] : ['A', 'B', 'C']) : ['D', 'E']
  const W = business ? 0.594 : 0.477
  const pitch = business ? 0.63 : 0.51
  const row = places.map((l) => seatX(car, l, dir)).sort((a, b) => a - b)
  {
    const center = (row[0] + row.at(-1)!) * 0.5
    b.box(origin(center, 1.49, 0.015), row.length * pitch - 0.125, 0.13, 0.27, 0x373d41, rubber)
    for (const d of [-1, 1])
      b.box(origin(center + d * 0.33, 1.355, 0.04), 0.094, 0.255, 0.32, 0x575c5c, metal)
    for (const x of row) {
      const a = (y: number, z: number) => origin(x, y, z)
      b.rounded(a(1.65, -0.068), W, 0.18, 0.534, 0.074, 0xffffff, fabric)
      b.rounded(a(1.575, -0.074), W + 0.009, 0.095, 0.522, 0.036, 0x5e6566, plain)
      b.rounded(a(2.031, 0.182), W + 0.009, 0.938, 0.151, 0.072, 0xffffff, fabric, lean)
      b.rounded(a(2.385, 0.19), W + 0.006, 0.264, 0.193, 0.058, 0xffffff, fabric, lean)
      // Draped headrest cover, folded over the upholstery at the crown.
      const hem = [
        [2.294, 0.305],
        [2.445, 0.312],
        [2.494, 0.3],
        [2.519, 0.273],
        [2.526, 0.225],
        [2.528, 0.163],
        [2.52, 0.128],
        [2.497, 0.103],
        [2.446, 0.093],
        [2.278, 0.081],
      ]
      for (let i = 0; i < hem.length - 1; i++) {
        const [y, z] = hem[i],
          [v, w] = hem[i + 1]
        const left = i === 0 ? 0.129 : 0.137,
          right = i === hem.length - 2 ? 0.13 : 0.137
        b.quad(
          origin(x - left, y, z),
          origin(x + left, y, z),
          origin(x + right, v, w),
          origin(x - right, v, w),
          0xffffff,
          mark,
          [0, i < 2 ? i * 0.64 : 0.98, 1, i === 0 ? 0.64 : 0.999],
        )
      }
      b.beam(origin(x - 0.127, 2.296, 0.305), origin(x + 0.127, 2.296, 0.305), 0.005, 0.005, 0xbebeb6, plain)
      for (const sign of [-1, 1]) {
        b.rounded(
          origin(x + sign * (W / 2 - 0.056), 2.013, 0.081),
          0.108,
          0.57,
          0.111,
          0.045,
          0xd6d6d6,
          fabric,
          lean,
        )
        b.box(origin(x + sign * (W / 2 - 0.035), 1.983, 0.243), 0.009, 0.206, 0.011, 0x898c89, metal)
      }
      // Tray, hinge, latch and elastic document pocket.
      b.rounded(a(2.072, 0.273), W - 0.065, 0.291, 0.043, 0.017, 0x635f5d, rubber, lean)
      b.rounded(a(2.074, 0.282), W - 0.079, 0.27, 0.048, 0.017, 0xb9b7ac, plain, lean)
      b.rounded(a(2.195, 0.325), 0.069, 0.027, 0.023, 0.009, 0x626767, metal)
      b.box(a(2.178, 0.312), 0.028, 0.027, 0.016, 0x525a58, rubber)
      for (const s of [-1, 1]) {
        b.box(origin(x + s * (W / 2 - 0.085), 1.932, 0.307), 0.036, 0.017, 0.032, 0x555b5e, metal)
        b.box(origin(x + s * (W / 2 - 0.078), 2.074, 0.301), 0.006, 0.213, 0.011, 0x9b9995, rubber)
      }
      b.rounded(a(1.826, 0.251), W - 0.082, 0.157, 0.049, 0.022, 0x435154, rubber, lean)
      b.box(a(1.91, 0.267), W - 0.076, 0.017, 0.028, 0x262d31, rubber)
      b.box(origin(x - 0.056, 1.913, 0.262), 0.185, 0.061, 0.018, 0xd3cdb4, plain)
      for (let j = 0; j < 4; j++) b.box(a(1.772 + j * 0.035, 0.279), W - 0.09, 0.004, 0.008, 0x2c3538, rubber)
    }
    const x0 = row[0] - pitch / 2
    for (let j = 0; j <= row.length; j++) {
      const x = x0 + j * pitch
      b.rounded(origin(x, 1.865, -0.021), 0.068, 0.078, 0.536, 0.029, 0x676e6e, plain)
      b.rounded(origin(x, 1.894, -0.033), 0.058, 0.036, 0.496, 0.016, 0x353e41, rubber)
      b.box(origin(x, 1.738, 0.13), 0.059, 0.266, 0.104, 0x515b5d, metal)
      if (j === 0 || j === row.length) {
        b.tube(origin(x, 2.38, 0.217), origin(x, 2.512, 0.227), 0.027, 0x777f7d, plain)
        b.rounded(origin(x, 2.526, 0.232), 0.057, 0.053, 0.097, 0.026, 0x696e6b, plain)
      }
    }
  }
  return b.build(false)
}
function windowFrame(b: Batch, side: number, z: number, pitch: number, segments: number) {
  const bank = b.bank
  const depth = 1.555
  function rim(w: number, h: number, r: number, x: number, square = false) {
    const points: P[] = []
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j <= segments; j++) {
        const a = (i + j / segments) * angle
        const u = i === 0 || i === 3 ? 1 : -1,
          v = i < 2 ? 1 : -1
        points.push(
          origin(
            x * side,
            2.454 + v * (h / 2 - r) + Math.sin(a) * (square ? 0 : r),
            z + u * (w / 2 - r) + Math.cos(a) * (square ? 0 : r),
          ),
        )
      }
    }
    return points
  }
  function band(a: P[], c: P[], color: number, mat: T.Material = bank.plain) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length
      b.quad(a[i], a[j], c[j], c[i], color, mat)
    }
  }
  const outside = rim(pitch, 1.072, 0, depth, true)
  const lip = rim(0.812, 0.926, 0.176, depth)
  const curve = rim(0.769, 0.881, 0.161, depth - 0.008)
  const bevel = rim(0.694, 0.787, 0.137, depth + 0.039)
  const seal = rim(0.664, 0.76, 0.129, 1.633)
  const glass = rim(0.625, 0.719, 0.114, 1.682)
  band(outside, lip, shell)
  band(lip, curve, 0xe9e6dc)
  band(curve, bevel, 0xbbb8af)
  band(bevel, seal, 0x61605b, bank.metal)
  band(seal, glass, 0x191f22, bank.rubber)
  const tint = windowGlass(bank)
  for (let i = 0; i < glass.length; i++) {
    const center = origin(side * 1.683, 2.454, z)
    b.quad(center, glass[i], glass[(i + 1) % glass.length], center, 0x8a9caa, tint)
  }
  b.box(origin(side * 1.545, 2.932, z), 0.029, 0.042, 0.749, 0xb0ada3, bank.metal)
  b.box(origin(side * 1.539, 2.911, z), 0.021, 0.031, 0.189, 0x838581, bank.rubber)
}

function carBody(bank: Materials, plan: CabinPlan, reduced: boolean) {
  const { business, car, dir, half, pitch, windows, bay } = plan
  const length = half * 2
  const b = new Batch(bank)
  const { plain, metal, rubber, whiteLight } = bank
  const floorMap = bank.canvas('floor', 512, 512, (g) => {
    const r = random(381)
    g.fillStyle = '#48433e'
    g.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 48000; i++) {
      g.fillStyle = r() < 0.48 ? '#7a7464' : '#333433'
      g.fillRect(r() * 512, r() * 512, 2, 2)
    }
  })
  const floor = bank.pbr('aisle', { map: floorMap, roughness: 0.44 })
  b.box(origin(0, 1.17, 0), 3.33, 0.112, length, 0xffffff, floor, 0, 1.4)
  b.box(origin(0, 3.533, 0), 3.46, 0.124, length + 0.24, offWhite, plain)
  b.box(origin(0, 3.458, 0), 1.09, 0.043, length, 0xd8d5c9, plain)
  for (const s of [-1, 1]) {
    const pos = (x: number, y: number, z = 0) => origin(s * x, y, z)
    const west = s === dir
    b.box(pos(1.625, 1.575), 0.143, 0.695, length, shell)
    b.box(pos(1.54, 1.887), 0.039, 0.059, length, 0x9e9c95, rubber)
    b.box(pos(1.532, 1.269), 0.023, 0.105, length, 0x535d5d, rubber)
    b.box(pos(1.615, 3.207), 0.15, 0.442, length, shell)
    for (const end of [-1, 1]) b.box(pos(1.617, 2.454, (half - 0.155) * end), 0.146, 1.072, 0.313, shell)
    for (let i = 1; i <= windows; i++) {
      const z = bay(i)
      windowFrame(b, s, z, pitch, reduced ? 6 : 12)
      b.box(pos(1.553, 2.444, z + pitch / 2 - 0.002), 0.012, 1.06, 0.004, 0xb2afa5)
      const access = car === 7 && i >= 13
      const row = access ? (i === 14 ? 13 : i === 16 ? 14 : 0) : i
      if (row > 0 && isSeat(car, row, west ? 'A' : 'E')) {
        const code = access ? (west ? 'A' : 'E') : west ? (business ? 'A  C' : 'A  B  C') : 'D  E'
        const key = 'seat-' + code + '-' + row
        const map = bank.canvas(key, 256, 64, (g) => {
          g.fillStyle = access ? '#24689d' : '#e4e0d5'
          g.fillRect(0, 0, 256, 64)
          label(g, row + '   ' + code, 128, 32, 34, access ? '#e9f7ff' : '#313c43')
        })
        b.panel(pos(1.532, 2.93, z + 0.396), 0.19, 0.047, 0xffffff, bank.pbr(key, { map }), -s * angle)
      }
      if (access) {
        b.tube(pos(1.434, 1.866, z - pitch / 2), pos(1.434, 1.866, z + pitch / 2), 0.023, 0xb4bbc2, metal)
        b.box(pos(1.49, 1.86, z), 0.138, 0.052, 0.051, 0x7e8487, metal)
        b.box(pos(0.991, 1.23, z), 0.03, 0.006, pitch, 0xf4ce61)
      } else if (!isSeat(car, i, west ? 'A' : 'E')) {
        b.box(pos(0.952, 1.253, z), 1.06, 0.045, 0.854, 0x7f817a, metal)
        b.rounded(pos(0.93, 1.59, z - 0.134), 0.482, 0.624, 0.314, 0.066, i % 2 ? 0x464d57 : 0x615145, rubber)
        b.rounded(pos(0.935, 1.917, z - 0.135), 0.166, 0.051, 0.043, 0.02, 0x303636, plain)
        b.box(pos(0.916, 1.631, z + 0.269), 1.25, 0.819, 0.04, shell)
      }
    }
    // Curved overhead panels, reading lamps, air vents and luggage shelves.
    for (let i = 0; i < 10; i++) {
      const foot = (n: number, z: number) =>
        pos(0.92 + 0.65 * Math.sin(n * 0.15708), 3.072 + 0.388 * Math.cos(n * 0.15708), z)
      b.quad(
        foot(i, -half),
        foot(i, half),
        foot(i + 1, half),
        foot(i + 1, -half),
        i === 6 ? 0xbcbab3 : shell,
        plain,
      )
    }
    for (const x of [0.964, 0.981, 0.998, 1.015]) b.box(pos(x, 3.443), 0.008, 0.012, length, 0x575d5c, rubber)
    b.box(pos(0.775, 3.412), 0.368, 0.106, length, offWhite, plain)
    b.box(pos(0.72, 3.35), 0.184, 0.031, length, 0xfff8db, whiteLight)
    b.box(pos(0.72, 3.325), 0.158, 0.028, length, 0xfffdee, whiteLight)
    b.box(pos(1.229, 3.017), 0.685, 0.066, length, 0x868c85, metal)
    b.box(pos(1.235, 3.057), 0.665, 0.019, length, 0x626764, rubber)
    b.box(pos(0.892, 3.045), 0.08, 0.137, length, aluminum, metal)
    b.box(pos(0.843, 3.075), 0.033, 0.061, length, 0x367786, metal)
    b.tube(pos(0.822, 3.12, -half), pos(0.822, 3.12, half), 0.022, aluminum, metal)
    b.box(pos(1.232, 2.975), 0.383, 0.032, length, 0xdedbd0, plain)
    b.box(pos(0.563, 3.445), 0.039, 0.018, length, 0x5a6260, metal)
    for (let i = 1; i <= windows; i++) {
      const z = bay(i)
      b.box(pos(0.284, 3.431, z), 0.554, 0.009, 0.008, 0x888b83, metal)
      b.box(pos(1.13, 2.953, z), 0.125, 0.026, 0.06, 0xf6e9cc, whiteLight)
      b.box(pos(0.724, 3.317, z), 0.22, 0.013, 0.012, 0xadaba1, plain)
      if (i % 4 === 0) {
        b.rounded(pos(1.24, 3.19, z), 0.64, 0.24, 0.035, 0.015, 0x9d9d92, plain)
        if (i % 8 === 0) {
          b.rounded(pos(1.192, 3.177, z - 0.489), 0.405, 0.217, 0.647, 0.065, 0x66554a, rubber)
          for (const y of [-0.2, 0.2])
            b.box(pos(0.988, 3.176, z - 0.489 + y), 0.026, 0.183, 0.047, 0x3a3939, rubber)
        }
      }
    }
  }
  for (const s of [-1, 1]) {
    b.box(origin(0, 2.33, (half - 0.0) * s), 3.19, 2.32, 0.15, shell)
    b.rounded(origin(0, 2.184, (half - 0.128) * s), 1.045, 1.93, 0.115, 0.04, 0x777f82, metal)
    b.box(origin(0, 2.186, (half - 0.195) * s), 0.976, 1.887, 0.028, 0xd0d2ca)
    b.rounded(origin(0, 2.374, (half - 0.237) * s), 0.699, 1.06, 0.046, 0.021, black, rubber)
    b.box(origin(0, 2.383, (half - 0.265) * s), 0.661, 1.007, 0.02, 0x34474d, bank.glass)
    b.box(origin(0, 3.271, (half - 0.166) * s), 1.38, 0.263, 0.104, 0x20211d, rubber)
    b.box(origin(0, 2.092, (half - 0.287) * s), 0.61, 0.047, 0.015, 0xf48a4e)
  }
  return b.build(true, true)
}

export class Cabin {
  root = new T.Group()
  sign: T.CanvasTexture
  text = ''
  plan: CabinPlan
  reduced: boolean
  constructor(bank: Materials, car: number, dir: 1 | -1, reduced = false) {
    this.reduced = reduced
    const plan = (this.plan = cabinPlan(car, dir))
    this.root.add(carBody(bank, plan, reduced))
    // Share upholstery geometry for each side. Luggage bays, end cars
    // and wheelchair spaces change the number of seats independently.
    for (const west of [true, false]) {
      const row = seats(bank, plan, west, reduced)
      const places = Array.from({ length: plan.windows }, (_, i) => i + 1).filter((i) =>
        isSeat(car, i, west ? 'C' : 'D'),
      )
      for (const item of row.children) {
        if (!(item instanceof T.Mesh)) continue
        const rows = new T.InstancedMesh(item.geometry, item.material, places.length)
        places.forEach((i, j) => rows.setMatrixAt(j, new T.Matrix4().makeTranslation(0, 0, plan.rowZ(i))))
        rows.receiveShadow = true
        this.root.add(rows)
      }
    }
    this.sign = bank.canvas('pids', 1024, 160, () => {})
    const display = bank.flat('pids', { map: this.sign, toneMapped: false })
    const b = new Batch(bank)
    for (const s of [-1, 1])
      b.panel(
        origin(0, 3.268, (plan.half - 0.226) * s),
        1.31,
        0.214,
        0xffffff,
        display,
        s === -1 ? 0 : Math.PI,
      )
    this.root.add(b.build(false))
  }
  update(sim: Simulator, p: TrainState) {
    const target = stations[p.dwelling ? p.service.stops[p.stop].i : p.next.i]
    const speed = !p.dwelling && Math.floor(sim.time / 5) % 3 === 2
    const text = speed
      ? sim.tr('Speed  ', '時速  ') + Math.round(p.v * 3.6) + ' km/h'
      : (p.dwelling ? sim.tr('Station ', '停靠 ') : sim.tr('Next stop  ', '下一站  ')) +
        sim.tr(target.en, target.zh)
    const time = clockText(sim.time)
    if (this.text === text + time) return
    this.text = text + time
    const g = this.sign.image.getContext('2d') as CanvasRenderingContext2D
    g.fillStyle = '#0b1314'
    g.fillRect(0, 0, 1024, 160)
    label(g, String(this.plan.car), 65, 82, 69, '#f3f5ee')
    label(g, text, 421, 82, Math.min(66, 1030 / text.length), '#ffac4b')
    label(g, time, 879, 82, 60, '#9ef78d')
    this.sign.needsUpdate = true
  }
}
