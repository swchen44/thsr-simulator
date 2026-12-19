import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const V = T.Vector3
export type P = T.Vector3
export type Ink = T.ColorRepresentation
const white = new T.Color(0xffffff)
const colors = new Map<Ink, T.Color>()
function rgb(ink: Ink = 0xffffff) {
  if (ink instanceof T.Color) return ink
  if (!colors.has(ink)) colors.set(ink, new T.Color(ink))
  return colors.get(ink)!
}
export function random(seed: number) {
  let a = seed | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function paint(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const g = canvas.getContext('2d')!
  draw(g)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.anisotropy = 8
  return map
}
export function label(
  g: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  color: string,
  align: CanvasTextAlign = 'center',
  bold = 600,
) {
  g.textBaseline = 'middle'
  g.textAlign = align
  g.font = bold + ' ' + size + 'px Inter, "Microsoft JhengHei", "Noto Sans TC", sans-serif'
  g.fillStyle = color
  g.fillText(text, x, y)
}

export class Materials {
  items = new Map<string, T.Material>()
  maps = new Map<string, T.Texture>()
  // Asynchronous file loads can change a scene after its camera has stopped.
  loadedFiles = 0
  solids = new Map<string, T.BufferGeometry>()
  loader = new T.TextureLoader()
  plain = this.pbr('base', { roughness: 0.76 })
  metal = this.pbr('metal', { roughness: 0.38, metalness: 0.52 })
  glass = this.pbr('glass', { roughness: 0.14, metalness: 0.64, envMapIntensity: 1.35 })
  rubber = this.pbr('rubber', { roughness: 0.97 })
  enamel = this.coat('enamel', {
    roughness: 0.3,
    metalness: 0.12,
    clearcoat: 0.44,
    clearcoatRoughness: 0.17,
    envMapIntensity: 1.05,
  })
  whiteLight = this.flat('luminous', { toneMapped: false })
  concrete = this.pbr('concrete', {
    map: this.file('concrete.jpg'),
    normalMap: this.file('concrete-n.jpg', false),
    normalScale: new T.Vector2(0.48, 0.48),
    roughness: 0.9,
  })
  gravel = this.pbr('gravel', { map: this.file('asphalt.jpg'), roughness: 1 })
  tile = this.pbr('tile', { map: this.file('tile.jpg'), roughness: 0.35 })
  grass = this.lambert('grass', { map: this.file('grass.jpg') })
  matte = this.lambert('matte', {})
  file(name: string, color = true) {
    if (!this.maps.has(name)) {
      const map = this.loader.load('./surfaces/' + name, () => {
        this.loadedFiles++
      })
      if (color) map.colorSpace = T.SRGBColorSpace
      map.wrapS = map.wrapT = T.RepeatWrapping
      map.anisotropy = 8
      this.maps.set(name, map)
    }
    return this.maps.get(name)!
  }
  pbr(name: string, values: T.MeshStandardMaterialParameters) {
    if (!this.items.has(name))
      this.items.set(name, new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true, ...values }))
    return this.items.get(name) as T.MeshStandardMaterial
  }
  coat(name: string, values: T.MeshPhysicalMaterialParameters) {
    if (!this.items.has(name))
      this.items.set(name, new T.MeshPhysicalMaterial({ side: T.DoubleSide, vertexColors: true, ...values }))
    return this.items.get(name) as T.MeshPhysicalMaterial
  }
  lambert(name: string, values: T.MeshLambertMaterialParameters) {
    if (!this.items.has(name))
      this.items.set(name, new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true, ...values }))
    return this.items.get(name) as T.MeshLambertMaterial
  }
  flat(name: string, values: T.MeshBasicMaterialParameters) {
    if (!this.items.has(name))
      this.items.set(name, new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true, ...values }))
    return this.items.get(name) as T.MeshBasicMaterial
  }
  canvas(key: string, w: number, h: number, fn: (g: CanvasRenderingContext2D) => void) {
    if (!this.maps.has(key)) this.maps.set(key, paint(w, h, fn))
    return this.maps.get(key)! as T.CanvasTexture
  }
  form(key: string, make: () => T.BufferGeometry) {
    if (!this.solids.has(key)) this.solids.set(key, make())
    return this.solids.get(key)!
  }
  dispose() {
    this.items.forEach((m) => m.dispose())
    this.maps.forEach((m) => m.dispose())
    this.solids.forEach((m) => m.dispose())
  }
}

type SmoothRange = {
  start: number
  normal: T.BufferAttribute | T.InterleavedBufferAttribute
  rotation: T.Quaternion | null
  scale?: P
}
type MeshData = { pos: number[]; uv: number[]; colors: number[]; indices: number[]; smooth: SmoothRange[] }
type UV = [number, number, number, number]
const unit: UV = [0, 0, 1, 1]
const origin = new V()
const up = new V(0, 1, 0)
/** Assemble static detail by material. Local vertices keep centimetre precision
 * even when the camera is over 300 km from the other end of the route. */
export class Batch {
  bank: Materials
  origin: P
  roundSegments = 2
  bins = new Map<T.Material, MeshData>()
  constructor(bank: Materials, anchor: P = origin) {
    this.bank = bank
    this.origin = anchor
  }
  private data(material: T.Material): MeshData {
    if (!this.bins.has(material))
      this.bins.set(material, { pos: [], uv: [], colors: [], indices: [], smooth: [] })
    return this.bins.get(material)!
  }
  // Planar UVs keep the paving aligned across triangulated OSM polygons.
  triangle(a: P, b: P, c: P, ink: Ink, mat: T.Material, tile = 1) {
    const data = this.data(mat),
      first = data.pos.length / 3
    const { r, g, b: blue } = rgb(ink)
    for (const v of [a, b, c]) {
      data.pos.push(v.x - this.origin.x, v.y - this.origin.y, v.z - this.origin.z)
      data.colors.push(r, g, blue)
      data.uv.push(v.x / tile, -v.z / tile)
    }
    data.indices.push(first, first + 1, first + 2)
  }
  // One shared soft ground contact for small objects, including on devices
  // without a dynamic shadow map. Width and depth include the falloff.
  contact(center: P, w: number, d: number, yaw = 0) {
    const key = 'ground-contact'
    const map = this.bank.canvas(key, 64, 64, (g) => {
      const fade = g.createRadialGradient(32, 32, 1, 32, 32, 31)
      fade.addColorStop(0, '#131419eb')
      fade.addColorStop(0.45, '#15161bc0')
      fade.addColorStop(1, '#15161b00')
      g.fillStyle = fade
      g.fillRect(0, 0, 64, 64)
    })
    const mat = this.bank.flat(key, {
      map,
      transparent: true,
      depthWrite: false,
      opacity: 0.64,
      forceSinglePass: true,
    })
    const x = Math.cos(yaw),
      z = Math.sin(yaw)
    const at = (a: number, b: number) =>
      new V(center.x + a * w * x + b * d * z, center.y + 0.028, center.z - a * w * z + b * d * x)
    this.quad(at(-0.5, 0.5), at(0.5, 0.5), at(0.5, -0.5), at(-0.5, -0.5), white, mat)
  }
  quad(
    a: P,
    b: P,
    c: P,
    d: P,
    ink: Ink = white,
    mat: T.Material = this.bank.plain,
    uv: UV = unit,
    shade = 1,
  ) {
    const data = this.data(mat),
      i = data.pos.length / 3
    const { x, y, z } = this.origin
    const { r, g, b: blue } = rgb(ink)
    data.pos.push(
      a.x - x,
      a.y - y,
      a.z - z,
      b.x - x,
      b.y - y,
      b.z - z,
      c.x - x,
      c.y - y,
      c.z - z,
      d.x - x,
      d.y - y,
      d.z - z,
    )
    data.colors.push(
      r * shade,
      g * shade,
      blue * shade,
      r * shade,
      g * shade,
      blue * shade,
      r,
      g,
      blue,
      r,
      g,
      blue,
    )
    data.uv.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3])
    data.indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  panel(
    center: P,
    w: number,
    h: number,
    ink: Ink = white,
    mat: T.Material = this.bank.plain,
    yaw = 0,
    uv: UV = unit,
  ) {
    const right = new V((Math.cos(yaw) * w) / 2, 0, (-Math.sin(yaw) * w) / 2)
    const a = center.clone().sub(right),
      b = center.clone().add(right)
    this.quad(
      a.clone().addScaledVector(up, -h / 2),
      b.clone().addScaledVector(up, -h / 2),
      b.addScaledVector(up, h / 2),
      a.addScaledVector(up, h / 2),
      ink,
      mat,
      uv,
    )
  }
  // x,y,z axes contain the half extents of the box.
  prism(p: P, x: P, y: P, z: P, color: Ink, mat: T.Material = this.bank.plain, tile = 0) {
    const vertex = (i: number, j: number, k: number) =>
      p.clone().addScaledVector(x, i).addScaledVector(y, j).addScaledVector(z, k)
    const a = vertex(-1, -1, 1),
      b = vertex(1, -1, 1),
      c = vertex(1, 1, 1),
      d = vertex(-1, 1, 1)
    const e = vertex(-1, -1, -1),
      f = vertex(1, -1, -1),
      g = vertex(1, 1, -1),
      h = vertex(-1, 1, -1)
    const w = tile ? (2 * x.length()) / tile : 1,
      H = tile ? (2 * y.length()) / tile : 1,
      D = tile ? (2 * z.length()) / tile : 1
    this.quad(a, b, c, d, color, mat, [0, 0, w, H], 0.85)
    this.quad(f, e, h, g, color, mat, [0, 0, w, H], 0.85)
    this.quad(e, a, d, h, color, mat, [0, 0, D, H], 0.85)
    this.quad(b, f, g, c, color, mat, [0, 0, D, H], 0.85)
    this.quad(d, c, g, h, color, mat, [0, 0, w, D])
    this.quad(e, f, b, a, color, mat, [0, 0, w, D])
  }
  box(
    p: P,
    w: number,
    h: number,
    d: number,
    color: Ink,
    mat: T.Material = this.bank.plain,
    yaw = 0,
    tile = 0,
  ) {
    const cx = Math.cos(yaw),
      sx = Math.sin(yaw)
    this.prism(
      p,
      new V((cx * w) / 2, 0, (-sx * w) / 2),
      new V(0, h / 2, 0),
      new V((sx * d) / 2, 0, (cx * d) / 2),
      color,
      mat,
      tile,
    )
  }
  beam(a: P, b: P, w: number, h: number, color: Ink, mat: T.Material = this.bank.plain, tile = 0) {
    const z = b.clone().sub(a).multiplyScalar(0.5),
      x = new V().crossVectors(up, z)
    if (x.lengthSq() < 0.00000001) x.set(1, 0, 0)
    x.setLength(w * 0.5)
    const y = new V().crossVectors(z, x).setLength(h * 0.5)
    this.prism(a.clone().add(z), x, y, z, color, mat, tile)
  }
  shape(
    geometry: T.BufferGeometry,
    p: P,
    color: Ink,
    mat: T.Material = this.bank.plain,
    rotation?: T.Euler,
    scale?: P,
  ) {
    const data = this.data(mat),
      start = data.pos.length / 3
    const { position, uv } = geometry.attributes
    const index = geometry.index
    const v = new V(),
      c = rgb(color)
    const q = rotation ? new T.Quaternion().setFromEuler(rotation) : null
    if (geometry.attributes.normal)
      data.smooth.push({ start, normal: geometry.attributes.normal, rotation: q, scale })
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i)
      if (scale) v.multiply(scale)
      if (q) v.applyQuaternion(q)
      v.add(p).sub(this.origin)
      data.pos.push(v.x, v.y, v.z)
      data.colors.push(c.r, c.g, c.b)
      data.uv.push(uv?.getX(i) ?? 0, uv?.getY(i) ?? 0)
    }
    for (let i = 0; i < (index?.count ?? position.count); i++)
      data.indices.push(start + (index?.getX(i) ?? i))
  }
  rounded(
    p: P,
    w: number,
    h: number,
    d: number,
    r: number,
    color: Ink,
    mat: T.Material = this.bank.plain,
    rot?: T.Euler,
  ) {
    const segments = this.roundSegments
    const g = this.bank.form(
      [w, h, d, r, segments].join(','),
      () => new RoundedBoxGeometry(w, h, d, segments, r),
    )
    this.shape(g, p, color, mat, rot)
  }
  tube(a: P, b: P, r: number, color: Ink, mat: T.Material = this.bank.plain, sides = 10) {
    const g = this.bank.form('tube' + sides, () => new T.CylinderGeometry(1, 1, 1, sides, 1))
    const dir = b.clone().sub(a),
      len = dir.length()
    const rot = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(up, dir.normalize()))
    this.shape(g, a.clone().lerp(b, 0.5), color, mat, rot, new V(r, len, r))
  }
  build(cast = true, receive = true) {
    const root = new T.Group()
    root.position.copy(this.origin)
    for (const [mat, data] of this.bins) {
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(data.pos, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(data.uv, 2))
      geo.setAttribute('color', new T.Float32BufferAttribute(data.colors, 3))
      geo.setIndex(data.indices)
      geo.computeVertexNormals()
      // Rounded upholstery, buttons and tubing have continuous normals. Keep
      // them when batching with the flat geometry of panels and brackets.
      const v = new V()
      for (const { start, normal, rotation, scale } of data.smooth) {
        for (let i = 0; i < normal.count; i++) {
          v.fromBufferAttribute(normal, i)
          if (scale && scale.x && scale.y && scale.z) v.divide(scale).normalize()
          if (rotation) v.applyQuaternion(rotation)
          geo.attributes.normal.setXYZ(start + i, v.x, v.y, v.z)
        }
      }
      geo.computeBoundingSphere()
      const mesh = new T.Mesh(geo, mat)
      mesh.castShadow = cast && !mat.transparent && !(mat instanceof T.MeshBasicMaterial)
      mesh.receiveShadow = receive
      root.add(mesh)
    }
    this.bins.clear()
    return root
  }
}
export function releaseGeometry(group: T.Object3D) {
  const seen = new Set<T.BufferGeometry>()
  group.traverse((o) => {
    if (o instanceof T.InstancedMesh) o.dispose()
    if (o instanceof T.Mesh && !seen.has(o.geometry)) {
      o.geometry.dispose()
      seen.add(o.geometry)
    }
  })
  group.removeFromParent()
}
