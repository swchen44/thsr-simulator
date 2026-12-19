import { type Site, type Block, cream, silver, dark, teal } from './kit.ts'
import { firstPlaza } from './outlets.ts'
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
  visitors,
  walkway,
} from './details.ts'

function banded(f: Block, width: number, depth: number, h: number, color: number) {
  f.block(0, 0, 0, width, h, depth, 0xf2f2eb, f.site.windows, 3.95, 3.45)
  for (let v = 4; v < h; v += 4) f.box(0, v, 0, width + 0.6, 0.59, depth + 0.65, color)
  for (const side of [-1, 1]) f.box((width / 2 - 1.24) * side, h / 2, 0, 2.65, h, depth + 0.93, color)
  f.box(0, h + 1.47, 0, width * 0.76, 2.95, depth * 0.73, 0x989a98)
  for (let j = -2; j <= 2; j++) f.box(j * 4.6, h + 3.31, 0, 3.97, 1.21, 5.81, silver, f.bank.metal)
}

export function nangang(site: Site) {
  const { bank } = site
  const f = site.frame(-30, -80, -90)
  const brick = 0x9c4d37
  f.block(0, 0, 0, 208, 25, 63, 0xc5cbca, site.glass, 4.2, 2.45)
  f.box(0, 24.5, 0, 208.6, 2, 64, brick)
  // The shopping podium steps back below two blue curtain-wall towers.
  for (const s of [-1, 1]) {
    const wing = 55 * s
    f.box(wing, 15.9, 30, 84, 19.6, 5, brick)
    f.block(wing, 2, 33, 79, 17.63, 5, 0xcce8fb, site.glass, 4.21, 2.4)
    for (let j = 0; j < 5; j++) f.box(wing, 3.1 + j * 4.12, 35.72, 81, 0.52, 1.14, silver, bank.metal)
    for (const u of [-40, 40]) f.box(wing + u, 16.2, 34, 1.13, 20.1, 5.3, brick)
    f.box(wing, 21.7, 35.46, 47, 1.47, 0.37, 0x8c392f)
    f.sign(wing, 22.16, 35.85, 19.7, 3.82, 'CITYLINK', '', '', '#fff8ef')
    const t = site.frame(-32, s < 0 ? -148 : -27, -90)
    t.block(0, 25, 0, 60, 110, 34, 0xb9dbf6, site.windows, 4.2, 3.34)
    for (const end of [-1, 1]) {
      t.box(end * 29.81, 81.66, 0, 2.49, 113.4, 35.49, 0xd2d0cd)
      t.box(end * 28, 81, 0, 0.53, 111, 35.7, 0x4f6878, bank.metal)
      for (let j = -8; j <= 8; j++) {
        const u = j * 3.2
        t.box(u, 81, end * 17.2, 0.27, 112, 0.57, 0xb8cbd0, bank.metal)
      }
      for (let j = 1; j <= 26; j++) t.box(0, 25 + j * 4.18, end * 17.12, 56, 0.24, 0.53, 0x829fac, bank.metal)
      for (let j = -2; j <= 2; j++) t.box(end * 31.2, 80, j * 4, 0.31, 110, 2.88, 0x668390, bank.glass)
    }
    t.box(0, 134.41, 0, 56, 3.43, 34.7, 0x7994a3, bank.metal)
    t.box(0, 137.22, 0, 49, 3.5, 26, 0x9ea7ab)
    for (let x = -18; x <= 18; x += 6) t.box(x, 139.5, -1, 4.87, 1.1, 8.25, dark)
    t.sign(0, 130.6, 17.85, 23, 3.35, s < 0 ? '南 港 車 站' : 'CITYLINK')
    f.doors(wing, 35.88, 5)
    trees(f, wing, 45.8, 6, 11, 8.7)
  }
  f.block(0, 0, 33, 26, 21, 7, 0xa3c7e1, site.glass)
  f.doors(0, 36.7, 7)
  shelter(f, 0, 40, 26)
  f.box(0, 23.94, 36.42, 32, 1.65, 9, brick)
  f.sign(0, 17.3, 36.72, 21, 5.15, '南 港 車 站', 'NANGANG STATION')
  f.pad(0, 41, 212, 13, 0x9e6d56, 0.295)
  forecourt(f, 45, 36.4, 22, true)
  dropoff(f, 0, 56.3, 211, 10, 23)
  for (const s of [-1, 1]) {
    hedge(f, s * 53, 63.7, 72, 3.52)
    trees(f, s * 53, 64, 7, 10, 9.64, false)
    for (let j = 0; j < 5; j++) lamp(f, s * (19 + j * 19), 61, 7.62)
  }
  visitors(f, 37, 27, 18)
  taxis(f, -84, 51, 5)
  bus(f, 74, 53, 0x527d91)
  const g = site.frame(-38, 108, -84)
  banded(g, 83, 42, 26, 0xd7c9ba)
  g.sign(0, 21, 22, 24, 5, 'Global Mall', '', '#9b2f31')
  walkway(site, -48, 21, -46, 69, 7, 8)
  const park = site.frame(82, -23)
  park.pad(0, 0, 63, 91, 0x869b5d, 0.098, bank.grass)
  for (const side of [-1, 1]) trees(park, 0, side * 38, 7, 8.2, 10.4, false)
  for (let j = 0; j < 8; j++) {
    park.pad(-12 + j * 3, 0, 1.32, 19, 0xd4af7f, 0.12)
    if (j % 2 === 0) lamp(park, -12 + j * 3, -12, 4.2)
  }
  const back = site.frame(-30, -80, 90)
  back.box(0, 8, 37, 207, 16, 12, brick)
  back.block(0, 2, 43, 206, 11, 2, 0xa1c7d4, site.glass)
  back.doors(0, 44.3, 7)
  back.sign(0, 15, 44.39, 26, 4, '南 港 車 站', 'NANGANG STATION')
  shelter(back, 0, 47, 68)
}

function shinKong(site: Site) {
  const t = site.frame(-204, -140, 101)
  const pink = 0xba9280
  // Department store, tiered setbacks and the stepped crown above the
  // narrow office shaft are different silhouettes from each approach.
  t.block(0, 0, 0, 39, 49, 84, 0xf5ece4)
  for (let j = 0; j < 10; j++) t.box(0, 7 + j * 4.4, 0, 40, 1.97, 84.84, pink)
  t.box(0, 26, 42.4, 32.4, 32, 0.85, 0xb35448)
  t.sign(0, 41, 42.91, 32, 5.8, '新 光 三 越')
  t.sign(0, 25.2, 42.91, 28, 4.4, 'TAIPEI', '', '', '#fff1db')
  for (let j = 0; j < 6; j++) t.box(0, 50 + 3 * j, 0, 39 - j, 3.42, 81 - j * 6, pink)
  t.block(0, 65, 0, 32.4, 150, 42.1, 0xe9c9ba, site.windows, 3.92, 3.5)
  for (let j = 0; j < 37; j++) t.box(0, 67 + 3.96 * j, 0, 33.4, 1.25, 43, pink)
  for (const s of [-1, 1]) {
    for (const j of [-2, -1, 1, 2]) {
      t.box(7.84 * j, 140, 20.8 * s, 1.16, 151, 1.36, pink)
      t.box(16.14 * s, 140, 9.97 * j, 1.27, 151, 1.01, pink)
    }
  }
  for (let j = 0; j < 7; j++) {
    t.box(0, 214 + j * 2.6, 0, 32 - j * 3.8, 2.72, 42 - j * 4.37, j % 2 ? 0x8a6661 : 0xc09783)
    for (const s of [-1, 1]) t.box((13.5 - j * 1.9) * s, 216 + j * 2.42, 0, 1.28, 5, 40 - j * 4.46, pink)
  }
  t.box(0, 232.2, 0, 7.1, 9, 11, 0x956454)
  t.box(0, 240.17, 0, 2.1, 8, 3, pink)
  for (const s of [-1, 1]) t.box(16 * s, 218, 0, 2, 11, 9, 0x906354)
  const a = site.frame(-193, -88, 100)
  banded(a, 36, 84, 99, 0xc1a28a)
  a.box(0, 76, 42.8, 22, 40, 1, 0x8e7c76)
  a.sign(0, 90, 43.45, 21, 4, '亞 洲 廣 場')
  banded(site.frame(-168, -36, 100), 45, 45, 75, 0xcec2b6)
}

export function taipei(site: Site) {
  const f = site.frame(21, 3, -90)
  const sandstone = 0xb08d76,
    red = 0x694136
  f.block(0, 0, 0, 136, 28.85, 98, 0xbab2a6, site.windows, 4.3, 2.9)
  // The principal elevations are recessed behind a full perimeter arcade.
  for (let side = 0; side < 4; side++) {
    const a = site.frame(21, 3, -90 + side * 90)
    const w = side % 2 === 0 ? 146 : 109,
      z = side % 2 === 0 ? 54.5 : 73
    const n = side % 2 === 0 ? 18 : 14
    for (const y of [8.87, 17.86, 24.88, 26.15]) {
      a.box(0, y, z - 1.9, w + 1.07, 0.7, 6.8, sandstone)
      a.box(0, y - 0.67, z - 0.7, w + 0.4, 0.6, 3.63, red)
    }
    for (let j = 0; j <= n; j++) {
      const u = w * (j / n - 0.5)
      a.box(u, 13.41, z, 1.72, 26.32, 2.52, sandstone)
      a.box(u, 1.12, z, 2.05, 2.23, 2.8, 0x866c59)
      a.box(u, 26.6, z, 2.52, 2.31, 2.89, sandstone)
      if (j === n) continue
      const mid = u + w / (n * 2)
      a.box(mid, 13.9, z - 2.1, 0.75, 9, 1.2, sandstone)
      for (let k = -1; k <= 1; k++) a.box(mid + k * 2.01, 21.33, z - 0.8, 0.49, 7.18, 1.8, sandstone)
      a.box(mid, 7.64, z - 1.3, 5.6, 0.17, 0.27, cream, site.glow)
    }
    a.box(0, 27.43, z, w + 5.9, 2.42, 9.3, 0x744835)
    for (let j = 0; j < 2 * n; j++) {
      a.box(w * ((j + 0.5) / (n * 2) - 0.5), 27.36, z + 3.4, 0.93, 2.24, 2.4, 0xa27c60)
    }
    a.box(0, 28.94, z - 0.76, w + 11.8, 1.24, 12.97, 0x805042)
    a.box(0, 29.71, z, w + 13.75, 0.46, 13.11, 0xefdbc0)
    for (const k of [-1, 1]) {
      a.doors(k * w * 0.166, z - 3.95, 4)
      a.box(k * w * 0.166, 5.21, z + 1.2, 14.6, 0.61, 10.33, sandstone)
      a.box(k * w * 0.166, 5.52, z + 6.36, 14.6, 0.23, 0.27, cream, site.glow)
    }
    a.doors(0, z - 3.95, 6)
    a.box(0, 6.02, z + 1, 21, 0.77, 10.4, sandstone)
    a.box(0, 11.07, z + 1.85, 30, 5.1, 0.59, 0x5e3931)
    a.sign(0, 11.16, z + 2.2, 26.2, 4.81, '臺 北 車 站', 'TAIPEI MAIN STATION', '', '#ffedc7')
  }
  f.box(0, 29.87, 0, 155, 0.9, 122, 0x864b37)
  // Roof and atrium lantern are imported as a Blender shell.
  forecourt(f, 158, 52, 28, true)
  f.pad(0, 104, 186, 72, 0xb5afa6, 0.139)
  for (let j = -8; j <= 8; j++) f.pad(j * 10.2, 110, 0.7, 59, 0x8a8c88, 0.144)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const x = s * (30.5 + 21 * j)
      hedge(f, x, 96, 15.24, 3.7)
      trees(f, x, 96, 2, 7.5, 8.85, false)
      lamp(f, x + 3.5 * s, 99, 7.9)
    }
    f.box(s * 20.82, 3.37, 61.65, 0.91, 3.1, 0.32, 0x743634)
    f.sign(s * 20.82, 3.37, 61.85, 1.83, 0.88, s === 1 ? '南 1' : '南 3', '', '#773f34')
  }
  for (let i = -1; i <= 1; i++) {
    f.pad(i * 25, 73, 6.7, 24, 0xdbccb4, 0.355)
    visitors(f, 59.3, 18, 14, i * 25)
  }
  trees(f, -56, 74, 4, 8.6, 8.3)
  trees(f, 56, 74, 4, 8.6, 8.3)
  taxis(f, -60, 86, 6)
  const north = site.frame(21, 3, 90)
  shelter(north, 2, 64, 114)
  bus(north, -30, 70, 0x248f8f)
  bus(north, 3, 70, 0xb65e2e)
  trees(north, 0, 77, 12, 10, 9.3)
  const q = site.frame(192, 12, -89)
  q.block(0, 0, 0, 120, 25, 80, 0x9d9596, site.glass)
  for (let j = 0; j < 4; j++) q.box(0, 8 + j * 5.1, 0, 121, 1.44, 81, 0x6e605a)
  for (let j = -1; j <= 1; j++) {
    const u = j * 39.4
    q.block(u, 25, 0, 36, 34.6, 60, 0xd2c0aa)
    for (let k = 0; k < 8; k++) q.box(u, 28.34 + k * 4.05, 0, 37, 1.03, 61, 0x857665)
    q.box(u, 60.7, 0, 28, 2.1, 50, dark)
    for (const s of [-1, 1]) q.box(u + s * 16.39, 42, 0, 2.04, 35, 62, 0xb1a592)
  }
  q.box(0, 15.2, 40.9, 30, 14, 1.3, 0x423733)
  q.sign(0, 15.4, 41.57, 27, 7.1, '京 站', 'Q SQUARE')
  q.doors(0, 40.6, 8)
  shelter(q, 0, 45, 104)
  const hub = site.frame(196, 117, -89)
  banded(hub, 101, 75, 38, 0x9d9586)
  hub.sign(0, 12.8, 38.52, 30, 5.43, '臺 北 轉 運 站', 'TAIPEI BUS STATION', '#203645')
  shelter(hub, 0, 41, 88)
  shinKong(site)
}

function arch(f: Block, x: number, z: number, w: number, h: number, ink: number) {
  const rim = (u: number) => f.at(x + (u * w) / 2, h - 1.89 * u * u, z)
  for (let j = 0; j < 12; j++) {
    const a = j / 6 - 1,
      b = (j + 1) / 6 - 1
    f.strut(rim(a), rim(b), 1.1, 0.91, ink, f.bank.plain)
    f.b.quad(rim(a), rim(b), f.at(x + (b * w) / 2, h + 2.44, z), f.at(x + (a * w) / 2, h + 2.44, z), ink)
  }
  for (const s of [-1, 1]) f.box(x + (s * w) / 2, (h - 2) * 0.5, z, 2.47, h - 1.2, 1.19, ink)
}

export function banqiao(site: Site) {
  const f = site.frame(78, 18, -80)
  const rock = 0xccaa97,
    highlight = 0xe0c2ac
  f.block(0, 0, 0, 186, 15.9, 104, 0xbca092, site.glass)
  f.box(0, 13.81, 0, 187.7, 4.19, 105.01, rock)
  f.box(0, 18, 0, 163, 4.18, 76, rock)
  for (const s of [-1, 1]) {
    const a = site.frame(78, 18, s === 1 ? -80 : 100)
    for (let j = -4; j <= 4; j++) {
      const u = j * 19.6
      arch(a, u, 56, 19.55, 8, rock)
      if (Math.abs(j) < 2) a.doors(u, 52.3, 5)
    }
    a.box(0, 11.41, 55, 181, 2, 3.74, rock)
    a.box(0, 15.81, 53.12, 181, 0.86, 4, highlight)
    a.sign(0, 10.67, 57.19, 20, 3.82, '板 橋 車 站', 'BANQIAO STATION', '#ac9080', '#ffedb4')
    clock(a, 0, 14.69, 55.28, 1.48)
    for (let j = -8; j <= 8; j++) {
      if (!j) continue
      a.box(10.5 * j, 13.6, 53.5, 1.27, 3.89, 1.47, highlight)
    }
  }
  // Khaki stone piers project from the blue recessed windows. The two
  // square towers are linked by a setback, glazed central volume.
  for (const s of [-1, 1]) {
    const t = site.frame(s === -1 ? 93 : 111, s === -1 ? -40 : 29, -80)
    t.block(0, 17, 0, 40.1, 97.6, 42.4, 0xb3d5df, site.glass, 4.07, 2.39)
    for (let j = 0; j < 24; j++) t.box(0, 18.36 + 4.02 * j, 0, 41.3, 1.92, 43.8, rock)
    for (const d of [-1, 1]) {
      for (let j = -3; j <= 3; j++) {
        const w = Math.abs(j) === 3 ? 2.4 : 1.34
        t.box(j * 6.55, 66, d * 21.39, w, 97, 1.82, rock)
        t.box(d * 20.42, 66, j * 6.86, 1.83, 97, w, rock)
      }
    }
    t.box(0, 113.71, 0, 42.16, 1.12, 44.33, highlight)
    t.box(0, 115.2, 0, 44.5, 0.74, 46.3, rock)
    t.box(0, 116.4, 0, 47.12, 0.85, 48.2, highlight)
    t.box(0, 117.82, 0, 25.3, 2.35, 27, silver)
  }
  f.block(-19, 23, -23, 35.14, 64.33, 29, 0xc1e4fa, site.glass, 4.06, 2.93)
  for (let y = 24; y < 88; y += 4.1) f.box(-19, y, -23, 35.93, 0.64, 30, teal)
  forecourt(f, 146, 56, 29, true)
  dropoff(f, 0, 88, 175, 12.56, 0)
  for (const s of [-1, 1]) {
    hedge(f, s * 50, 99, 48, 2.83)
    trees(f, s * 50, 99, 5, 10, 10, false)
  }
  taxis(f, 27, 80.6, 5)
  visitors(f, 58, 92, 29)
  const plaza = site.frame(-93, 19, 74)
  plaza.pad(0, 0, 137, 63, 0xc9ae93, 0.33)
  for (const s of [-1, 1]) {
    hedge(plaza, s * 36.5, -20, 42, 3.1)
    hedge(plaza, s * 36.5, 20, 42, 3.1)
    trees(plaza, s * 36.5, 20, 5, 9, 10.8, false)
    trees(plaza, s * 36.5, -20, 5, 9, 10.8, false)
  }
  for (let i = -6; i <= 6; i++) {
    plaza.pad(i * 10, 0, 0.56, 62, 0x948878, 0.352)
    for (const s of [-1, 1]) lamp(plaza, i * 10, s * 28)
  }
  for (const s of [-1, 1]) trees(plaza, s * 60, 0, 4, 5, 10.46)
  // Curved ceramic landmark on the north side of the sunken plaza.
  const art = site.frame(-55, 29)
  for (let i = 0; i < 24; i++) {
    const t = (i * Math.PI) / 12
    const v = (a: number, y: number, r: number) => art.at(Math.sin(a) * r + y * 0.271, y, Math.cos(a) * r)
    const next = t + Math.PI / 12
    for (const [ya, ra, yb, rb] of [
      [0, 6, 7, 5.4],
      [7, 5.4, 16, 0.45],
    ]) {
      art.b.quad(
        v(t, ya, ra),
        v(next, ya, ra),
        v(next, yb, rb),
        v(t, yb, rb),
        i % 3 === 0 ? 0x73a8bc : 0x486d9c,
        site.bank.metal,
      )
      art.strut(v(t, ya, ra), v(t, yb, rb), 0.16, 0.14, cream)
    }
  }
  for (const s of [-1, 1]) {
    const gov = site.frame(-195 + s * 11, -6 + s * 44, 74)
    banded(gov, 45, 45, 135, 0xcebea1)
    for (const d of [-1, 1]) gov.box(d * 19.89, 68, 0, 5.6, 137, 47, 0xa9a190)
    gov.box(0, 138, 0, 36, 5, 39, 0xdcd2b3)
    gov.box(0, 141, 0, 26, 3, 35, 0xe7dbbd)
  }
  const gov = site.frame(-195, -6, 74)
  gov.block(0, 0, 0, 68, 74, 39, 0xc5dce2, site.glass)
  gov.sign(0, 51, 20, 33, 6, '新 北 市 政 府', 'NEW TAIPEI CITY')
  const twin = site.frame(-54, -182, 99)
  twin.block(0, 0, 0, 98, 14, 38, 0xd2bb96)
  for (const s of [-1, 1]) {
    const tower = site.frame(s > 0 ? -49 : -59, s > 0 ? -154 : -210, 99)
    const h = s > 0 ? 168 : 123
    tower.block(0, 14, 0, 32.4, h - 18, 33, 0x98b2cb, site.glass)
    for (let j = 16; j < h - 5; j += 3.81) tower.box(0, j, 0, 32.95, 0.6, 33.66, 0xb4aaa0)
    for (const d of [-1, 1]) {
      tower.box(14 * d, h / 2, 0, 3.82, h, 35, 0xbeab99)
      tower.box(0, h / 2, 15.92 * d, 34, h, 1.8, 0x6b8090, site.windows)
    }
    tower.box(0, h - 2, 0, 28, 3.8, 28, 0x9aa5a5)
    tower.box(0, h + 1, 0, 17, 3.2, 19, silver)
  }
  const mrt = site.frame(108, 167, 11)
  mrt.block(0, 7, 0, 118, 14.31, 30, 0xcde0e4, site.glass)
  for (let i = -52; i < 56; i += 13) mrt.box(i, 4, 0, 4, 8, 17, 0xb2b4b2)
  mrt.box(0, 20, 0, 120, 2.09, 32, 0xeaba35)
  mrt.sign(0, 15, 15.26, 19, 4.2, '板 橋', 'Y16 Banqiao', '#384046')
  shelter(site.frame(64, -164, 13), 0, 0, 59, 19)
  bus(site.frame(64, -164, 13), 16, 8, 0x8e5641)
}

export function taoyuan(site: Site) {
  const { bank } = site
  const f = site.frame(-2, 3, -90)
  f.block(0, 0, 0, 116, 15.81, 65, 0xc1d9df, site.glass, 4.13, 2.2)
  f.box(0, 16.02, 0, 124, 1.2, 74, 0xd6d9d6, bank.metal)
  for (let u = -53; u <= 53; u += 6.62) f.box(u, 16.89, 0, 0.14, 0.46, 68, silver, bank.metal)
  for (const a of [f, site.frame(-2, 3, 90)]) {
    atrium(a, 32.58, 116, 0, 15.5, 48)
    for (let j = -10; j <= 10; j++) {
      const u = 5.8 * j
      a.b.tube(a.at(u, 0.01, 35.6), a.at(u, 15.62, 35.6), 0.38, cream, bank.plain, 9)
      a.box(u, 15.03, 34.36, 0.48, 0.46, 4.2, silver)
    }
    for (let j = -2; j <= 2; j++) a.doors(j * 11.6, 33.08, 4)
    clock(a, 0, 9.7, 35.98, 1.54)
    hsrSign(a, 0, 5.5, 36.19, 14.6)
    forecourt(a, 118, 32.2, 27, true)
    // The broad paving continues past the two palm groves to the road.
    a.pad(0, 74.7, 118, 35.6, 0xbab9ad, 0.185)
    a.pad(0, 74.7, 27, 35.5, 0xd1cec3, 0.197)
    for (let j = 0; j < 5; j++) a.pad(0, 61 + j * 6, 112, 0.39, 0x787977, 0.208)
    for (const s of [-1, 1]) {
      hedge(a, 32 * s, 74, 31.6, 4.26)
      trees(a, 32 * s, 74, 4, 8.2, 7.14, false)
      a.pad(32 * s, 82, 31.6, 10, 0x799759, 0.224, bank.grass)
      lamp(a, 16 * s, 74, 6.4)
    }
    for (let j = 0; j < 6; j++)
      for (const s of [-1, 1]) palm(a, (26 + j * 5.65) * s, 48.47 + (j % 2) * 2.8, 9.1 + Math.cos(j) * 1.53)
    visitors(a, 38, 60, 17)
  }
  taxis(f, -40, 63.12, 6)
  const hub = site.frame(34, -75, 90)
  shelter(hub, -27, 0, 65, 9, 5.32)
  bus(hub, -34, 6, 0x8383ad)
  bus(hub, -9, 6, 0x408bb2)
  banded(site.frame(-4, -177, -90), 54, 85, 26, 0xbcbebd)
  const mrt = site.frame(100, 31, -90)
  for (let u = -64; u < 74; u += 16) {
    mrt.box(u, 6, 0, 2.3, 12, 25, 0x858d8f, bank.concrete, 3)
    mrt.box(u, 10.4, 0, 2.8, 1.53, 47, silver)
  }
  mrt.block(0, 10.7, 0, 152, 12, 46, 0xb3cada, site.glass, 4.2, 2.24)
  mrt.box(0, 12.68, 0, 154, 1.36, 47, 0x735398)
  mrt.box(0, 21.45, 0, 155, 1.17, 48, silver)
  mrt.box(0, 23.13, 0, 161, 0.84, 54, cream, bank.metal)
  for (let j = -7; j <= 7; j++) {
    for (const s of [-1, 1]) {
      mrt.box(j * 10, 17.2, s * 23.91, 0.64, 10.98, 0.62, silver)
      mrt.strut(mrt.at(j * 10, 17.3, s * 24), mrt.at(j * 10 + 4, 22.7, s * 26), 0.3, 0.4)
    }
  }
  mrt.block(0, 0, 0, 45, 11, 41, 0xbac1d7, site.glass)
  mrt.sign(0, 16.6, 24.6, 29, 5.5, 'A18 高鐵桃園站', 'Airport MRT', '#624684')
  walkway(site, 32, -20, 87, -20, 5.8, 9)
  firstPlaza(site)
  const retail = site.frame(217, 99, -88)
  retail.block(0, 0, 0, 160, 8.87, 40, 0xc4b097, site.glass)
  retail.box(0, 8, 0, 161, 3.18, 41.4, 0xc5aa89)
  for (let u = -77; u <= 79; u += 12) {
    retail.box(u, 4.8, 20.96, 1.2, 9.1, 1.61, 0xbe976f)
    retail.box(u + 4.98, 3.47, 21, 8, 1.12, 2.85, 0x4e5747)
  }
  retail.box(34, 11.6, 18, 22, 10.2, 7.97, 0xc4ac8f)
  retail.sign(34, 12.35, 22.09, 18.66, 3.96, 'GLORIA OUTLETS', '華 泰 名 品 城', '#393e37')
  trees(retail, 0, 24, 14, 10, 6.3, false)
  const aqua = site.frame(371, 291, -90)
  aqua.block(0, 0, 0, 79, 20, 63, 0x8ab6ca, site.glass)
  for (let j = 0; j < 9; j++) aqua.box(j * 9 - 36, 14 + Math.sin(j * 1.63), 32.77, 9.1, 12, 3, 0x416a7d)
  aqua.sign(0, 14, 34.41, 29, 6, 'Xpark')
  const cinema = site.frame(374, 216, -90)
  cinema.block(0, 0, 0, 73, 26, 42, 0xc6c8cf)
  cinema.sign(0, 18, 21.26, 25, 5, '新 光 影 城', 'CINEMAS', '#932927')
  banded(site.frame(422, 294, -90), 83, 32, 42, silver)
}
