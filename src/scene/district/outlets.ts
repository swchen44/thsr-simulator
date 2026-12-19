import { random } from '../kit.ts'
import { type Site, type Block, cream, dark, silver } from './kit.ts'
import { hedge, lamp, palm, visitors, walkway } from './details.ts'

// An open two-storey gallery projects into the square from the mapped
// retail buildings. The floor slabs shade the recessed shop windows.
function gallery(f: Block, accent: number, signs: string[]) {
  const { site, bank } = f
  const n = signs.length
  const width = n * 10.4
  f.block(0, 0, -1, width, 10.1, 3.65, 0xffe3bd, site.lobby)
  for (const y of [4.9, 10.13]) {
    f.box(0, y, 1.68, width + 0.32, 0.56, 5.7, 0xdbbb8e)
    f.box(0, y + 0.28, 4.59, width + 0.46, 0.13, 0.44, cream)
    f.box(0, y - 0.33, 3.96, width, 0.11, 0.18, cream, site.glow)
  }
  f.box(0, 5.91, 4.32, width, 0.1, 0.12, dark, bank.metal)
  for (let j = 0; j <= n; j++) {
    const x = 10.4 * (j - n / 2)
    f.box(x, 5.22, 4.08, 0.74, 10.44, 0.73, 0xe8cfa9)
    f.box(x, 0.96, 4.08, 0.93, 1.32, 0.98, 0xa48773)
    if (j === n) break
    const u = x + 5.2
    const tint = j % 2 ? 0xe4c8a1 : accent
    f.box(u, 4.43, 4.19, 9.85, 1.29, 0.81, tint)
    f.sign(u, 4.48, 4.63, 5.85, 1.23, signs[j], '', '#554035')
    f.lighting(u, 4.3, 14, 15)
    f.box(u, 10.32, 0.37, 10.4, j % 2 ? 1.67 : 3.78, 2.7, tint)
    for (const y of [0.28, 5.22]) {
      f.doors(u, 1.17, 1, y)
      f.box(u, y + 3.4, 1.53, 9.72, 0.37, 1.28, 0x50453d)
    }
    for (let i = 1; i <= 6; i++) f.box(x + (i * 10.4) / 7, 5.53, 4.32, 0.058, 0.81, 0.054, dark, bank.metal)
  }
}

// First Plaza fountain, OSM node 5770012141. Local +Z looks towards A18.
function fountain(f: Block) {
  const { b, bank, site } = f
  const water = bank.pbr('water', { metalness: 0.21, roughness: 0.39 })
  const spray = bank.flat('spray', {
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    forceSinglePass: true,
  })
  const jitter = random(1875)
  b.contact(f.at(0, 0.35, 0), 19, 19)
  b.tube(f.at(0, 0.31, 0), f.at(0, 0.78, 0), 6.67, 0xb58875, site.stone, 56)
  b.tube(f.at(0, 0.78, 0), f.at(0, 0.82, 0), 6.29, 0x6c938e, water, 56)
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8
    const point = (r: number, y: number) => f.at(r * Math.sin(a), y, r * Math.cos(a))
    b.tube(point(5.39, 0.81), point(5.39, 0.86), 0.21, 0xd8edf3, site.glow, 9)
    for (let j = 0; j < 5; j++) {
      const end = point(5.39 + jitter() * 0.32 - 0.16, 1.51 + jitter() * 0.84)
      end.z += jitter() * 0.28 - 0.14
      b.tube(point(5.39, 0.84), end, 0.029, 0xd9f4ff, spray, 4)
    }
    if (i % 2) continue
    const arc = (t: number) => point(3.82 - 3.27 * t, 0.84 + 10.6 * t * (1 - t))
    for (let j = 0; j < 8; j++) {
      b.tube(arc(j / 8), arc((j + 1) / 8), 0.041, 0xe9f6ff, spray, 5)
    }
  }
  f.box(0, 1.19, 5.9, 9.8, 1.74, 1.41, 0xb18876, site.stone, 3.1)
  f.box(0, 2.08, 5.9, 9.96, 0.1, 1.51, 0xd9baa1)
  f.box(0, 1.46, 6.61, 9.8, 1.12, 0.12, 0x623e31, site.stone, 2)
  f.sign(0, 1.51, 6.69, 11.52, 1.43, 'GLORIA OUTLETS')
  f.lighting(0, 7.95, 17, 8)
  f.box(0, 0.51, 7.23, 9.54, 0.35, 1.16, 0xf0d2b3, site.stone, 2)
  f.box(0, 0.75, 7.23, 9.24, 0.23, 0.95, 0x82b74d, bank.grass, 0.88)
  for (const s of [-1, 1]) hedge(f, 5.67 * s, 6.26, 1.87, 2.04)
}

export function firstPlaza(site: Site) {
  const f = site.frame(189.6, -19.6, -90)
  f.pad(-1.7, -16, 45, 91, 0xd2a68e, 0.32)
  for (let i = -2; i <= 2; i++) f.pad(i * 8, -16, 0.24, 90, 0xe3cfb4, 0.329)
  for (let i = -7; i <= 3; i++) f.pad(-1.7, 8 * i, 45, 0.24, 0xe3cfb4, 0.333)
  gallery(site.frame(211, -42.35, 1.36), 0xbc6848, ['SPORT', 'HOME', 'CAFÉ', 'STYLE'])
  gallery(site.frame(210.8, -2.02, 178.9), 0xb3855c, ['HOME', 'STYLE', 'SHOES', 'SPORT'])
  gallery(site.frame(251, -24, -90), 0xa8775f, ['CAFÉ', 'MARKET', 'HOME'])
  for (const side of [-1, 1]) {
    const u = side * 12.96 - 1.36
    palm(f, u, 8.2, 9.31)
    palm(f, u, -18.5, 8.21)
    palm(f, u, -48, 7.33)
    hedge(f, u, -18.5, 3.65)
    hedge(f, u, 8.2, 3.04)
    lamp(f, u, -15.6, 4.66)
    lamp(f, u, -26, 4.66)
    visitors(f, -4.85, 4.8, 7, 10.57 * side)
  }
  visitors(f, -24, 20.7, 15)
  visitors(f, -38, 17, 10)
  for (const x of [-8, 8]) f.lighting(x, 1, 15, 15)
  fountain(f)
  // The bridge from A18 arrives at the top of the plaza stairs.
  walkway(site, 112, -21, 162, -22, 6.27, 8)
  const stair = site.frame(162, -22)
  for (let j = 0; j < 34; j++) {
    const h = 5.95 * (1 - j / 34)
    stair.box((j + 0.5) * 0.45, 0.32 + h / 2, 0, 0.45, h, 8, 0xbdb4a7)
  }
  for (const z of [-4, -1.22, 1.22, 4]) {
    stair.strut(stair.at(0, 6.6, z), stair.at(15.3, 0.65, z), 0.25, 1.02, silver)
    stair.strut(stair.at(0, 7.13, z), stair.at(15.3, 1.18, z), 0.31, 0.12, dark)
  }
  // The masonry portals break up the long continuous upper terraces.
  for (const [u, v, h] of [
    [-14.35, -9, 13.52],
    [9.8, -37, 13.87],
  ]) {
    f.box(u, h - 2.23, v, 7.35, 4.45, 7.4, 0x9c765c, site.stone, 2)
    f.box(u, h - 0.31, v, 8.79, 0.66, 8.55, 0xeadac1)
    for (const s of [-1, 1]) f.box(u + s * 3.88, h / 2, v + 3.8, 0.89, h, 0.96, 0xe4caa7)
    f.box(u, h - 4.48, v + 3.8, 8.6, 0.43, 1.11, cream)
    f.box(u, 5.21, v, 7.81, 0.77, 8.1, cream)
    f.sign(u, h - 2.67, v + 3.83, 6.2, 1.36, u < 0 ? 'BOUTIQUE' : 'OUTLETS')
  }
}
