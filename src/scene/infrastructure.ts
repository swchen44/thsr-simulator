import { sectionAt, smooth } from '../rail.ts'
import { halfGauge, halfSpacing, stationNear, stationZone, type StationSection } from '../layout.ts'
import { Alignment, type TrackPoint } from './alignment.ts'
import { Batch, label, Materials } from './kit.ts'
import { platforms } from './stations.ts'

const iron = 0xb8babe,
  weathered = 0x756456,
  dark = 0x383638,
  wire = 0x4e5559
const span = 50
export const chunkSize = 200

function slab(b: Batch, p: TrackPoint, q: TrackPoint, x: number, x2: number, detail: boolean) {
  const { concrete, metal, plain } = b.bank
  const a = (lift: number, offset = 0) => p.at(x + offset, lift)
  const z = (lift: number, offset = 0) => q.at(x2 + offset, lift)
  b.beam(a(-0.335), z(-0.335), 2.64, 0.268, 0xddddda, concrete, 3)
  for (const s of [-1, 1]) {
    const off = halfGauge * s
    if (detail) {
      b.beam(a(-0.157, off), z(-0.157, off), 0.154, 0.03, 0x4f4940, metal)
      b.beam(a(-0.091, off), z(-0.091, off), 0.043, 0.128, weathered, metal)
      b.beam(a(-0.022, off), z(-0.022, off), 0.079, 0.044, 0xe9e9df, metal)
    } else {
      b.beam(a(-0.086, off), z(-0.086, off), 0.105, 0.172, iron, metal)
    }
  }
  if (!detail) return
  const len = p.position.distanceTo(q.position)
  const n = Math.max(1, Math.round(len / 0.625))
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n
    const center = a(-0.181).lerp(z(-0.181), k)
    const yaw = Math.atan2(a(0).x - z(0).x, a(0).z - z(0).z)
    b.box(center, 2.36, 0.079, 0.235, i % 8 ? 0xb8b6ac : 0xadaca3, plain, yaw)
    for (const side of [-1, 1]) {
      b.box(
        a(-0.13, side * halfGauge).lerp(z(-0.13, side * halfGauge), k),
        0.349,
        0.035,
        0.173,
        dark,
        metal,
        yaw,
      )
    }
  }
}

function bridge(b: Batch, p: TrackPoint, q: TrackPoint, w: number, w2: number, detail: boolean) {
  const { concrete, metal } = b.bank
  const w0 = (w + w2) * 0.5
  b.beam(p.at(0, -1.42), q.at(0, -1.42), w0 * 2 - 2.6, 1.18, 0xa3a6ab, concrete, 4)
  b.beam(p.at(0, -2.25), q.at(0, -2.25), w0 * 2 - 4, 0.72, 0x82878d, concrete, 5)
  for (const side of [-1, 1]) {
    b.beam(p.at(w * side, 0.32), q.at(w2 * side, 0.32), 0.25, 1.98, 0xe1dfd2, concrete, 3.25)
    b.beam(p.at(w * side, 1.35), q.at(w2 * side, 1.35), 0.34, 0.12, 0xaaa999, metal)
    if (detail) {
      b.beam(p.at((w - 0.2) * side, 0.11), q.at((w2 - 0.2) * side, 0.11), 0.094, 0.11, 0x87867e, metal)
      b.beam(
        p.at((w - 0.56) * side, -0.29),
        q.at((w2 - 0.56) * side, -0.29),
        0.75,
        0.32,
        0x999996,
        concrete,
        3,
      )
      for (let i = 0; i < 2; i++) {
        const a = p.at((w - 0.23) * side, 0.97 + i * 0.17),
          z = q.at((w2 - 0.23) * side, 0.97 + i * 0.17)
        b.beam(a, z, 0.036, 0.036, 0x979da1, metal)
      }
    }
  }
}

function tunnel(b: Batch, p: TrackPoint, q: TrackPoint, m: number, w: number, w2: number, detail: boolean) {
  const { concrete, metal, whiteLight } = b.bank
  const n = 24
  function edge(f: TrackPoint, side: number, theta: number, adj = 0) {
    return f.at((side + adj) * Math.cos(theta), 1.65 + (6.18 + adj) * Math.sin(theta))
  }
  for (let i = 0; i < n; i++) {
    const a = (i * Math.PI) / n,
      c = ((i + 1) * Math.PI) / n
    const tint = i / n > 0.36 && i / n < 0.64 ? 0x817c70 : 0xb3aea3
    b.quad(edge(p, w, a), edge(q, w2, a), edge(q, w2, c), edge(p, w, c), tint, concrete, [
      0,
      i * 0.31,
      2.5,
      (i + 1) * 0.31,
    ])
    if (detail) {
      b.beam(edge(p, w, a, -0.06), edge(p, w, c, -0.06), 0.045, 0.076, 0x616160, metal)
    }
  }
  for (const s of [-1, 1]) {
    b.beam(p.at(w * s, 0.57), q.at(w2 * s, 0.57), 0.17, 2.26, 0xb2ada6, concrete, 4)
    b.beam(p.at((w - 0.53) * s, 0.04), q.at((w2 - 0.53) * s, 0.04), 1.06, 1.04, 0x939392, concrete, 3)
    b.beam(p.at((w - 0.97) * s, 0.57), q.at((w2 - 0.97) * s, 0.57), 0.105, 0.042, 0xf9c74b)
    if (detail) {
      for (let j = 0; j < 4; j++) {
        const y = 1.03 + j * 0.16
        b.beam(
          p.at((w - 0.16) * s, y),
          q.at((w2 - 0.16) * s, y),
          0.115,
          0.1,
          j === 0 ? 0x915749 : 0x646762,
          metal,
        )
      }
      b.beam(p.at((w - 0.29) * s, 2.86), q.at((w2 - 0.29) * s, 2.86), 0.18, 0.27, 0x3b4144, metal)
      if (m % 20 === 0) {
        b.box(p.at((w - 0.38) * s, 2.86, 1), 0.18, 0.21, 2.46, 0xfff1cd, whiteLight, p.yaw)
        b.box(p.at((w - 0.185) * s, 1.89, 2.5), 0.11, 0.49, 0.32, 0xb8231f, metal, p.yaw)
      }
    }
  }
}
function portal(b: Batch, p: TrackPoint, width: number, into: number, m: number) {
  const { concrete, metal } = b.bank
  const top = 10.75,
    side = width + 3.35
  const face = (x: number, y: number, z = 0) => p.at(x, y, z * into)
  const pt = (a: number, w: number, z = 0) =>
    face((width + w) * Math.cos(a), 1.65 + (6.18 + w) * Math.sin(a), z)
  for (let i = 0; i < 24; i++) {
    const a = (Math.PI * i) / 24,
      c = (Math.PI * (i + 1)) / 24
    // Throat, raised concrete collar and the retaining wall above the arch.
    b.quad(pt(a, 0, -0.72), pt(a, 0), pt(c, 0), pt(c, 0, -0.72), 0x8b8980, concrete, [0, 0, 0.4, 0.3])
    b.quad(
      pt(a, 0, -0.72),
      pt(a, 0.93, -0.72),
      pt(c, 0.93, -0.72),
      pt(c, 0, -0.72),
      i % 3 ? 0xe0dfd6 : 0xcecdc5,
      concrete,
      [0, 0, 0.48, 0.33],
    )
    b.quad(
      pt(a, 0.93, -0.72),
      pt(a, 0.93),
      pt(c, 0.93),
      pt(c, 0.93, -0.72),
      0xa1a19b,
      concrete,
      [0, 0, 0.43, 0.32],
    )
    const x1 = (width + 0.91) * Math.cos(a),
      x2 = (width + 0.91) * Math.cos(c)
    b.quad(pt(a, 0.91), face(x1, top), face(x2, top), pt(c, 0.91), 0xbab9af, concrete, [
      0,
      x1 / 3,
      (top - 1.65 - 7.09 * Math.sin(a)) / 3,
      x2 / 3,
    ])
    b.beam(pt(a, 0, -0.72), pt(c, 0, -0.72), 0.13, 0.195, 0xb5b5ac, concrete, 1)
    if (!(i % 2)) b.beam(pt(a, 0, -0.725), pt(a, 0.93, -0.725), 0.017, 0.02, 0x7e7a70)
  }
  for (const s of [-1, 1]) {
    const inner = width + 0.89
    b.box(face(s * (width + 0.465), 0.21, -0.33), 0.934, 2.88, 0.75, 0xbcbcb3, concrete, p.yaw, 2)
    b.box(
      face((s * (inner + side)) / 2, (top - 4.4) / 2, 0.23),
      side - inner,
      top + 4.4,
      0.46,
      0xbab9af,
      concrete,
      p.yaw,
      3.1,
    )
    b.beam(
      face(s * (side - 0.36), -2, -0.22),
      face(s * (side - 0.36), top, -0.22),
      0.52,
      0.6,
      0xcac8bd,
      concrete,
      2.3,
    )
    b.quad(
      face(s * side, -8),
      face(s * side, top),
      face(s * (side + 5), 0.42, -16),
      face(s * (side + 5), -8, -16),
      0xa4a49c,
      concrete,
      [0, 0, 5, 5],
    )
    b.beam(face(s * side, top), face(s * (side + 5), 0.42, -16), 0.51, 0.31, 0xe0e1d8, concrete, 3)
    b.box(face(s * (width + 1.71), 2.6, -0.19), 0.42, 4.8, 0.35, 0x4d5356, metal, p.yaw)
    for (let j = 0; j < 6; j++) {
      b.box(face(s * (width + 1.71), 0.64 + j * 0.75, -0.38), 0.4, 0.26, 0.05, 0xe2b344, metal, p.yaw)
    }
  }
  b.box(face(0, top, 0.03), side * 2 + 0.33, 0.44, 0.82, 0xd8d5c9, concrete, p.yaw, 3)
  const id = 'portal-' + m
  const map = b.bank.canvas(id, 384, 100, (g) => {
    g.fillStyle = '#343c3e'
    g.fillRect(0, 0, 384, 100)
    g.lineWidth = 3
    g.strokeStyle = '#dddccf'
    g.strokeRect(4, 4, 376, 92)
    label(g, Math.floor(m / 1000) + ' + ' + String(m % 1000).padStart(3, '0'), 192, 50, 60, '#f3eee3')
  })
  b.panel(
    face(0, 9.67, -0.047),
    3.22,
    0.838,
    0xffffff,
    b.bank.pbr(id, { map }),
    p.yaw + (into > 0 ? 0 : Math.PI),
  )
}

function catenary(b: Batch, p: TrackPoint, m: number, width: number, inside: boolean, detail: boolean) {
  const { metal, concrete } = b.bank
  const sway = (m / span) % 2 === 0 ? 0.18 : -0.18
  for (const s of [-1, 1]) {
    if (!inside) {
      const x = (width - 0.53) * s
      b.box(p.at(x, 4), 0.265, 9.28, 0.31, 0xb0b4b3, concrete, p.yaw, 1.8)
      b.box(p.at(x, 0.04), 0.55, 1.16, 0.7, 0xa4a69e, concrete, p.yaw, 1)
      b.beam(p.at(x - s * 0.36, 8.34), p.at(x + s * 1.32, 8.34), 0.13, 0.15, iron, metal)
      b.beam(p.at(x + s * 0.93, 8.34), p.at(x + s * 0.93, 7.82), 0.115, 0.115, dark, metal)
      b.beam(p.at(x, 6.71), p.at(1.1 * s, 6.71), 0.078, 0.09, iron, metal)
      b.beam(p.at(x, 5.3), p.at(1.9 * s, 6.71), 0.082, 0.082, iron, metal)
      b.beam(p.at(x, 6.27), p.at(2.94 * s, 5.33), 0.062, 0.062, iron, metal)
      if (detail) {
        for (let i = 0; i < 6; i++) {
          b.box(p.at(x - (0.34 + i * 0.087) * s, 6.71), 0.052, 0.246, 0.24, 0x637068, metal, p.yaw)
        }
        for (const y of [4.86, 5.3, 6.71, 7.6]) {
          b.box(p.at(x, y), 0.32, 0.106, 0.36, 0x656c71, metal, p.yaw)
        }
      }
    } else {
      b.beam(p.at(2.76 * s, 7.2), p.at(2.76 * s, 5.34), 0.08, 0.08, 0x57585a, metal)
    }
    b.beam(
      p.at((inside ? 2.76 : 3.56) * s, 5.37),
      p.at(s * halfSpacing + sway, 5.08),
      0.05,
      0.05,
      wire,
      metal,
    )
  }
}
function wires(
  b: Batch,
  p: TrackPoint,
  q: TrackPoint,
  m: number,
  x: number,
  x2: number,
  feeder: boolean,
  detail: boolean,
) {
  const offset = (k: number) => 0.18 * Math.cos((k / span) * Math.PI)
  const height = (k: number) => 5.81 + 0.88 * Math.pow(Math.abs((k % span) / span - 0.5) * 2, 2)
  const a = x + offset(m),
    z = x2 + offset(m + 10)
  b.beam(p.at(a, 5.05), q.at(z, 5.05), 0.024, 0.024, wire, b.bank.metal)
  if (!detail) return
  b.beam(p.at(a, height(m)), q.at(z, height(m + 10)), 0.021, 0.021, wire, b.bank.metal)
  b.beam(p.at(a, 5.05), p.at(a, height(m)), 0.012, 0.012, 0x3f474b, b.bank.metal)
  if (feeder) {
    const s = Math.sign(x)
    b.beam(p.at(s * 6.05, 7.84), q.at(s * 6.05, 7.84), 0.032, 0.032, wire, b.bank.metal)
  }
}

function distanceSign(b: Batch, p: TrackPoint, m: number) {
  const k = Math.floor(m / 1000),
    id = 'km' + k
  const map = b.bank.canvas(id, 128, 192, (g) => {
    g.fillStyle = '#eeeadd'
    g.fillRect(0, 0, 128, 192)
    g.fillStyle = '#131922'
    g.fillRect(0, 98, 128, 6)
    label(g, String(k), 64, 56, 58, '#161e23')
    label(g, '0', 64, 144, 68, '#161e23')
  })
  const sign = b.bank.pbr(id, { map })
  for (const s of [-1, 1]) {
    b.box(p.at(s * 4.71, 0.02), 0.066, 1.51, 0.066, 0x6d7476, b.bank.metal)
    b.panel(p.at(s * 4.71, 1.08), 0.359, 0.54, 0xffffff, sign, p.yaw + (s === 1 ? Math.PI : 0))
  }
}

function deck(b: Batch, p: TrackPoint, q: TrackPoint, w: number, w2: number) {
  b.beam(p.at(0, -0.655), q.at(0, -0.655), w + w2, 0.39, 0xbdb9b3, b.bank.concrete, 4.25)
  b.quad(
    p.at(-w + 0.35, -0.45),
    p.at(w - 0.35, -0.45),
    q.at(w2 - 0.35, -0.45),
    q.at(-w2 + 0.35, -0.45),
    0x888584,
    b.bank.gravel,
    [0, 0, (w + w2) / 2.5, 4],
  )
}

function lane(
  b: Batch,
  p: TrackPoint,
  q: TrackPoint,
  m: number,
  x: number,
  x2: number,
  detail: boolean,
  feeder = false,
) {
  slab(b, p, q, x, x2, detail)
  wires(b, p, q, m, x, x2, feeder, detail)
}

// The two directions through Banqiao use separate storeys. Starting at the
// twin tunnel mouths, the northbound track drops under the southbound track.
function stacked(
  b: Batch,
  p: TrackPoint,
  q: TrackPoint,
  m: number,
  f: StationSection,
  g: StationSection,
  detail: boolean,
) {
  const width = (s: StationSection) => 3.64 + 6.25 * smooth((520 - s.d) / 216)
  const w = width(f),
    w2 = width(g)
  for (const sign of [-1, 1]) {
    const a = p.shifted(sign * f.mouth, sign > 0 ? f.lower : 0)
    const z = q.shifted(sign * g.mouth, sign > 0 ? g.lower : 0)
    const x = sign * (f.main - f.mouth),
      x2 = sign * (g.main - g.mouth)
    deck(b, a, z, w, w2)
    lane(b, a, z, m, x, x2, detail)
    if (Math.max(Math.abs(x), Math.abs(x2)) > 0.12) lane(b, a, z, m, -x, -x2, detail)
    if (f.d <= stationZone) platforms(b, a, z, m, f.i, detail, sign)
    else {
      tunnel(b, a, z, m, w, w2, detail)
      if (m % span === 0) {
        b.beam(a.at(x, 5.22), a.at(x, 7.14), 0.047, 0.053, wire, b.bank.metal)
        if (Math.abs(x) > 1) b.beam(a.at(-x, 5.22), a.at(-x, 7.14), 0.047, 0.053, wire, b.bank.metal)
      }
    }
  }
}

export function rails(align: Alignment, bank: Materials, start: number, detail: boolean) {
  const batch = new Batch(bank, align.point(start))
  const step = 10
  for (let m = start; m < start + chunkSize; m += step) {
    const p = align.frame(m),
      q = align.frame(m + step)
    const f = stationNear(m),
      g = stationNear(m + step)
    const { d, i, width: w, main, branch, stop, outer } = f
    if (f.split || g.split) {
      stacked(batch, p, q, m, f, g, detail)
      continue
    }
    const platform = d <= stationZone
    const indoors = sectionAt(m)[2] === 'tunnel'
    const indoor2 = sectionAt(m + step)[2] === 'tunnel'
    const w2 = g.width
    const width = platform ? Math.max(outer + 3.45, stop + 11.82) : w
    deck(batch, p, q, width, platform ? width : w2)
    for (const side of [-1, 1]) {
      lane(batch, p, q, m, side * main, side * g.main, detail, !platform && !indoors && !branch)
      if (branch > 0.06 || g.branch > 0.06) {
        lane(batch, p, q, m, side * stop, side * g.stop, detail)
      }
      if (outer - stop > 0.06 || g.outer - g.stop > 0.06) {
        lane(batch, p, q, m, side * outer, side * g.outer, detail)
      }
    }
    if (platform) {
      platforms(batch, p, q, m, i, detail)
      continue
    }
    if (indoors) tunnel(batch, p, q, m, w, w2, detail)
    else {
      bridge(batch, p, q, w, w2, detail)
      if (m % 40 === 0) {
        batch.box(p.at(0, -18.75), 3.05, 33, 3.2, 0xb4b6b2, bank.concrete, p.yaw, 4)
        batch.box(p.at(0, -3.43), 7, 1.82, 2.98, 0xaaa9a5, bank.concrete, p.yaw, 3)
      }
    }
    if (indoor2 !== indoors) portal(batch, q, w2, indoor2 ? 1 : -1, m + step)
    if (m % span === 0) catenary(batch, p, m, w, indoors, detail)
    if (m > 0 && m % 1000 === 0 && detail && d > 1100) distanceSign(batch, p, m)
  }
  return batch.build()
}
