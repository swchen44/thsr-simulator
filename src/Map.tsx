import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { ChevronDown, Crosshair, Layers, LocateFixed, Minus, Plus, Scan, TrainFront } from 'lucide-react'
import { clamp, end, geoAt, servicePosition, stateAt, stations, tracks, type Service } from './rail.ts'
import { carCenter } from './seating.ts'
import type { Simulator } from './sim.ts'
import { MapDetail, usePlaces } from './MapDetail.tsx'

const size = 262144
const project = (lon: number, lat: number) => ({
  x: ((lon + 180) * size) / 360 - 850 * 256,
  y: ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) * size) / 2 - 436 * 256,
})
type Pt = { x: number; y: number }
const projectStop = ({ lon, lat }: { lon: number; lat: number }) => project(lon, lat)
const at = (m: number, dir = 1) => projectStop(geoAt(m, dir))
const stopPts = stations.map(projectStop)
const pathD = tracks.map((route, k) =>
  [
    at(0, k ? 1 : -1),
    ...route.filter((r) => r[0] > 0 && r[0] < end).map((p) => project(p[1], p[2])),
    at(end, k ? 1 : -1),
  ]
    .map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(5) + ' ' + p.y.toFixed(5))
    .join(' '),
)
const origin = project(120.95, 23.96)
const idPoint = { z: 1, x: origin.x, y: origin.y }
const labels = [
  [121.765, 24.755, 'Yilan', '宜蘭'],
  [121.6, 23.99, 'Hualien', '花蓮'],
  [121.15, 22.76, 'Taitung', '台東'],
  [119.56, 23.56, 'Penghu', '澎湖'],
  [120.47, 22.0, 'Hengchun', '恆春'],
  [120.94, 23.85, 'Sun Moon Lake', '日月潭'],
  [121.19, 24.44, 'Mt. Xue', '雪山'],
  [120.957, 23.478, 'Yushan', '玉山'],
  [121.433, 24.167, 'Taroko', '太魯閣'],
] as const
const waterLabels = [
  [119.74, 24.25, 'TAIWAN STRAIT', '臺 灣 海 峽', -61],
  [122.12, 23.03, 'PACIFIC OCEAN', '太 平 洋', -62],
] as const
const grid = Array.from({ length: 29 }, (_, i) => i - 14)
function dist(a: Pt, b: Pt) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}
type Props = { sim: Simulator; filter: number; compact?: boolean | 'journey' }
type Marker = Pt & {
  s: Service
  m: number
  angle: number
  selected: boolean
  tag: boolean
  track: Pt
  left: boolean
  shift: number
}
type Rect = { left: number; right: number; top: number; bottom: number }
const hit = (a: Rect, b: Rect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
const boxAt = (x: number, y: number, w: number, h: number) => ({
  left: x - w,
  right: x + w,
  top: y - h,
  bottom: y + h,
})

export function NetworkMap({ sim, filter, compact = false }: Props) {
  const { tr } = sim
  const root = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: innerWidth, h: innerHeight - 68, x: 0, area: innerWidth })
  const [cam, setCam] = useState(idPoint)
  const [layers, setLayers] = useState(false)
  const [hover, setHover] = useState('')
  const [hoverStation, setHoverStation] = useState(-1)
  const [pan, setPan] = useState(false)
  const gesture = useRef({ points: new Map<number, Pt>(), x: 0, y: 0, drag: false })
  const mobile = sim.small
  const selected = sim.current
  const focusPos = projectStop(servicePosition(selected.m, selected.service))
  const { w, h } = box
  const landscape = mobile && w > h && h <= 514
  const mini = compact === true
  const inset = !compact && mobile && w <= 700 && !landscape && sim.details ? 114 : 0
  const usable = h - inset
  const tiny = mobile && usable < 480
  const fit = Math.min(
    (usable - (landscape ? 66 : Math.max(164, usable * 0.287))) / (stopPts[11].y - stopPts[0].y),
    (box.area - (compact ? 75 : mobile ? Math.min(178, box.area * 0.49) : 182)) /
      (stopPts[0].x - stopPts[11].x),
  )
  const standard = Math.max(0.05, fit)
  const maxZoom = 310 / standard
  const scale = mini ? 0.88 : compact ? clamp(w / 550, 0.95, 3.2) : Math.min(310, standard * cam.z)
  const names = usePlaces(scale > 0.58 && !mini)
  const close = scale > 16
  const [, refresh] = useState(0)
  useEffect(() => {
    if (!close) return
    let elapsed = 0
    return sim.frame((dt) => {
      elapsed += dt
      if (!sim.paused && elapsed >= 1 / 32) {
        refresh((n) => n + 1)
        elapsed = 0
      }
    })
  }, [sim, close])
  const cx = box.x + box.area / 2,
    cy = compact ? usable / 2 : landscape ? usable * 0.47 : usable * 0.46 + (mobile ? 16 : 0)
  const center = sim.following || compact ? focusPos : cam
  const X = cx - center.x * scale,
    Y = cy - center.y * scale
  const px = (p: Pt) => ({ x: X + p.x * scale, y: Y + p.y * scale })
  const stops = stopPts.map(px)
  const transform = 'translate(' + X + ' ' + Y + ') scale(' + scale + ')'
  const coordinates = useMemo(() => grid.map((n) => project(121 + n * 0.5, 24 + n * 0.5)), [])
  const bounds = (p: typeof cam) => ({
    x: clamp(p.x, 180, 2500),
    y: clamp(p.y, 120, 3150),
    z: clamp(p.z, 0.75, maxZoom),
  })
  useLayoutEffect(() => {
    const resize = () => {
      if (!root.current || !area.current) return
      const rect = root.current.getBoundingClientRect(),
        inner = area.current.getBoundingClientRect()
      setBox({ w: rect.width, h: rect.height, x: inner.left - rect.left, area: inner.width })
    }
    const watcher = new ResizeObserver(resize)
    watcher.observe(root.current!)
    watcher.observe(area.current!)
    resize()
    return () => watcher.disconnect()
  }, [])
  useEffect(() => {
    if (!compact && sim.mapStation >= 0) {
      const station = stopPts[sim.mapStation]
      setCam({ ...station, z: clamp(Math.min(usable, box.area) * 0.34, 85, 250) / standard })
      sim.mapStation = -1
      return
    }
    if (!compact && !sim.following && (cam.z > 1.1 || cam.x !== origin.x || cam.y !== origin.y)) {
      const p = px(focusPos)
      if (p.x < box.x + 60 || p.x > box.x + box.area - 60 || p.y < 80 || p.y > usable - 90)
        setCam({ ...focusPos, z: cam.z })
    }
  }, [sim.focus])
  function unsnap() {
    sim.following = false
    setLayers(false)
  }
  function zoom(factor: number, x = cx, y = cy) {
    const z = clamp(cam.z * factor, 0.75, maxZoom)
    const offset = (1 - cam.z / z) / scale
    setCam(bounds({ x: center.x + (x - cx) * offset, y: center.y + (y - cy) * offset, z }))
    unsnap()
  }
  function home() {
    unsnap()
    setCam(idPoint)
    sim.emit()
  }
  function follow() {
    sim.following = !sim.following
    setCam({ ...focusPos, z: Math.max(3.25, cam.z) })
    sim.emit()
  }
  const wheel = useRef<(e: WheelEvent) => void>(() => {})
  wheel.current = (e) => {
    if ((e.target as HTMLElement).closest('.map-tools,.attribution')) return
    e.preventDefault()
    const rect = root.current!.getBoundingClientRect()
    zoom(Math.exp(-clamp(e.deltaY, -180, 180) * 0.00275), e.clientX - rect.left, e.clientY - rect.top)
  }
  useEffect(() => {
    const node = root.current!
    const listener = (e: WheelEvent) => wheel.current(e)
    node.addEventListener('wheel', listener, { passive: false })
    return () => node.removeEventListener('wheel', listener)
  }, [])
  function start(e: ReactPointerEvent) {
    if (e.button !== 0 || (e.target as HTMLElement).closest('button,a,.layer-panel')) return
    setLayers(false)
    const g = gesture.current
    g.points.set(e.pointerId, { x: e.clientX, y: e.clientY })
    g.x = e.clientX
    g.y = e.clientY
    g.drag = false
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e: ReactPointerEvent) {
    const g = gesture.current,
      old = g.points.get(e.pointerId)
    if (!old) return
    const next = { x: e.clientX, y: e.clientY }
    if (g.points.size > 1) {
      const other = [...g.points].find(([id]) => id !== e.pointerId)![1]
      const rect = root.current!.getBoundingClientRect()
      zoom(
        dist(next, other) / Math.max(1, dist(old, other)),
        (old.x + other.x) / 2 - rect.left,
        (old.y + other.y) / 2 - rect.top,
      )
    } else {
      if (!g.drag && Math.hypot(next.x - g.x, next.y - g.y) < 3) return
      setCam(
        bounds({ x: center.x - (next.x - old.x) / scale, y: center.y - (next.y - old.y) / scale, z: cam.z }),
      )
      unsnap()
      setPan(true)
    }
    g.drag = true
    g.points.set(e.pointerId, next)
  }
  function finish(e: ReactPointerEvent) {
    const g = gesture.current
    g.points.delete(e.pointerId)
    if (!g.points.size) setPan(false)
  }
  const labelOffsets = (i: number) => {
    if (mini) {
      const { x, y } = stops[i]
      const width = sim.zh ? 24 : stations[i].en.length * 5.8 + 5
      const dx = x <= width + 19 ? 15 : x >= w - width - 19 ? -15 : x > w / 2 ? -15 : 15
      const dy = clamp(y, 10, h - 19) - y
      return [dx, dy]
    }
    const z = compact ? 5 : cam.z
    if (z < 3.7 && i <= 3) {
      const n = tiny ? 18 : mobile ? 26 : 34
      if (i === 0) return [mobile ? 6 : 22, -n * 0.76]
      if (i === 1) return [-30, -n * 1.2]
      if (i === 2) return [24, 25]
      if (i === 3) return [-25, tiny ? -3 : 3]
    }
    if (scale > 30) return [stops[i].x > box.x + box.area - 130 ? -23 : 23, -38]
    if (i === 0) return [14, 0]
    if (i === 1) return [-24, -24]
    const left = mobile && stops[i].x < 81
    return [left ? 20 : -25, tiny && i === 7 ? -4 : tiny && i === 8 ? 4 : 0]
  }
  const reserved: Rect[] = sim.labels
    ? stops.map(({ x, y }, i) => {
        const [dx, dy] = labelOffsets(i)
        const narrow = w <= 700 || landscape || compact
        const width = narrow
          ? sim.zh
            ? 32
            : stations[i].en.length * (tiny ? 6 : 7.2) + 8
          : stations[i].en.length * 7.9 + 48
        return boxAt(x + dx + (Math.sign(dx) * width) / 2, y + dy, width / 2, tiny ? 7 : 10)
      })
    : []
  const markers: Marker[] = []
  const order = [...sim.trains].sort(
    (a, b) => Number(b.id === sim.selected.id) - Number(a.id === sim.selected.id),
  )
  for (const s of order) {
    const primary = s.id === sim.selected.id
    if (!primary && (!sim.traffic || (filter && filter !== s.dir))) continue
    const state = primary ? selected : stateAt(s, sim.time)
    const p = px(projectStop(servicePosition(state.m, s))),
      q = px(projectStop(servicePosition(state.m + 40 * s.dir, s)))
    const pad = Math.max(40, scale * 1.15)
    if (p.x < -pad || p.y < -pad || p.x > w + pad || p.y > h + pad) continue
    const angle = Math.atan2(q.y - p.y, q.x - p.x)
    const offset = primary || scale > 85 ? 0 : tiny ? 5 : mobile ? 8 : 10
    const dx = Math.sin(angle),
      dy = -Math.cos(angle)
    let x = p.x + dx * offset,
      y = p.y + dy * offset
    if (!primary) {
      const radius = tiny ? 5 : mobile ? 7 : 9
      let cost = Infinity
      // Choose a nearby free position, giving priority to station names and
      // the selected train. A leader line marks any displaced symbol.
      for (const side of [1, -1])
        for (let layer = 0; layer < 4; layer++)
          for (const along of [0, -1, 1, -2, 2]) {
            const shift = (offset + layer * radius * 1.65) * side
            const u = p.x + dx * shift - dy * along * radius * 1.6,
              v = p.y + dy * shift + dx * along * radius * 1.6
            let score = Math.hypot(shift, along * radius * 1.85) + (side < 0 ? 11 : 0)
            if (score >= cost) continue
            if (u < box.x + 5 || u > box.x + box.area - 5 || v < 5 || v > usable - 10) score += 90
            if (reserved.some((rect) => hit(rect, boxAt(u, v, radius, radius)))) score += 75
            for (const mark of markers) {
              const gap = dist(mark, { x: u, y: v })
              const min = mark.selected ? radius + 13 : radius * 1.75
              if (gap < min) score += 10 + (min - gap) * 9
            }
            if (score < cost) {
              cost = score
              x = u
              y = v
            }
          }
    }
    const tag =
      primary ||
      (!mobile &&
        x > box.x + 25 &&
        x < box.x + box.area - 76 &&
        y > Math.max(85, stops[2].y + 36) &&
        y < h - 68 &&
        markers.every((m) => !m.tag || Math.abs(m.y - y) > 44 || Math.abs(m.x - x) > 130) &&
        !stops.some((a) => Math.abs(a.y - y) < 15))
    let left = x > box.x + box.area - 100,
      shift = 0
    if (primary && !compact) {
      const width = mobile ? 76 : 88
      let best = Infinity,
        rect: Rect | undefined
      for (const dir of [1, -1])
        for (const delta of [0, 28, -28, 50, -50]) {
          const r = boxAt(x + dir * (width / 2 + 19), y + delta, width / 2, 15)
          let score = Math.abs(delta) + (dir < 0 ? 6 : 0)
          if (r.left < box.x || r.right > box.x + box.area || r.top < 0 || r.bottom > usable - 15)
            score += 150
          score += reserved.filter((item) => hit(item, r)).length * 85
          if (score < best) {
            best = score
            left = dir < 0
            shift = delta
            rect = r
          }
        }
      if (rect) reserved.push(rect)
    }
    markers.push({
      s,
      m: state.m,
      x,
      y,
      track: p,
      angle,
      selected: primary,
      tag: tag && !compact,
      left,
      shift,
    })
  }
  const labelZoom = mobile ? 2.3 : 1.25
  const meterPx = scale / 139
  const distance =
    [10, 20, 30, 50, 100, 200, 300, 500, 1000, 2000, 5000, 10000, 20000, 30000, 50000, 100000]
      .filter((k) => k * meterPx < 85)
      .at(-1) ?? 10
  const places = names.flatMap(([u, v, kind, en, zh]) => {
    if (!sim.labels || mini || scale < (kind === 1 ? 0.8 : kind === 2 ? 1.8 : 5.4)) return []
    const point = px({ x: u / 16, y: v / 16 })
    if (point.x < box.x + 35 || point.x > box.x + box.area - 70 || point.y < 40 || point.y > usable - 70)
      return []
    const width = sim.zh ? zh.length * 13 : en.length * 6.6
    const rect = boxAt(point.x + width * 0.5, point.y, width * 0.5 + 13, 19)
    if (reserved.some((v) => hit(v, rect)) || markers.some((m) => hit(boxAt(m.x, m.y, 22, 17), rect)))
      return []
    reserved.push(rect)
    return [
      <span
        key={u + '-' + v}
        className={'town region region-' + kind}
        style={{ left: point.x, top: point.y }}
      >
        {tr(en, zh)}
      </span>,
    ]
  })
  return (
    <div
      className={'world' + (pan ? ' dragging' : '') + (tiny ? ' tiny' : '') + (compact ? ' compact' : '')}
      ref={root}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={finish}
      onPointerCancel={finish}
      onDoubleClick={(e) => {
        if (!(e.target as HTMLElement).closest('button,a,.map-tools')) {
          const r = root.current!.getBoundingClientRect()
          zoom(1.6, e.clientX - r.left, e.clientY - r.top)
        }
      }}
    >
      <div className="map-safe" ref={area} />
      {scale < 28 && (
        <div
          className="relief"
          style={{ transform: 'translate3d(' + X + 'px,' + Y + 'px,0) scale(' + scale + ')' }}
        />
      )}
      {scale > 0.55 && !mini && <MapDetail x={X} y={Y} w={w} h={h} scale={scale} />}
      <svg className="rail-path" width={w} height={h} aria-hidden>
        <g className="geo-grid">
          {coordinates.map(({ x, y }, i) => (
            <path key={i} d={'M' + (X + scale * x) + ' 0v' + h + 'M0 ' + (Y + scale * y) + 'h' + w} />
          ))}
        </g>
        <g transform={transform} fill="none" strokeLinejoin="round" strokeLinecap="round">
          {scale < 5 && (
            <path
              d={pathD[1]}
              vectorEffect="non-scaling-stroke"
              stroke="#ff6422"
              strokeWidth={10}
              opacity=".26"
              className="path-glow"
            />
          )}
          <path d={pathD[1]} vectorEffect="non-scaling-stroke" stroke="#151922" strokeWidth="6" />
          <path d={pathD[1]} vectorEffect="non-scaling-stroke" stroke="#ff7836" strokeWidth="3.5" />
          {scale > 38 && (
            <path
              d={pathD[0]}
              vectorEffect="non-scaling-stroke"
              stroke="#50d3ed"
              strokeWidth={clamp(scale / 70, 1, 3.5)}
            />
          )}
        </g>
        {stops.map(({ x, y }, i) => {
          const [dx, dy] = labelOffsets(i)
          return (
            <g key={i}>
              {Math.abs(dy) > 0 && sim.labels && (
                <path
                  d={'M' + x + ' ' + y + 'l' + dx * 0.86 + ' ' + dy}
                  fill="none"
                  stroke="#b8c7ce"
                  opacity=".68"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={i === 0 || i === 11 ? 6.4 : 4.9}
                stroke="#161d23"
                strokeWidth="2.2"
                fill="white"
              />
              {(i === 0 || i === 11) && <circle cx={x} cy={y} r={3} fill="#f8712d" />}
            </g>
          )
        })}
        {close &&
          markers.map(({ s, m, selected }) => {
            const width = Math.max(2.7, meterPx * 3.38)
            const color = s.dir === 1 ? '#ff8549' : '#62deef'
            const point = (offset: number) => {
              const p = px(projectStop(servicePosition(m + offset * s.dir, s)))
              return p.x.toFixed(2) + ' ' + p.y.toFixed(2)
            }
            const body = Array.from({ length: 12 }, (_, i) => {
              const half = (i === 0 || i === 11 ? 13.5 : 12.5) - Math.min(2, 0.18 + 0.5 / meterPx)
              const center = carCenter(i)
              return 'M' + point(center - half) + 'L' + point(center + half)
            }).join(' ')
            return (
              <g
                key={'cars' + s.id}
                fill="none"
                className="map-consist"
                onClick={() => sim.open(s)}
                onPointerDown={(e) => e.stopPropagation()}
              >
                <path d={body} stroke="#040e19" strokeWidth={width + 3} strokeLinecap="round" />
                <path d={body} stroke={color} strokeWidth={width} />
                <path d={body} stroke={selected ? '#fffdf2' : '#cfd8e1'} strokeWidth={width * 0.47} />
              </g>
            )
          })}
        {markers.map(
          ({ x, y, s, track: p }) =>
            dist({ x, y }, p) > 14 && (
              <path
                key={s.id}
                d={'M' + x + ' ' + y + 'L' + p.x + ' ' + p.y}
                stroke={s.dir > 0 ? '#ff8148' : '#46cdec'}
                strokeWidth="1"
                opacity=".7"
              />
            ),
        )}
        {markers.map(
          ({ x, y, s, left, shift }) =>
            !!shift && (
              <path
                key={'tag' + s.id}
                d={'M' + x + ' ' + y + 'l' + (left ? -23 : 23) + ' ' + shift}
                stroke={s.dir > 0 ? '#ff8148' : '#46cdec'}
                strokeWidth="1.5"
              />
            ),
        )}
      </svg>
      {places}
      {sim.labels &&
        !compact &&
        scale < 3 &&
        waterLabels.map(([lon, lat, en, zh]) => {
          const pos = px(project(lon, lat))
          return (
            <div className="sea-label" key={en} style={{ left: pos.x, top: pos.y }}>
              {tr(en, zh)}
            </div>
          )
        })}
      {sim.labels &&
        !compact &&
        scale < 1.8 &&
        labels.map(([lon, lat, en, zh], i) => {
          if (i > 4 && cam.z < labelZoom) return null
          const p = px(project(lon, lat))
          return (
            <span key={en} className="town" style={{ left: p.x, top: p.y }}>
              {tr(en, zh)}
            </span>
          )
        })}
      {stops.map(({ x, y }, i) => {
        if (mini && (x < 0 || x > w || y < 0 || y > h)) return null
        const [dx, dy] = labelOffsets(i)
        const s = stations[i]
        return (
          <button
            key={i}
            className={'station-label' + (dx < 0 ? ' west' : '') + (i === hoverStation ? ' highlighted' : '')}
            onMouseEnter={() => setHoverStation(i)}
            onMouseLeave={() => setHoverStation(-1)}
            aria-label={tr(s.en + ' station', s.zh + '站')}
            onClick={() => sim.showStation(i)}
            style={{ left: x + (sim.labels ? dx : 0), top: y + (sim.labels ? dy : 0) }}
          >
            {sim.labels && (
              <>
                <b>{tr(s.en, s.zh)}</b>
                <span>{tr(s.zh, s.en)}</span>
              </>
            )}
          </button>
        )
      })}
      {sim.labels &&
        stops.map(({ x, y }, i) => (
          <button
            key={'stop' + i}
            className="station-hit"
            tabIndex={-1}
            aria-hidden
            style={{ left: x, top: y }}
            onClick={() => sim.showStation(i)}
            onMouseEnter={() => setHoverStation(i)}
            onMouseLeave={() => setHoverStation(-1)}
          />
        ))}
      {markers.reverse().map(({ x, y, angle, s, selected: primary, tag, left, shift }) => {
        const active = !compact && (primary || hover === s.id)
        return (
          <button
            key={s.id}
            className={
              'marker ' +
              (s.dir > 0 ? 'south' : 'north') +
              (primary ? ' selected' : '') +
              (active ? ' raised' : '') +
              (left ? ' tag-left' : '')
            }
            aria-label={tr('Select train ', '選取車次 ') + s.id}
            aria-pressed={primary}
            style={{ left: x, top: y }}
            onClick={() => sim.open(s)}
            onMouseEnter={() => setHover(s.id)}
            onMouseLeave={() => setHover('')}
          >
            <span className="vehicle" style={{ transform: 'rotate(' + angle + 'rad)' }}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M3 2.8Q2.2 1.25 4 2L22 10.7Q24.3 12 22 13.3L4 22Q2.2 22.75 3 21.2L6.6 12Z" />
              </svg>
            </span>
            {(tag || active) && (
              <span className="train-tag" style={{ transform: 'translateY(' + shift + 'px)' }}>
                {active && <TrainFront size={15} strokeWidth={2.3} />}
                {s.id}
              </span>
            )}
          </button>
        )
      })}
      {!compact && (
        <>
          <div className="compass" aria-hidden>
            <b>N</b>
            <svg width="20" height="25" viewBox="0 0 20 25">
              <path fill="#aebdce" d="M10 1 19 24 10 18 1 24Z" />
              <path fill="#fcfcff" d="M10 1 10 18 1 24Z" />
            </svg>
          </div>
          <div className="map-tools">
            <button
              title={tr('Map layers', '圖層')}
              aria-label={tr('Map layers', '圖層')}
              className={'map-button' + (layers ? ' on' : '')}
              onClick={() => setLayers(!layers)}
            >
              <Layers />
            </button>
            {layers && (
              <div className="layer-panel panel">
                <strong>
                  {tr('Map layers', '圖層')}
                  <ChevronDown size={16} />
                </strong>
                <label>
                  <input
                    type="checkbox"
                    checked={sim.labels}
                    onChange={() => {
                      sim.labels = !sim.labels
                      sim.emit()
                    }}
                  />
                  {tr('Place names', '地名')}
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={sim.traffic}
                    onChange={() => {
                      sim.traffic = !sim.traffic
                      sim.emit()
                    }}
                  />
                  {tr('Other trains', '其他列車')}
                </label>
              </div>
            )}
            <div className="map-button-group">
              <button
                title={tr('Zoom in', '放大')}
                aria-label={tr('Zoom in', '放大')}
                onClick={() => zoom(1.45)}
              >
                <Plus />
              </button>
              <button
                title={tr('Zoom out', '縮小')}
                aria-label={tr('Zoom out', '縮小')}
                onClick={() => zoom(1 / 1.45)}
              >
                <Minus />
              </button>
            </div>
            <button
              className="map-button"
              title={tr('Fit route', '顯示全線')}
              aria-label={tr('Fit route', '顯示全線')}
              onClick={home}
            >
              <Scan />
            </button>
            {!sim.stopped && (
              <button
                title={tr('Follow train', '跟隨列車')}
                aria-label={tr('Follow train', '跟隨列車')}
                className={'map-button' + (sim.following ? ' on' : '')}
                onClick={follow}
              >
                {sim.following ? <LocateFixed /> : <Crosshair />}
              </button>
            )}
          </div>
          <div className="scale-indicator">
            <span style={{ width: distance * meterPx }} />
            {distance >= 1000 ? distance / 1000 + ' km' : distance + ' m'}
          </div>
        </>
      )}
      <div className="attribution">
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap
        </a>{' '}
        ·{' '}
        <a
          href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md"
          target="_blank"
          rel="noreferrer"
        >
          Mapzen
        </a>
      </div>
    </div>
  )
}
