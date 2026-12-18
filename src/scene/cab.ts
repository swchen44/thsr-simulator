import * as T from 'three'
import { clockText, grade, speedLimit, stations, type TrainState } from '../rail.ts'
import type { Simulator } from '../sim.ts'
import { notchText } from '../driving.ts'
import { Batch, label, Materials, V } from './kit.ts'

const matte = 0x181d20,
  trim = 0x43505a,
  panel = 0x8d999c,
  grey = 0xa5b2b6
const pi = Math.PI
const angle = -0.255
const lean = new T.Euler(angle, 0, 0)
const x = (a: number, b: number, c: number) => new V(a, b, c)
const screenMat = (bank: Materials, key: string, map: T.CanvasTexture) =>
  bank.flat(key, { map, toneMapped: false })

function writeDial(g: CanvasRenderingContext2D, u: number, y: number, v: number) {
  g.save()
  g.translate(u, y)
  for (const [r, c] of [
    [110, '#020508'],
    [106, '#53606a'],
    [102, '#161f27'],
  ] as const) {
    g.fillStyle = c
    g.beginPath()
    g.arc(0, 0, r, 0, 2 * pi)
    g.fill()
  }
  for (let k = 0; k <= 30; k++) {
    const a = ((145 + (250 * k) / 30) * pi) / 180,
      unit = Math.cos(a),
      h = Math.sin(a)
    g.strokeStyle = k < 25 ? '#e7f0e8' : '#f58a67'
    g.lineWidth = k % 5 ? 2 : 5
    g.beginPath()
    g.moveTo(unit * 96, h * 96)
    g.lineTo(unit * (k % 5 ? 87 : 82), h * (k % 5 ? 87 : 82))
    g.stroke()
    if (k % 5 === 0) label(g, '' + k * 10, unit * 69, h * 69, 18, '#f2f9fd')
  }
  label(g, 'km/h', 0, 48, 18, '#8dabb5')
  const a = ((145 + (250 * v) / 300) * pi) / 180
  g.strokeStyle = '#ff7040'
  g.lineWidth = 5
  g.beginPath()
  g.moveTo(0, 0)
  g.lineTo(Math.cos(a) * 90, Math.sin(a) * 90)
  g.stroke()
  g.fillStyle = '#a9b9b8'
  g.beginPath()
  g.arc(0, 0, 11, 0, pi * 2)
  g.fill()
  g.restore()
}

function writeInstruments(g: CanvasRenderingContext2D, p: TrainState, sim: Simulator) {
  g.fillStyle = '#080e13'
  g.fillRect(0, 0, 960, 416)
  const v = Math.round(p.v * 3.6),
    limit = speedLimit(p.m)
  writeDial(g, 142, 185, v)
  label(g, '700T', 145, 340, 20, '#e0e4d2')
  label(g, (grade(p.m, p.service.dir) * 1000).toFixed(1) + ' ‰', 145, 382, 23, '#91aeb3')
  label(g, 'ATC', 366, 67, 27, '#d7e8ec')
  g.fillStyle = '#101d24'
  g.fillRect(470, 30, 385, 90)
  label(g, String(limit), 655, 76, 72, '#8ef46e')
  label(g, 'km/h', 784, 99, 20, '#6e9b86')
  g.strokeStyle = '#41474a'
  g.lineWidth = 2
  g.strokeRect(303, 137, 600, 153)
  for (let i = 0; i <= 60; i++) {
    const xx = 321 + i * 9.35
    g.fillStyle = i * 5 <= v ? '#eff574' : '#313937'
    g.fillRect(xx, 166, 6, 32)
    g.fillStyle = '#e8eedd'
    g.fillRect(xx, 206, 1.5, i % 5 ? 6 : 12)
    if (i % 10 === 0) label(g, String(i * 5), xx, 237, 18, '#d1d7c9')
  }
  g.fillStyle = '#ff6d40'
  g.fillRect(321 + v * 1.87, 150, 5, 57)
  g.fillStyle = '#102124'
  g.fillRect(438, 257, 304, 128)
  label(g, String(v).padStart(3, '0'), 590, 318, 113, '#baffab')
  label(g, 'km/h', 815, 355, 24, '#a8bdbe')
  const status = sim.driver ? notchText(sim.driver.notch) : 'ATO'
  label(g, status, 354, 349, 36, '#e3f495')
}
function writeManagement(g: CanvasRenderingContext2D, p: TrainState, sim: Simulator) {
  g.fillStyle = '#0b202f'
  g.fillRect(0, 0, 640, 416)
  g.fillStyle = '#276071'
  g.fillRect(0, 0, 640, 50)
  label(g, sim.tr('TRAIN MONITOR', '列車監視'), 16, 25, 23, '#d3e8ec', 'left')
  label(g, clockText(sim.time, true), 620, 25, 25, '#edf6ed', 'right')
  label(g, p.service.id, 22, 94, 47, '#d1f9ff', 'left')
  label(g, sim.tr(stations[p.service.to].en, stations[p.service.to].zh), 612, 94, 39, '#ffffff', 'right')
  for (let j = 0; j < 12; j++) {
    g.strokeStyle = '#9ebac7'
    g.strokeRect(23 + j * 50, 160, 44, 48)
    g.fillStyle = p.doors > 0 ? '#ffb348' : '#5fca8d'
    g.fillRect(26 + j * 50, 166, 38, 9)
    label(g, '' + (p.service.dir > 0 ? j + 1 : 12 - j), 45 + j * 50, 193, 17, '#c8dce4')
  }
  g.fillStyle = '#142f42'
  g.fillRect(18, 244, 603, 85)
  label(g, sim.tr('NEXT', '下站'), 36, 287, 22, '#95c5d2', 'left')
  label(g, sim.tr(stations[p.next.i].en, stations[p.next.i].zh), 149, 287, 32, '#e0f4f6', 'left')
  label(g, clockText(p.next.arr), 589, 287, 34, '#cff6a8', 'right')
  for (let j = 0; j < 6; j++) {
    g.fillStyle = j === 0 ? '#296076' : '#213c4e'
    g.fillRect(20 + j * 101, 356, 94, 48)
    label(g, ['MAIN', 'DOOR', 'PWR', 'BRAKE', 'AC', 'INFO'][j], 66 + j * 101, 380, 17, '#d7e8e9')
  }
}

function writePressure(g: CanvasRenderingContext2D, p: TrainState) {
  g.fillStyle = '#10191e'
  g.fillRect(0, 0, 640, 416)
  label(g, 'PNEUMATIC SYSTEM', 320, 35, 20, '#98a5ad')
  for (let j = 0; j < 2; j++) {
    const pressure = j === 0 ? 9 : Math.min(6, Math.max(0.1, p.dwelling ? 3 : -p.a * 6))
    g.save()
    g.translate(160 + 320 * j, 187)
    for (const [radius, ink] of [
      [127, '#343d42'],
      [124, '#919a94'],
      [119, '#0a1319'],
    ] as const) {
      g.fillStyle = ink
      g.beginPath()
      g.arc(0, 0, radius, 0, 2 * pi)
      g.fill()
    }
    for (let i = 0; i <= 60; i++) {
      const a = ((150 + i * 4) * pi) / 180,
        s = Math.sin(a),
        c = Math.cos(a)
      g.lineWidth = i % 5 === 0 ? 3 : 1
      g.strokeStyle = '#ded9c8'
      g.beginPath()
      g.moveTo(c * 108, s * 108)
      g.lineTo(c * 97, s * 97)
      g.stroke()
      if (i % 10 === 0) label(g, String(i / 5), c * 80, s * 80, 21, '#ddded8')
    }
    const a = ((150 + 20 * pressure) * pi) / 180
    g.lineWidth = 5
    g.strokeStyle = '#ee7245'
    g.beginPath()
    g.moveTo(0, 0)
    g.lineTo(92 * Math.cos(a), 92 * Math.sin(a))
    g.stroke()
    label(g, j === 0 ? 'MR' : 'BC', 0, 52, 26, '#dae6df')
    g.restore()
  }
  for (let i = 0; i < 6; i++) {
    g.fillStyle = i === 0 && p.doors > 0 ? '#d77038' : i < 3 ? '#448564' : '#202f33'
    g.fillRect(23 + i * 101, 346, 93, 42)
    label(g, ['DOOR', 'ATP', 'ATC', 'EB', 'FAULT', 'TEMP'][i], 69 + i * 101, 367, 18, '#f0ead8')
  }
}

// Modelled around the driver's eye, with the windscreen sloping into the nose.
export class Cab {
  root = new T.Group()
  main: T.CanvasTexture
  secondary: T.CanvasTexture
  pressure: T.CanvasTexture
  lever = new T.Group()
  brake = new T.Group()
  key = ''
  constructor(bank: Materials) {
    const b = new Batch(bank)
    const { rubber, plain, metal } = bank
    const plastics = bank.pbr('dashboard', { roughness: 0.67, metalness: 0.15 })
    const glazing = bank.pbr('windscreen', {
      transparent: true,
      depthWrite: false,
      opacity: 0.033,
      metalness: 0.35,
      roughness: 0.05,
    })
    b.quad(
      x(-1.19, -0.35, -1.63),
      x(1.19, -0.35, -1.63),
      x(0.99, 0.51, -0.9),
      x(-0.99, 0.51, -0.9),
      0xb5c6cd,
      glazing,
    )
    b.box(x(0, 0.73, -0.07), 3.04, 0.34, 2.28, 0x9ca7a9, plain)
    b.rounded(x(0, 0.535, -0.878), 2.33, 0.178, 0.245, 0.048, trim, plastics)
    b.rounded(x(0, 0.463, -0.95), 2.211, 0.054, 0.228, 0.023, 0x22292e, rubber)
    b.box(x(0, -0.982, -0.6), 2.65, 0.64, 1.63, panel, plain)
    b.box(x(0, -1.19, 0.18), 2.97, 0.23, 2.97, trim, rubber)
    b.box(x(0, -0.1, 1.17), 3, 0.2 + 2, 0.16, panel, plain)
    for (const s of [-1, 1]) {
      const p = (i: number, h: number, z: number) => x(i * s, h, z)
      b.box(p(1.46, -0.12, 0.1), 0.28, 1.83, 2.63, 0x899697, plain)
      b.beam(p(1.108, 0.55, -0.88), p(1.325, -0.42, -1.67), 0.293, 0.368, grey, plastics)
      b.beam(p(0.973, 0.49, -0.89), p(1.199, -0.362, -1.63), 0.084, 0.105, 0x131b1f, rubber)
      b.beam(p(0.929, 0.454, -0.883), p(1.142, -0.367, -1.625), 0.027, 0.03, 0x44494b, metal)
      b.box(p(1.215, 0.108, -0.97), 0.19, 1.12, 0.44, panel, plain, s * 0.17)
      b.rounded(p(1.155, -0.48, -1.16), 0.44, 0.42, 0.5, 0.048, trim, plastics)
      // Wiper arm, rubber blade, base and pivot.
      b.tube(p(0.793, -0.31, -1.58), p(1.053, 0.075, -1.253), 0.009, matte, metal)
      b.tube(p(1.118, -0.187, -1.465), p(0.93, 0.25, -1.106), 0.015, matte, rubber)
      b.tube(p(0.755, -0.309, -1.59), p(1.047, 0.086, -1.253), 0.006, trim, metal)
      b.rounded(p(0.776, -0.296, -1.49), 0.15, 0.08, 0.136, 0.022, matte, rubber)
      b.box(p(1.245, -0.13, -0.77), 0.18, 0.135, 0.44, matte, plastics)
      b.box(p(1.27, -0.83, -0.16), 0.27, 0.44, 0.85, panel, plain)
    }
    // Sun hood, grey desk and angled instrument binnacle.
    b.rounded(x(0, -0.441, -1.414), 2.66, 0.213, 0.474, 0.034, 0x343a3e, plastics)
    b.rounded(x(0, -0.309, -1.329), 2.56, 0.045, 0.565, 0.021, 0x22292d, rubber)
    b.rounded(x(0, -0.304, -1.045), 2.46, 0.032, 0.031, 0.012, 0x565f60, plastics)
    b.rounded(x(0, -0.485, -1.115), 2.39, 0.379, 0.094, 0.022, 0x252b2e, plastics, lean)
    b.rounded(x(0, -0.726, -0.78), 2.53, 0.139, 0.768, 0.057, panel, plastics)
    b.rounded(x(0, -0.66, -0.79), 2.375, 0.027, 0.704, 0.013, 0x566065, rubber)

    this.main = bank.canvas('instruments', 960, 416, () => {})
    this.secondary = bank.canvas('monitor', 640, 416, () => {})
    this.pressure = bank.canvas('pressure', 640, 416, () => {})
    const main = screenMat(bank, 'instruments', this.main),
      other = screenMat(bank, 'monitor', this.secondary)
    for (const [pos, w, mat] of [
      [0, 0.68, main],
      [0.656, 0.485, other],
      [-0.645, 0.459, screenMat(bank, 'pressure', this.pressure)],
    ] as const) {
      const center = x(pos, -0.491, -1.04)
      const at = (u: number, v: number, off: number) => new V(u, v, off).applyEuler(lean).add(center)
      b.rounded(center, w + 0.043, 0.33, 0.033, 0.015, 0x101519, plastics, lean)
      b.quad(
        at(-w / 2, -0.14, 0.019),
        at(w / 2, -0.14, 0.019),
        at(w / 2, 0.14, 0.019),
        at(-w / 2, 0.14, 0.019),
        0xffffff,
        mat,
      )
      for (const s of [-1, 1])
        for (const k of [-1, 1])
          b.tube(
            at(s * (w / 2 + 0.01), k * 0.153, 0.015),
            at(s * (w / 2 + 0.01), k * 0.153, 0.019),
            0.0046,
            0xbac0bd,
            metal,
          )
    }
    for (let i = 0; i < 8; i++) {
      b.box(x(-1.01, -0.427 + i * 0.014, -0.98), 0.108, 0.007, 0.027, 0x0d1113, rubber)
    }
    for (let i = 0; i < 13; i++) {
      const k = -0.48 + i * 0.084
      const lit = i === 1 || i === 2 || i === 6 || i === 8
      b.rounded(x(k, -0.641, -0.862), 0.067, 0.013, 0.052, 0.005, 0x1e2529, plastics)
      b.box(
        x(k, -0.632, -0.862),
        0.043,
        0.009,
        0.031,
        lit ? (i < 3 ? 0x44cf97 : 0xffb234) : 0x56646d,
        lit ? bank.whiteLight : rubber,
      )
    }
    for (const s of [-1, 1]) {
      const center = s * 0.371
      b.rounded(x(center, -0.633, -0.624), 0.117, 0.017, 0.361, 0.008, matte, plastics)
      b.box(x(center, -0.621, -0.624), 0.038, 0.013, 0.32, 0x0b0e11, rubber)
      for (let j = 0; j < 8; j++)
        b.box(x(center + 0.036, -0.618, -0.49 - j * 0.041), 0.018, 0.003, 0.005, 0xddddcd)
      const lever = new Batch(bank)
      lever.tube(x(0, 0, 0), x(0, 0.16, 0), 0.014, 0xc6cac7, metal)
      lever.rounded(x(0, 0.19, 0), 0.146, 0.068, 0.071, 0.03, 0x14191d, rubber)
      lever.box(x(0, 0.222, 0), 0.074, 0.006, 0.019, 0x515b60, metal)
      const group = s === -1 ? this.brake : this.lever
      group.add(lever.build())
      group.position.set(center, -0.632, -0.662)
      this.root.add(group)
    }
    for (const s of [-1, 1])
      for (let k = 0; k < 5; k++) {
        const u = s * (0.556 + k * 0.068)
        b.tube(x(u, -0.653, -0.71), x(u, -0.625, -0.71), 0.027, matte, plastics, 16)
        b.tube(
          x(u, -0.625, -0.71),
          x(u, -0.613, -0.71),
          0.019,
          [0x7b898b, 0x44ac85, 0x2991bd, 0xffad33, 0xe04324][k],
          plain,
          16,
        )
      }
    const fixed = b.build(false, true)
    this.root.add(fixed)
  }
  update(sim: Simulator, p: TrainState) {
    const notch = sim.driver?.notch ?? (p.a < -0.05 ? -4 : p.a > 0.04 ? 4 : 0)
    this.lever.rotation.x = -Math.max(0, notch) * 0.085
    this.brake.rotation.x = -Math.min(0, notch) * 0.059
    const key = [
      p.service.id,
      p.stop,
      Math.floor(sim.time),
      Math.round(p.v * 3.6),
      speedLimit(p.m),
      notch,
      sim.zh,
      p.doors > 0,
    ].join('/')
    if (this.key === key) return
    this.key = key
    writeInstruments(this.main.image.getContext('2d'), p, sim)
    writeManagement(this.secondary.image.getContext('2d'), p, sim)
    writePressure(this.pressure.image.getContext('2d'), p)
    this.main.needsUpdate = this.secondary.needsUpdate = this.pressure.needsUpdate = true
  }
}
