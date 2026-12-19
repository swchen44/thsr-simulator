import * as T from 'three'
import { stationViews } from '../../stationViews.ts'
import { Batch, V, type Ink, type Materials, type P, label, random } from '../kit.ts'

export const rad = Math.PI / 180
export const p = (x: number, y: number, z: number) => new V(x, y, z)
export const cream = 0xe0dfd5,
  silver = 0xbac3c4,
  dark = 0x384249,
  teal = 0x6c929d
const up = p(0, 1, 0)

export function contains(poly: T.Vector2[], x: number, z: number) {
  let within = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i],
      b = poly[j]
    if (a.y > z !== b.y > z && x < ((b.x - a.x) * (z - a.y)) / (b.y - a.y) + a.x) within = !within
  }
  return within
}

// Textured glazing has separate daylight reflections and a light mask. The
// curtains and mullions stay dark when the interior lights come on.
function officeWindows(bank: Materials) {
  const key = 'office-glass'
  const map = bank.file('office.webp')
  const light = bank.canvas('office-lights', 768, 768, (g) => {
    const r = random(442)
    g.fillStyle = '#000'
    g.fillRect(0, 0, 768, 768)
    for (let y = 0; y < 6; y++)
      for (let x = 0; x < 6; x++) {
        if (r() < 0.53) continue
        const tint = ['#98b6d6', '#f7dbb0', '#dca771', '#dead70', '#b4b4a4'][Math.floor(r() * 5)]
        const light = g.createLinearGradient(0, y * 128 + 31, 0, y * 128 + 101)
        light.addColorStop(0, tint)
        light.addColorStop(0.71, tint + 'ac')
        light.addColorStop(1, tint + '34')
        g.fillStyle = light
        g.fillRect(x * 128 + 7, y * 128 + 31, 114, 70)
        g.fillStyle = '#0007'
        for (let j = 0; j < 70; j += 6) g.fillRect(x * 128 + 7, y * 128 + 31 + j, 114, 1.4)
        g.fillRect(x * 128 + 62, y * 128 + 31, 4, 70)
      }
  })
  return bank.pbr(key, {
    map,
    metalness: 0.29,
    roughness: 0.27,
    envMapIntensity: 1.3,
    emissiveMap: light,
    emissive: 0xfff5ea,
    emissiveIntensity: 0,
  })
}

function curtainWall(bank: Materials) {
  const key = 'terminal-glazing'
  const map = bank.canvas(key, 1024, 512, (g) => {
    const r = random(755)
    for (let i = 0; i < 8; i++) {
      const x = i * 128
      for (let j = 0; j < 2; j++) {
        const y = j * 256,
          gradient = g.createLinearGradient(0, y, 0, y + 256)
        gradient.addColorStop(0, '#2c414b')
        gradient.addColorStop(0.12, '#91b2b8')
        gradient.addColorStop(0.72, '#638795')
        gradient.addColorStop(1, '#384c53')
        g.fillStyle = gradient
        g.fillRect(x, y, 128, 256)
        g.fillStyle = 'rgba(20,36,40,' + r() * 0.32 + ')'
        g.fillRect(x, y, 128, 256)
        g.fillStyle = '#263f4a92'
        g.fillRect(x, y + 180 + r() * 35, 128, 70)
        for (let k = 0; k < 3; k++) {
          g.fillStyle = k === 0 ? '#c9e3df74' : '#36585c66'
          g.fillRect(x, y + 38 + k * 71, 128, 1 + r() * 2)
        }
        g.fillStyle = '#20333d'
        g.fillRect(x, y, 4, 256)
        g.fillRect(x, y, 128, 5)
        g.fillStyle = '#b2bdbd'
        g.fillRect(x + 4, y, 2, 256)
        g.fillRect(x, y + 5, 128, 2)
      }
    }
  })
  return bank.pbr(key, {
    map,
    roughness: 0.16,
    metalness: 0.54,
    envMapIntensity: 1.35,
    emissiveMap: map,
    emissive: 0xffc585,
    emissiveIntensity: 0.04,
  })
}

// A lit concourse is mapped once from floor to ceiling. Upper offices
// use the smaller repetitive panelling above, without shop-front details.
function lobby(bank: Materials) {
  const map = bank.file('concourse.webp')
  return bank.pbr('concourse', {
    map,
    metalness: 0.26,
    roughness: 0.23,
    envMapIntensity: 1.48,
    emissiveMap: map,
    emissive: 0xffce88,
    emissiveIntensity: 0,
  })
}

export function cladding(bank: Materials, roof: boolean) {
  const key = roof ? 'standing-seams' : 'station-stone'
  const map = bank.canvas(key, 512, 512, (g) => {
    const r = random(roof ? 852 : 413)
    g.fillStyle = roof ? '#b2b6b9' : '#998e89'
    g.fillRect(0, 0, 512, 512)
    const w = roof ? 32 : 128,
      h = roof ? 256 : 64
    for (let x = 0; x < 512; x += w)
      for (let y = 0; y < 512; y += h) {
        const v = 228 + r() * 17
        g.fillStyle = 'rgb(' + v + ',' + v + ',' + (v - 1) + ')'
        g.fillRect(x + 1.43, y + 1, w - 1.46, h - 1)
        g.fillStyle = roof ? '#ffffff' : '#ffffff70'
        g.fillRect(x + 1.6, y + 1, 1.38, h - 1)
      }
    for (let j = 0; j < 22000; j++) {
      g.fillStyle = j % 2 ? '#ffffff66' : '#413d3620'
      g.fillRect(r() * 512, r() * 512, r() * 1.93, r() * 1.45)
    }
  })
  return bank.pbr(key, {
    map,
    bumpMap: map,
    bumpScale: 0.018,
    roughness: roof ? 0.47 : 0.69,
    metalness: roof ? 0.32 : 0.035,
  })
}

export class Site {
  bank: Materials
  id: number
  solid: Batch
  deck: Batch
  windows: T.Material
  glass: T.Material
  lobby: T.Material
  stone: T.Material
  roofing: T.Material
  lawn: T.Material
  glow: T.Material
  spill: T.Material
  signage: T.Material
  atlas: T.CanvasTexture
  rows = new Map<string, number>()
  water: T.Vector2[][] = []
  closePeople: boolean
  constructor(bank: Materials, i: number, closePeople = false) {
    this.id = i
    this.closePeople = closePeople
    this.bank = bank
    this.solid = new Batch(bank)
    this.deck = new Batch(bank)
    this.windows = officeWindows(bank)
    this.glass = curtainWall(bank)
    this.lobby = lobby(bank)
    this.stone = cladding(bank, false)
    this.roofing = cladding(bank, true)
    this.lawn = bank.lambert('lawn', { map: bank.file('grass.jpg') })
    this.lawn.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        vec3 albedo=texture2D(map,vMapUv).rgb;
        diffuseColor.rgb*=.48+dot(albedo,vec3(1.26,1.54,.24));
      `,
      )
    }
    this.glow = bank.pbr('plaza-lights', { roughness: 0.47, emissive: 0xffce8b, emissiveIntensity: 0.08 })
    this.spill = bank.flat('plaza-spill', {
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      forceSinglePass: true,
      opacity: 0,
      map: bank.canvas('plaza-spill', 64, 64, (g) => {
        const glow = g.createRadialGradient(32, 32, 0, 32, 32, 31)
        glow.addColorStop(0, '#fff7e4')
        glow.addColorStop(0.34, '#ffdba977')
        glow.addColorStop(1, '#ffcb8400')
        g.fillStyle = glow
        g.fillRect(0, 0, 64, 64)
      }),
    })
    const key = 'station-atlas-' + i
    this.atlas = bank.canvas(key, 1024, 1024, () => {})
    this.signage = bank.flat(key, { map: this.atlas, alphaTest: 0.43, toneMapped: false })
  }
  frame(x = 0, z = 0, angle = 0) {
    return new Block(this, x, z, angle * rad)
  }
  wet(x: number, z: number) {
    return this.water.some((polygon) => contains(polygon, x, z))
  }
  // Leave clear approaches to the entrances and keep planting on the banks.
  canPlant({ x, z }: P, h: number) {
    if (this.wet(x, z) || (this.id === 5 && Math.hypot(x + 118, z + 316) < 25)) return false
    for (const { aim, eye } of stationViews[this.id]) {
      if (eye[1] > 50) continue
      const dx = aim[0] - eye[0],
        dz = aim[2] - eye[2]
      const t = ((x - eye[0]) * dx + (z - eye[2]) * dz) / (dx * dx + dz * dz)
      if (t < -0.12 || t > 1.03 || eye[1] + (aim[1] - eye[1]) * t > h * 1.45) continue
      const clearance = Math.min(21, Math.hypot(dx, dz) * 0.18) + h * 0.4
      if (Math.hypot(x - eye[0] - dx * t, z - eye[2] - dz * t) < clearance) return false
    }
    return true
  }
  // Up to sixteen independent bilingual signs share one material and draw.
  text(zh: string, en: string, bg: string, fg: string, vertical = false): [number, number, number, number] {
    const key = zh + '/' + en + '/' + bg + '/' + fg + '/' + vertical
    if (!this.rows.has(key)) {
      const i = this.rows.size
      if (i >= 16) throw new Error('Station sign atlas full')
      this.rows.set(key, i)
      const g = this.atlas.image?.getContext('2d')
      if (g) {
        g.save()
        g.translate((i % 2) * 512, Math.floor(i / 2) * 128)
        g.clearRect(0, 0, 512, 128)
        if (bg) {
          g.fillStyle = bg
          g.fillRect(0, 0, 512, 128)
        }
        if (vertical) {
          g.translate(0, 128)
          g.rotate(-Math.PI / 2)
          label(g, '↑', 64, 43, 71, fg)
          g.fillStyle = '#ff862d'
          g.fillRect(8, 94, 112, 8)
          for (const [j, character] of [...zh].entries()) label(g, character, 43, 148 + j * 61, 48, fg)
          g.translate(96, 115)
          g.rotate(Math.PI / 2)
          label(g, en, 0, 0, 23, fg, 'left')
        } else {
          label(
            g,
            zh,
            256,
            en ? 46 : 64,
            Math.min(en ? 65 : 88, 458 / Math.max(1, zh.length)),
            fg,
            'center',
            750,
          )
          if (en) label(g, en, 256, 101, Math.min(29, 775 / en.length), fg)
        }
        g.restore()
        this.atlas.needsUpdate = true
      }
    }
    const i = this.rows.get(key)!,
      u = (i % 2) * 0.5,
      v = 1 - Math.floor(i / 2) / 8
    return [u + 0.002, v - 0.123, u + 0.498, v - 0.002]
  }
  done() {
    const root = new T.Group()
    root.add(this.deck.build(false), this.solid.build())
    return root
  }
}

export class Block {
  site: Site
  b: Batch
  bank: Materials
  yaw: number
  center: P
  right: P
  out: P
  constructor(site: Site, x: number, z: number, yaw: number) {
    this.site = site
    this.b = site.solid
    this.bank = site.bank
    this.center = p(x, 0, z)
    this.yaw = yaw
    this.right = p(Math.cos(yaw), 0, -Math.sin(yaw))
    this.out = p(Math.sin(yaw), 0, Math.cos(yaw))
  }
  at(x: number, y: number, z: number) {
    return this.center
      .clone()
      .addScaledVector(this.right, x)
      .addScaledVector(up, y)
      .addScaledVector(this.out, z)
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: Ink,
    mat: T.Material = this.bank.plain,
    tile = 0,
  ) {
    if (
      !tile &&
      (mat === this.bank.metal || mat === this.bank.plain) &&
      w > 11 &&
      d > 8 &&
      h < 2.9 &&
      y > 7
    ) {
      mat = this.site.roofing
      tile = 11
    } else if (!tile && mat === this.bank.plain && h > 3 && Math.max(w, d) > 7) {
      mat = this.site.stone
      tile = 8
    }
    this.b.box(this.at(x, y, z), w, h, d, color, mat, this.yaw, tile)
  }
  strut(a: P, b: P, w: number, h: number, color: Ink = cream, mat: T.Material = this.bank.metal) {
    this.b.beam(a, b, w, h, color, mat)
  }
  sign(x: number, y: number, z: number, w: number, h: number, zh: string, en = '', bg = '', fg = '#fff9e7') {
    this.b.panel(
      this.at(x, y, z),
      w,
      h,
      0xffffff,
      this.site.signage,
      this.yaw,
      this.site.text(zh, en, bg, fg),
    )
  }
  // A four-sided facade with a separate roof. Its dimensions, rather than
  // the number of subdivisions, determine the modules visible on each floor.
  block(
    x: number,
    base: number,
    z: number,
    w: number,
    h: number,
    d: number,
    ink: Ink,
    material: T.Material = this.site.windows,
    floor = 4,
    bay = 3.5,
    roof: Ink = silver,
  ) {
    if (material === this.site.glass && h < 25 && base < 15) material = this.site.lobby
    const glass = material === this.site.glass
    const hall = material === this.site.lobby
    const rows = hall ? 1 : Math.max(1, Math.round(h / floor)) / (glass ? 2 : 6)
    const a = [-w / 2, w / 2, w / 2, -w / 2],
      b = [d / 2, d / 2, -d / 2, -d / 2]
    for (let j = 0; j < 4; j++) {
      const k = (j + 1) % 4
      const cols = hall
        ? Math.max(1, Math.round((j % 2 ? d : w) / Math.max(12, h * 1.9)))
        : Math.max(1, Math.round((j % 2 ? d : w) / bay)) / (glass ? 8 : 6)
      const edge = (i: number, y: number) => this.at(x + a[i], base + y, z + b[i])
      this.b.quad(edge(j, 0), edge(k, 0), edge(k, h), edge(j, h), ink, material, [0, 0, cols, rows], 0.68)
    }
    this.box(x, base + h, z, w + 0.28, 0.38, d + 0.28, roof, this.bank.metal)
  }
  pad(
    x: number,
    z: number,
    w: number,
    d: number,
    ink: Ink = 0xc2c0b7,
    y = 0.14,
    mat: T.Material = this.bank.tile,
  ) {
    const a = this.at(x - w / 2, y, z + d / 2),
      b = this.at(x + w / 2, y, z + d / 2)
    const c = this.at(x + w / 2, y, z - d / 2),
      e = this.at(x - w / 2, y, z - d / 2)
    const surface = mat === this.bank.tile ? this.site.stone : mat === this.bank.grass ? this.site.lawn : mat
    this.site.deck.quad(a, b, c, e, ink, surface, [0, 0, w / 6, d / 6])
  }
  lighting(x: number, z: number, w: number, d: number, y = 0.37) {
    this.site.deck.quad(
      this.at(x - w / 2, y, z + d / 2),
      this.at(x + w / 2, y, z + d / 2),
      this.at(x + w / 2, y, z - d / 2),
      this.at(x - w / 2, y, z - d / 2),
      0xffdb9b,
      this.site.spill,
    )
  }
  // Doors and transoms are recessed behind the projecting steel jambs.
  doors(x: number, z: number, n = 4, base = 0.18) {
    const w = n * 2.5
    this.box(x, base + 1.96, z, w + 0.64, 4, 0.5, 0x20292e, this.bank.metal)
    for (let j = 0; j < n; j++) {
      const u = x + (j - (n - 1) / 2) * 2.5
      for (const sign of [-1, 1]) {
        const left = ((2 * j + (sign > 0 ? 1 : 0)) % 12) / 12
        this.b.panel(
          this.at(u + sign * 0.607, base + 1.63, z + 0.266),
          1.14,
          3.16,
          0xb4c7ce,
          this.site.lobby,
          this.yaw,
          [left, 0, left + 1 / 12, 0.334],
        )
        this.box(u + sign * 0.607, base + 1.35, z + 0.284, 1.16, 0.085, 0.04, 0xe7b773)
        this.box(u + sign * 0.607, base + 0.22, z + 0.28, 1.16, 0.24, 0.04, silver)
      }
      this.box(u + 1.23, base + 1.88, z + 0.29, 0.103, 3.75, 0.08, silver, this.bank.metal)
      this.box(u, base + 3.76, z + 0.29, 2.42, 0.11, 0.06, cream, this.site.glow)
    }
  }
}
