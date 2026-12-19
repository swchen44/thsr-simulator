import { type Site, type Block, cream, silver, dark } from './kit.ts'
import {
  atrium,
  bus,
  clock,
  dropoff,
  forecourt,
  hedge,
  hsrSign,
  lamp,
  shelter,
  taxis,
  trees,
  viaductHall,
  visitors,
  walkway,
} from './details.ts'

function wishun(site: Site) {
  const f = site.frame(183, -125, 176)
  f.block(0, 0, 0, 99, 13.57, 48, 0x9eaebc, site.glass)
  const pos = (t: number, h: number, a = 41, b = 21) => f.at(Math.sin(t) * a, h, Math.cos(t) * b)
  for (let i = 0; i < 80; i++) {
    const a = (i * Math.PI) / 40,
      b = ((i + 1) * Math.PI) / 40
    f.b.quad(pos(a, 13), pos(b, 13), pos(b, 97), pos(a, 97), 0x6992bd, site.glass, [0, 0, 0.125, 10.5], 0.7)
    f.b.quad(pos(a, 97), pos(b, 97), pos(b, 99.9), pos(a, 99.9), 0x4a6482, site.bank.metal)
    f.strut(pos(a, 14), pos(a, 99.9), 0.18, 0.22, i % 4 ? 0x9cacb8 : 0xced4dc)
    f.b.quad(pos(a, 99.75), pos(b, 99.75), f.at(0, 99.75, 0), f.at(0, 99.75, 0), 0x93999b)
  }
  f.b.tube(f.at(-5, 100, 0), f.at(-5, 101.18, 0), 12.5, 0x64717d, site.bank.matte, 28)
  for (let j = -10; j < 10; j++) {
    const x = j * 4.8
    f.strut(
      f.at(x, 14 + 2 * Math.sin(j), 24.9),
      f.at(x + 4.8, 14 + 2 * Math.sin(j + 1), 24.9),
      1.16,
      2.95,
      cream,
    )
    if (j % 2 === 0) f.box(x, 7.1, 24.5, 1.1, 14.08, 0.95, cream)
  }
  f.sign(0, 92.3, 21.4, 19.15, 3.04, 'AJ HOTEL')
  f.sign(0, 10.8, 25.69, 22.4, 4.32, '6+ PLAZA', '', '#343c43')
  walkway(site, 74, -106, 131, -114, 6.1, 4.8)
}

function liujia(site: Site) {
  const f = site.frame(61, -96, 99)
  const { bank } = site
  f.block(0, 0, 0, 44, 8.41, 29, 0xb4b5b3, site.glass)
  f.box(0, 8.68, 0, 46, 1.03, 34, silver)
  f.box(0, 10.23, 16.7, 46, 2.13, 1.58, cream)
  f.box(0, 16.25, 1.2, 55, 0.69, 41, cream)
  for (let u = -21; u <= 21; u += 7) {
    f.b.tube(f.at(u, 0, 17.22), f.at(u, 13.4, 17.22), 0.48, cream, bank.plain)
    for (const s of [-1, 1]) f.strut(f.at(u, 12, 17.22), f.at(u + s * 3.44, 16, 17.22), 0.35, 0.43)
    f.box(u, 15.43, 1.22, 0.23, 0.46, 40, cream)
  }
  f.sign(0, 17.12, 20, 18.8, 3.86, '六 家 車 站', 'Liujia Station', '#ced6d6', '#1e4878')
  f.doors(0, 14.86, 5)
  forecourt(f, 53, 15, 15)
  visitors(f, 17, 29, 9)
  for (const s of [-1, 1]) {
    const x = 16.5 * s
    f.strut(f.at(x, 0.25, 26), f.at(x, 8.69, 14), 3.3, 0.57, silver)
    for (let k = 0; k < 20; k++) f.box(x, 0.61 + k * 0.426, 26 - k * 0.603, 3.47, 0.45, 0.7, cream)
    for (const d of [-1, 1])
      f.strut(f.at(x + 1.65 * d, 1.41, 26), f.at(x + 1.65 * d, 9.99, 14), 0.15, 0.105, dark)
  }
  walkway(site, 23, -53, 57, -77, 6.6, 6.3)
}

function vault(f: Block) {
  const { site } = f
  function edge(j: number) {
    const t = j / 32
    const v = (38 - 17.4) / (40 - 10 * t)
    const u = -57 + 113 * t + v * (4.5 - 4.5 * t)
    const inner = 26.95 + 1.95 * Math.sin(t * Math.PI)
    const outer = 25.7 + 2.1 * Math.sin(t * Math.PI) - 25.2 * t ** 2.84
    return { u, h: inner * (1 - v) + outer * v + 2.95 * Math.sin(v * Math.PI) - 0.41 }
  }
  for (let j = 0; j < 32; j++) {
    const a = edge(j),
      b = edge(j + 1)
    const A = f.at(a.u, a.h, 38),
      B = f.at(b.u, b.h, 38)
    f.b.quad(
      f.at(a.u, 0.06, 38),
      f.at(b.u, 0.06, 38),
      B,
      A,
      0xbcdae1,
      site.lobby,
      [j / 12, 0, (j + 1) / 12, (a.h + b.h) / 47],
      0.68,
    )
    f.strut(f.at(a.u, 0, 38.22), A, 0.21, 0.23, 0x899599)
    f.strut(A, B, 0.4, 0.5)
    for (let h = 4; h < Math.min(a.h, b.h); h += 4)
      f.box((a.u + b.u) / 2, h, 38.14, b.u - a.u, 0.14, 0.12, silver)
  }
  f.block(-42, 0, 33, 24, 14, 16, 0xbab8ae, site.bank.concrete, 3, 3)
  for (let h = 1; h <= 13; h++) f.box(-42, h, 41.01, 24, 0.066, 0.11, 0x969389)
  f.box(-42, 7.27, 41.04, 3.7, 14.28, 0.91, 0x969995)
  for (let j = -3; j <= 3; j++) {
    const u = j * 6
    f.box(u, 12.11, 39.51, 0.16, 23.84, 2.27, silver)
    f.box(u, 7.51, 39.41, 0.27, 15.14, 0.7, cream)
  }
  f.box(0, 4.63, 39.49, 49, 0.78, 2.68, cream)
  f.doors(0, 38.61, 8)
  f.doors(-19, 38.61, 5)
  f.doors(19, 38.61, 5)
  hsrSign(f, 0, 6.69, 40.91, 17.79)
  // The outer corner of the shell terminates on a sloping concrete shoe.
  f.strut(f.at(47, 9.21, 46.32), f.at(57, 0.32, 47.39), 1.62, 1.13, cream)
  f.box(55, 0.76, 47.22, 6.71, 1.41, 4.11, cream)
  forecourt(f, 103, 38, 33, true)
  f.pad(0, 83, 118, 34, 0xbcb8aa, 0.177)
  for (let i = -5; i <= 5; i++) f.pad(i * 9, 84, 0.32, 31, 0x948b81, 0.183)
  for (const s of [-1, 1]) {
    hedge(f, 29 * s, 79, 14.32, 2.9)
    trees(f, 29 * s, 79, 2, 6, 6.43, false)
    lamp(f, 16 * s, 78, 6.42)
    lamp(f, 47 * s, 86, 6.42)
  }
  trees(f, -35, 63, 3, 10.4, 7.3)
  visitors(f, 43, 56, 27)
}

export function hsinchu(site: Site) {
  const f = site.frame(0, -10, -90)
  f.block(0, 0, 0, 194, 12.05, 38.2, 0xc2c6c2, site.glass)
  for (const s of [-1, 1]) {
    const face = site.frame(0, -10, -90 * s)
    face.box(0, 6, 23, 141, 12, 10, 0xb9b8b1, site.bank.concrete, 4)
    face.block(0, 0, 31.84, 108, 11.71, 10, 0xbabdbb, site.glass)
    vault(face)
    face.box(0, 12.55, 21, 325, 1.34, 3, 0x9ea4a4)
  }
  shelter(f, -101, 41, 81, 8, 5.37)
  bus(f, -87, 46, 0x4f96ad)
  taxis(f, -69, 54.8, 5)
  liujia(site)
  wishun(site)
}

function fengfu(site: Site) {
  // A red-brick station front with a lattice of pale fins over the entry.
  const f = site.frame(-149, -12, 111)
  f.block(0, 7, 0, 65, 7.01, 31, 0xbc8970, site.glass)
  f.box(0, 7.02, 14.55, 65, 13.93, 8, 0x974a37)
  f.box(0, 15.21, 0, 70, 0.59, 36, cream)
  f.block(0, 0, 17.85, 26, 17.82, 6, 0x94b5c9, site.glass)
  for (let j = -6; j <= 6; j++) f.box(j * 2.21, 9.7, 21.3, 0.31, 19.3, 1.63, cream)
  for (let j = 0; j <= 8; j++) f.box(0, 2 + j * 2.05, 21.31, 26.9, 0.21, 1.63, cream)
  f.doors(0, 21.28, 6)
  shelter(f, 0, 25.79, 18, 8.5, 5)
  f.sign(0, 6.93, 22.19, 13.6, 2.96, '豐 富 車 站', 'Fengfu Station', '#8c5133')
  for (let j = -2; j <= 2; j++) {
    const a = j * 0.89
    f.b.tube(
      f.at(4.06 * Math.sin(a), 11 + 3.37 * Math.cos(a), 22.4),
      f.at(4.06 * Math.sin(a), 11 + 3.37 * Math.cos(a), 22.54),
      0.68,
      cream,
      site.bank.metal,
      8,
    )
    f.strut(
      f.at(3.4 * Math.sin(a), 10.9 + 2.8 * Math.cos(a), 22.5),
      f.at(2.1 * Math.sin(a), 10 + 2 * Math.cos(a), 22.5),
      0.21,
      0.22,
      cream,
    )
  }
  for (const s of [-1, 1]) {
    f.strut(f.at(32 * s, 0.25, 21), f.at(16 * s, 7.1, 21), 3.6, 0.7, cream)
    for (let k = 0; k < 18; k++) f.box((32 - 0.88 * k) * s, 0.4 + k * 0.39, 21, 1, 0.42, 3.55, silver)
  }
  forecourt(f, 46, 19, 20)
  visitors(f, 21, 23, 10)
  const path = site.frame(-91, -23, -90)
  path.pad(0, 0, 7.34, 106, 0xb78770, 0.295)
  shelter(path, -1, -7, 6, 87, 4.51)
}

export function miaoli(site: Site) {
  viaductHall(site, -17, 135, 39)
  for (const s of [-1, 1]) {
    const a = site.frame(0, -17, 90 * s)
    a.block(0, 0, 30.5, 86, 20.8, 19, 0xbed4db, site.glass)
    atrium(a, 40.11, 84, 0, 20.6, 42)
    for (const y of [0.8, 7.2, 20.13]) a.box(0, y, 40.2, 87, 1.15, 0.98, cream)
    a.box(0, 21.21, 33.8, 95, 0.64, 29, cream)
    a.box(0, 22.49, 27, 88, 0.39, 21, silver)
    for (let u = -43; u <= 43; u += 5.375) {
      a.box(u, 10.58, 43.13, 0.81, 21.25, 1.03, cream)
      a.box(u, 20.24, 44, 0.51, 0.91, 9, silver)
      a.strut(a.at(u, 17.24, 43), a.at(u, 20, 47.5), 0.19, 0.29)
    }
    for (let j = -40; j <= 40; j++) a.box(j * 1.14, 21.7, 46.5, 0.116, 0.52, 4.85, cream)
    shelter(a, 0, 45, 21)
    a.doors(0, 40.8, 7)
    hsrSign(a, 0, 7.22, 43.71, 16)
    forecourt(a, 86, 40.7, 22, true)
    visitors(a, 43.2, 38, 15)
  }
  const f = site.frame(0, -17, 90)
  dropoff(f, 0, 69.3, 114, 12.7, -4.3)
  f.pad(0, 86, 78, 21, 0x799653, 0.152, site.bank.grass)
  f.pad(0, 86, 11, 20.5, 0xb57356, 0.171)
  for (const s of [-1, 1]) hedge(f, s * 20.2, 77.2, 25, 2.4)
  for (const s of [-1, 1]) trees(f, s * 25, 85, 3, 8, 7.1)
  taxis(f, 9, 67, 5)
  bus(f, 87, 48, 0x82b96d)
  fengfu(site)
  const round = site.frame(-118, -316, 36)
  // Keep the actual mapped shoreline. Only build the raised apron and
  // bridge here so the turning area and car park remain on dry land.
  for (let i = 0; i < 52; i++) {
    const a = (i * Math.PI) / 26,
      b = ((i + 1) * Math.PI) / 26
    const path = (t: number) => round.at(23.2 * Math.sin(t), 0.289, 23.2 * Math.cos(t))
    site.deck.triangle(round.at(0, 0.289, 0), path(a), path(b), 0xc4baaa, site.stone, 5.2)
    round.strut(path(a), path(b), 0.29, 0.35, 0xa2937b)
  }
  const bridge = site.frame(-163, -321, 0)
  bridge.box(0, 0.44, 0, 3.24, 0.46, 30.4, 0xa07e54, site.stone, 3.3)
  for (const s of [-1, 1]) {
    bridge.box(1.53 * s, 1.59, 0, 0.14, 0.14, 30.4, 0x805b3d)
    for (let j = -15; j <= 15; j += 3) bridge.box(1.53 * s, 1.07, j, 0.16, 1.16, 0.16, 0x805b3d)
  }
  round.pad(0, 30.2, 7, 28, 0xd4cdb8, 0.315)
  round.sign(0, 6.22, 17.92, 4.55, 1.2, '客 家 圓 樓', '', '#61402f')
  for (const s of [-1, 1]) {
    trees(round, 31 * s, 22, 4, 5.81, 6.1, false)
    round.box(s * 2.2, 3.12, 17.57, 0.87, 6.02, 0.99, cream)
  }
  visitors(round, 18.3, 6.51, 9)
}

function xinwuri(site: Site) {
  const { bank } = site
  const f = site.frame(147, -272, 186)
  f.box(0, 8, 0, 207, 2.1, 65, 0xb3b7b5, bank.concrete, 4)
  f.block(0, 9, 0, 204, 9.8, 60, 0xc8dfdb, site.glass)
  for (let u = -92; u <= 98; u += 12.5) {
    f.box(u, 4, 27, 1.45, 8, 1.45, cream)
    f.box(u, 4, -25, 1.45, 8, 1.45, cream)
    for (const s of [-1, 1]) f.strut(f.at(u, 14, 20 * s), f.at(u + 3.65, 19.07, 31 * s), 0.31, 0.34)
  }
  f.box(0, 19.46, 0, 214, 1.27, 70, cream, bank.metal)
  f.block(0, 0.1, 37, 32, 23, 14, 0x7b9aba, site.glass)
  f.box(13, 11.54, 44.26, 6, 22.94, 0.9, cream)
  for (let j = 0; j < 20; j++) f.box(-3, 3.1 + j * 0.98, 44.75, 25, 0.19, 1.41, dark, bank.metal)
  f.doors(-3, 44.56, 4)
  f.box(-3, 7.2, 47, 12, 0.47, 6.76, cream)
  for (let j = -2; j <= 2; j++)
    f.strut(f.at(-3 + j * 2.76, 7.32, 50), f.at(-3 + j * 2, 13, 44.61), 0.14, 0.16, cream)
  f.sign(0, 15.2, 45.6, 23.61, 5.06, '新 烏 日 車 站', 'Xinwuri Station', '#344a59')
  forecourt(f, 49, 43, 27)
  visitors(f, 48, 28, 11)
  const mrt = site.frame(167, -239, -1)
  mrt.block(0, 7, 0, 177, 9.1, 21, 0xd8ece7, site.glass)
  mrt.box(0, 9.41, 0, 179, 1.63, 22, 0x338864)
  mrt.box(0, 16.52, 0, 181, 0.92, 26, 0xd7dfde)
  for (let u = -85; u <= 85; u += 10) {
    mrt.box(u, 11.53, 11.15, 0.54, 9.12, 0.57, cream)
    mrt.box(u, 7.9, 0, 0.8, 0.99, 24, 0x95a0a3)
  }
  mrt.sign(-31, 11.99, 11.79, 27, 5.15, '高 鐵 臺 中 站', 'HSR Taichung Station', '#167255')
  mrt.block(6, 0.28, 15, 19, 9, 12, 0xd0dde3, site.glass)
  mrt.doors(6, 21.62, 6)
  walkway(site, 36, -208, 96, -245, 6.24, 12.1)
  walkway(site, 80, -248, 122, -277, 7.86, 13)
}

export function taichung(site: Site) {
  viaductHall(site, -54, 317, 49)
  for (const s of [-1, 1]) {
    const f = site.frame(0, -54, 90 * s)
    f.block(0, 0, 31, 320, 11.85, 13, 0x99dce7, site.glass, 4, 2.53)
    f.box(0, 12.38, 31, 325, 1.53, 16.24, cream)
    for (const h of [3.63, 7.45, 10.58]) f.box(0, h, 37.61, 319, 0.24, 0.39, dark, site.bank.metal)
    f.strut(f.at(-163, 25.51, 29), f.at(163, 25.51, 29), 21, 0.74, 0xe7e6de)
    f.box(0, 13.67, 37, 324, 1.29, 2.74, silver)
    for (let u = -156; u <= 156; u += 12) {
      f.box(u, 8.44, 32, 1.17, 16.9, 1.37, cream)
      for (const d of [-1, 1]) {
        f.strut(f.at(u, 13, 34), f.at(u + 5.97 * d, 24.98, 36), 0.68, 0.74)
        f.strut(f.at(u, 18.8, 34), f.at(u, 25, 29 + d * 10), 0.29, 0.47)
      }
    }
    for (const x of [-109, -41, 29, 104]) {
      f.doors(x, 37.99, 6)
      shelter(f, x, 42, 23, 9, 5.2)
      f.sign(x, 6.5, 46.57, 15, 2.24, '高 鐵 台 中 站', 'HSR TAICHUNG STATION', '#374955')
      visitors(f, 40, 18, 6, x)
    }
    forecourt(f, 297, 38.3, 13, true)
    dropoff(f, 0, 57, 311, 11.74, 104)
    trees(f, 0, 50, 17, 16, 7)
    for (const u of [-118, -74, -24, 22, 66, 135]) {
      hedge(f, u, 67, 23, 3.81)
      trees(f, u, 67, 3, 8, 7.22, false)
    }
    taxis(f, -56, 55, 6)
    bus(f, 72, 56, 0x768bbc)
    if (s === -1) {
      // Eastern forecourt between the garage and the bus bays.
      f.pad(107, 90, 92, 54, 0xbebdb2, 0.194)
      for (let j = 0; j < 7; j++) f.pad(74 + 10 * j, 90, 0.43, 54, 0x888b84, 0.218)
      for (const u of [58, 130]) {
        hedge(f, u, 88, 28.5, 4.6)
        trees(f, u, 88, 4, 7.5, 8.17, false)
      }
      for (const u of [68, 101, 134]) lamp(f, u, 79, 7.8)
    }
  }
  xinwuri(site)
}

export function changhua(site: Site) {
  viaductHall(site, -30, 179, 37)
  const f = site.frame(48, -28, 90)
  const { bank } = site
  // The canopy projects well beyond the glass and tapers diagonally over
  // the forecourt. Its open outer bay is planted with real trees.
  f.block(0, 0, -1.7, 130, 16.62, 36, 0xd5d4af, site.glass, 4.3, 2.63)
  atrium(f, 16.42, 128, 0.3, 16.4, 48, 0xe4d9b8)
  const front = (x: number) => 28.73 - (5.51 * x) / 69
  const height = (x: number) => 18.14 + x * 0.028
  const shade = 0x716554
  for (let j = 0; j < 24; j++) {
    const x = -69 + j * 5.75,
      z = x + 5.75
    const corner = (u: number) => f.at(u, height(u), front(u))
    f.b.quad(corner(x), corner(z), f.at(z, 16.82, -25), f.at(x, 16.82, -25), 0xa49678, bank.metal)
    f.strut(corner(x), corner(z), 0.46, 1.1, shade)
    f.strut(f.at(x, 16.5, -25), corner(x), 0.35, 0.57, shade)
    if (j % 2 === 0) {
      f.b.tube(f.at(x, 0, front(x) - 1.62), f.at(x, height(x), front(x) - 1.62), 0.32, 0x857866, bank.metal)
      for (const d of [-1, 1])
        f.strut(f.at(x, 14.1, front(x) - 1.62), f.at(x + d * 3, 17, front(x) - 3), 0.163, 0.24, silver)
    }
    f.strut(f.at(x, 16.65, 18.61), f.at(z, 16.65, 18.61), 0.17, 0.13, 0xf5d683, site.glow)
  }
  forecourt(f, 144, 15.5, 30, true)
  for (const d of [-1, 1]) {
    f.doors(18.6 * d, 16.78, 6)
    trees(f, 41 * d, 20, 5, 6.72, 8.3)
  }
  clock(f, 0, 9.8, 16.88, 1.72)
  hsrSign(f, 0, 5, 16.96, 15.5)
  visitors(f, 22, 54, 20)
  taxis(f, -56, 51, 4)
  walkway(site, 16, -28, 31, -28, 6.55, 15)
  const plaza = site.frame(129, -31, 90)
  plaza.pad(0, 0, 132, 58, 0xbcb7a6, 0.238)
  for (const side of [-1, 1]) {
    for (let i = -2; i <= 2; i++) {
      const x = i * 24 + side * 6
      plaza.pad(x, side * 14, 19.2, 10.8, 0x749347, 0.271, bank.grass)
      trees(plaza, x, side * 14, 3, 6.12, 7.64, false)
      lamp(plaza, x, side * 6.61)
      for (let j = 0; j < 4; j++)
        plaza.box(x + j * 4.5 - 6.75, 0.62, side * 8.91, 4.28, 0.55, 1.2, j % 2 ? 0x986f58 : 0x8a933b)
    }
  }
  plaza.pad(0, 0, 68, 6, 0x648485, 0.286, bank.glass)
  const hotel = site.frame(238, -39, -90)
  hotel.block(0, 0, 0, 50, 38.64, 45, 0xf4f1e4)
  for (let h = 4; h <= 39; h += 3.87) hotel.box(0, h, 0, 51, 0.91, 45.8, 0xe4ded6)
  for (let u = -22; u <= 22; u += 5.5) hotel.box(u, 19.53, 22.89, 0.84, 39, 0.91, 0x523f38, bank.metal)
  for (const d of [-1, 1]) {
    hotel.box(22.3 * d, 20.9, 0, 6.39, 38.33, 46.51, cream)
    hotel.box(19 * d, 21.71, 24.3, 2.04, 39.69, 1.44, 0x6d594e)
  }
  hotel.box(0, 39, 0, 54, 0.61, 48, cream)
  hotel.box(0, 41, 0, 39, 3.56, 33, 0x61524b)
  hotel.sign(0, 37, 23.78, 29, 4.3, 'FLORAMOS HOTEL', '馥 御 花 園 酒 店', '#524039')
  hotel.doors(0, 23, 5)
  shelter(hotel, 0, 27, 34, 8)
  forecourt(hotel, 54, 24, 14)
  trees(hotel, 0, 36.6, 6, 8.29, 6.33)
}
