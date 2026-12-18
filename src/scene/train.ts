import * as T from 'three'
import { cabinPlan, carCenter, doorPositions, type CabinPlan } from '../seating.ts'
import { clamp, mix, smooth, stations, type Service, type TrainState } from '../rail.ts'
import { Alignment } from './alignment.ts'
import { stationNear } from '../layout.ts'
import { Batch, label, Materials, V, type P } from './kit.ts'

const ivory = 0xf1f2ee,
  orange = 0xf6750d,
  black = 0x20272e,
  grey = 0x666b70
const X = (x: number, y: number, z: number) => new V(x, y, z)
// One cross-section from the centre of the floor up the side to the roof.
// Distances here are local to the tip of the leading car.
const nose = [
  // z, half breadth, bottom, edge of fairing, orange lower/upper, shoulder x, roof, crown x, shoulder y
  [0, 0, 0.638, 0.69, 0.704, 0.79, 0, 0.821, 0, 0.81],
  [0.045, 0.46, 0.596, 0.659, 0.674, 0.805, 0.278, 0.901, 0.198, 0.837],
  [0.13, 0.72, 0.519, 0.636, 0.663, 0.826, 0.478, 0.973, 0.34, 0.877],
  [0.28, 1.03, 0.425, 0.594, 0.63, 0.856, 0.657, 1.08, 0.431, 0.93],
  [0.65, 1.359, 0.329, 0.555, 0.61, 0.924, 0.856, 1.26, 0.54, 1.024],
  [1.15, 1.53, 0.283, 0.56, 0.61, 1.029, 1.01, 1.48, 0.637, 1.144],
  [1.9, 1.625, 0.26, 0.58, 0.69, 1.165, 1.116, 1.79, 0.749, 1.277],
  [2.65, 1.65, 0.24, 0.58, 0.78, 1.286, 1.167, 2.13, 0.819, 1.42],
  [3.45, 1.665, 0.23, 0.64, 0.87, 1.39, 1.221, 2.55, 0.925, 1.54],
  [4.4, 1.68, 0.235, 0.73, 1.0, 1.49, 1.3, 2.995, 1.0, 1.7],
  [5.35, 1.69, 0.24, 0.82, 1.13, 1.59, 1.47, 3.34, 1.1, 1.86],
  [6.3, 1.69, 0.245, 0.91, 1.27, 1.71, 1.59, 3.55, 1.16, 2.13],
  [7.4, 1.69, 0.25, 0.99, 1.39, 1.79, 1.655, 3.64, 1.22, 2.54],
  [8.7, 1.69, 0.25, 1.02, 1.43, 1.8, 1.68, 3.65, 1.23, 2.91],
  [10, 1.69, 0.25, 1.02, 1.43, 1.8, 1.68, 3.65, 1.23, 2.98],
  [27, 1.69, 0.25, 1.02, 1.43, 1.8, 1.68, 3.65, 1.23, 2.98],
]
function section(z: number) {
  let i = 0
  while (i + 2 < nose.length && nose[i + 1][0] < z) i++
  const a = nose[Math.max(i - 1, 0)],
    b = nose[i],
    c = nose[i + 1],
    d = nose[Math.min(i + 2, nose.length - 1)]
  const t = (z - b[0]) / (c[0] - b[0]),
    k = t * (1 - t) * (c[0] - b[0])
  return b.map(
    (p, j) =>
      mix(p, c[j], t * t * (3 - 2 * t)) +
      k * (((1 - t) * (c[j] - a[j])) / (c[0] - a[0]) - (t * (d[j] - p)) / (d[0] - b[0])),
  )
}
function contour(z: number, lead: boolean) {
  const [, w, base, skirt, bot, top, shoulder, roof, crown, side] = section(lead ? z : 12)
  const blackStripe = lead ? smooth((z - 4.1) / 3.4) : 1
  const edge = w - Math.min(0.055, w * 0.13)
  const blend = lead ? smooth((z - 4.5) / 4.9) : 1
  const x = shoulder + (w - shoulder) * blend * 0.4
  const points = [
    [0, base + 0.05],
    [w * 0.65, base],
    [w * 0.85, base + 0.015],
    [edge * 0.95, base + (skirt - base) * 0.38],
    [edge, skirt - 0.01],
    [Math.max(0, w - 0.006), skirt],
    [w, mix(skirt, bot, lead ? smooth((z - 4.6) / 3.4) : 1)],
    [w, top - 0.07],
    [edge * 0.25 + w * 0.75, top],
    [mix(w, shoulder, 0.36), top + 0.018],
    [shoulder, top + 0.02],
    [shoulder, top + 0.02 + blackStripe * 0.102],
    [x, side],
    [mix(x, crown, 0.1), mix(side, roof, 0.41)],
    [mix(x, crown, 0.33), mix(side, roof, 0.75)],
    [mix(x, crown, 0.64), mix(side, roof, 0.92)],
    [crown, roof - 0.058 * blend],
    [crown * 0.66, roof - 0.022 * blend],
    [crown * 0.33, roof - 0.005 * blend],
    [0, roof],
  ]
  if (lead && z < 6.5) {
    // Roll the orange cheek into the white fairing along a single curve.
    const ratio = smooth((6.5 - z) / 3.5)
    for (const [j, u, v] of [
      [7, 0.95, 0.36],
      [8, 0.79, 0.66],
      [9, 0.46, 0.85],
      [12, -0.042, 1.073],
    ]) {
      points[j][0] = mix(points[j][0], mix(shoulder, w, u), ratio)
      points[j][1] = mix(points[j][1], mix(skirt, top + 0.02, v), ratio)
    }
    points[13][0] = mix(points[13][0], mix(points[12][0], crown, 0.23), ratio)
    points[13][1] = mix(points[13][1], mix(points[12][1], roof, 0.52), ratio)
    points[14][0] = mix(points[14][0], mix(points[12][0], crown, 0.53), ratio)
    points[14][1] = mix(points[14][1], mix(points[12][1], roof, 0.81), ratio)
    points[15][0] = mix(points[15][0], mix(points[12][0], crown, 0.78), ratio)
    points[15][1] = mix(points[15][1], mix(points[12][1], roof, 0.95), ratio)
  }
  return points
}
function skin(bank: Materials, lead: boolean, batch?: Batch) {
  const group = new T.Group()
  const zSamples = lead
    ? [0, 0.015, 0.025, 0.045, 0.062, ...Array.from({ length: 132 }, (_, i) => (i + 1) / 12), 16, 21, 26.9]
    : [0.1, 24.9]
  for (const z of doorPositions(lead)) zSamples.push(z - 0.426, z + 0.426)
  zSamples.sort((a, b) => a - b)
  const aperture = zSamples.map(
    (z, i) => i > 0 && doorPositions(lead).some((d) => Math.abs((z + zSamples[i - 1]) / 2 - d) < 0.426),
  )
  const rings = zSamples.map((z) => contour(z, lead))
  for (const sign of [-1, 1]) {
    for (const [lo, hi, color, mat] of [
      [0, 4, 0x575d61, bank.metal],
      [4, 5, 0x383e43, bank.rubber],
      [5, 6, ivory, bank.enamel],
      [6, 10, orange, bank.enamel],
      [10, 11, black, bank.enamel],
      [11, 19, ivory, bank.enamel],
    ] as const) {
      const vertices = [],
        indices = [],
        colors = []
      const c = new T.Color(color)
      const stride = hi - lo + 1
      for (let j = 0; j < rings.length; j++)
        for (let r = lo; r <= hi; r++) {
          const [x, y] = rings[j][r]
          vertices.push(x * sign, y, zSamples[j])
          const ao = 0.66 + 0.34 * smooth((y - 0.4) / 1.8)
          colors.push(c.r * ao, c.g * ao, c.b * ao)
          if (j && r > lo && !(aperture[j] && r >= 6 && r <= 12)) {
            const b = j * stride + r - lo
            if (sign > 0) indices.push(b - stride - 1, b - stride, b, b - stride - 1, b, b - 1)
            else indices.push(b - stride - 1, b, b - stride, b - stride - 1, b - 1, b)
          }
        }
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
      geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
      geo.setIndex(indices)
      geo.computeVertexNormals()
      // Paint boundaries share a surface normal even though the colour
      // changes. Use the adjacent ribs on both sides of the colour break.
      if (lead && lo >= 6) {
        const normal = geo.attributes.normal
        for (let j = 0; j < zSamples.length && zSamples[j] < 7.5; j++) {
          const point = (k: number, r: number) => X(sign * rings[k][r][0], rings[k][r][1], zSamples[k])
          for (let r: number = lo; r <= hi; r++) {
            const near = r === 11 ? 9 : r - 1,
              far = r === 10 ? 12 : Math.min(r + 1, 19)
            const across = point(j, far).sub(point(j, near))
            const along = point(j + 1, r).sub(point(Math.max(0, j - 1), r))
            const n = across.cross(along).multiplyScalar(sign)
            if (r === 19) n.x = 0
            if (n.lengthSq() < 1e-16) continue
            n.normalize()
            normal.setXYZ(j * stride + r - lo, n.x, n.y, n.z)
          }
        }
      }
      if (batch) {
        batch.shape(geo, X(0, 0, 0), color, mat)
        geo.dispose()
        continue
      }
      const mesh = new T.Mesh(geo, mat)
      mesh.castShadow = mesh.receiveShadow = true
      group.add(mesh)
    }
  }
  return group
}
function surface(x: number, z: number, offset = 0.02) {
  const points = contour(z, true)
  const u = Math.abs(x)
  for (let j = 19; j >= 12; j--) {
    const [a, b] = points[j],
      [c, d] = points[j - 1]
    if (a <= u && c >= u) return X(x, mix(b, d, (u - a) / (c - a || 0.001)) + offset, z)
  }
  return X(x, points[12][1] + offset, z)
}
function face(b: Batch, tail: boolean) {
  const bank = b.bank
  function sheet(
    front: number,
    back: number,
    startW: number,
    endW: number,
    r: number,
    color: number,
    material: T.Material,
    dy: number,
    steps = 28,
  ) {
    const point = (i: number, j: number) => {
      const t = j / steps,
        z = mix(front, back, t)
      const gap = Math.max(0, r - Math.min(back - z, z - front))
      const width = mix(startW, endW, smooth(t)) - r + Math.sqrt(Math.max(0, r * r - gap * gap))
      return surface((i / 8 - 1) * width, z, dy)
    }
    const grid = new T.PlaneGeometry(1, 1, 16, steps)
    const vertices = grid.attributes.position
    for (let j = 0; j <= steps; j++)
      for (let i = 0; i <= 16; i++) {
        const p = point(i, j)
        vertices.setXYZ(j * 17 + i, p.x, p.y, p.z)
      }
    grid.computeVertexNormals()
    b.shape(grid, X(0, 0, 0), color, material)
    grid.dispose()
  }
  const front = bank.coat('front-glass', {
    roughness: 0.104,
    metalness: 0.54,
    clearcoat: 1,
    clearcoatRoughness: 0.075,
    envMapIntensity: 1.38,
  })
  sheet(2.615, 6.41, 0.912, 1.285, 0.307, 0x1a2029, bank.enamel, 0.023, 54)
  sheet(3.42, 6.27, 0.954, 1.21, 0.279, 0x0b1219, bank.rubber, 0.038, 40)
  sheet(3.49, 6.17, 0.93, 1.159, 0.24, 0x374650, front, 0.051, 40)
  sheet(2.69, 3.44, 0.9, 0.946, 0.122, 0x28313c, bank.metal, 0.035, 12)
  const cover = bank.coat('lens', {
    transparent: true,
    opacity: 0.35,
    roughness: 0.17,
    metalness: 0.34,
    clearcoat: 1,
    depthWrite: false,
  })
  for (const side of [-1, 1]) {
    const lightColor = tail ? 0xff2814 : 0xfff2c3
    const lens = (u: number, v: number) =>
      surface((0.167 + 0.669 * u + 0.021 * v) * side, 2.75 + 0.61 * v, 0.1)
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 3; j++) {
        b.quad(
          lens(i / 6, j / 3),
          lens(i / 6, (j + 1) / 3),
          lens((i + 1) / 6, (j + 1) / 3),
          lens((i + 1) / 6, j / 3),
          0xd6e0ea,
          cover,
        )
      }
    for (let k = 0; k < 6; k++)
      for (const j of [0, 1]) {
        b.beam(lens(k / 6, j), lens((k + 1) / 6, j), 0.012, 0.012, black, bank.rubber)
      }
    for (let j = 0; j < 2; j++) {
      const cx = side * (0.336 + 0.319 * j),
        p = surface(cx, 3.053, 0.054)
      const f = p.clone().add(new V(0, 0.018, -0.012))
      b.tube(p, f, 0.115, 0x8f9497, bank.metal, 16)
      b.tube(f, f.clone().add(new V(0, 0.007, -0.006)), 0.067, lightColor, bank.whiteLight, 20)
    }
    b.tube(surface(0.73 * side, 5.967, 0.076), surface(0.44 * side, 4.06, 0.109), 0.014, black, bank.metal, 6)
    b.tube(
      surface(0.55 * side, 4.736, 0.131),
      surface(0.32 * side, 3.749, 0.091),
      0.023,
      black,
      bank.rubber,
      6,
    )
    b.tube(surface(0.783 * side, 5.885, 0.076), surface(0.5 * side, 4.169, 0.13), 0.01, black, bank.metal, 5)
    const edge = (k: number) => surface(side * k * 0.062, 1.42 + 0.0006 * k * k, 0.007)
    for (let j = 0; j < 17; j++) {
      b.beam(edge(j), edge(j + 1), 0.009, 0.006, 0x858885, bank.metal)
    }
    const rim = X(1.59 * side, 0.988, 1.75)
    b.beam(edge(17), rim, 0.007, 0.005, 0x898884)
  }
}
function windowMaterial(bank: Materials) {
  const windowTex = bank.canvas('window', 256, 256, (g) => {
    const glass = g.createLinearGradient(0, 0, 0, 256)
    glass.addColorStop(0, '#849cab')
    glass.addColorStop(0.45, '#475c6e')
    glass.addColorStop(0.54, '#283845')
    glass.addColorStop(1, '#171e25')
    g.fillStyle = glass
    g.fillRect(0, 0, 256, 256)
    for (const x of [12, 163]) {
      g.fillStyle = '#1c2834'
      g.beginPath()
      g.roundRect(x, 112, 78, 175, 17)
      g.fill()
      g.fillStyle = '#52616c'
      g.fillRect(x + 13, 113, 54, 28)
    }
    g.fillStyle = 'rgba(250,231,181,.54)'
    g.fillRect(8, 13, 240, 5)
    g.fillStyle = 'rgba(255,255,255,.065)'
    g.beginPath()
    g.moveTo(95, 0)
    g.lineTo(183, 0)
    g.lineTo(50, 256)
    g.lineTo(-20, 256)
    g.fill()
  })
  return bank.pbr('window', {
    map: windowTex,
    envMapIntensity: 1.15,
    roughness: 0.12,
    metalness: 0.48,
    emissive: 0x39444c,
    emissiveMap: windowTex,
    emissiveIntensity: 0.44,
  })
}
function windows(b: Batch, lead: boolean, plan: CabinPlan) {
  const { windows: n, firstWindow: first, pitch } = plan
  const bank = b.bank
  const glazing = windowMaterial(bank)
  for (const side of [-1, 1]) {
    const yaw = (side * Math.PI) / 2
    const cutout = (
      z: number,
      y: number,
      w: number,
      h: number,
      r: number,
      x: number,
      mat: T.Material,
      ink: number,
    ) => {
      const verts: P[] = []
      const center = X(x * side, y, z)
      for (let i = 0; i < 4; i++) {
        const s = i === 0 || i === 3 ? 1 : -1,
          t = i < 2 ? 1 : -1
        for (let j = 0; j <= 4; j++) {
          const a = ((i + j / 4) * Math.PI) / 2
          verts.push(
            X(
              x * side,
              y + t * (h / 2 - r) + Math.sin(a) * r,
              z - side * (s * (w / 2 - r) + Math.cos(a) * r),
            ),
          )
        }
      }
      for (let j = 0; j < verts.length; j++)
        b.quad(center, verts[j], verts[(j + 1) % verts.length], center, ink, mat)
    }
    for (let i = 0; i < n; i++) {
      const z = first + i * pitch
      cutout(z, 2.455, 0.69, 0.79, 0.125, 1.695, bank.rubber, 0x27282b)
      cutout(z, 2.455, 0.642, 0.745, 0.106, 1.7, bank.glass, 0x33404f)
      b.panel(X(1.703 * side, 2.455, z), 0.615, 0.717, 0xffffff, glazing, yaw)
    }
    const end = lead ? 27 : 25
    for (let z = lead ? 7.7 : 1.8; z < end - 1; z += 3.6) {
      b.box(X(side * 1.65, 0.69, z), 0.05, 0.43, 2.64, 0x888b8b, bank.metal)
      for (let j = -3; j <= 3; j++)
        b.box(X(side * 1.68, 0.69 + j * 0.045, z - 0.67), 0.012, 0.019, 1.02, 0x262b2d, bank.metal)
    }
    b.box(
      X(1.68 * side, 1.061, (end + (lead ? 7 : 0)) * 0.5),
      0.025,
      0.026,
      end - (lead ? 7.1 : 0.24),
      0xbfc0bd,
      bank.metal,
    )
    b.rounded(X(1.686 * side, 3.044, first), 0.042, 0.274, 0.663, 0.02, 0x34393a, bank.rubber)
    for (const z of lead
      ? [8.34, 9.42, 15, 20, 25.08, 26.25]
      : [0.73, 1.92, 7.48, 12.5, 17.5, 23.08, 24.26]) {
      b.box(X(side * 1.691, 1.226, z), 0.009, 0.353, 0.009, 0x979d9e, bank.metal)
      b.box(X(side * 1.683, 2.428, z), 0.009, 0.956, 0.007, 0xa6aba9, bank.metal)
    }
  }
}
function bogies(b: Batch, lead: boolean) {
  const bank = b.bank,
    L = lead ? 27 : 25
  for (const z of [lead ? 4.6 : 3.4, L - 3.45]) {
    b.box(X(0, 0.515, z), 2.86, 0.45, 4.6, 0x22262b, bank.rubber)
    for (const i of [-1, 1]) {
      const a = z + 1.25 * i
      b.tube(X(-1.51, 0.397, a), X(1.51, 0.397, a), 0.115, 0x383b3f, bank.metal)
      for (const side of [-1, 1]) {
        for (const [x, r, len, c] of [
          [0.65, 0.407, 0.145, 0x858789],
          [0.772, 0.315, 0.04, 0x383739],
          [1.42, 0.201, 0.096, 0x373837],
          [1.51, 0.117, 0.02, 0x656768],
        ]) {
          b.tube(X(side * x, 0.403, a), X(side * (x + len), 0.403, a), r, c, bank.metal, 16)
        }
      }
    }
  }
}

function door(bank: Materials, side: number, distant = false) {
  const b = new Batch(bank)
  const yaw = (side * Math.PI) / 2
  if (distant) {
    b.panel(X(0, 2.047, 0), 0.828, 1.974, ivory, bank.enamel, yaw)
    b.panel(X(0.02 * side, 1.625, 0), 0.828, 0.39, orange, bank.enamel, yaw)
    b.panel(X(0.02 * side, 1.871, 0), 0.828, 0.102, black, bank.enamel, yaw)
    b.panel(X(0.03 * side, 2.523, 0), 0.385, 0.74, 0x273645, bank.enamel, yaw)
    return b.build()
  }
  b.box(X(0, 2.047, 0), 0.032, 1.974, 0.828, ivory, bank.enamel)
  b.box(X(side * 0.02, 1.625, 0), 0.008, 0.39, 0.828, orange, bank.enamel)
  b.box(X(side * 0.02, 1.871, 0), 0.008, 0.102, 0.828, black, bank.rubber)
  b.rounded(X(side * 0.029, 2.523, 0), 0.05, 0.74, 0.385, 0.025, 0x181d22, bank.rubber)
  b.panel(X(side * 0.06, 2.525, 0), 0.331, 0.68, 0x45576a, bank.glass, yaw)
  b.rounded(X(-side * 0.03, 2.523, 0), 0.032, 0.74, 0.385, 0.016, 0x35434b, bank.rubber)
  b.panel(X(-side * 0.05, 2.525, 0), 0.331, 0.68, 0x3f5361, bank.glass, -yaw)
  b.tube(X(-side * 0.077, 1.965, -0.265), X(-side * 0.077, 1.965, 0.265), 0.016, 0xadb5b9, bank.metal)
  for (const sign of [-1, 1]) {
    b.tube(X(-side * 0.077, 1.965, sign * 0.24), X(0, 1.965, sign * 0.24), 0.022, 0x919aa3, bank.metal)
  }
  const warning = bank.canvas('door-warning', 512, 120, (g) => {
    g.fillStyle = '#e9b521'
    g.fillRect(0, 0, 512, 120)
    label(g, '小 心 月 台 間 隙', 256, 38, 53, '#141a21')
    label(g, 'MIND THE GAP', 256, 91, 40, '#141a21')
  })
  b.panel(
    X(-side * 0.022, 2.092, 0),
    0.475,
    0.11,
    0xffffff,
    bank.flat('door-warning', { map: warning }),
    -yaw,
  )
  b.box(X(0.022 * side, 1.13, 0.24), 0.012, 0.026, 0.106, grey, bank.metal)
  return b.build()
}
function pantograph(bank: Materials) {
  const b = new Batch(bank)
  for (const i of [-1, 1]) {
    b.box(X(i * 1.17, 3.83, 0), 0.086, 0.52, 3.98, ivory, bank.enamel)
    for (const z of [-1.5, 1.5]) b.tube(X(i * 0.68, 3.62, z), X(i * 0.68, 4, z), 0.099, grey, bank.metal)
    b.beam(X(i * 0.43, 3.98, -0.85), X(i * 0.19, 4.54, 1.2), 0.09, 0.075, 0x31383b, bank.metal)
    b.beam(X(i * 0.18, 4.54, 1.2), X(i * 0.28, 5.025, -0.59), 0.048, 0.06, 0x3f4346, bank.metal)
  }
  b.box(X(0, 4, 0), 1.83, 0.105, 3.25, grey, bank.metal)
  b.tube(X(-1.075, 5.05, -0.59), X(1.075, 5.05, -0.59), 0.04, black, bank.metal)
  return b.build()
}

function vestibule(b: Batch, z: number) {
  const bank = b.bank
  const panel = bank.pbr('vestibule', { roughness: 0.52, emissive: 0xfef2dc, emissiveIntensity: 0.185 })
  b.box(X(0, 1.123, z), 3.28, 0.243, 1.23, 0x424444, bank.rubber)
  b.box(X(0, 3.088, z), 3.14, 0.26, 1.25, 0xf0e9d9, panel)
  for (const end of [-1, 1]) {
    b.box(X(0, 2.067, z + end * 0.555), 3.08, 2.05, 0.11, 0xefeadd, panel)
    b.box(X(0, 2.13, z + end * 0.491), 1.16, 1.86, 0.027, 0x808b8e, bank.metal)
    b.box(X(0, 2.31, z + end * 0.468), 0.748, 0.923, 0.038, 0x2e373c, bank.glass)
    for (const x of [-1.46, 1.46]) {
      b.tube(X(x, 1.32, z + end * 0.44), X(x, 2.89, z + end * 0.44), 0.019, 0xc9c9bf, bank.metal)
    }
  }
  for (const side of [-1, 1]) {
    for (const k of [-1, 1]) {
      b.box(X(1.697 * side, 2.052, z + k * 0.439), 0.051, 2.01, 0.052, 0x1c2426, bank.rubber)
      b.box(X(1.698 * side, 2.052, z + k * 0.471), 0.015, 2.01, 0.024, 0xb6bdc2, bank.metal)
    }
    b.box(X(1.696 * side, 3.038, z), 0.051, 0.067, 0.912, 0x414b4c, bank.rubber)
    b.box(X(1.697 * side, 1.137, z), 0.051, 0.22, 0.895, 0x4a5051, bank.metal)
    b.box(X(1.699 * side, 1.248, z), 0.068, 0.024, 0.822, 0xfabd58, bank.whiteLight)
    for (let i = 0; i < 5; i++)
      b.box(X((1.66 - i * 0.028) * side, 1.247, z), 0.015, 0.009, 0.82, 0x879092, bank.metal)
    b.box(X(1.245 * side, 2.95, z), 0.54, 0.041, 0.132, 0xffedcb, bank.whiteLight)
    b.box(X(1.689 * side, 3.111, z), 0.039, 0.046, 0.216, 0x622f22, bank.metal)
  }
}

function carShell(bank: Materials, lead: boolean, tail: boolean, plan: CabinPlan) {
  const group = skin(bank, lead)
  const b = new Batch(bank)
  const len = lead ? 27 : 25
  const shadowMap = bank.canvas('underbody', 128, 256, (g) => {
    const fade = g.createLinearGradient(0, 0, 128, 0)
    fade.addColorStop(0, '#0000')
    fade.addColorStop(0.12, '#0006')
    fade.addColorStop(0.28, '#000b')
    fade.addColorStop(0.5, '#000c')
    fade.addColorStop(0.72, '#000b')
    fade.addColorStop(0.88, '#0006')
    fade.addColorStop(1, '#0000')
    g.fillStyle = fade
    g.fillRect(0, 0, 128, 256)
    const mask = g.createLinearGradient(0, 0, 0, 256)
    mask.addColorStop(0, '#0000')
    mask.addColorStop(0.065, '#000')
    mask.addColorStop(0.935, '#000')
    mask.addColorStop(1, '#0000')
    g.globalCompositeOperation = 'destination-in'
    g.fillStyle = mask
    g.fillRect(0, 0, 128, 256)
  })
  const shade = bank.flat('contact', { map: shadowMap, transparent: true, depthWrite: false })
  b.quad(
    X(-2.46, 0.051, len + 0.45),
    X(2.46, 0.051, len + 0.45),
    X(2.46, 0.051, -0.38),
    X(-2.46, 0.051, -0.38),
    0xffffff,
    shade,
  )
  if (lead) face(b, tail)
  windows(b, lead, plan)
  bogies(b, lead)
  b.box(X(0, 1.98, len - 0.123), 3.12, 3.1, 0.058, 0xaaaeb0, bank.metal)
  if (!lead) {
    b.box(X(0, 1.96, 0.025), 3.17, 3.18, 0.215, 0x292d33, bank.rubber)
    for (const i of [-1, 1]) b.box(X(1.65 * i, 2, 0.07), 0.04, 2.86, 0.08, grey, bank.metal)
  }
  for (const z of doorPositions(lead)) vestibule(b, z)
  if (!lead) {
    for (const z of [2.45, 22.55]) {
      b.box(X(0, 3.655, z), 1.95, 0.038, 2.16, 0xd9dddb, bank.metal)
      for (let j = -4; j <= 4; j++) b.box(X(0, 3.677, z + 0.18 * j), 1.68, 0.017, 0.037, 0x9d9f9d, bank.metal)
    }
    for (const z of [5.25, 12.5, 19.75]) b.box(X(0, 3.654, z), 2.08, 0.021, 0.031, 0xb4bbbb, bank.metal)
  }
  if (lead) {
    for (const side of [-1, 1]) {
      b.box(X(side * 1.69, 2.39, 7.83), 0.018, 1.63, 0.012, grey)
      b.box(X(side * 1.686, 2.62, 7.52), 0.01, 0.37, 0.31, 0x283a48, bank.glass)
    }
  }
  group.add(b.build())

  return group
}

// Reuse the actual shell profile and window spacing. At a distance the seals,
// decals and undercarriage hardware are smaller than a pixel on a phone.
function distantCoach(bank: Materials, plan: CabinPlan) {
  const b = new Batch(bank)
  skin(bank, false, b)
  const glass = windowMaterial(bank)
  for (const side of [-1, 1]) {
    const yaw = (side * Math.PI) / 2
    for (let i = 0; i < plan.windows; i++) {
      const z = plan.firstWindow + i * plan.pitch
      b.panel(X(1.703 * side, 2.455, z), 0.66, 0.76, 0xffffff, glass, yaw)
    }
    for (const z of doorPositions(false))
      b.panel(X(1.52 * side, 2.05, z), 1.1, 2.1, 0x45403b, bank.rubber, yaw)
  }
  b.box(X(0, 1.96, 0.025), 3.17, 3.18, 0.215, 0x292d33, bank.rubber)
  b.box(X(0, 1.98, 24.877), 3.12, 3.1, 0.058, 0xaaaeb0, bank.metal)
  for (const z of [3.4, 21.55]) b.box(X(0, 0.32, z), 2.86, 0.6, 4.6, 0x22262b, bank.rubber)
  return b.build()
}

export class TrainModels {
  shells = new Map<string, T.Group>()
  doors: T.Group[]
  power: T.Group
  bank: Materials
  constructor(bank: Materials) {
    this.bank = bank
    this.doors = [door(bank, -1), door(bank, 1)]
    this.power = pantograph(bank)
  }
  shell(number: number, tail: boolean) {
    const plan = cabinPlan(number, 1)
    const lead = number === 1 || number === 12
    const key = [plan.windows, plan.firstWindow, plan.pitch, tail].join('-')
    if (!this.shells.has(key)) this.shells.set(key, carShell(this.bank, lead, tail, plan))
    return this.shells.get(key)!.clone()
  }
  distant(number: number) {
    const plan = cabinPlan(number, 1)
    const key = 'distant-' + plan.windows + '-' + plan.pitch
    if (!this.shells.has(key)) this.shells.set(key, distantCoach(this.bank, plan))
    return this.shells.get(key)!.clone()
  }
  distantDoor(side: number) {
    const key = 'door-' + side
    if (!this.shells.has(key)) this.shells.set(key, door(this.bank, side, true))
    return this.shells.get(key)!.clone()
  }
  plate(number: number) {
    const key = 'car' + number
    // A single decal atlas for the number, pictograms and flush access covers.
    const map = this.bank.canvas(key, 512, 128, (g) => {
      g.fillStyle = '#4e5859'
      g.fillRect(0, 0, 128, 128)
      label(g, String(number), 64, 68, 88, '#fff')
      g.fillStyle = '#333637'
      g.fillRect(155, 68, 53, 11)
      g.fillRect(211, 68, 6, 11)
      g.lineWidth = 5
      g.strokeStyle = '#535557'
      g.beginPath()
      g.moveTo(213, 63)
      g.bezierCurveTo(218, 39, 191, 53, 193, 32)
      g.stroke()
      g.strokeStyle = '#b92a1d'
      g.lineWidth = 10
      g.beginPath()
      g.arc(192, 64, 50, 0, Math.PI * 2)
      g.moveTo(156, 28)
      g.lineTo(228, 100)
      g.stroke()
      g.fillStyle = '#154679'
      g.fillRect(256, 0, 128, 128)
      g.fillStyle = g.strokeStyle = '#fff'
      g.beginPath()
      g.arc(307, 20, 11, 0, Math.PI * 2)
      g.fill()
      g.beginPath()
      g.arc(305, 81, 30, 0.32, 4.55)
      g.stroke()
      g.beginPath()
      g.moveTo(308, 34)
      g.lineTo(314, 70)
      g.lineTo(345, 70)
      g.lineTo(359, 100)
      g.lineTo(369, 95)
      g.moveTo(311, 49)
      g.lineTo(341, 49)
      g.stroke()
      g.strokeStyle = g.fillStyle = '#713a1c'
      g.lineWidth = 3.7
      g.beginPath()
      g.roundRect(392, 8, 112, 112, 14)
      g.stroke()
      for (const x of [404, 492])
        for (const y of [20, 108]) {
          g.beginPath()
          g.arc(x, y, 4.5, 0, Math.PI * 2)
          g.fill()
        }
    })
    return this.bank.pbr(key, { map, roughness: 0.5, alphaTest: 0.44 })
  }
  destination(to: number) {
    const key = 'destination-' + to
    const map = this.bank.canvas(key, 512, 192, (g) => {
      g.fillStyle = '#151718'
      g.fillRect(0, 0, 512, 192)
      const { zh, en } = stations[to]
      label(g, zh.split('').join('  '), 256, 69, 99, '#ff513a')
      label(g, en, 256, 151, 51, '#fa674d')
      g.fillStyle = 'rgba(16,19,22,.38)'
      for (let y = 0; y < 192; y += 6) g.fillRect(0, y, 512, 1.4)
      for (let x = 0; x < 512; x += 6) g.fillRect(x, 0, 1.4, 192)
    })
    return this.bank.flat(key, { map, toneMapped: false })
  }
}

type SlidingDoor = { door: T.Group; sign: number; z: number; left: boolean; simple?: T.Group }

export class Train {
  root = new T.Group()
  cars: T.Group[] = []
  doors: SlidingDoor[] = []
  private coaches: { base: T.Group; full: T.Group; simple?: T.Group; panels: SlidingDoor[] }[] = []
  lamps: T.Sprite[] = []
  displays: T.Mesh[] = []
  models: TrainModels
  destination: number
  dir: number
  constructor(models: TrainModels, service: Service) {
    this.dir = service.dir
    this.models = models
    this.destination = service.to
    const bank = models.bank
    const map = bank.canvas('halo', 128, 128, (g) => {
      const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
      grad.addColorStop(0, '#fff9df')
      grad.addColorStop(0.13, '#ffe6a6b4')
      grad.addColorStop(0.34, '#ffbf6835')
      grad.addColorStop(1, '#ffab4500')
      g.fillStyle = grad
      g.fillRect(0, 0, 128, 128)
    })
    if (!bank.items.has('halo'))
      bank.items.set(
        'halo',
        new T.SpriteMaterial({
          map,
          opacity: 0.88,
          transparent: true,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
      )
    for (let k = 0; k < 12; k++) {
      const obj = new T.Group()
      const isEnd = k === 0 || k === 11
      const len = isEnd ? 27 : 25
      const number = this.dir === 1 ? k + 1 : 12 - k
      obj.userData.car = number
      const car = models.shell(number, k === 11)
      car.position.z = -len / 2
      const panels: SlidingDoor[] = []
      if (!isEnd) this.coaches.push({ base: obj, full: car, panels })
      const letters = new Batch(bank)
      const signs = new Batch(bank)
      const { firstWindow } = cabinPlan(number, 1)
      for (const side of [-1, 1]) {
        signs.panel(
          X(side * 1.711, 3.044, firstWindow),
          0.614,
          0.227,
          0xffffff,
          models.destination(service.to),
          (side * Math.PI) / 2,
        )
        for (const z of doorPositions(isEnd)) {
          const shell = models.doors[side === 1 ? 1 : 0].clone()
          shell.position.set(1.733 * side, 0, z)
          car.add(shell)
          panels.push({ door: shell, sign: z < 12 ? 1 : -1, z, left: (k === 11 ? 1 : -1) === side })
          const decal = (tile: number, dz: number, height: number, w: number, h = w) =>
            letters.panel(
              X(side * (tile === 3 ? 1.695 : 1.712), height, z + (z < 12 ? 1 : -1) * dz),
              w,
              h,
              0xffffff,
              models.plate(number),
              (side * Math.PI) / 2,
              [(tile + 0.01) / 4, 0.01, (tile + 0.99) / 4, 0.99],
            )
          decal(0, 0.61, 2.878, 0.19)
          decal(1, 0.814, 2.878, 0.146)
          if (number === 7) decal(2, 1.018, 2.878, 0.161)
          decal(3, 0.83, 1.604, 0.27, 0.194)
        }
      }
      this.doors.push(...panels)
      if (k === 0)
        for (const side of [-1, 1]) {
          const lamp = new T.Sprite(bank.items.get('halo') as T.SpriteMaterial)
          lamp.position.copy(surface(0.48 * side, 3.1, 0.125))
          lamp.position.z -= 0.1
          lamp.scale.set(1.06, 1.06, 1)
          car.add(lamp)
          this.lamps.push(lamp)
        }
      car.add(letters.build(false))
      const boards = signs.build(false, false)
      this.displays.push(boards.children[0] as T.Mesh)
      car.add(boards)
      obj.add(car)
      if (number === 4 || number === 9) obj.add(models.power.clone())
      this.root.add(obj)
      this.cars.push(obj)
    }
  }
  detail(camera: P, range: number) {
    for (const coach of this.coaches) {
      // Use different entry and exit distances to avoid toggling near the boundary.
      const limit = range * (coach.full.visible ? 1.06 : 0.94)
      const near = coach.base.position.distanceToSquared(camera) <= limit * limit
      if (near === coach.full.visible) continue
      if (!coach.simple) {
        const simple = this.models.distant(coach.base.userData.car)
        simple.position.copy(coach.full.position)
        for (const panel of coach.panels) {
          panel.simple = this.models.distantDoor(Math.sign(panel.door.position.x))
          panel.simple.position.copy(panel.door.position)
          simple.add(panel.simple)
        }
        coach.base.add(simple)
        coach.simple = simple
      }
      coach.full.visible = near
      coach.simple.visible = !near
    }
  }
  update(align: Alignment, state: TrainState) {
    const { m, service, doors } = state
    if (this.destination !== service.to) {
      this.destination = service.to
      const led = this.models.destination(service.to)
      for (const board of this.displays) board.material = led
    }
    for (let i = 0; i < 12; i++) {
      const delta = carCenter(i)
      align.place(this.cars[i], m + service.dir * delta, service, i === 11)
    }
    const boardingLeft = stationNear(m).info.kind !== 'stacked'
    for (const panel of this.doors) {
      const opening = panel.left === boardingLeft ? doors : 0
      panel.door.position.z = panel.z + panel.sign * opening * 0.88
      panel.door.position.x = Math.sign(panel.door.position.x) * (1.733 - 0.146 * clamp(opening * 7, 0, 1))
      panel.simple?.position.copy(panel.door.position)
    }
  }
}
