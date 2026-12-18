import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { decodeAtlas, visible, type Atlas, type Line, type Place } from './cartography.ts'
import { smooth } from './rail.ts'

const cache = new Map<string, Promise<Atlas>>()
function load(close: boolean) {
  const file = close ? 'local' : 'detail'
  if (!cache.has(file)) {
    cache.set(
      file,
      fetch('./terrain/' + file + '.bin')
        .then(async (r) => {
          if (!r.ok) throw new Error('Cannot load ' + file)
          return decodeAtlas(await r.arrayBuffer(), close)
        })
        .catch((error) => {
          cache.delete(file)
          throw error
        }),
    )
  }
  return cache.get(file)!
}

export function usePlaces(enabled: boolean) {
  const [names, setNames] = useState<Place[]>([])
  useEffect(() => {
    if (!enabled || names.length) return
    let active = true
    fetch('./terrain/places.json')
      .then((r) => r.json())
      .then((list) => {
        if (active && Array.isArray(list)) setNames(list)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [enabled, names.length])
  return names
}

type Params = { w: number; h: number; x: number; y: number; scale: number }
type Layer = { path: Path2D; stroke: string; weight: number; fill: string; priority: number }

function draw(g: CanvasRenderingContext2D, atlas: Atlas, close: boolean, params: Params) {
  const { w, h, x, y, scale } = params
  const features = visible(
    atlas,
    (-x - 40) / scale,
    (-y - 40) / scale,
    (w - x + 40) / scale,
    (h - y + 40) / scale,
  )
  const meters = scale / 139
  const layers = new Map<string, Layer>()
  function add(line: Line, priority: number, stroke: string, weight: number, fill = '') {
    const key = [priority, stroke, weight].join('/')
    if (!layers.has(key)) layers.set(key, { path: new Path2D(), priority, stroke, weight, fill })
    const { path } = layers.get(key)!
    const p = line.coords
    path.moveTo(p[0] * scale + x, p[1] * scale + y)
    for (let i = 2; i < p.length; i += 2) path.lineTo(p[i] * scale + x, p[i + 1] * scale + y)
    if (fill) path.closePath()
  }
  for (const f of features) {
    const { kind, size } = f
    if (!close) {
      if (kind === 1 || kind === 2) add(f, 3, '#788998', kind === 1 ? 1.25 : 0.98)
      else if (kind === 3 || kind === 4) {
        if (scale > 1.4 || kind === 3) add(f, 2, '#526a7b', 0.76)
      } else if (kind === 7) add(f, 4, '#706f65', 1)
      else add(f, 1, '#356780', kind === 5 ? Math.max(1.65, meters * 48) : 0.75)
    } else if (kind === 1 || kind === 2) {
      const width = Math.max(1.5, meters * size)
      if (scale > 24) add(f, 3, '#0c1d2b', width + 1.55)
      add(f, 4, kind === 2 ? '#435663' : size >= 9 ? '#374a57' : '#2a3e4e', width)
    } else if (kind === 3) add(f, 1, '#175578', Math.max(1, size * meters))
    else if (kind === 5) add(f, 2, '#226283', 0.7, '#164361')
    else if (kind === 4 && scale > 19) add(f, 5, '#384957', 0.65, '#213443')
    else if (kind === 6) add(f, 7, '#a7b1bb', Math.max(1.25, 1.7 * meters))
    else if (kind === 7) add(f, 6, '#9bafbb', 1, '#586b75')
  }
  g.lineJoin = 'round'
  g.lineCap = 'round'
  for (const { path, stroke, weight, fill } of [...layers.values()].sort((a, b) => a.priority - b.priority)) {
    if (fill) {
      g.fillStyle = fill
      g.fill(path)
    }
    g.strokeStyle = stroke
    g.lineWidth = weight
    g.stroke(path)
  }
}

// The path and train markers stay available while the optional detail loads.
export function MapDetail({ x, y, w, h, scale }: Params) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [regional, setRegional] = useState<Atlas>()
  const [local, setLocal] = useState<Atlas>()
  const close = scale > 7
  useEffect(() => {
    let active = true
    load(false)
      .then((data) => {
        if (active) setRegional(data)
      })
      .catch(() => {})
    if (close)
      load(true)
        .then((data) => {
          if (active) setLocal(data)
        })
        .catch(() => {})
    return () => {
      active = false
    }
  }, [close])
  useLayoutEffect(() => {
    const c = canvas.current
    if (!c) return
    const ratio = Math.min(2, devicePixelRatio)
    const width = Math.round(w * ratio),
      height = Math.round(h * ratio)
    if (c.width !== width || c.height !== height) {
      c.width = width
      c.height = height
    }
    const g = c.getContext('2d')
    if (!g) return
    g.setTransform(ratio, 0, 0, ratio, 0, 0)
    g.clearRect(0, 0, w, h)
    const params = { x, y, w, h, scale }
    const fade = local ? smooth((scale - 7) / 18) : 0
    g.globalAlpha = 0.99 * fade
    g.fillStyle = '#142633'
    g.fillRect(0, 0, w, h)
    if (regional && scale < 45) {
      g.globalAlpha = (0.48 - 0.29 * fade) * smooth((scale - 0.55) / 0.72)
      draw(g, regional, false, params)
    }
    if (local && close) {
      g.globalAlpha = smooth((scale - 7) / 8)
      draw(g, local, true, params)
    }
  }, [regional, local, x, y, w, h, scale, close])
  return <canvas className="map-detail" ref={canvas} aria-hidden />
}
