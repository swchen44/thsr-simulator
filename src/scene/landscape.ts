import * as T from 'three'
import { clamp, mix, sectionAt, smooth } from '../rail.ts'
import { Alignment } from './alignment.ts'
import { stationNear } from '../layout.ts'
import { Batch, Materials, random, V, type P } from './kit.ts'
import { chunkSize } from './infrastructure.ts'
import { streets, type Plot } from './streets.ts'

function buildingAtlas(bank: Materials) {
  const tex = bank.canvas('facades', 1024, 1024, (g) => {
    const rand = random(625)
    for (let y = 0; y < 8; y++) {
      const gradient = g.createLinearGradient(0, y * 128, 0, y * 128 + 128)
      gradient.addColorStop(0, '#686968')
      gradient.addColorStop(0.16, '#c7c5bb')
      gradient.addColorStop(0.86, '#edeae2')
      gradient.addColorStop(1, '#a9a9a3')
      g.fillStyle = gradient
      g.fillRect(0, y * 128, 1024, 128)
      for (let x = 0; x < 8; x++) {
        const a = x * 128,
          h = 128 * y
        g.fillStyle = '#534e47'
        g.fillRect(a + 11, h + 19, 106, 77)
        g.fillStyle = rand() < 0.32 ? '#657480' : '#384855'
        g.fillRect(a + 15, h + 24, 98, 72)
        g.fillStyle = '#d8d8cc'
        g.fillRect(a + 60, h + 22, 4, 71)
        g.fillStyle = '#aebcc2'
        g.fillRect(a + 14, h + 41, 101, 3)
        if (rand() < 0.4) {
          g.fillStyle = 'rgba(236,232,217,.7)'
          g.fillRect(a + 17, h + 44, 41, 47)
        }
        g.fillStyle = '#3d4548'
        g.fillRect(a + 7, h + 99, 116, 11)
        g.fillStyle = '#c4c8cc'
        g.fillRect(a + 5, h + 96, 116, 4)
        if (rand() < 0.37) {
          g.fillStyle = '#57574f'
          g.fillRect(a + 70, h + 86, 47, 36)
          g.fillStyle = '#dddcd7'
          g.fillRect(a + 67, h + 80, 47, 36)
          g.fillStyle = '#6c716b'
          g.beginPath()
          g.arc(a + 87, h + 98, 14, 0, Math.PI * 2)
          g.fill()
        }
        if (y % 3 === 1) {
          g.strokeStyle = '#585e62'
          g.lineWidth = 3
          g.strokeRect(a, h + 67, 128, 40)
          for (let j = 0; j < 8; j++) g.fillRect(a + 16 * j, h + 67, 2, 39)
        }
      }
    }
  })
  const emission = bank.canvas('flat-lights', 512, 512, (g) => {
    const rand = random(54)
    g.fillStyle = 'black'
    g.fillRect(0, 0, 512, 512)
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) {
        if (rand() > 0.37) continue
        g.fillStyle = rand() < 0.4 ? '#d7e7ff' : '#ffce82'
        g.fillRect(x * 64 + 8, y * 64 + 12, 21, 34)
        g.fillRect(x * 64 + 33, y * 64 + 12, 22, 34)
      }
  })
  return bank.pbr('facade', {
    map: tex,
    roughness: 0.65,
    emissive: 0xffe2b8,
    emissiveMap: emission,
    emissiveIntensity: 0,
  })
}

export function foliage(bank: Materials) {
  const existing = bank.items.get('leaves')
  if (existing) return existing
  const map = bank.file('trees.webp')
  map.anisotropy = 4
  const leaves = bank.lambert('leaves', { map, alphaTest: 0.39, emissiveMap: map, emissive: 0x28401f })
  // Suppress slivers seen edge-on, and bias normals upwards into the
  // skylight. The leaves at the top of a crown catch more sunlight.
  leaves.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <alphatest_fragment>',
        `
      float incidence=abs(dot(normalize(vViewPosition),normalize(vNormal)));
      diffuseColor.a*=smoothstep(.10,.49,incidence);
      #include <alphatest_fragment>
    `,
      )
      .replace(
        '#include <normal_fragment_begin>',
        `
      #include <normal_fragment_begin>
      vec2 canopy=fract(vMapUv*2.)*2.-1.;
      vec3 skyDir=viewMatrix[1].xyz;
      vec3 branch=cross(skyDir,normal)*canopy.x*faceDirection;
      normal=normalize(.51*normal+branch*.76+skyDir*(.4+.82*canopy.y));
    `,
      )
  }
  return leaves
}
export function tree(b: Batch, p: P, size: number, r: () => number, mat: T.Material, close = false) {
  const index = Math.floor(r() * 4)
  const u = (index % 2) * 0.5,
    v = Math.floor(index / 2) * 0.5
  const angle = r() * Math.PI
  const center = p.clone().add(new V(0, 0.436 * size, 0))
  const tint = new T.Color(0xedfff7).multiplyScalar(0.86 + r() * 0.64)
  for (let i = 0; i < 2; i++)
    b.panel(center, size, size, tint, mat, angle + (i * Math.PI) / 2, [
      u + 0.004,
      v + 0.004,
      u + 0.496,
      v + 0.496,
    ])
  if (close) {
    // Separate smaller clumps around the trunk for parallax from the window.
    for (let i = 0; i < 4; i++) {
      const a = angle + i * 2.4
      const h = (0.48 + 0.1 * Math.sin(i * 4 + angle)) * size
      const side = center
        .clone()
        .add(new V(Math.cos(a) * size * 0.18, h - size * 0.436, Math.sin(a) * size * 0.18))
      b.panel(side, size * 0.54, size * 0.32, tint, mat, Math.PI / 2 - a, [
        u + 0.021,
        v + 0.186,
        u + 0.479,
        v + 0.485,
      ])
    }
  }
}
const tints = [0xfffee8, 0xdadbd9, 0xfffcf8, 0xd8c5ae, 0xe9eae6, 0xd2d3d3, 0xecbea4, 0xbec7cb]
const roofs = [0x969799, 0x78959d, 0x457895, 0x9c5442, 0x6f7474, 0x8493a2, 0x80796b]
export function litFacade(bank: Materials) {
  const lights = bank.canvas('balconies', 640, 640, (g) => {
    const r = random(780)
    g.fillStyle = '#000'
    g.fillRect(0, 0, 640, 640)
    const y = [36, 154, 270, 381, 484, 578]
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++) {
        if (r() > 0.45) continue
        const left = j * 106.66 + 16,
          top = y[i] + (j % 3 === 1 ? 14 : 0)
        const h = i > 3 ? 45 : 52
        g.fillStyle = ['#ffd88a', '#9baed5', '#f5e6bf', '#ffb465'][Math.floor(r() * 4)]
        for (let k = 0; k < 4; k++) g.fillRect(left + k * 20.2, top, 18.2, h)
        g.fillStyle = '#0009'
        for (let k = 0; k < 7; k++) g.fillRect(left, top + (h / 7) * k, 79, 1)
      }
  })
  return bank.pbr('tile-wall', {
    map: bank.file('facade.webp'),
    roughness: 0.8,
    emissive: 0xffecd8,
    emissiveMap: lights,
    emissiveIntensity: 0,
  })
}
function house(
  batch: Batch,
  p: P,
  r: () => number,
  type: number,
  mat: T.Material,
  detailed: boolean,
  plot?: Plot,
) {
  const bank = batch.bank
  const factory = type === 4,
    dense = type === 5
  const levels = plot?.levels || (factory ? 2 : 2 + Math.floor(r() * (dense ? 11 : 4)))
  const w = plot?.width ?? (factory ? 26 : 10) + r() * (factory ? 13 : dense ? 13 : 7)
  const h = 3.35 * levels,
    d = plot?.depth ?? w * (r() * 0.6 + 0.64)
  const yaw = plot?.yaw ?? (Math.floor(r() * 3) * Math.PI) / 2 + (r() - 0.5) * 0.4
  const point = (x: number, y: number, z: number) =>
    new V(p.x + x * Math.cos(yaw) + z * Math.sin(yaw), p.y + y, p.z + z * Math.cos(yaw) - x * Math.sin(yaw))
  const map = bank.canvas('foundation', 128, 128, (g) => {
    g.fillStyle = 'black'
    for (let i = 1; i < 25; i++) {
      g.globalAlpha = i * 0.004
      g.fillRect(i, i, 128 - 2 * i, 128 - 2 * i)
    }
  })
  const ao = bank.lambert('foundation', { map, transparent: true, opacity: 0.77, depthWrite: false })
  const edgeX = w * 0.79 + 1,
    edgeZ = d * 0.79 + 1
  batch.quad(
    point(-edgeX, 0.21, -edgeZ),
    point(edgeX, 0.21, -edgeZ),
    point(edgeX, 0.21, edgeZ),
    point(-edgeX, 0.21, edgeZ),
    0x0,
    ao,
  )
  const tileWall = r() < 0.64 && !factory
  if (tileWall) mat = litFacade(bank)
  const colors = tints[Math.floor(r() * tints.length)]
  const roof = roofs[Math.floor(r() * roofs.length)]
  const box = point(0, h - 1, 0)
  for (let k = 0; k < 4; k++) {
    const a = [-w / 2, w / 2, w / 2, -w / 2],
      c = [d / 2, d / 2, -d / 2, -d / 2],
      j = (k + 1) % 4
    const u = Math.round((k % 2 ? d : w) / 3) / (tileWall ? 6 : 8)
    batch.quad(
      point(a[k], -3.35, c[k]),
      point(a[j], -3.35, c[j]),
      point(a[j], h, c[j]),
      point(a[k], h, c[k]),
      colors,
      mat,
      [0, 0, u, (levels + 1) / (tileWall ? 6 : 8)],
      0.38,
    )
  }
  batch.box(box.add(new V(0, 1.08, 0)), w + 0.39, 0.34, d + 0.46, roof, bank.matte, yaw)
  if (!detailed) return
  // Arcades and shopfronts at ground level. A wider flat pad covers the
  // transition from the terrain to the base of each upright building.
  batch.box(point(0, -0.044, 0), w + 1.37, 0.39, d + 1.37, 0xa1a49e, bank.matte, yaw)
  if (!factory && w > 6) {
    const front = d * 0.5
    const awning = roofs[Math.floor(r() * roofs.length)]
    batch.box(point(0, 1.43, front + 0.032), w * 0.94, 2.73, 0.109, 0x324041, bank.glass, yaw)
    batch.box(point(0, 2.92, front + 0.53), w + 0.28, 0.26, 1.19, awning, bank.matte, yaw)
    for (const x of [-0.45, -0.15, 0.15, 0.45])
      batch.box(point(w * x, 1.46, front + 0.11), 0.216, 2.85, 0.21, colors, bank.matte, yaw)
    if (levels > 2 && r() < 0.54) {
      batch.box(point(-w * 0.43, 4.68, front + 0.43), 0.33, 2.97, 0.72, 0xd49851, bank.matte, yaw)
    }
  }
  // Shallow roof parapets, service stairs, equipment and tanks.
  for (const side of [-1, 1]) {
    batch.box(point(0, h + 0.52, side * (d / 2 - 0.05)), w, 0.68, 0.22, colors, bank.matte, yaw)
    batch.box(point(side * (w / 2 - 0.05), h + 0.52, 0), 0.22, 0.68, d, colors, bank.matte, yaw)
  }
  batch.box(point(w * 0.28, h + 1.18, d * 0.19), w * 0.34, 2.35, d * 0.41, colors, bank.matte, yaw)
  if (factory) {
    for (let j = -1; j <= 1; j++)
      batch.box(point(j * w * 0.23, h + 0.28, 0), w * 0.15, 0.11, d * 0.92, 0x647e8d, bank.glass, yaw)
  } else if (r() < 0.65) {
    batch.tube(
      point(-w * 0.23, h, -d * 0.19),
      point(-w * 0.23, h + 2.8, -d * 0.19),
      1.12,
      0xb9bdbb,
      bank.metal,
    )
    for (const y of [0.75, 2.1, 2.8])
      batch.tube(
        point(-w * 0.23, h + y, -d * 0.19),
        point(-w * 0.23, h + y + 0.09, -d * 0.19),
        1.175,
        0x6e7477,
        bank.metal,
      )
  }
  if (dense && levels >= 7 && r() < 0.6) {
    for (let j = 1; j < levels; j++) {
      batch.box(point(0, j * 3.35, d / 2), w + 0.48, 0.27, 1.45, 0xd5d5ce, bank.matte, yaw)
    }
  }
}

const fieldColors = [0xa5b362, 0x829d4d, 0x729345, 0x87a053, 0xbfc979, 0x9fae62, 0xbac171, 0x88964e]
// Cover the cut left by the coarse ground mesh without allowing valley-floor
// triangles to span the running rails. Match the concrete portal every 10 m.
function embankment(track: Alignment, b: Batch, start: number, leaf: T.Material) {
  const grass = b.bank.grass
  for (let m = start; m < start + chunkSize; m += 10) {
    const [begin, end, type] = sectionAt(m)
    if (type !== 'tunnel') continue
    const mouth = Math.ceil(begin / 10) * 10,
      exit = Math.ceil(end / 10) * 10
    const rand = random(m * 3 + 408)
    const top = (k: number, x: number) => {
      const f = track.frame(k)
      const p = f.at(x)
      const d = Math.min(k - mouth, exit - k)
      const distance = Math.abs(x)
      const shoulder = stationNear(k).width + 3.35
      const ramp = smooth(d / 67)
      const y = track.height(p.x, p.z) - p.y
      const height =
        14 + 3 * Math.sin(0.058 * k + 0.046 * x) + 1.1 * Math.sin(0.22 * x) + 0.9 * Math.cos(k * 0.12)
      const rim = 10.75 + Math.max(0, 1 - distance / shoulder) * 0.05
      const ridge = mix(rim, Math.max(y + 1, height), ramp)
      p.y += mix(ridge, y - 3, smooth((distance - shoulder) / 49))
      return p
    }
    // Resample each cross section relative to the lining at the current
    // station. Slightly bury the outside edge in the neighbouring hillside.
    const side = stationNear(m).width + 3.35
    const strips = [0, side * 0.52, side, side + 8, side + 17, side + 31, side + 50]
    for (const s of [-1, 1]) {
      for (let j = 1; j < strips.length; j++) {
        const a = s * strips[j - 1],
          z = s * strips[j]
        b.quad(top(m, a), top(m, z), top(m + 10, z), top(m + 10, a), 0x89a56d, grass, [
          a / 10,
          m / 10,
          z / 10,
          m / 10 + 1,
        ])
      }
    }
    const distance = Math.min(m - mouth, exit - m - 10)
    if (distance > 110) continue
    for (let i = 0; i < 18; i++) {
      const x = (rand() - 0.5) * 79,
        k = m + 3 + rand() * 7
      const p = top(k, x)
      p.y -= 1.4
      tree(b, p, 5 + rand() * 10, rand, leaf)
    }
    for (const sign of [1, -1]) {
      const k = sign === 1 ? m : m + 10
      if (k !== (sign === 1 ? mouth : exit)) continue
      const f = track.frame(k)
      const width = stationNear(k).width + 3.35
      for (const s of [-1, 1]) {
        const bank = (l: number, t: number) => {
          const edge = top(k, s * (width + l))
          const foot = f.at(s * (width + l + 5), 0.38 - l * 0.36, -16 * sign)
          return edge.lerp(foot, t)
        }
        for (let j = 0; j < 50; j += 5) {
          b.quad(bank(j, 0), bank(j + 5, 0), bank(j + 5, 1), bank(j, 1), 0x93a978, grass, [
            j / 9,
            0,
            (j + 5) / 9,
            2,
          ])
        }
        b.quad(
          bank(0, 1),
          bank(50, 1),
          f.at(s * (width + 55), -38, -20 * sign),
          f.at(s * (width + 5), -38, -20 * sign),
          0x738559,
          grass,
          [0, 0, 5, 4],
        )
        for (let j = 0; j < 36; j++) {
          const p = bank(1 + 35 * rand(), rand())
          p.y -= 1.7
          tree(b, p, 4 + 8 * rand(), rand, leaf)
        }
      }
    }
  }
}
export function landscape(track: Alignment, bank: Materials, start: number) {
  const origin = track.point(start)
  const b = new Batch(bank, origin)
  const buildings = buildingAtlas(bank)
  const leaf = foliage(bank)
  embankment(track, b, start, leaf)
  const water = bank.pbr('water', { metalness: 0.21, roughness: 0.39, envMapIntensity: 0.52 })
  const r = random(start * 9 + 242)
  const floor = (m: number, x: number) => {
    const f = track.frame(m),
      p = f.at(x)
    p.y = track.ground(m, x, f)
    return p
  }
  const fieldTexture = bank.lambert('plants', { map: bank.file('grass.jpg') })
  const { plots, occupied } = streets(track, b, start, water)
  for (const plot of plots) {
    const { m, x, width, depth } = plot
    const p = floor(m, x),
      zone = track.land(m, x)
    p.y = track.surface(m, x)
    house(b, p, r, width * depth > 900 ? 4 : zone === 5 ? 5 : 3, buildings, Math.abs(x) < 233, plot)
  }
  for (let m = start; m < start + chunkSize; m += 40) {
    const f = track.frame(m + 20)
    const inTunnel = sectionAt(m)[2] === 'tunnel'
    const pavement = new Set<number>()
    const station = stationNear(m)
    for (let x = -1280; x < 1280; x += 40) {
      const mid = x + 20,
        d = Math.abs(mid)
      let zone = track.land(m + 20, mid)
      if (zone === 7) {
        // A cell indicates the presence of a road, not forty metres of asphalt.
        if (d > 355 && !pavement.has(x - 40)) pavement.add(x)
        const near = track.land(m, mid + 41)
        zone = near === 7 || near === 6 ? 3 : near
      }
      const a = floor(m, x),
        c = floor(m + 40, x + 40),
        other = floor(m, x + 40),
        e = floor(m + 40, x)
      const base = Math.min(a.y, other.y, c.y, e.y)
      const color =
        zone === 6
          ? 0x788568
          : zone >= 3
            ? 0x9a9ea0
            : zone === 2
              ? 0x617651
              : fieldColors[Math.floor(r() * fieldColors.length)]
      const tint = new T.Color(color).multiplyScalar(zone < 3 ? 1.84 : zone === 6 ? 1.23 : 1.1 + r() * 0.22)
      const mat = zone === 6 ? fieldTexture : zone >= 3 ? bank.concrete : fieldTexture
      if (d < 36) {
        // Preserve a clear 28 m central trench, including across short portals.
        const startSide = Math.sign(mid) * (station.d < 650 ? 29 : 14)
        const left = floor(m, startSide),
          right = floor(m + 40, startSide)
        if (x < 0) {
          b.quad(a, left, right, e, tint, mat, [0, 0, 1.4, 2])
          b.quad(left, other, c, right, tint, mat, [1.4, 0, 2, 2])
        } else {
          b.quad(a, left, right, e, tint, mat, [0, 0, 0.6, 2])
          b.quad(left, other, c, right, tint, mat, [0.6, 0, 2, 2])
        }
      } else b.quad(a, other, c, e, tint, mat, [0, 0, 2, 2])
      if (!station.info.underground && station.d < 800 && d < 800) continue
      if (d < 36 || d > 1170 || (station.d < 420 && d < 65)) continue
      const detailed = d < 260
      if (zone === 6) {
        if (detailed) {
          for (let j = 0; j < 3; j++) {
            const u = r(),
              v = r(),
              p = f.at(x + u * 40, 0, (v - 0.5) * 40)
            if (occupied(m + v * 40, x + u * 40)) continue
            p.y = mix(mix(a.y, other.y, u), mix(e.y, c.y, u), v)
            tree(b, p, 3 + r() * 5, r, leaf)
          }
        }
        continue
      }
      if (pavement.has(x)) {
        const a = floor(m, mid),
          e = floor(m + 40, mid)
        a.y += 0.05
        e.y += 0.05
        b.beam(a, e, 9, 0.15, 0xb0b1b5, bank.gravel, 4)
        a.y += 0.09
        e.y += 0.09
        b.beam(a, e, 0.15, 0.02, 0xe9d591)
        for (let j = 0; j < 4; j++) {
          const k = (j % 2 === 0 ? -1 : 1) * (7.8 + r() * 9),
            p = f.at(mid + k, 0, r() * 39 - 20)
          p.y = track.ground(m, mid + k, f)
          tree(b, p, 5 + r() * 7, r, leaf)
        }
        continue
      }
      if (zone === 1 || zone === 0) {
        if (d < 500) {
          b.beam(a, other, 0.61, 0.21, 0x938566, bank.matte)
          b.beam(a, e, 0.75, 0.17, 0x64733e, bank.matte)
          if (r() < 0.22 && d < 230) {
            for (let row = 2; row <= 38; row += 3)
              b.beam(
                a.clone().lerp(other, row / 40),
                e.clone().lerp(c, row / 40),
                0.59,
                0.35,
                0x667636,
                bank.matte,
              )
          }
        }
        if (zone === 0 && r() < 0.075 && !occupied(m + 20, mid)) {
          const p = f.at(mid)
          p.y = base
          house(b, p, r, 3, buildings, detailed)
          continue
        }
      }
      if ((zone === 3 || zone === 5 || zone === 4) && r() < (zone === 5 ? 0.97 : 0.78) && !inTunnel) {
        const num = zone === 4 ? 1 : detailed ? (zone === 5 ? 3 : 2) : 1
        for (let j = 0; j < num; j++) {
          const x0 = mid + (num > 1 ? (j % 2 ? 10 : -10) : 0)
          const z0 = j === 2 ? 11 : num > 1 ? -8 : 0
          if (occupied(m + 20 + z0, x0)) continue
          const p = f.at(x0, 0, z0)
          p.y = track.surface(m + 20 + z0, x0)
          house(b, p, r, zone, buildings, detailed)
        }
        if (zone === 5) {
          for (let j = 0; j < (detailed ? 4 : 2); j++) {
            const m0 = m + 3 + 34 * r(),
              x0 = mid + (j % 2 ? 17 : -17)
            if (occupied(m0, x0)) continue
            const p = f.at(x0, 0, m0 - m - 20)
            p.y = track.surface(m0, x0)
            tree(b, p, 5 + r() * 7, r, leaf)
          }
          continue
        }
      }
      const count = zone === 2 ? (detailed ? 16 : 7) : r() < 0.54 ? (detailed ? 6 : 3) : 0
      for (let j = 0; j < count; j++) {
        const u = r(),
          v = r(),
          p = f.at(x + u * 40, 0, (v - 0.5) * 40)
        if (occupied(m + v * 40, x + u * 40)) continue
        p.y = mix(mix(a.y, other.y, u), mix(e.y, c.y, u), v)
        tree(b, p, (zone === 2 ? 8 : 4) + r() * 12, r, leaf, Math.abs(x) < 75)
      }
    }
    if (station.d > 800 && !inTunnel) {
      for (const s of [-1, 1])
        for (let j = 0; j < 6; j++) {
          const x = s * (Math.max(14, station.width + 6) + r() * 19),
            p = f.at(x, 0, (r() - 0.5) * 38)
          const zone = track.land(m, x)
          if (zone >= 6 || occupied(m + 20, x) || (![2, 3, 5].includes(zone) && r() < 0.74)) continue
          p.y = track.ground(m, x, f)
          tree(b, p, 6 + r() * (zone === 2 ? 11 : 6), r, leaf, true)
        }
    }
  }
  return b.build(true, true)
}

// Low-frequency topography beyond the local strips; rebuilt in 3 km steps.
export function mountains(track: Alignment, bank: Materials, m: number) {
  const o = track.point(m),
    n = 160,
    side = n + 1,
    step = 210
  const v = new Float32Array(side * side * 3),
    colors = new Float32Array(v.length),
    idx = []
  // Cut the low-resolution backdrop under the full length of the local
  // corridor. The detailed strip alone defines the terrain near the train.
  const ceiling = new Float32Array(side * side).fill(Infinity)
  for (let d = m - 6650; d <= m + 6650; d += 110) {
    const p = track.point(d),
      u = (p.x - o.x) / step + n / 2,
      v = (p.z - o.z) / step + n / 2
    for (let i = Math.round(v) - 4; i <= v + 4; i++)
      for (let j = Math.round(u) - 4; j <= u + 4; j++) {
        const k = i * side + j
        const limit = p.y - 36 + 350 * smooth((Math.hypot(u - j, v - i) - 2) / 2.3)
        ceiling[k] = Math.min(ceiling[k], limit)
      }
  }
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++) {
      const x = (j - n / 2) * step,
        z = (i - n / 2) * step,
        k = i * side + j
      const elevation = track.height(o.x + x, o.z + z)
      const y = Math.min(elevation - 15, ceiling[k])
      v.set([x, y, z], 3 * k)
      const shade = 0.93 + 0.07 * Math.sin(i * 73 + j * 9)
      const tint = new T.Color(0x365840)
        .lerp(new T.Color(0x596560), clamp((elevation - 500) / 2400, 0, 1))
        .multiplyScalar(shade)
      colors.set(tint.toArray(), 3 * k)
      if (i && j) idx.push(k - side - 1, k - 1, k, k - side - 1, k, k - side)
    }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(v, 3))
  geo.setAttribute('color', new T.BufferAttribute(colors, 3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const mesh = new T.Mesh(geo, bank.matte)
  mesh.position.set(o.x, 0, o.z)
  return mesh
}
