import { type Site, type Block, cream, silver, dark, teal } from './kit.ts'
import {
  atrium,
  bus,
  clock,
  dropoff,
  forecourt,
  hedge,
  hsrSign,
  lamp,
  palm,
  shelter,
  taxis,
  trees,
  viaductHall,
  visitors,
  walkway,
} from './details.ts'

export function yunlin(site: Site) {
  const { bank } = site
  viaductHall(site, -18, 178, 37)
  const f = site.frame(0, -18, -90)
  f.block(0, 0, 30.4, 116, 13.25, 24.7, 0xacc9cb, site.glass, 4.37, 2.69)
  atrium(f, 42.81, 115, 0, 13.31, 46)
  const edge = (u: number) => 42.9 + 18.3 * Math.exp(-((u / 51) ** 2))
  const rise = (u: number) => 11.2 + 3.45 * Math.exp(-((u / 67) ** 2))
  // The cloud-like edge peels away from the facade at the main taxi bay.
  // The deep bay rides on inclined pairs of supports.
  for (let j = -30; j < 30; j++) {
    const a = j * 4.8,
      b = a + 4.8
    const lip = (u: number) => f.at(u, rise(u), edge(u))
    f.b.quad(lip(a), lip(b), f.at(b, 13.78, 17), f.at(a, 13.78, 17), 0xc0c9cc, bank.metal)
    f.strut(lip(a), lip(b), 0.74, 1.46, 0xe1e5e5)
    f.strut(lip(a), f.at(a, 13.6, 17), 0.41, 0.57, 0xe3e6e4)
    if (j % 2 === 0) {
      f.strut(f.at(a - 3.43, 0.15, edge(a) - 3), f.at(a, rise(a) - 0.34, edge(a) - 1.55), 0.96, 1.52)
      f.strut(f.at(a - 3.43, 2, edge(a) - 3), f.at(a - 5.1, rise(a) - 0.3, edge(a) - 5.3), 0.42, 0.52)
    }
    if (Math.abs(a) < 56) {
      f.strut(f.at(a, 0, 48), f.at(a + 3.6, 12.84, 43), 0.68, 0.92)
      f.box(a, 13, 44, 0.26, 0.12, 3.27, cream, site.glow)
    }
  }
  for (const u of [-36, -12, 12, 36]) {
    f.doors(u, 43.12, 5)
    f.box(u, 4.79, 43.66, 12, 0.43, 2.2, cream)
  }
  // Suspend the entrance marker on the outer fascia, clear of the
  // sweeping columns. The numbered doors sit behind that screen.
  for (const s of [-1, 1]) f.box(s * 5.84, 13.21, 61.26, 0.134, 2.45, 0.134, dark)
  hsrSign(f, 0, 10.97, 61.54, 16.7)
  for (const [i, u] of [-36, -12, 12, 36].entries())
    f.sign(u, 5.58, 44.52, 2.08, 1.58, String(i + 1), '', '#354857')
  forecourt(f, 123, 42, 23, true)
  dropoff(f, 0, 70.14, 132, 10.56, 2.81)
  for (const s of [-1, 1]) {
    hedge(f, 33 * s, 80, 45, 2.95)
    trees(f, 33 * s, 80, 5, 10, 6.71, false)
  }
  f.pad(0, 85, 19, 18, 0xbab4a5, 0.187)
  taxis(f, -36, 66, 4)
  bus(f, 67, 61, 0x559fa4)
  visitors(f, 45, 84, 32)
  const plaza = site.frame(-133, -12, -90)
  plaza.pad(0, 0, 146, 81, 0x91a657, 0.11, bank.grass)
  plaza.pad(0, 0, 10, 81, 0xddd1b2, 0.185)
  for (const d of [-1, 1]) {
    for (let j = 0; j <= 4; j++) {
      const x = d * (12 + 14 * j)
      plaza.pad(x, 0, 2.63, 81, 0xaaa591, 0.193)
      const t = site.frame(-133, -12 + x)
      trees(t, 0, 1.6, 8, 10, 8.2, false)
      if (j % 2 === 0) {
        for (let z = -34; z <= 34; z += 17) lamp(plaza, x + 1.65, z, 5.65)
      }
    }
  }
  visitors(plaza, -13, 8, 9)
}

function sugarRail(site: Site) {
  const { bank } = site
  const f = site.frame(118, 144, 90)
  const rust = 0x905531
  f.box(0, 0.44, -5.42, 55, 0.82, 6.32, 0xb6b29f)
  f.box(0, 0.89, -2.73, 54, 0.08, 0.38, 0xf9bf48)
  for (let j = -3; j <= 3; j++) {
    const u = j * 7
    f.box(u, 2.58, -7.11, 0.23, 4.53, 0.49, rust)
    f.box(u, 4.78, -5.18, 0.24, 0.32, 5.24, rust)
  }
  f.box(0, 4.97, -5.22, 44.8, 0.19, 5.27, 0xbaaf95)
  f.box(0, 4.78, -2.57, 45, 0.55, 0.19, rust)
  f.sign(11, 4.3, -2.43, 8, 1.43, '高 鐵 嘉 義 站', 'Sugar Railway', '#795234')
  f.box(23.6, 1.97, -6.19, 2.76, 2.57, 2.4, 0xffefcf)
  f.box(23.6, 2.28, -4.93, 2, 0.9, 0.12, dark)
  for (let j = -4; j <= 4; j++) f.box(23.6 + j * 0.34, 3.39, -5.18, 0.33, 0.23, 3.9, j % 2 ? 0xc72725 : cream)
  f.sign(23.6, 3.86, -4.75, 3, 0.72, '售票處 TICKETS', '', '#943324')
  // Short diesel shunter and open-sided sugar railway coaches, 762 mm gauge.
  const gold = 0xf5af23,
    red = 0xa82e1d
  for (let j = 0; j < 4; j++) {
    const u = 17 - j * 8.15
    const color = [gold, 0x4b91b2, 0x84af86, 0xce874b][j]
    f.box(u, 0.96, 0, 7.62, 0.53, 2.02, j === 0 ? red : dark)
    for (const s of [-1, 1]) {
      for (const d of [-1, 1]) {
        f.b.tube(
          f.at(u + s * 2.37, 0.69, 0.23 * d),
          f.at(u + s * 2.37, 0.69, 0.58 * d),
          0.29,
          dark,
          bank.metal,
          10,
        )
      }
    }
    if (j === 0) {
      f.box(u + 0.79, 1.78, 0, 5.5, 1.27, 1.7, gold)
      f.box(u - 1.87, 1.84, 0, 2.22, 1.62, 2.04, gold)
      f.box(u - 1.87, 2.85, 0, 2.29, 0.84, 2.11, dark, bank.glass)
      f.box(u - 1.87, 3.36, 0, 2.65, 0.21, 2.34, gold)
      f.box(u + 2.67, 2.81, 0, 0.27, 1.16, 0.27, dark)
      f.box(u + 3.58, 1.84, 0, 0.19, 0.86, 1.22, dark)
      for (let k = 0; k < 10; k++) f.box(u + 1 + k * 0.22, 1.8, 0.89, 0.085, 0.73, 0.07, rust)
      for (const d of [-1, 1]) {
        f.box(u - 1.9, 2.8, 1.062 * d, 0.083, 1.03, 0.08, gold)
        f.box(u + 3.72, 2.11, 0.66 * d, 0.14, 0.21, 0.21, cream, site.glow)
      }
    } else {
      f.box(u, 3.03, 0, 7.53, 0.19, 2.41, 0xb9c0bf)
      for (let k = 0; k < 6; k++) {
        const x = u - 3.64 + k * 1.45
        f.box(x, 1.64, 0, 0.11, 0.68, 1.7, color)
        for (const d of [-1, 1]) {
          f.box(x, 2.03, d * 1.06, 0.072, 1.93, 0.079, cream)
          f.box(x, 1.45, d * 1.06, 1.31, 0.47, 0.05, color)
        }
      }
    }
  }
  for (let j = 0; j < 70; j++) f.box(-31 + j * 0.83, 0.26, 0, 0.18, 0.12, 1.52, 0x564337, bank.matte)
  const back = site.frame(118, 144, -90)
  trees(back, 0, 15, 6, 9, 7.16, false)
  visitors(back, 8.2, 34, 9)
}

export function chiayi(site: Site) {
  viaductHall(site, -5, 169, 38)
  const f = site.frame(69, -5, 89)
  f.block(0, 0, 0, 105, 13.51, 46, 0xb7cace, site.glass, 4.38, 2.56)
  atrium(f, 23.07, 105, 0, 13.22, 40)
  // Folded, inward sloping aluminium screens wrap three sides of the hall.
  for (const s of [-1, 1]) {
    const a = site.frame(69, -5, 89 + 90 * s)
    const roof = (x: number, y: number) => a.at(x, y, 51 + (y - 4) * 0.51)
    for (let j = -7; j < 7; j++) {
      const x = j * 4
      for (let v = 4; v < 16; v += 2) {
        const window = v === 8 && Math.abs(x) < 14
        f.b.quad(
          roof(x, v),
          roof(x + 3.94, v),
          roof(x + 3.94, v + 1.96),
          roof(x, v + 1.96),
          window ? teal : 0xd9dddf,
          window ? site.glass : site.bank.metal,
        )
      }
    }
    f.strut(f.at(51 * s, 4, 24), f.at(57 * s, 16, 29), 0.63, 0.59, silver)
  }
  f.box(0, 15.72, -1, 115, 0.83, 55, 0xb4bdc0, site.bank.metal)
  for (let j = -10; j < 10; j++) {
    const x = j * 5.7
    const corner = (u: number, h: number) => f.at(u, h, 28 + 5.13 * (u / 57) ** 2)
    f.b.quad(
      corner(x, 16),
      corner(x + 5.7, 16),
      f.at(x + 5.7, 15.87, -25),
      f.at(x, 15.87, -25),
      silver,
      site.bank.metal,
    )
    f.strut(corner(x, 15.6), corner(x + 5.7, 15.6), 1, 1.09, cream)
  }
  for (const u of [-37, -15, 15, 37]) f.doors(u, 23.55, 6)
  shelter(f, 0, 27.8, 103, 9, 5.7)
  hsrSign(f, 0, 7.74, 28.99, 21.66)
  forecourt(f, 115, 23.49, 21.68, true)
  dropoff(f, 0, 53.66, 143, 16, 9)
  for (const s of [-1, 1]) {
    hedge(f, s * 34, 66, 36, 3.46)
    trees(f, s * 34, 66, 4, 9.6, 8.23, false)
    lamp(f, s * 14, 66, 8)
  }
  visitors(f, 26, 78, 26)
  taxis(f, -37, 48.94, 7)
  const brt = site.frame(85, -73, 90)
  shelter(brt, 0, 0, 34, 13, 5)
  bus(brt, 2, 7.21, 0xd77431)
  walkway(site, 16, -5, 49, -5, 7, 16.21)
  for (const s of [-1, 1]) {
    const lawn = site.frame(169, -4)
    trees(lawn, 0, s * 24, 8, 11, 7.63, false)
    trees(lawn, 0, s * 39, 8, 11, 9.1, false)
    for (let x = -36; x < 40; x += 12) lamp(lawn, x, s * 17)
  }
  sugarRail(site)
}

function mitsui(site: Site) {
  const f = site.frame(-130, 11, -90)
  const brick = 0xc37150,
    white = 0xe0d4bd
  f.block(0, 0, 0, 221, 20.2, 119, 0xd3c3b0, site.windows, 5.1, 3.88)
  f.box(0, 19.3, 0, 221.5, 3.62, 120, white)
  for (let j = 0; j < 13; j++) {
    const x = j * 16.6 - 100
    f.box(x, 21.25, 0, 12.59, 0.62, 94, 0x344555, site.bank.glass)
    for (let v = -41; v < 45; v += 7) f.box(x, 21.6, v, 12.55, 0.085, 0.15, 0x7c8da1, site.bank.metal)
  }
  for (const side of [-1, 1]) {
    const a = site.frame(-130, 11, 90 * side)
    a.box(0, 12.13, 60, 38, 24.23, 2.6, brick)
    for (let h = 0.6; h < 24; h += 0.58) a.box(0, h, 61.31, 38, 0.061, 0.05, 0x85573e)
    for (let i = 0; i < 44; i++) {
      const angle = (i * Math.PI) / 22,
        next = angle + Math.PI / 22
      const point = (q: number) => a.at(9.03 * Math.cos(q), 9.65 + 9.03 * Math.sin(q), 61.42)
      a.b.quad(
        point(angle),
        point(next),
        a.at(0, 9.65, 61.42),
        a.at(0, 9.65, 61.42),
        0x74a1a9,
        site.bank.glass,
      )
      a.strut(point(angle), point(next), 0.41, 0.43, cream)
    }
    for (let u = -8; u < 9; u += 2) {
      const d = 2 * Math.sqrt(81 - u * u)
      a.box(u, 9.65, 61.55, 0.098, d, 0.13, cream)
      a.box(0, 9.65 + u, 61.55, d, 0.098, 0.13, cream)
    }
    a.doors(0, 61.76, 4)
    a.sign(0, 21.37, 61.58, 32.2, 4.52, 'MITSUI OUTLET PARK')
    for (const s of [-1, 1]) {
      for (let j = 0; j < 9; j++) {
        const u = s * (20 + 10 * j)
        a.box(u, 10.4, 60, 1.42, 20.21, 1.68, white)
        a.box(u + 4.33 * s, 5, 60, 9.61, 1.14, 1.61, white)
        a.box(u + 4.33 * s, 12.3, 60, 9.61, 1.31, 1.61, white)
      }
      a.box(67 * s, 11.42, 60, 18, 21, 2.38, brick)
    }
    forecourt(a, 130, 60, 14)
    trees(a, 0, 73, 14, 8.9, 6.14)
  }
  const wing = site.frame(-118, -149, -91)
  wing.block(0, 0, 0, 85, 16.08, 106, 0xd8b69e)
  wing.box(0, 16.33, 0, 86, 1.41, 108, white)
  for (let j = -2; j <= 2; j++) wing.box(j * 15, 17, 0, 13, 0.34, 89, 0x3c505a, site.bank.glass)
}

export function tainan(site: Site) {
  viaductHall(site, 14, 145, 38.7)
  const f = site.frame(54, 14, 90)
  // The aluminium shell and its off-axis skylight are a separate mesh.
  f.block(0, 0, 0, 107, 13.75, 46.64, 0xc5d6d6, site.glass, 4.47, 2.28)
  atrium(f, 23.42, 106, 0, 13.75, 44)
  for (let j = -4; j <= 4; j++) {
    const u = j * 12.56
    const h = 14.68 + 2.28 * (1 - (u / 57) ** 2)
    f.b.tube(f.at(u, 0, 25), f.at(u, 10.11, 25), 0.57, 0xb7b8af, site.bank.plain)
    for (const d of [-1, 1]) {
      for (const s of [-1, 1])
        f.strut(f.at(u, 8.5, 25), f.at(u + 6.21 * s, h, 25 + 5.58 * d), 0.33, 0.45, silver)
    }
    f.strut(f.at(u, 8.67, 25), f.at(u, 13.86, 25), 0.46, 0.58, cream)
    if (j < 4) f.doors(u + 6.28, 23.83, 4)
  }
  forecourt(f, 124, 23, 18, true)
  dropoff(f, 0, 47.08, 124, 11.33, 6.52)
  for (const d of [-1, 1]) hedge(f, 34 * d, 54.9, 30.42, 2.5)
  visitors(f, 27, 88, 23)
  hsrSign(f, 0, 6.55, 25.64, 19.45)
  for (const s of [-1, 1]) for (let j = 0; j < 4; j++) palm(f, s * (38 + j * 6.55), 36, 9.5)
  const lawn = site.frame(144, 14, 90)
  lawn.pad(0, 0, 125, 86, 0x8b9d62, 0.132, site.bank.grass)
  for (let j = -3; j <= 3; j++) lawn.pad(j * 20, 0, 3.58, 86, 0xd8d3c7, 0.251)
  for (let j = -2; j <= 2; j++) lawn.pad(0, j * 20, 126, 3.61, 0xd8d3c7, 0.256)
  for (const s of [-1, 1]) {
    lawn.pad(22 * s, 9, 32, 11, 0x51868a, 0.243, site.bank.glass)
    trees(lawn, 48 * s, 33, 4, 7.7, 9.2, false)
    for (let u = -51; u <= 51; u += 17) lamp(lawn, u, 24 * s, 5.8)
  }
  const t = site.frame(41, -94, 90)
  t.box(0, 9.68, 0, 149, 1.25, 25.57, silver)
  for (let j = -6; j <= 6; j++) {
    t.box(j * 11.22, 5, 8.21, 1.62, 10, 1.73, cream)
    t.box(j * 11.22, 14, 11.46, 0.48, 8.24, 0.43, silver)
    for (const s of [-1, 1])
      t.strut(t.at(j * 11.22, 13.98, 11.46), t.at(j * 11.22 + 4.86 * s, 17.42, 13.2), 0.25, 0.3, cream)
  }
  t.block(0, 10, 9.7, 139, 5, 5, 0xbed4dd, site.glass)
  for (const s of [-1, 1]) t.strut(t.at(0, 18.67, 0), t.at(0, 17.13, s * 13.94), 153, 0.66, silver)
  t.sign(0, 13.42, 12.83, 22, 4.24, '沙 崙 車 站', 'Shalun Station', '#d7dbd5', '#203d76')
  t.box(0, 10.81, 14.1, 139, 0.62, 2.85, silver)
  t.doors(0, 11.53, 6)
  shelter(t, 0, 15, 44, 5.53, 4.85)
  forecourt(t, 124, 11, 12)
  dropoff(t, 0, 30.3, 125, 13.3, 8.7)
  for (const s of [-1, 1])
    for (let j = 0; j < 6; j++) {
      t.box((19 + j * 6.41) * s, 1.07, 20.12, 5.61, 0.12, 0.13, 0xd4a524)
      t.box((19 + j * 6.41) * s, 0.66, 20.12, 0.12, 1.1, 0.13, 0x676962)
    }
  taxis(t, -43, 25.91, 7)
  visitors(t, 12.66, 45, 15)
  mitsui(site)
}

function rainbow(site: Site) {
  const f = site.frame(-45, 158, -88)
  f.block(6, 0, 0, 116, 31.68, 42, 0x9bb3c0, site.glass)
  // A drum of white cladding turns the south corner towards the taxi rank.
  for (let j = 0; j < 30; j++) {
    const arc = (t: number, y: number) => f.at(-44 + 23 * Math.sin(t), y, 23 * Math.cos(t))
    const a = Math.PI * (j / 30 - 1),
      b = a + Math.PI / 30
    f.b.quad(arc(a, 5.74), arc(b, 5.74), arc(b, 28.3), arc(a, 28.3), 0xe4e6e5, site.bank.metal)
    f.b.quad(arc(a, 28.3), arc(b, 28.3), arc(b, 31.5), arc(a, 31.5), 0x5b6971)
    f.strut(arc(a, 5.7), arc(b, 5.7), 0.48, 0.31, dark)
    f.strut(arc(a, 28.5), arc(b, 28.5), 0.5, 0.44, dark)
    f.strut(arc(a, 5.87), arc(a, 31.46), 0.11, 0.11, silver)
    f.b.quad(arc(a, 31.7), arc(b, 31.7), f.at(-44, 31.7, 0), f.at(-44, 31.7, 0), silver)
  }
  f.box(-26, 16.6, 21.89, 37, 22.75, 2.1, 0xe1e2e0)
  f.sign(-32, 17.26, 23.02, 23, 6.24, '彩 虹 市 集', 'RAINBOW BAZAAR', '', '#bd3435')
  for (let j = 0; j < 7; j++)
    f.box(
      -2 + j * 2.64,
      17,
      21.98,
      0.76,
      25.72,
      0.73,
      [0xcb5752, 0xe2814d, 0xe5c351, 0x7aab66, 0x579baf, 0x536585, 0x936982][j],
    )
  for (let u = 19; u <= 61; u += 4.64) f.box(u, 18, 21.98, 0.42, 27.8, 0.6, cream)
  f.doors(15, 21.6, 6)
  shelter(f, -11, 27, 92)
  visitors(f, 24, 69, 15)
  taxis(f, -56, 34.6, 4)
  const skm = site.frame(-31, 331, -83)
  skm.block(0, 0, 0, 129, 41, 48, 0xe3deda, site.windows)
  skm.box(0, 33.27, 23.7, 127, 13.2, 4.16, 0xd1c7b9)
  skm.sign(0, 33.65, 25.99, 36, 8, '新 光 三 越', 'SHIN KONG MITSUKOSHI', '', '#963636')
  walkway(site, -39, 207, -31, 275, 8.91, 6.87)
  walkway(site, -39, 65, -45, 109, 10.52, 8)
}

function concourse(f: Block, tra: boolean) {
  const { site, bank } = f
  const w = tra ? 165 : 185
  f.block(0, 11.8, 0, w, 16.67, tra ? 58 : 74, 0xb9e4de, site.glass)
  const z = tra ? 29 : 37
  f.box(0, 11.57, 0, w + 1.6, 1.64, z * 2 + 2, cream)
  for (const s of [-1, 1]) {
    const x = s * w * 0.322
    const wing = w * 0.316
    f.box(x, 18, z - 0.14, wing, 12, 3.27, cream)
    for (let j = 0; j < 2; j++)
      f.block(x, 14.3 + j * 4.3, z + 1.31, wing - 1.6, 2.19, 2.6, 0xaad6d5, site.glass, 2.1, 2.45, cream)
    f.box(x, 23.61, z + 0.36, wing + 2.1, 0.81, 4.97, cream)
    for (let j = 0; j < 6; j++)
      f.box(x + s * (wing * 0.5 - 1.1), 13 + j * 2.2, z + 2.1, 6.7, 0.52, 4.37, silver)
    if (!tra) {
      f.strut(f.at(s * 33, 0.53, z + 15.46), f.at(s * 9, 11.38, z + 15.46), 6.1, 1.1, silver)
      for (let j = 0; j < 32; j++)
        f.box(s * (33 - j * 0.75), 0.47 + j * 0.341, z + 15.46, 0.84, 0.41, 5.78, cream)
      for (const side of [-1, 1])
        f.strut(
          f.at(33 * s, 1.7, z + 15.46 + 2.93 * side),
          f.at(9 * s, 12.66, z + 15.46 + 2.93 * side),
          0.15,
          0.16,
          dark,
        )
      f.box(s * 4.89, 11.52, z + 9.65, 11, 0.97, 18.94, cream)
    } else {
      f.box(45 * s, 18.9, z + 4.8, 64, 15.31, 6.16, 0xeff1ee)
      for (const y of [13.84, 19.82]) {
        f.box(45 * s, y, z + 7.95, 64, 2.12, 0.33, 0x79a9a4, bank.glass)
        for (let j = -7; j <= 7; j++) f.box(45 * s + j * 4.11, y, z + 8.18, 0.09, 2.2, 0.11, silver)
      }
      f.box(14 * s, 17, z + 7.62, 5.91, 21.48, 5.8, 0x35525b)
      for (let j = 0; j < 27; j++)
        f.box(14 * s, 7.1 + j * 0.77, z + 10.65, 6.25, 0.14, 0.56, 0x81989b, bank.metal)
      f.sign(46 * s, 24.03, z + 8.06, 25.42, 4.35, '新 左 營 車 站', 'Xinzuoying Station', '', '#193661')
    }
  }
  for (let j = -7; j <= 7; j++) {
    const u = (w * j) / 15.2
    f.b.tube(f.at(u, 0.2, z + 4.3), f.at(u, 26.4, z + 4.3), 0.66, cream, bank.plain)
    for (const d of [-1, 1]) {
      f.strut(f.at(u, 24.42, z + 4.31), f.at(u + 5.6 * d, 31.34, z + 4.31), 0.33, 0.39, cream)
      f.strut(f.at(u, 25.58, z + 4.31), f.at(u, 31.31, z + 4.31 + 7 * d), 0.27, 0.29, cream)
    }
  }
  f.strut(f.at(0, 29.45, -z), f.at(0, 31.98, z + 16), w + 11, 1.21, cream)
  for (let j = -7; j <= 7; j++) {
    f.strut(
      f.at((j * w) / 16, 30.9, -z + 2),
      f.at((j * w) / 16, 32.39, z - 2),
      3.73,
      0.18,
      tra ? 0x415569 : teal,
      bank.glass,
    )
  }
  f.block(0, 0, z - 1, 105, 10.94, 13.9, 0xedecea, site.glass)
  for (let j = -1; j <= 1; j++) f.doors(19.5 * j, z + 6.47, 5)
  if (tra) {
    f.box(0, 11.12, z + 11.6, 152, 1.26, 14.8, 0xd3d7d8)
    for (let j = -12; j < 13; j++) f.box(j * 5.84, 5.44, z + 16.36, 0.47, 10.86, 0.46, cream)
    f.box(0, 11.61, z + 19.11, 152, 0.49, 0.22, dark)
    f.sign(0, 15.6, z + 4.86, 18.9, 3.86, '新 左 營 車 站', 'Xinzuoying Station', '#e5e9e9', '#183b68')
  } else {
    // Mount the board ahead of the Y columns and above the stair landing.
    f.box(0, 19.4, z + 5.06, 30.12, 5.76, 0.46, dark, bank.metal)
    f.sign(0, 19.4, z + 5.35, 30, 5.7, '高 鐵 左 營 站', 'HSR ZUOYING STATION', '#2f4249')
    clock(f, -18, 20.48, z + 1.85, 1.48)
  }
  forecourt(f, w - 6, z + 5.91, 24.6, !tra)
  dropoff(f, 0, z + 37, w, 12.9, -6)
  visitors(f, z + 14, 72, 18)
  for (const s of [-1, 1]) {
    shelter(f, 56 * s, z + 13, 38)
    trees(f, 55 * s, z + 23, 5, 8, 7.53)
    palm(f, 38 * s, z + 19, 10.53)
  }
  taxis(f, 18, z + 34, 6)
}

export function zuoying(site: Site) {
  concourse(site.frame(-11, -15, -89), false)
  concourse(site.frame(62, -13, 90), true)
  rainbow(site)
}
