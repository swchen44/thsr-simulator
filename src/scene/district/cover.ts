import { random } from '../kit.ts'
import { foliage, tree } from '../landscape.ts'
import { type Site, p } from './kit.ts'

// IO/Esri/Microsoft land classes (low nibble) plus a two-date Sentinel-2
// vegetation index (high nibble), sampled every 10 m in the station frame.
const side = 256
const span = side * 10
const colors: Record<number, number> = {
  1: 0x365f68,
  2: 0x355936,
  4: 0x558756,
  5: 0x779245,
  7: 0x929290,
  8: 0xa58a66,
  9: 0xe3e2e0,
  10: 0x818975,
  11: 0x708a50,
}

export function districtGround(site: Site, cover: Uint8Array, overview: boolean, reduced: boolean) {
  if (cover.length !== side * side) throw new Error('Invalid land cover tile')
  const { id, bank, deck } = site
  const r = random(330 + id * 58)
  const urban = [0, 1, 2, 4, 11].includes(id)
  const key = 'land-cover-' + id
  const material = bank.lambert(key, {
    map: bank.canvas(key, side, side, (g) => {
      const noise = random(4592 + id)
      const image = g.createImageData(side, side)
      const palette = [0x649444, 0xa3a050, 0x728044, 0x506e37, 0x5c8240, 0x92954f]
      for (let j = 0; j < cover.length; j++) {
        const kind = cover[j] & 15,
          green = cover[j] >> 4,
          col = j % side,
          row = Math.floor(j / side)
        const fields = (Math.floor(col / 4) * 57 + Math.floor(row / 7) * 131) % palette.length
        let tint = kind === 5 ? palette[fields] : (colors[kind] ?? 0xa2a285)
        if (kind === 7) tint = urban ? 0x93918b : 0x948c7b
        const growth = kind === 7 || kind === 11 ? Math.min(1, Math.max(0, (green - 2) / 9)) : 0
        const leaves = green > 12 ? 0x486b35 : green > 8 ? 0x64803e : 0x81944c
        const variation = 0.88 + noise() * 0.21
        for (let c = 0; c < 3; c++) {
          const shift = (2 - c) * 8
          image.data[j * 4 + c] =
            (((tint >> shift) & 255) * (1 - growth) + ((leaves >> shift) & 255) * growth) * variation
        }
        image.data[j * 4 + 3] = 255
      }
      g.putImageData(image, 0, 0)
    }),
  })
  // Detail UVs are independent of the class grid. This keeps paving and
  // vegetation textured without a large unique bitmap per station.
  const grit = bank.file('concrete.jpg')
  const grass = bank.file('grass.jpg')
  material.onBeforeCompile = (shader) => {
    shader.uniforms.grit = { value: grit }
    shader.uniforms.vegetation = { value: grass }
    shader.fragmentShader =
      'uniform sampler2D grit;uniform sampler2D vegetation;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        #include <map_fragment>
        float plant=smoothstep(.032,.108,diffuseColor.g-diffuseColor.b);
        vec3 concreteDetail=texture2D(grit,vMapUv*192.).rgb;
        vec3 grassDetail=texture2D(vegetation,vMapUv*263.).rgb;
        float blade=dot(grassDetail,vec3(.36,.52,.12));
        diffuseColor.rgb*=mix(vec3(.61)+concreteDetail*1.28,vec3(.52+blade*3.3),plant);
      `,
      )
  }
  const half = overview ? span / 2 : 802
  const lo = 0.5 - half / span,
    hi = 1 - lo
  deck.quad(p(-half, 0, half), p(half, 0, half), p(half, 0, -half), p(-half, 0, -half), 0xffffff, material, [
    lo,
    lo,
    hi,
    hi,
  ])
  if (overview) site.frame().pad(0, 0, 5400, 5400, urban ? 0x737b78 : 0x738857, -1.31, bank.matte)
  const leaves = foliage(bank)
  let count = 0
  // An odd stride visits every cell of the power-of-two grid once, without
  // leaving one end of the district bare when the tree budget is reached.
  for (let k = 0; k < cover.length; k++) {
    const j = (k * 19739) % cover.length
    const kind = cover[j] & 15,
      green = cover[j] >> 4
    const density =
      kind === 2
        ? 0.53
        : kind === 7 && green >= 12
          ? urban
            ? 0.31
            : 0.15
          : kind === 11 && green >= 11
            ? 0.16
            : 0
    if (!density || r() > density * (reduced ? 0.55 : 1)) continue
    const x = ((j % side) - side / 2 + r()) * 10,
      z = (Math.floor(j / side) - side / 2 + r()) * 10
    if (Math.max(Math.abs(x), Math.abs(z)) > half - 10 || Math.abs(x) < 34 || x * x + z * z < 178 ** 2)
      continue
    const size = (kind === 2 ? 7.6 : 4.6) + r() * (kind === 2 ? 8.9 : 5.3)
    const base = p(x, 0.06, z)
    if (!site.canPlant(base, size)) continue
    if (++count > (reduced ? 1750 : 4300)) break
    tree(deck, base, size, r, leaves)
    if (x * x + z * z < 390 ** 2) deck.contact(base, size * 0.95, size * 0.95)
  }
  if (!overview) return
  // Outside the 1.6 km vector district the density and location of
  // the distant skyline still follow the mapped built-up cells.
  for (let k = 0; k < 1900; k++) {
    const x = (r() - 0.5) * span,
      z = (r() - 0.5) * span
    if (Math.max(Math.abs(x), Math.abs(z)) < 840 || Math.abs(x) < 68) continue
    const cell = cover[(128 + Math.floor(z / 10)) * side + 128 + Math.floor(x / 10)]
    const kind = cell & 15
    if (kind === 7 && cell >> 4 < 6) {
      const h = 5 + Math.pow(r(), 2) * (urban ? 56 : 16)
      const color = [0xd1cbbd, 0xb1b4b1, 0xe8d7c9, 0xb9c3c0, 0x898886][k % 5]
      deck.box(p(x, h / 2, z), 19 + r() * 29, h, 17 + r() * 30, color, bank.matte)
    } else if (kind === 5 || kind === 11) {
      for (let j = 0; j < 3; j++) tree(deck, p(x + j * 8, 0.04, z + r() * 11), 8 + r() * 9, r, leaves)
    }
  }
}
