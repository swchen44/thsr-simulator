import * as T from 'three'
import { Batch, random, type Ink } from '../kit.ts'
import { foliage, litFacade, tree } from '../landscape.ts'
import { section, vehicle } from '../streets.ts'
import { p, Site, contains } from './kit.ts'
import { districtGround } from './cover.ts'

export interface Blocks {
  buildings: number[][]
  roads: number[][]
  rails: number[][]
  areas: number[][]
}

const wallTints = [0xede5d8, 0xe9dbbb, 0xf1f3f2, 0xd2dcde, 0xcdaf90, 0xe0e3e4, 0xb5b5b3, 0xf3eee5]
const roofs = [0x7c898b, 0x898e8d, 0x9ca4a8, 0x8b969c, 0x7f7e76, 0x718582, 0x7b8d90]
const points = (values: number[], first: number) => {
  const xy: T.Vector2[] = []
  for (let i = first; i < values.length; i += 2) {
    const q = new T.Vector2(values[i] * 0.5, values[i + 1] * 0.5)
    if (!xy.at(-1)?.equals(q)) xy.push(q)
  }
  return xy
}
function fill(b: Batch, xy: T.Vector2[], y: number, color: Ink, mat: T.Material, tile = 6) {
  if (xy.length < 3) return
  const faces = T.ShapeUtils.triangulateShape(xy, [])
  const v = xy.map((q) => p(q.x, y, q.y))
  for (const [a, c, d] of faces) b.triangle(v[d], v[c], v[a], color, mat, tile)
}

function building(site: Site, entry: number[], residential: T.Material, reduced: boolean) {
  const { solid: b, bank } = site
  const [kind, height, seed] = entry,
    h = height / 10
  const xy = points(entry, 3)
  if (xy.length < 3) return
  const { x, y: z } = new T.Box2().setFromPoints(xy).getCenter(new T.Vector2())
  const near = x * x + z * z < (reduced ? 175 : 280) ** 2
  if (reduced && h < 10 && x * x + z * z > 540 ** 2) return
  // Low buildings in the forecourt are access pavilions. The neighbouring
  // multi-storey car parks have open sides with concrete parapets.
  const garage = kind === 4,
    pavilion = kind === 5
  if (garage || pavilion) {
    const levels = garage ? Math.max(1, Math.round(h / 3.5)) : 1
    for (let j = 0; j < xy.length; j++) {
      const a = xy[j],
        end = xy[(j + 1) % xy.length],
        length = a.distanceTo(end)
      const at = (t: number, y: number) => p(a.x + t * (end.x - a.x), y, a.y + t * (end.y - a.y))
      b.quad(
        at(0, 0),
        at(1, 0),
        at(1, h),
        at(0, h),
        garage ? 0x2f343b : 0x829aa6,
        garage ? bank.matte : site.glass,
        [0, 0, Math.max(0.25, length / 18), 0.5],
        0.48,
      )
      if (length < 0.55) continue
      for (let k = 0; k < levels; k++) {
        const y = (k * h) / levels + 0.42
        b.beam(at(0, y), at(1, y), 0.42, 0.84, 0xd0cebf, site.stone, 4)
        if (garage)
          b.beam(at(0, y + 0.61), at(1, y + 0.61), 0.35, 0.29, k % 2 ? 0x397c88 : 0x829ea8, bank.matte)
      }
      const cols = Math.ceil(length / (garage ? 8 : 2.16))
      for (let t = 0; t < cols; t++) {
        const w = garage ? 0.67 : 0.21
        b.beam(at(t / cols, 0), at(t / cols, h), w, w, 0xb8bcb8, bank.matte)
      }
      b.beam(at(0, h), at(1, h), garage ? 0.79 : 1.84, 0.54, garage ? 0xbfc0bb : 0xa8a297, site.stone, 4)
      if (pavilion) b.beam(at(0, h - 0.31), at(1, h - 0.31), 0.98, 0.146, 0x638896, bank.metal)
    }
    fill(b, xy, h, garage ? 0xd0d1d2 : 0x83949a, garage ? bank.gravel : site.roofing)
    if (garage && near) {
      const bounds = new T.Box2().setFromPoints(xy)
      const r = random(seed)
      for (let x = bounds.min.x + 4; x < bounds.max.x - 4; x += 3.2) {
        for (let z = bounds.min.y + 4; z < bounds.max.y - 4; z += 15.2) {
          if (!contains(xy, x, z - 3) || !contains(xy, x, z + 3)) continue
          b.quad(
            p(x, h + 0.052, z + 2.6),
            p(x + 0.12, h + 0.052, z + 2.6),
            p(x + 0.12, h + 0.052, z - 2.6),
            p(x, h + 0.052, z - 2.6),
            0xd8d8d1,
            bank.matte,
          )
          if (r() > (reduced ? 0.085 : 0.17)) continue
          const ink = [0xd8dadd, 0xa7aeae, 0xd5c6b3, 0x424547, 0x484e5b][Math.floor(r() * 5)]
          b.box(p(x + 1.56, h + 0.53, z), 1.86, 0.86, 4.42, ink, bank.matte)
          b.box(p(x + 1.56, h + 1.11, z), 1.61, 0.54, 2.34, 0x363d42, bank.matte)
          b.box(p(x + 1.56, h + 1.42, z), 1.63, 0.11, 2.38, ink, bank.matte)
        }
      }
    }
    return
  }
  const factory = kind === 2
  const glass = kind === 1 || kind === 3 || h > 62
  const mat = factory ? bank.matte : glass ? site.windows : residential
  const tint = wallTints[seed % wallTints.length]
  const v = Math.max(1, Math.round(h / (glass ? 3.9 : 3.32))) / 6
  if (!T.ShapeUtils.isClockWise(xy)) xy.reverse()
  for (let j = 0; j < xy.length; j++) {
    const a = xy[j],
      d = xy[(j + 1) % xy.length]
    const len = a.distanceTo(d)
    const left = p(a.x, 0, a.y),
      right = p(d.x, 0, d.y)
    const top = p(a.x, h, a.y),
      end = p(d.x, h, d.y)
    const u = Math.max(1, Math.round(len / (glass ? 3.4 : 3.8))) / 6
    b.quad(left, right, end, top, tint, mat, [0, 0, u, v], 0.44)
    if (near && len > 3) {
      b.beam(top, end, 0.34, 0.48, 0xbab8b0, bank.matte)
      if (h > 14 && len > 8 && !factory) {
        const unit = right.clone().sub(left).normalize()
        const lower = left.clone().addScaledVector(unit, 0.8),
          last = right.clone().addScaledVector(unit, -0.8)
        lower.y = last.y = 3.37
        b.beam(lower, last, 1.64, 0.25, seed % 3 === 0 ? 0x526463 : 0xc6aaa0, bank.matte)
      }
    }
  }
  fill(b, xy, h, factory ? 0x658fb3 : roofs[seed % roofs.length], near ? site.roofing : bank.matte, 13)
  if (near && h > 6 && contains(xy, x, z)) {
    const r = random(seed)
    b.box(p(x, h + 0.96, z), 4.4, 2, 3.85, tint, bank.matte)
    if (seed % 3 === 0) b.tube(p(x, h + 2, z), p(x, h + 3.65, z), 0.69, 0xd2d4d2, bank.metal, 8)
    else if (!reduced) b.box(p(x + r(), h + 2.35, z), 1.86, 0.66, 1.8, 0x657370, bank.matte)
  }
}

function openSpaces(site: Site, areas: number[][], r: () => number, reduced: boolean, water: T.Material) {
  const { deck: b, bank } = site
  const mat = foliage(bank)
  let cars = 0
  for (const a of areas) {
    const kind = a[0],
      poly = points(a, 1)
    const bounds = new T.Box2().setFromPoints(poly)
    const { x, y: z } = bounds.getCenter(new T.Vector2())
    const [w, d] = bounds.getSize(new T.Vector2()).toArray()
    const close = x * x + z * z < 410 ** 2
    const y = kind * 0.018 + 0.035 + r() * 0.012
    const tint = [0, 0x607e45, 0x426e6d, 0xe1e6ea, 0x749452, 0xb5b2aa][kind]
    fill(
      b,
      poly,
      y,
      tint,
      [bank.matte, site.lawn, water, bank.gravel, site.lawn, site.stone][kind],
      kind === 5 ? 6 : 10,
    )
    if (kind === 1) {
      for (let j = 0; j < Math.min(close ? 118 : 50, (w * d) / (close ? 115 : 270)); j++) {
        const tx = x + (r() - 0.5) * w,
          tz = z + (r() - 0.5) * d
        const pos = p(tx, 0, tz),
          size = 4.2 + 7 * r()
        if (site.canPlant(pos, size) && contains(poly, tx, tz)) {
          tree(b, pos, size, r, mat)
          if (close) b.contact(p(tx, y, tz), size * 0.95, size * 0.95)
        }
      }
    }
    if (kind === 3 && close && w > 7 && d > 7) {
      for (let tx = x - w / 2 + 2; tx < x + w / 2; tx += 2.78) {
        for (let tz = z - d / 2 + 4; tz < z + d / 2; tz += 13.5) {
          if (!contains(poly, tx, tz) || !contains(poly, tx, tz + 2.6) || !contains(poly, tx, tz - 2.6))
            continue
          if (site.wet(tx, tz) || site.wet(tx, tz + 2.6) || site.wet(tx, tz - 2.6)) continue
          const line = tx - 1.34
          b.quad(
            p(line, y + 0.022, tz + 2.55),
            p(line + 0.11, y + 0.022, tz + 2.55),
            p(line + 0.11, y + 0.022, tz - 2.55),
            p(line, y + 0.022, tz - 2.55),
            0xe3dfc2,
            bank.matte,
          )
          if (r() < 0.52 || cars >= (reduced ? 90 : 205)) continue
          cars++
          if (x * x + z * z < 180 ** 2 && !reduced)
            vehicle(b, p(tx, y, tz), 0, r, tx * tx + tz * tz < 105 ** 2 ? 'street' : 'far')
          else {
            const body = [0xd9d9d9, 0x30383f, 0x737e83, 0x756653, 0x9e3934, 0xe0e0dc, 0x283248][
              Math.floor(7 * r())
            ]
            b.box(p(tx, y + 0.55, tz), 1.84, 0.98, 4.31, body, bank.matte)
            b.box(p(tx, y + 1.22, tz), 1.63, 0.48, 2.67, 0x36424a, bank.matte)
            b.box(p(tx, y + 1.51, tz), 1.64, 0.11, 2.37, body, bank.matte)
          }
        }
      }
    }
  }
}

function connections(site: Site, rails: number[][]) {
  const { solid: b, bank } = site
  for (const record of rails) {
    const [kind, lift] = record
    const overhead = kind === 0 || (kind === 1 && site.id === 3)
    const gauge = [1.067, 1.435, 0.762][kind],
      w = kind === 2 ? 2.2 : 4.2
    const a = points(record, 2)
    let until = 0
    for (let j = 1; j < a.length; j++) {
      const start = a[j - 1],
        end = a[j]
      const len = start.distanceTo(end)
      const dir = end.clone().sub(start).normalize()
      const at = (z: number, x: number, h: number) =>
        p(start.x + z * dir.x + x * dir.y, lift + h, start.y + z * dir.y - x * dir.x)
      b.beam(at(0, 0, 0.23), at(len, 0, 0.23), w, 0.24, 0x73736d, bank.gravel, 3)
      if (lift) {
        b.beam(at(0, 0, -0.49), at(len, 0, -0.49), w + 0.45, 1.22, 0xbcbcb3, bank.concrete, 3.5)
        for (const side of [-1, 1])
          b.beam(at(0, side * w * 0.5, 0.64), at(len, side * w * 0.5, 0.64), 0.21, 0.86, 0xcac8bd, bank.matte)
      }
      for (const side of [-1, 1])
        b.beam(
          at(0, side * gauge * 0.5, 0.415),
          at(len, side * gauge * 0.5, 0.415),
          0.123,
          0.16,
          0x787373,
          bank.metal,
        )
      for (; until < len; until += 31) {
        if (lift) b.beam(at(until, 0, -lift), at(until, 0, -0.68), 1.72, 1.9, 0xb5b9b4, bank.concrete, 3)
        if (overhead) {
          b.beam(at(until, 1.89, 0.35), at(until, 1.89, 6.23), 0.15, 0.17, 0x777879, bank.metal)
          b.beam(at(until, 1.89, 6.07), at(until, -0.28, 6.07), 0.11, 0.12, 0x808280, bank.metal)
        }
      }
      until -= len
      if (overhead) b.beam(at(0, 0, 5.92), at(len, 0, 5.92), 0.043, 0.043, 0x404341, bank.matte)
    }
  }
}

export function streetscape(
  site: Site,
  data: Blocks,
  cover: Uint8Array,
  reduced: boolean,
  overview: boolean,
) {
  const r = random(81 + site.id * 7),
    { bank, deck } = site
  site.water = data.areas.filter((a) => a[0] === 2).map((a) => points(a, 1))
  districtGround(site, cover, overview, reduced)
  const water = bank.pbr('water', { metalness: 0.21, roughness: 0.39 })
  const leaves = foliage(bank)
  openSpaces(site, data.areas, r, reduced, water)
  for (const road of data.roads) {
    const width = Math.abs(road[0]) / 2
    // The road layer tag supplies ordering only. Zuoying has track at
    // plaza +2.8 m. Raise the bridges over its approach and span the
    // entire railway without dropping a pier at every OSM shape point.
    const lift = road[1] + (road[1] && site.id === 11 ? 4 : 0)
    const xy = points(road, 2)
    for (let j = 1; j < xy.length; j++) {
      const a = p(xy[j - 1].x, lift, xy[j - 1].y),
        b = p(xy[j].x, lift, xy[j].y)
      const near = Math.min(a.length(), b.length()) < (reduced ? 210 : 338)
      const len = a.distanceTo(b)
      // Negative widths mark non-motorised paths, even on broad plazas.
      if (road[0] < 0 || width < 3) {
        if (near && len > 0.8) deck.beam(a.setY(0.15), b.setY(0.15), width, 0.046, 0xb6b3a6, bank.matte)
        continue
      }
      if (len < 0.1) continue
      if (lift && (site.id < 4 || Math.abs(a.x) > 27))
        deck.beam(a.clone().setY(0.1), a.clone().setY(lift + 0.4), 2.36, 2.29, 0xb5b4b1, bank.matte)
      if (near || lift)
        section(
          deck,
          a,
          b,
          width,
          lift ? 2 : 1,
          r,
          near,
          water,
          Math.min(a.length(), b.length()) < (reduced ? 96 : 145),
        )
      else deck.beam(a.setY(0.15), b.setY(0.15), width, 0.13, 0x5f6466, bank.matte)
      if (!lift && width >= 8 && len > 14) {
        const offset = p(b.z - a.z, 0, a.x - b.x).setLength(width * 0.5 + 2)
        for (let d = 8; d < len - 4; d += near ? 14 : 27) {
          const pos = a
            .clone()
            .lerp(b, d / len)
            .addScaledVector(offset, r() > 0.5 ? 1 : -1)
          if (Math.abs(pos.x) < 30 && Math.abs(pos.z) < 220) continue
          const size = 5.3 + r() * 3.3
          if (site.canPlant(pos, size)) tree(deck, pos, size, r, leaves, near && !reduced)
        }
      }
    }
  }
  connections(site, data.rails)
  const residential = litFacade(bank)
  for (const row of data.buildings) building(site, row, residential, reduced)
}
