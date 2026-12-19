import type * as T from 'three'
import { sectionAt } from '../rail.ts'
import { stationNear } from '../layout.ts'
import { chunkSize } from './infrastructure.ts'
import { Batch, random, V, type P } from './kit.ts'
import type { Alignment } from './alignment.ts'

export type Plot = { m: number; x: number; width: number; depth: number; levels: number; yaw: number }
const paints = [0xd6e0e1, 0x334361, 0x555857, 0x6b2525, 0xe0e1de, 0x22282b, 0xf2f2f2, 0xf0ad31]
export function vehicle(
  b: Batch,
  p: P,
  yaw: number,
  r: () => number,
  detail: 'street' | 'taxi' | 'far' = 'far',
) {
  const { metal, matte, glass, rubber } = b.bank
  const color = detail === 'taxi' ? 0xf5b123 : paints[Math.floor(r() * (paints.length - 1))]
  const along = new V(Math.sin(yaw), 0, Math.cos(yaw))
  const off = new V(Math.cos(yaw), 0, -Math.sin(yaw))
  function at(x: number, y: number, z: number) {
    const v = p.clone().addScaledVector(along, z).addScaledVector(off, x)
    v.y += y
    return v
  }
  if (detail !== 'far') {
    // Loft a separate lower body, greenhouse and roof. A few sloping
    // panels read better than square windows even from across a plaza.
    const body = b.bank.pbr('auto-paint', { metalness: 0.21, roughness: 0.23 })
    const belt = (y: number, w: number, back: number, front: number, corner: number) => [
      at(-w + corner, y, front),
      at(w - corner, y, front),
      at(w, y, front - corner),
      at(w, y, back + corner),
      at(w - corner, y, back),
      at(-w + corner, y, back),
      at(-w, y, back + corner),
      at(-w, y, front - corner),
    ]
    const wrap = (base: P[], top: P[], ink: number, mat: T.Material) => {
      for (let i = 0; i < 8; i++) {
        const j = (i + 1) % 8
        b.quad(base[i], base[j], top[j], top[i], ink, mat, undefined, 0.78)
      }
    }
    const foot = belt(0.19, 0.835, -2.14, 2.14, 0.17)
    const shoulder = belt(0.56, 0.897, -2.22, 2.25, 0.135)
    const hood = belt(0.84, 0.863, -2.15, 2.12, 0.19)
    const sill = belt(0.904, 0.83, -1.76, 1.33, 0.1)
    const roof = belt(1.418, 0.72, -1.158, 0.626, 0.154)
    const crown = belt(1.472, 0.653, -1.11, 0.58, 0.18)
    wrap(foot, shoulder, color, body)
    wrap(shoulder, hood, color, body)
    wrap(hood, sill, color, body)
    wrap(sill, roof, 0x283847, glass)
    wrap(roof, crown, color, body)
    for (let i = 1; i < 7; i++) b.triangle(crown[0], crown[i], crown[i + 1], color, body)
    b.contact(p, 3.32, 6.82, yaw)
    for (const s of [-1, 1]) {
      const k = s === 1 ? 2 : 7,
        j = s === 1 ? 3 : 6
      b.beam(sill[k], roof[k], 0.055, 0.063, color, body)
      b.beam(sill[j], roof[j], 0.152, 0.106, color, body)
      b.beam(at(s * 0.84, 0.895, -0.17), at(s * 0.72, 1.424, -0.225), 0.085, 0.064, 0x24272a, rubber)
      b.box(at(s * 0.924, 0.931, 0.923), 0.216, 0.112, 0.151, color, body, yaw)
      for (const t of [-1, 1]) {
        const z = t * 1.419
        b.tube(at(s * 0.79, 0.317, z), at(s * 0.929, 0.317, z), 0.317, 0x202023, rubber, 10)
        b.tube(at(s * 0.93, 0.317, z), at(s * 0.945, 0.317, z), 0.191, 0xbababa, metal, 8)
        b.box(at(s * 0.88, 0.773, t * 0.49 - 0.27), 0.025, 0.039, 0.175, 0x898e8f, metal, yaw)
      }
      b.box(at(s * 0.599, 0.686, 2.214), 0.353, 0.147, 0.06, 0xfff1d6, b.bank.whiteLight, yaw)
      b.box(at(s * 0.599, 0.711, -2.19), 0.379, 0.142, 0.06, 0xcc2a21, body, yaw)
      b.box(at(0, 0.459, s * 2.214), 0.391, 0.155, 0.041, 0xe5e4d8, matte, yaw)
      if (detail === 'taxi') b.box(at(s * 0.897, 0.614, 0), 0.015, 0.094, 2.08, 0x343841, matte, yaw)
    }
    b.box(at(0, 0.67, 2.207), 0.77, 0.175, 0.089, 0x21272b, rubber, yaw)
    if (detail === 'taxi') b.box(at(0, 1.551, -0.15), 0.692, 0.186, 0.29, 0xffebbe, b.bank.whiteLight, yaw)
    return
  }
  b.box(at(0, 0.59, 0), 1.85, 0.63, 4.31, color, matte, yaw)
  b.box(at(0, 1.09, -0.12), 1.71, 0.55, 2.69, 0x354751, glass, yaw)
  b.box(at(0, 1.4, -0.12), 1.76, 0.089, 2.74, color, metal, yaw)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) b.box(at(0.884 * s, 0.31, t * 1.37), 0.144, 0.54, 0.63, 0x18181a, rubber, yaw)
    b.box(at(0.69 * s, 0.77, 2.17), 0.36, 0.16, 0.046, 0xfff8e4, b.bank.whiteLight, yaw)
    b.box(at(0.64 * s, 0.77, -2.17), 0.36, 0.16, 0.046, 0xd82d19, matte, yaw)
  }
}

export function section(
  b: Batch,
  a: P,
  z: P,
  width: number,
  kind: number,
  r: () => number,
  close: boolean,
  water: T.Material,
  detailed = false,
) {
  const len = a.distanceTo(z)
  if (len < 0.2) return
  const extension = z
    .clone()
    .sub(a)
    .setLength(Math.min(0.85, len * 0.09))
  a.sub(extension)
  z.add(extension)
  const offset = new V(z.z - a.z, 0, a.x - z.x).normalize()
  const at = (p: P, x: number, y: number) => {
    const v = p.clone().addScaledVector(offset, x)
    v.y += y
    return v
  }
  const strip = (x: number, w: number, lift: number, ink: number, mat: T.Material) => {
    b.quad(
      at(a, x - w / 2, lift),
      at(a, x + w / 2, lift),
      at(z, x + w / 2, lift),
      at(z, x - w / 2, lift),
      ink,
      mat,
      [0, 0, w * 0.4, len * 0.4],
    )
  }
  if (kind === 3) {
    strip(0, width, 0.15, 0x4f7777, water)
    for (const side of [-1, 1]) strip(width * 0.5 * side, 0.53, 0.19, 0x787e6b, b.bank.matte)
    return
  }
  const { matte, gravel, metal } = b.bank
  if (kind === 2) {
    a.y += 0.62
    z.y += 0.62
    b.beam(a, z, width + 0.37, 0.47, 0x9a9b96, matte, 3)
  }
  strip(0, width, 0.24, 0xa9acb1, gravel)
  if (detailed && width >= 10) {
    for (const s of [-1, 1]) {
      strip(s * 0.14, 0.102, 0.275, 0xffc654, matte)
      if (width >= 13)
        for (let d = 4; d < len - 6; d += 9) {
          const start = a.clone().lerp(z, d / len),
            end = a.clone().lerp(z, (d + 3.9) / len)
          const x = width * s * 0.25
          b.quad(
            at(start, x - 0.069, 0.272),
            at(start, x + 0.069, 0.272),
            at(end, x + 0.069, 0.272),
            at(end, x - 0.069, 0.272),
            0xf1ecda,
            matte,
          )
        }
    }
  } else if (width >= 8) strip(0, 0.146, 0.27, 0xffcd56, matte)
  else if (close && len > 9) {
    const u = a.clone().lerp(z, 0.23),
      v = a.clone().lerp(z, 0.57)
    b.beam(at(u, 0, 0.265), at(v, 0, 0.265), 0.147, 0.023, 0xe4e1d1, matte)
  }
  for (const side of [-1, 1]) {
    const margin = width * 0.5 * side
    strip(margin - 0.31 * side, 0.11, 0.27, 0xe8e8e3, matte)
    strip(margin + 0.42 * side, 0.84, 0.29, 0xa2a19c, matte)
    if (detailed && kind === 1 && width >= 6) strip(margin + 0.08 * side, 0.158, 0.31, 0xc83a2b, matte)
    if (kind === 2 && close) b.beam(at(a, margin, 0.7), at(z, margin, 0.7), 0.29, 0.84, 0xa7a6a3, matte)
  }
  if (!close || len < 9) return
  if (len > 15 && r() < 0.38) {
    const side = r() < 0.5 ? -1 : 1
    const center = at(a.clone().lerp(z, 0.2 + r() * 0.6), width * 0.229 * side, 0.25)
    vehicle(
      b,
      center,
      Math.atan2(z.x - a.x, z.z - a.z) + (side < 0 ? Math.PI : 0),
      r,
      detailed ? 'street' : 'far',
    )
  }
  if (width >= 8 && len > 18) {
    const x = width * 0.5 + 0.66
    const foot = at(a, x, 0.1),
      arm = at(a, x, 6.94),
      top = at(a, x - 1.87, 7.39)
    b.beam(foot, arm, 0.13, 0.13, 0x737570, metal)
    b.beam(arm, top, 0.09, 0.096, 0x8d8e89, metal)
    b.beam(top, at(a, x - 2.77, 7.42), 0.32, 0.14, 0xfff0c8, b.bank.whiteLight)
  }
}

// Streets are indexed in 200 m tiles. Reserve occupied cells before filling
// gaps in the mapped building footprints with procedurally placed housing.
export function streets(track: Alignment, b: Batch, start: number, water: T.Material) {
  const { index, features: data } = track
  const tile = start / chunkSize
  const plots: Plot[] = []
  const used = new Set<number>()
  const wet = new Set<number>()
  const key = (m: number, x: number) => Math.round((m - start) / 10) * 1000 + Math.round(x / 10)
  const reserve = (m: number, x: number, radius: number) => {
    for (let u = -radius; u <= radius; u++)
      for (let v = -radius; v <= radius; v++) used.add(key(m + 10 * u, x + 10 * v))
  }
  function riverbed([a, x, c, y, d, z]: number[]) {
    // Reserve the water surface in plan view, including the middle of a wide
    // river where the nearest surveyed bank may be hundreds of metres away.
    const det = (c - a) * (z - x) - (d - a) * (y - x)
    if (det === 0) return
    for (let m = Math.floor(Math.min(a, c, d) / 10) * 10; m <= Math.max(a, c, d); m += 10) {
      for (let v = Math.floor(Math.min(x, y, z) / 10) * 10; v <= Math.max(x, y, z); v += 10) {
        const u = ((m - a) * (z - x) - (d - a) * (v - x)) / det
        const w = ((c - a) * (v - x) - (m - a) * (y - x)) / det
        if (u < 0 || w < 0 || u + w > 1) continue
        for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) wet.add(key(m + 10 * i, v + 10 * j))
      }
    }
  }
  const r = random(918 + start)
  const at = (m: number, x: number) => {
    const f = track.frame(m),
      p = f.at(x)
    p.y = track.surface(m, x)
    return p
  }
  const covered = (m: number) => sectionAt(m)[2] === 'tunnel'
  const district = (m: number, x: number) => {
    const { d, info } = stationNear(m)
    return !info.underground && d < 800 && Math.abs(x) < 800
  }
  if (tile >= 0 && tile + 1 < index.length) {
    const end = index[tile + 1]
    for (let i = index[tile]; i < end;) {
      const count = data[i++],
        next = i + count
      const kind = data[i]
      if (kind === 5) {
        for (let j = i + 2; j + 5 < next; j += 6) {
          const triangle: P[] = []
          const edges: number[] = []
          for (let u = 0; u < 6; u += 2) {
            const m = start + data[j + u],
              x = data[j + u + 1]
            const p = at(m, x)
            p.y += 0.215
            triangle.push(p)
            edges.push(m, x)
            if (Math.abs(x) < 400) reserve(m, x, 1)
          }
          const [a, c, d] = triangle
          if (
            !district(edges[0], edges[1]) &&
            !covered(edges[0]) &&
            !covered(edges[2]) &&
            !covered(edges[4])
          ) {
            b.quad(a, c, d, d, 0x385c5a, water)
            riverbed(edges)
          }
        }
      } else if (kind === 4) {
        const m = start + data[i + 1],
          x = data[i + 2]
        if (!covered(m) && !district(m, x) && !(stationNear(m).d < 350 && Math.abs(x) < 50)) {
          const width = data[i + 3],
            depth = data[i + 4]
          plots.push({ m, x, width, depth, yaw: (data[i + 5] * Math.PI) / 180, levels: data[i + 6] })
          reserve(m, x, Math.ceil(Math.max(width, depth) / 20))
        }
      } else {
        const width = kind === 3 ? Math.min(11, data[i + 1]) : data[i + 1]
        for (let j = i + 2; j + 3 < next; j += 2) {
          const m = start + data[j],
            x = data[j + 1],
            n = start + data[j + 2],
            y = data[j + 3]
          if (covered(m) || covered(n) || district((m + n) / 2, (x + y) / 2)) continue
          const a = at(m, x),
            z = at(n, y)
          if (Math.abs(a.y - z.y) > 6) continue
          const near = Math.abs(x) < 255
          if (near || width >= 8 || kind === 3) section(b, a, z, width, kind, r, near, water)
          else b.beam(a, z, width, 0.37, 0x707573, b.bank.matte)
          for (let t = 0; t <= 1; t += 0.333) reserve(m + (n - m) * t, x + (y - x) * t, near ? 1 : 0)
        }
      }
      i = next
    }
  }
  return {
    plots: plots.filter((p) => !wet.has(key(p.m, p.x))),
    occupied: (m: number, x: number) => used.has(key(m, x)) || wet.has(key(m, x)),
  }
}
