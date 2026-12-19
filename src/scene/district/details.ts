import { stations } from '../../rail.ts'
import * as T from 'three'
import { type Ink, random } from '../kit.ts'
import { foliage, tree } from '../landscape.ts'
import { vehicle } from '../streets.ts'
import { Block, Site, cream, silver, dark, p, rad } from './kit.ts'

// Freestanding items which repeat between forecourts.
export function hedge(f: Block, x: number, z: number, length: number, depth = 2.6) {
  const { bank, b } = f
  const randomize = random(Math.round(length * 7 + z * 11 + x * 37))
  f.box(x, 0.396, z, length, 0.424, depth, 0xacaaa0, f.site.stone, 4.4)
  f.box(x, 0.641, z, length - 0.32, 0.13, depth - 0.32, 0x506539, bank.matte)
  b.contact(f.at(x, 0.345, z), length * 1.5, depth * 2.1, f.yaw)
  // A compact solid core keeps the bed shaded in overhead views. Offset
  // leaf clusters soften the silhouette and give the eye-level view depth.
  const bush = bank.form('shrub', () => new T.SphereGeometry(1, 6, 4))
  const leaves = foliage(bank)
  const n = Math.ceil(length / 1.35)
  for (let i = 0; i < n; i++) {
    const u = x + length * ((i + 0.5) / n - 0.5)
    const dz = z + (randomize() - 0.5) * 0.22
    const height = 0.43 + randomize() * 0.26
    const green = [0x77a052, 0x94ac57, 0x85ae68, 0x789757][Math.floor(randomize() * 4)]
    b.shape(
      bush,
      f.at(u, 0.74, dz),
      green,
      bank.grass,
      new T.Euler(0, f.yaw, 0),
      p(1.06, height, depth * 0.44),
    )
    for (const side of [-1, 0, 1]) {
      const col = randomize() > 0.5 ? 0.5 : 0,
        row = randomize() > 0.5 ? 0.5 : 0
      b.panel(
        f.at(u, 0.8 + height * (side === 0 ? 0.55 : 0.18), dz + side * depth * 0.34),
        side === 0 ? depth : 2.5,
        height * 1.61,
        0xe4f4ad,
        leaves,
        f.yaw + (side === 0 ? Math.PI / 2 : 0) + (randomize() - 0.5) * 0.56,
        [col + 0.032, row + 0.196, col + 0.468, row + 0.475],
      )
    }
  }
}

// A marked passenger pick-up lane in front of a terminal facade.
export function dropoff(f: Block, x: number, z: number, width: number, depth: number, crossing: number) {
  const { bank } = f
  f.pad(x, z, width, depth, 0xcdd0d5, 0.261, bank.gravel)
  for (const side of [-1, 1]) {
    f.pad(x, z + side * (depth / 2 - 0.1), width, 0.2, side < 0 ? 0xd54734 : 0xdddad4, 0.287, bank.matte)
  }
  for (let u = x - width / 2 + 3; u <= x + width / 2 - 3; u += 8) {
    if (Math.abs(u - crossing) > 5) f.pad(u, z, 4, 0.165, 0xece8d8, 0.283, bank.matte)
  }
  for (let d = 0.7; d < depth - 0.45; d += 1.06)
    f.pad(crossing, z + d - depth / 2, 4.8, 0.49, 0xe6e3da, 0.292, bank.matte)
  f.pad(crossing - 4.4, z + depth / 4, 0.36, depth / 2 - 0.35, 0xfff8e7, 0.289, bank.matte)
  f.pad(crossing + 4.4, z - depth / 4, 0.36, depth / 2 - 0.35, 0xfff8e7, 0.289, bank.matte)
}

export function trees(f: Block, x: number, z: number, n: number, spacing: number, size = 8, planter = true) {
  const { bank, site } = f,
    r = random(381 + Math.floor(x + z))
  for (let k = 0; k < n; k++) {
    const u = x + (k - (n - 1) / 2) * spacing
    if (!site.canPlant(f.at(u, 0, z), size)) continue
    if (planter) {
      f.box(u, 0.38, z, 3.7, 0.46, 3.7, 0x817f76, bank.matte)
      f.box(u, 0.63, z, 3.43, 0.12, 3.43, 0xa6f28f, bank.grass)
    }
    f.b.contact(f.at(u, planter ? 0.33 : 0.18, z), size * 1.1, size * 1.1)
    tree(site.solid, f.at(u, 0.26, z), size * (0.91 + 0.22 * r()), r, foliage(bank), true)
  }
}
export function palm(f: Block, x: number, z: number, h: number) {
  const { b, bank } = f
  b.contact(f.at(x, 0.333, z), 3.24, 3.24)
  const r = random(Math.round(894 + x * 37 + z * 17))
  b.tube(f.at(x, 0.22, z), f.at(x + 0.25, h, z), 0.235, 0x77614c, bank.plain, 7)
  b.tube(f.at(x + 0.18, h - 1, z), f.at(x + 0.25, h + 0.4, z), 0.36, 0x695936, bank.matte, 6)
  for (let i = 0; i < 16; i++) {
    const angle = i * 2.4
    const len = 1.72 + r() * 2.1
    const fall = 0.9 - i * 0.18 + r() * 0.3
    const leaf = (t: number, side: number) => {
      const w = 0.45 * side * Math.sin(Math.PI * t)
      return f.at(
        x + 0.25 + len * t * Math.cos(angle) - w * Math.sin(angle),
        h + 0.82 * Math.sin(Math.PI * t) + fall * t - 0.23 * Math.abs(side),
        z + len * t * Math.sin(angle) + w * Math.cos(angle),
      )
    }
    const c = [0x607233, 0x7a8d41, 0x587538, 0x485d36][i % 4]
    for (let j = 0; j < 4; j++) {
      const a = j / 4,
        e = a + 0.25
      b.quad(leaf(a, -1), leaf(e, -1), leaf(e, 0), leaf(a, 0), c, bank.matte)
      b.quad(leaf(a, 0), leaf(e, 0), leaf(e, 1), leaf(a, 1), c, bank.matte)
    }
  }
}
export function lamp(f: Block, x: number, z: number, h = 6.5) {
  f.box(x, h * 0.5, z, 0.13, h, 0.13, 0x656463, f.bank.metal)
  f.box(x, h, z, 0.5, 0.16, 1.16, dark, f.bank.metal)
  f.box(x, h - 0.115, z, 0.45, 0.11, 1.1, cream, f.site.glow)
  f.box(x, 0.55, z, 0.29, 0.9, 0.29, dark)
  f.lighting(x, z + 0.65, h * 2.35, h * 2.35)
}

export function clock(f: Block, x: number, y: number, z: number, r = 1.36) {
  const center = f.at(x, y, z)
  f.b.tube(center, f.at(x, y, z + 0.38), r, 0x404340, f.bank.metal, 32)
  f.b.tube(f.at(x, y, z + 0.39), f.at(x, y, z + 0.4), r * 0.92, 0xf9f6e4, f.site.glow, 32)
  for (let i = 0; i < 12; i++) {
    const u = r * Math.cos((i * Math.PI) / 6),
      v = r * Math.sin((i * Math.PI) / 6)
    f.strut(
      f.at(x + u * 0.74, y + v * 0.74, z + 0.445),
      f.at(x + u * 0.88, y + v * 0.88, z + 0.445),
      0.065,
      0.072,
      dark,
    )
  }
  f.strut(f.at(x - 0.38 * r, y + 0.27 * r, z + 0.48), f.at(x, y, z + 0.48), 0.098, 0.104, dark)
  f.strut(f.at(x, y, z + 0.48), f.at(x + 0.61 * r, y + 0.35 * r, z + 0.48), 0.078, 0.083, dark)
}
function directionPost(f: Block, x: number, z: number) {
  const { site, bank, b } = f
  const station = stations[site.id]
  const uv = site.text(
    '高鐵' + station.zh + '站',
    'HSR ' + station.en + ' Station',
    '#344751',
    '#f9f8ef',
    true,
  )
  f.box(x, 2.61, z, 1.02, 4.62, 0.354, 0x34414b, bank.metal)
  f.box(x, 0.44, z, 1.13, 0.22, 0.54, 0x272a2f)
  f.box(x, 4.95, z, 1.07, 0.087, 0.42, silver, bank.metal)
  const at = (dx: number, y: number) => f.at(x + dx, y, z + 0.184)
  b.quad(at(-0.5, 4.9), at(-0.5, 0.9), at(0.5, 0.9), at(0.5, 4.9), 0xffffff, site.signage, uv)
  b.contact(f.at(x, 0.339, z), 2.91, 1.78, f.yaw)
}

export function forecourt(f: Block, w: number, z: number, depth: number, hsr = false) {
  f.pad(0, z + depth / 2, w, depth, 0xb9b8b2, 0.314)
  for (let j = -Math.floor(w / 18); j <= Math.floor(w / 18); j++)
    f.pad(j * 9, z + depth / 2, 0.37, depth, 0x807f7c, 0.329)
  for (let j = 4; j <= depth; j += 8) f.pad(0, z + j, w, 0.43, 0x888681, 0.335)
  for (let u = 0; u < w - 5; u += 14) f.lighting(u - w / 2 + 7, z + 4.42, 25.25, 14.56)
  if (hsr) {
    directionPost(f, -Math.min(18, w * 0.31), z + depth - 3.41)
    // Tactile guidance tiles at the plaza threshold.
    for (const u of [-1, 1]) f.pad(3.7 * u, z + depth / 2, 0.325, depth, 0xdab967, 0.343)
    f.pad(0, z + depth - 2.18, w, 0.35, 0xdab967, 0.349)
  }
  for (const side of [-1, 1]) {
    const x = side * (w / 2 - 3.4)
    for (let v = 6; v < depth - 2; v += 17) lamp(f, x, z + v)
    for (let j = 0; j < Math.floor(depth / 14); j++) {
      const v = z + 8 + j * 14
      f.box(x - side * 2.2, 0.52, v, 0.6, 0.4, 3.7, 0x86725b)
      f.box(x - side * 2.2, 0.78, v, 0.73, 0.12, 4.2, 0xc3a680)
    }
    const far = z + depth - 1.2
    for (let j = 1; j < w / 6; j++) {
      const u = 3 * j * side
      f.box(u, 0.78, far, 0.17, 0.94, 0.17, 0x8b9398, f.bank.metal)
      f.box(u, 1.13, far, 0.18, 0.07, 0.18, 0xe8b655)
    }
  }
}

export function shelter(f: Block, x: number, z: number, w: number, d = 5.5, h = 4.7) {
  const n = Math.max(1, Math.round(w / 8))
  f.box(x, h, z, w, 0.31, d, silver, f.bank.metal)
  f.box(x, h - 0.16, z + d / 2, w, 0.42, 0.24, cream)
  for (let j = 0; j <= n; j++) {
    const u = x - w / 2 + 0.47 + (j * (w - 0.94)) / n
    f.box(u, h / 2, z - d * 0.29, 0.2, h, 0.22, cream)
    f.box(u, h - 0.32, z, 0.17, 0.33, d, cream)
    f.strut(f.at(u, h - 1.98, z - d * 0.29), f.at(u, h - 0.39, z + d * 0.35), 0.12, 0.145)
    if (j < n) f.box(u + w / (2 * n), h - 0.23, z + 0.36, 2.48, 0.12, 0.18, cream, f.site.glow)
  }
}

// A glazed walkway, pivoted along its measured centre line.
export function walkway(
  site: Site,
  ax: number,
  az: number,
  bx: number,
  bz: number,
  h = 6,
  w = 6.8,
  roof: Ink = silver,
) {
  const len = Math.hypot(bx - ax, bz - az)
  const f = site.frame((ax + bx) / 2, (az + bz) / 2, Math.atan2(az - bz, bx - ax) / rad)
  const n = Math.ceil(len / 4.6)
  f.box(0, h - 0.45, 0, len, 0.9, w + 0.36, 0xaaa9a2, site.bank.concrete, 3)
  f.block(0, h, 0, len, 3.96, w, 0xc0e0ec, site.glass, 4, 1.85, roof)
  for (const side of [-1, 1]) {
    const z = side * (w / 2 + 0.07)
    f.box(0, h + 0.33, z, len, 0.68, 0.16, 0xb5b7b4)
    f.box(0, h + 3.68, z, len, 0.23, 0.23, cream)
    for (let j = 0; j < n; j++) {
      const u = len * (j / n - 0.5)
      f.box(u, h + 2, z, 0.2, 4, 0.19, cream)
      f.strut(f.at(u, h + 0.44, z), f.at(u + (0.5 * len) / n, h + 3.67, z), 0.16, 0.2)
      f.strut(f.at(u + (0.5 * len) / n, h + 3.67, z), f.at(u + len / n, h + 0.44, z), 0.16, 0.2)
    }
  }
  for (let x = -len / 2 + 18; x < len / 2 - 3; x += 22)
    f.box(x, h / 2, 0, 1.4, h, 2.4, 0xafaea9, site.bank.concrete, 3)
}

export function visitors(f: Block, z: number, w: number, n: number, offset = 0) {
  const r = random(412 + Math.round(z + offset) * 3 + f.site.id),
    { bank, b } = f
  const detail = f.site.closePeople
  const shirts = [0x283248, 0xf5f1e7, 0xb06241, 0x9dc5cb, 0xd4bd91, 0x8f9c9a, 0x454545, 0x666493, 0xa43544]
  const body = bank.form('passenger', () => new T.SphereGeometry(1, 6, 4))
  const jacket = bank.form('jacket', () => new T.CylinderGeometry(0.99, 0.81, 1, 8))
  const positions: T.Vector2[] = []
  for (let j = 0; j < n; j++) {
    const x = offset + (r() - 0.5) * w,
      v = z + 1.6 + r() * 9
    const position = new T.Vector2(x, v)
    if (positions.some((prev) => prev.distanceToSquared(position) < 0.85)) continue
    positions.push(position)
    const h = 0.89 + r() * 0.18
    const shirt = shirts[Math.floor(r() * shirts.length)]
    const skin = [0xc38c6b, 0xd6a582, 0xe0b18c, 0xad7657][Math.floor(r() * 4)]
    const hair = [0x261e1c, 0x39271f, 0x131622, 0x4d3730][Math.floor(r() * 4)]
    const pants = r() > 0.54 ? 0x2f3240 : 0x525f72
    const longHair = r() < 0.27,
      carry = r(),
      slim = 0.88 + 0.22 * r()
    const step = r() < 0.33 ? 0.034 : 0.075 + r() * 0.166
    // Turn people towards or away from the doors. Keep the joint
    // positions, footing and bags the same across the quality presets.
    const angle = r() * Math.PI * 2,
      rot = new T.Euler(0, f.yaw + angle, 0)
    const c = Math.cos(angle),
      s = Math.sin(angle)
    const place = (u: number, y: number, d: number) =>
      f.at(x + (u * c + d * s) * h, 0.328 + h * y, v + (d * c - u * s) * h)
    const oval = (u: number, y: number, d: number, a: number, k: number, l: number, ink: Ink) =>
      b.shape(body, place(u, y, d), ink, bank.matte, rot, p(a * h, k * h, l * h))
    const box = (u: number, y: number, d: number, a: number, k: number, l: number, ink: Ink) =>
      b.box(place(u, y, d), a * h, k * h, l * h, ink, bank.matte, rot.y)
    b.contact(place(0, 0.023, 0), 1.08, 1.27, rot.y)
    b.shape(jacket, place(0, 1.15, 0.022), shirt, bank.matte, rot, p(0.218 * h * slim, 0.56 * h, 0.147 * h))
    oval(0, 1.39, 0.028, 0.214 * slim, 0.079, 0.142, shirt)
    oval(0, 1.612, 0.053, 0.108, 0.141, 0.118, skin)
    oval(0, 1.684, 0.036, 0.115, 0.093, 0.129, hair)
    if (longHair) oval(0, 1.526, -0.032, 0.13, 0.206, 0.081, hair)
    if (detail) {
      box(0, 1.476, 0.036, 0.117, 0.105, 0.109, skin)
      box(0, 1.57, 0.163, 0.131, 0.076, 0.019, carry < 0.54 ? 0xdee8e8 : skin)
    }
    for (const s of [-1, 1]) {
      const foot = place(s * 0.105, 0.074, s * step)
      const shoulder = place(s * 0.185 * slim, 1.38, 0.019)
      const wrist = place(s * 0.256, 0.88, -s * step * 0.64 + 0.071)
      const hip = place(s * 0.093, 0.916, 0)
      if (detail) {
        const knee = place(s * 0.098, 0.476, s * step * 0.54 + 0.056)
        b.beam(hip, knee, 0.15 * h, 0.155 * h, pants, bank.matte)
        b.beam(knee, foot, 0.121 * h, 0.135 * h, pants, bank.matte)
        const elbow = place(s * 0.246, 1.113, -s * step * 0.37 - 0.028)
        b.beam(shoulder, elbow, 0.108 * h, 0.111 * h, shirt, bank.matte)
        b.beam(elbow, wrist, 0.085 * h, 0.091 * h, shirt, bank.matte)
        box(s * 0.254, 0.828, -s * step * 0.64 + 0.083, 0.065, 0.109, 0.076, skin)
        box(s * 0.042, 1.623, 0.164, 0.022, 0.014, 0.012, 0x3a2723)
      } else {
        b.beam(hip, foot, 0.14 * h, 0.144 * h, pants, bank.matte)
        b.beam(shoulder, wrist, 0.101 * h, 0.103 * h, shirt, bank.matte)
      }
      box(s * 0.105, 0.048, s * step + 0.046, 0.136, 0.091, 0.263, carry < 0.43 ? 0xe1dfd9 : 0x211f23)
    }
    if (carry < 0.36) {
      box(0.379, 0.328, -0.164, 0.279, 0.516, 0.218, carry < 0.19 ? 0x455364 : 0x872f3a)
      b.beam(
        place(0.379, 0.552, -0.164),
        place(0.256, 0.84, -step * 0.64 + 0.071),
        0.026,
        0.028,
        silver,
        bank.matte,
      )
      if (detail) {
        for (const side of [-1, 1]) box(0.379 + side * 0.091, 0.046, -0.16, 0.056, 0.091, 0.073, 0x26282b)
        box(0.38, 0.322, -0.158, 0.291, 0.501, 0.02, dark)
      }
    } else if (carry < 0.69) {
      oval(0, 1.171, -0.141, 0.166, 0.238, 0.104, 0x364051)
      if (detail) for (const side of [-1, 1]) box(side * 0.128, 1.301, 0.13, 0.04, 0.295, 0.029, 0x303942)
    }
  }
}

export function taxis(f: Block, x: number, z: number, n: number) {
  const r = random(n + 443)
  const center = x + 3.075 * (n - 1)
  const width = n * 6.15 + 1.34
  f.pad(center, z, width, 3.31, 0xc6cbd0, 0.352, f.bank.gravel)
  for (let j = 0; j <= n; j++) f.pad(x + 6.15 * (j - 0.5), z, 0.114, 2.87, 0xffeda3, 0.369, f.bank.matte)
  f.pad(center, z - 1.51, width, 0.156, 0xf4bb3b, 0.368, f.bank.matte)
  for (let j = 0; j < n; j += 2) f.lighting(x + j * 6.15, z + 1.51, 14, 9, 0.38)
  for (let j = 0; j < n; j++) {
    const at = f.at(x + j * 6.15, 0.355, z + (r() - 0.5) * 0.226)
    vehicle(f.b, at, f.yaw + Math.PI / 2, r, 'taxi')
  }
}
export function bus(f: Block, x: number, z: number, color: Ink) {
  const { bank, b } = f
  b.contact(f.at(x, 0.334, z), 16.68, 4.71, f.yaw)
  f.box(x, 1.99, z, 11.71, 2.86, 2.51, cream)
  f.box(x, 2.47, z, 11.79, 1.32, 2.56, 0x35495b, bank.glass)
  f.box(x, 1.05, z, 11.78, 0.78, 2.56, color)
  f.box(x, 3.58, z, 6.54, 0.31, 1.81, silver)
  f.box(x, 3.38, z, 11.82, 0.13, 2.58, color)
  for (const j of [1.33, 4.8]) {
    f.box(x + j, 1.86, z + 1.304, 1.2, 2.69, 0.056, dark)
    for (const s of [-1, 1]) f.box(x + j + 0.278 * s, 1.97, z + 1.34, 0.49, 1.92, 0.04, 0x688184, bank.glass)
  }
  f.box(x + 5.91, 2.87, z, 0.052, 0.33, 2.42, 0x171c24)
  for (const side of [-1, 1]) {
    f.box(x + 5.94, 1.1, z + 0.95 * side, 0.066, 0.21, 0.45, cream, bank.whiteLight)
    f.box(x - 5.91, 1.4, z + 1.1 * side, 0.058, 0.59, 0.248, 0xdc3529)
    f.box(x + 5.65, 2.48, z + 1.46 * side, 0.146, 0.46, 0.18, dark)
    f.box(x + 5.68, 2.74, z + 1.35 * side, 0.09, 0.111, 0.396, dark)
    for (let j = -5; j < 6; j++) f.box(x + j, 2.47, z + side * 1.29, 0.083, 1.36, 0.063, dark)
    for (const j of [-3.62, 3.65]) {
      b.tube(
        f.at(x + j, 0.78, z + 0.95 * side),
        f.at(x + j, 0.78, z + 1.34 * side),
        0.57,
        0x212529,
        bank.rubber,
        12,
      )
      b.tube(
        f.at(x + j, 0.78, z + 1.34 * side),
        f.at(x + j, 0.78, z + 1.38 * side),
        0.31,
        silver,
        bank.metal,
        10,
      )
    }
  }
}

export function hsrSign(f: Block, x: number, y: number, z: number, w: number) {
  const { zh: name, en } = stations[f.site.id]
  f.box(x, y, z, w, w * 0.189, 0.19, 0x25323c, f.bank.metal)
  f.box(x, y - w * 0.089, z + 0.11, w, 0.145, 0.1, 0xf67522)
  f.sign(
    x,
    y,
    z + 0.13,
    w * 0.82,
    w * 0.17,
    '高 鐵 ' + name.split('').join(' ') + ' 站',
    'HSR ' + en.toUpperCase() + ' STATION',
  )
}

export function atrium(
  f: Block,
  z: number,
  w: number,
  y: number,
  h: number,
  cols: number,
  ink: Ink = 0xd9e5ea,
) {
  f.b.panel(f.at(0, y + h / 2, z), w, h, ink, f.site.lobby, f.yaw, [0, 0, cols / 12, 1])
  for (let j = 0; j <= cols; j++) {
    const u = w * (j / cols - 0.5)
    f.box(u, y + h / 2, z + 0.08, j % 4 === 0 ? 0.235 : 0.103, h, 0.24, 0x969fa3, f.bank.metal)
  }
  for (let v = y + 3.8; v < y + h; v += 3.8) f.box(0, v, z + 0.15, w, 0.116, 0.25, 0xb5b8b5, f.bank.metal)
}

export function viaductHall(site: Site, z: number, length: number, width: number) {
  // The platform slab begins at 12.31 m above the plaza. Never put
  // upper-storey partitions in a train's swept volume.
  const f = site.frame(0, z)
  f.block(0, 0, 0, width, 12.14, length, 0xced6d6, site.glass)
  f.box(0, 5.1, 0, width + 0.81, 0.98, length + 0.88, 0xafb2ad)
  f.box(0, 11.4, 0, width + 0.81, 1.19, length + 0.86, 0xb3b8b6)
  for (const side of [-1, 1]) {
    for (let u = -length / 2 + 2; u < length / 2; u += 9.6)
      f.box((side * width) / 2, 6, u, 1.37, 12, 1.25, 0xd1d0cb, site.bank.concrete, 2.9)
  }
}
