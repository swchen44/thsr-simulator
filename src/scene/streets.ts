import type * as T from 'three'
import { sectionAt } from '../rail.ts'
import { stationNear } from '../layout.ts'
import { chunkSize } from './infrastructure.ts'
import { Batch, random, V, type P } from './kit.ts'
import type { Alignment } from './alignment.ts'

export type Plot = { m: number; x: number; width: number; depth: number; levels: number; yaw: number }
const paints = [0xd6e0e1, 0x334361, 0x555857, 0x6b2525, 0xe0e1de, 0x22282b, 0xf2f2f2, 0xf0ad31]
function vehicle(b: Batch, p: P, yaw: number, r: () => number) {
  const { metal, matte, glass, rubber } = b.bank
  const color = paints[Math.floor(r() * paints.length)]
  const along = new V(Math.sin(yaw), 0, Math.cos(yaw))
  const off = new V(Math.cos(yaw), 0, -Math.sin(yaw))
  function at(x: number, y: number, z: number) {
    const v = p.clone().addScaledVector(along, z).addScaledVector(off, x)
    v.y += y
    return v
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

function section(
  b: Batch,
  a: P,
  z: P,
  width: number,
  kind: number,
  r: () => number,
  close: boolean,
  water: T.Material,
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
  if (width >= 8) strip(0, 0.146, 0.27, 0xffcd56, matte)
  else if (close && len > 9) {
    const u = a.clone().lerp(z, 0.23),
      v = a.clone().lerp(z, 0.57)
    b.beam(at(u, 0, 0.265), at(v, 0, 0.265), 0.147, 0.023, 0xe4e1d1, matte)
  }
  for (const side of [-1, 1]) {
    const margin = width * 0.5 * side
    strip(margin - 0.31 * side, 0.11, 0.27, 0xe8e8e3, matte)
    strip(margin + 0.42 * side, 0.84, 0.29, 0xa2a19c, matte)
    if (kind === 2 && close) b.beam(at(a, margin, 0.7), at(z, margin, 0.7), 0.29, 0.84, 0xa7a6a3, matte)
  }
  if (!close || len < 9) return
  if (len > 15 && r() < 0.38) {
    const side = r() < 0.5 ? -1 : 1
    const center = at(a.clone().lerp(z, 0.2 + r() * 0.6), width * 0.229 * side, 0.25)
    vehicle(b, center, Math.atan2(z.x - a.x, z.z - a.z) + (side < 0 ? Math.PI : 0), r)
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
          if (!covered(edges[0]) && !covered(edges[2]) && !covered(edges[4])) {
            b.quad(a, c, d, d, 0x385c5a, water)
            riverbed(edges)
          }
        }
      } else if (kind === 4) {
        const m = start + data[i + 1],
          x = data[i + 2]
        if (!covered(m) && !(stationNear(m).d < 350 && Math.abs(x) < 50)) {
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
          if (covered(m) || covered(n)) continue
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
