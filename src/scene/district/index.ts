import * as T from 'three'
import { stations } from '../../rail.ts'
import { stationSlug } from '../../stationViews.ts'
import type { Alignment } from '../alignment.ts'
import { sceneFile } from '../problems.ts'
import { type Materials, releaseGeometry } from '../kit.ts'
import { streetscape, type Blocks } from './city.ts'
import { Site } from './kit.ts'
import { nangang, taipei, banqiao, taoyuan } from './north.ts'
import { hsinchu, miaoli, taichung, changhua } from './central.ts'
import { yunlin, chiayi, tainan, zuoying } from './south.ts'

const architecture = [
  nangang,
  taipei,
  banqiao,
  taoyuan,
  hsinchu,
  miaoli,
  taichung,
  changhua,
  yunlin,
  chiayi,
  tainan,
  zuoying,
]
export const models = new Set(['taipei', 'hsinchu', 'miaoli', 'tainan'])

export function buildDistrict(
  bank: Materials,
  i: number,
  blocks: Blocks,
  cover: Uint8Array,
  reduced: boolean,
  overview = false,
) {
  const site = new Site(bank, i, overview && !reduced)
  streetscape(site, blocks, cover, reduced, overview)
  architecture[i](site)
  return site.done()
}

// Keep the compact street data in the HTTP cache, and only the nearest
// district's geometry and sign atlas in graphics memory.
export class District {
  id = -1
  pending?: AbortController
  root?: T.Group
  extra = new Set<T.Material>()
  error?: unknown
  clear(bank: Materials) {
    this.pending?.abort()
    this.pending = undefined
    if (this.root) releaseGeometry(this.root)
    this.root = undefined
    for (const mat of this.extra) mat.dispose()
    this.extra.clear()
    for (const key of ['station-atlas-' + this.id, 'land-cover-' + this.id]) {
      bank.items.get(key)?.dispose()
      bank.items.delete(key)
      bank.maps.get(key)?.dispose()
      bank.maps.delete(key)
    }
    this.id = -1
    this.error = undefined
  }
  select(i: number, bank: Materials, line: Alignment, scene: T.Scene, reduced: boolean, overview = false) {
    if (i === this.id) return this.root
    this.clear(bank)
    if (i < 0) return
    this.id = i
    const task = new AbortController()
    this.pending = task
    const slug = stationSlug(i)
    const json = sceneFile(
      './terrain/districts/' + slug + '.json',
      async (r) => {
        const blocks = (await r.json()) as Blocks
        if (![blocks?.areas, blocks?.buildings, blocks?.roads, blocks?.rails].every(Array.isArray))
          throw new SyntaxError('Invalid station district')
        return blocks
      },
      task.signal,
    )
    const cover = sceneFile(
      './terrain/cover/' + slug + '.bin',
      async (r) => {
        const bytes = await r.arrayBuffer()
        if (bytes.byteLength !== 256 * 256) throw new RangeError('Invalid land cover tile')
        return bytes
      },
      task.signal,
    )
    const model = models.has(slug)
      ? sceneFile(
          './models/' + slug + '.glb',
          async (r) => {
            const bytes = await r.arrayBuffer()
            const header = new DataView(bytes)
            if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(8, true) !== bytes.byteLength)
              throw new RangeError('Invalid GLB header')
            return bytes
          },
          task.signal,
        )
      : null
    Promise.all([json, cover, model])
      .then(async ([blocks, land, buffer]) => {
        if (task.signal.aborted) return
        const asset = buffer ? await this.readModel(buffer) : undefined
        if (task.signal.aborted) {
          if (asset) this.discard(asset)
          return
        }
        const f = line.frame(stations[i].m)
        const root = buildDistrict(bank, i, blocks, new Uint8Array(land), reduced, overview)
        if (asset) {
          asset.traverse((o) => {
            if (o instanceof T.Mesh) {
              o.castShadow = o.receiveShadow = true
              this.extra.add(o.material)
            }
          })
          root.add(asset)
        }
        root.rotation.y = f.yaw
        root.position.copy(f.position)
        root.position.y = line.plaza[i]
        this.root = root
        scene.add(root)
        this.pending = undefined
      })
      .catch((e: unknown) => {
        if (task.signal.aborted) return
        task.abort()
        console.warn('Could not load station scenery', slug, e)
        this.error = e
        this.pending = undefined
      })
  }
  private async readModel(buffer: ArrayBuffer) {
    const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
    return (await new GLTFLoader().parseAsync(buffer, '')).scene
  }
  private discard(asset: T.Group) {
    asset.traverse((o) => {
      if (o instanceof T.Mesh) o.material.dispose()
    })
    releaseGeometry(asset)
  }
}
