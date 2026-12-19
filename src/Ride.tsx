import { useEffect, useRef, useState } from 'react'
import {
  Armchair,
  ArrowLeft,
  AudioLines,
  BellRing,
  Building2,
  Camera,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Clock3,
  DoorClosed,
  DoorOpen,
  Eye,
  EyeOff,
  FastForward,
  Gauge,
  Map as MapIcon,
  Minus,
  Pause,
  Play,
  Plus,
  RefreshCcw,
  RotateCcw,
  Scan,
  Settings2,
  Square,
  TrainFront,
  TriangleAlert,
  Wind,
} from 'lucide-react'
import { clamp, clockText, nearestStation, sectionAt, speedLimit, stateAt, stations } from './rail.ts'
import { NetworkMap } from './Map.tsx'
import { notchText, type StopResult } from './driving.ts'
import { AudioButton, DirectionTag, RouteName, type SimProps } from './Controls.tsx'
import { Dial } from './Panels.tsx'
import { rates, type CameraView, type Simulator } from './sim.ts'
import { contextOptions } from './scene/quality.ts'
import { SceneError, sceneReport, type SceneReport, type SceneStage } from './scene/problems.ts'
import { SceneNotice } from './SceneNotice.tsx'
import './ride.css'

const cameras = [
  ['cab', 'Driver', '駕駛室', Gauge],
  ['cabin', 'Carriage', '車廂', Armchair],
  ['window', 'Seat view', '座位', Scan],
  ['exterior', 'Exterior', '車外', Camera],
  ['trackside', 'Trackside', '路旁', TrainFront],
] as const

function power(sim: Simulator, value: number) {
  const driver = sim.driver
  if (!driver) return
  if (value > 0 && driver.interlocked) {
    sim.message(
      driver.needsBoarding
        ? driver.opening
          ? sim.tr('Wait for the doors to open', '請等候車門完全開啟')
          : sim.tr('Open the doors for passengers', '請開門讓旅客上下車')
        : driver.opening
          ? sim.tr('Close the doors before applying power', '請先關閉車門再加速')
          : sim.tr('Waiting for door lock', '等待車門上鎖'),
    )
  }
  driver.setNotch(value)
  sim.emit()
}
function doors(sim: Simulator) {
  if (sim.driver?.needsBoarding && sim.driver.opening)
    sim.message(sim.tr('Wait for the doors to open', '請等候車門完全開啟'))
  else if (!sim.driver?.toggleDoors())
    sim.message(sim.tr('Stop within 8 m of the platform marker', '請停在停車標記前後 8 公尺內'))
  sim.emit()
}
function hide(sim: Simulator) {
  sim.mutedUI = !sim.mutedUI
  sim.emit()
}
function toggleMap(sim: Simulator) {
  sim.onboardMap = !sim.onboardMap
  sim.emit()
}
function useKeys(sim: Simulator) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        sim.overlay ||
        (e.target as HTMLElement).matches('input,select,textarea')
      )
        return
      const k = e.key.toLowerCase(),
        d = sim.driver
      if (k === 'escape') {
        if (sim.mutedUI) hide(sim)
        else sim.setMode('map')
      }
      if (k === 'c')
        sim.view(cameras[(cameras.findIndex((c) => c[0] === sim.camera) + 1) % cameras.length][0])
      if (k === 'f') hide(sim)
      if (k === 'g') toggleMap(sim)
      if (k === 'e' && !d) sim.show('seats')
      if (k === 'h') sim.horn?.()
      if (k === 'r') sim.view(sim.camera)
      if (k === ' ' && !d && !(e.target as HTMLElement).matches('button')) {
        e.preventDefault()
        sim.togglePause()
      }
      if (!d) return
      if (['arrowup', 'arrowdown', ' '].includes(k)) e.preventDefault()
      if (e.repeat) return
      if (k === 'w' || k === 'arrowup') power(sim, d.notch + 1)
      if (k === 's' || k === 'arrowdown') power(sim, d.notch - 1)
      if (k === 'd') doors(sim)
      if (k === 'x') power(sim, 0)
      if (k === ' ') power(sim, d.notch === -8 ? 0 : -8)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [sim])
}

export function Scene({ sim, onFail }: SimProps & { onFail: (report: SceneReport) => void }) {
  const node = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(true)
  const [stationID, setStationID] = useState(-1)
  const { tr } = sim
  useEffect(() => {
    let alive = true
    let stage: SceneStage = 'webgl'
    const task = new AbortController()
    let gl: WebGL2RenderingContext | undefined
    let scene: { dispose: () => void } | undefined
    function failed(error: unknown) {
      if (!alive) return
      alive = false
      task.abort()
      sim.mutedUI = false
      console.warn('Switching to the route map', error)
      // A draw can throw before the browser dispatches webglcontextlost.
      const lost = gl?.isContextLost() && !(error instanceof SceneError)
      onFail(sceneReport(lost ? new SceneError('lost', String(error)) : error, stage, sim))
    }
    async function mount() {
      try {
        const canvas = document.createElement('canvas')
        let reason = ''
        canvas.addEventListener(
          'webglcontextcreationerror',
          (e) => {
            reason = (e as WebGLContextEvent).statusMessage
          },
          { once: true },
        )
        const context = canvas.getContext('webgl2', contextOptions(sim.quality))
        if (!context) throw new SceneError('webgl', reason || 'getContext("webgl2") returned null')
        gl = context
        canvas.addEventListener(
          'webglcontextlost',
          (e) => {
            failed(new SceneError('lost', (e as WebGLContextEvent).statusMessage || 'webglcontextlost'))
          },
          { once: true },
        )
        stage = 'module'
        const [{ World }, { Alignment }] = await Promise.all([
          import('./scene/world.ts'),
          import('./scene/alignment.ts'),
        ])
        if (!alive) return
        stage = 'terrain'
        const alignment = await Alignment.load(!!sim.visit, task.signal)
        if (!alive || !node.current) return
        stage = 'init'
        scene = new World(
          node.current,
          sim,
          alignment,
          () => {
            if (alive) setLoading(false)
          },
          context,
          failed,
          (i) => {
            if (alive) setStationID(i)
          },
        )
        stage = sim.visit ? 'station' : 'render'
      } catch (e) {
        failed(e)
      }
    }
    mount()
    return () => {
      alive = false
      task.abort()
      scene?.dispose()
      if (!scene && gl && !gl.isContextLost()) gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [sim, onFail])
  return (
    <>
      <div className="journey-scene" ref={node} />
      {(loading || (sim.visit && sim.visit.i !== stationID)) && (
        <div className="loading">
          <img src="./700t.webp" alt="" />
          <div>
            <TrainFront />
            <strong>
              {sim.visit
                ? tr('Loading station…', '正在載入車站…')
                : tr('Boarding train ', '正在登上 ') + sim.selected.id}
            </strong>
            <span className="loader" />
          </div>
        </div>
      )}
    </>
  )
}
function Cameras({ sim }: SimProps) {
  return (
    <div className="cameras hud">
      {cameras.map(([key, en, zh, I]) => (
        <button
          title={sim.tr(en, zh)}
          aria-label={sim.tr(en, zh)}
          aria-pressed={sim.camera === key}
          key={key}
          onClick={() => sim.view(key as CameraView)}
        >
          <I />
          <span>{sim.tr(en, zh)}</span>
        </button>
      ))}
      <span className="divider" />
      <button
        title={sim.tr('Reset view', '重設視角')}
        aria-label={sim.tr('Reset view', '重設視角')}
        onClick={() => sim.view(sim.camera)}
      >
        <RefreshCcw />
      </button>
    </div>
  )
}
function DriverControls({ sim }: SimProps) {
  const { tr, driver: d } = sim
  if (!d) return null
  const onPower = d.notch > 0
  const doorText = d.needsBoarding
    ? d.opening
      ? tr('Opening…', '開門中…')
      : tr('Open doors', '開門')
    : d.opening
      ? tr('Close doors', '關門')
      : d.interlocked
        ? tr('Closing…', '關門中…')
        : tr('Open doors', '開門')
  return (
    <div className="hud driver-controls">
      <div className="notch-ctrl">
        <button aria-label={tr('Brake', '煞車')} onClick={() => power(sim, d.notch - 1)}>
          <Minus />
          <span>{tr('Brake', '煞車')}</span>
          <kbd>S</kbd>
        </button>
        <button
          className={'notch ' + (onPower ? 'power' : d.notch < 0 ? 'braking' : '')}
          aria-label={tr('Coast', '惰行') + ' · ' + notchText(d.notch)}
          title={tr('Coast · X', '惰行 · X')}
          onClick={() => power(sim, 0)}
        >
          <strong>{notchText(d.notch)}</strong>
          <span className="notch-scale">
            {Array.from({ length: 14 }, (_, i) => i - 8).map((n) => (
              <i key={n} className={n === d.notch ? 'selected' : n === 0 ? 'zero' : ''} />
            ))}
          </span>
        </button>
        <button aria-label={tr('Power', '加速')} onClick={() => power(sim, d.notch + 1)}>
          <Plus />
          <span>{tr('Power', '加速')}</span>
          <kbd>W</kbd>
        </button>
      </div>
      <div className="drive-actions">
        <button
          className={d.interlocked ? 'interlocked' : ''}
          disabled={d.needsBoarding && d.opening}
          onClick={() => doors(sim)}
        >
          {d.opening ? <DoorOpen /> : <DoorClosed />}
          {doorText}
        </button>
        <button
          aria-label={tr('Horn', '鳴笛')}
          title={tr('Horn · H', '鳴笛 · H')}
          onClick={() => sim.horn?.()}
        >
          <BellRing />
        </button>
        <button
          className={'emergency' + (d.notch === -8 ? ' engaged' : '')}
          aria-label={tr('Emergency brake', '緊急煞車')}
          aria-pressed={d.notch === -8}
          onClick={() => power(sim, d.notch === -8 ? 0 : -8)}
          title={tr('Emergency brake · Space', '緊急煞車 · 空白鍵')}
        >
          <TriangleAlert />
          EB
        </button>
      </div>
    </div>
  )
}

function Instruments({ sim }: SimProps) {
  const { tr, driver: d } = sim
  const { v, next, m, service, stop, dwelling } = sim.current
  const arrive = d?.atPlatform || dwelling
  const dist = Math.abs(next.m - m)
  const overrun = d && d.distance < 0 && !arrive
  const station = stations[arrive ? service.stops[stop].i : next.i]
  const progress = 1 - clamp(dist / Math.max(1, Math.abs(service.stops[stop].m - next.m)), 0, 1)
  const section = sectionAt(m)
  const limit = d?.limit ?? speedLimit(m)
  const structure =
    section[2] === 'tunnel'
      ? tr('Tunnel', '隧道')
      : section[2] === 'bridge'
        ? tr('Viaduct', '高架')
        : tr('Surface', '平面')
  return (
    <div className="hud instruments">
      <Dial speed={v * 3.6} limit={limit} />
      <div className="leg">
        <span>
          {arrive ? tr('At station', '停靠站') : tr('Next stop', '下一站')} ·{' '}
          {clockText(arrive ? service.stops[stop].dep : next.arr)}
        </span>
        <b>
          {tr(station.en, station.zh)}
          {!arrive && (
            <small className={overrun ? 'past-stop' : ''}>
              {overrun ? '−' : ''}
              {dist > 1000 ? (dist / 1000).toFixed(1) + ' km' : dist.toFixed(dist < 50 ? 1 : 0) + ' m'}
            </small>
          )}
        </b>
        <div className="leg-progress">
          <div style={{ width: (arrive ? 100 : progress * 100) + '%' }} />
        </div>
        <span className="hud-technical">
          <strong>{Math.round(limit)}</strong> {tr('Limit', '速限')}
          <i />
          {structure}
          {d && <em className={d.atc ? 'atc' : ''}>ATC</em>}
        </span>
      </div>
      {!d && (
        <button
          title={tr('Drive this train', '駕駛這班列車')}
          className="primary"
          onClick={() => sim.setMode('drive')}
        >
          <Gauge />
          {tr('Drive', '駕駛')}
        </button>
      )}
    </div>
  )
}
function stopNote(sim: Simulator, result: StopResult) {
  const { error, delay, recovered } = result
  const { tr } = sim
  const seconds = Math.round(Math.abs(delay))
  const duration =
    seconds >= 60
      ? Math.floor(seconds / 60) + tr('m ', ' 分 ') + (seconds % 60) + tr('s', ' 秒')
      : seconds + tr('s', ' 秒')
  const timing =
    seconds <= 30
      ? tr('On time', '準點')
      : delay > 0
        ? tr(duration + ' late', '晚到 ' + duration)
        : tr(duration + ' early', '早到 ' + duration)
  const metres = Math.abs(error).toFixed(1) + ' m'
  const distance = recovered
    ? tr('Recovered', '已重置')
    : Math.abs(error) < 0.05
      ? tr('On marker', '精準停車')
      : error > 0
        ? tr(metres + ' short', '距標記 ' + metres)
        : tr(metres + ' long', '超過 ' + metres)
  return { distance, timing }
}
function StopReport({ sim, final = false }: SimProps & { final?: boolean }) {
  const d = sim.driver
  if (!d || !d.results.length) return null
  const { tr } = sim
  if (final)
    return (
      <div className="stop-report scroller">
        <h3>
          {tr('Stops completed', '完成停靠')} · {d.results.length}
        </h3>
        {d.results.map((result) => {
          const station = stations[result.index]
          const { distance, timing } = stopNote(sim, result)
          return (
            <div key={result.index}>
              <b>{tr(station.en, station.zh)}</b>
              <span>{distance}</span>
              <span>{timing}</span>
            </div>
          )
        })}
      </div>
    )
  const { distance, timing } = stopNote(sim, d.results.at(-1)!)
  return (
    <div role="status" className="hud stop-score">
      <b>{distance}</b>
      <span>{timing}</span>
    </div>
  )
}
function journeyCue(sim: Simulator, near: boolean, dwelling: boolean) {
  const { tr, driver: d } = sim
  if (!d) return dwelling ? tr('Boarding', '上下車中') : ''
  if (d.lateStop) return tr('Missed platform', '超過停車位置')
  const shortcut = (key: string) => (sim.touch ? '' : ' · ' + key)
  if (d.needsBoarding)
    return d.opening ? tr('Doors opening', '正在開門') : tr('Open doors', '開門上下車') + shortcut('D')
  if (d.interlocked)
    return d.opening
      ? tr('Close doors to depart', '關閉車門出發') + shortcut('D')
      : tr('Doors closing', '正在關門')
  if (d.notch === -8)
    return sim.touch
      ? tr('Tap EB to release', '點 EB 解除緊急煞車')
      : tr('Emergency brake · X to release', '緊急煞車 · X 解除')
  if (d.atPlatform || d.v < 0.01) return tr('Apply power', '加速') + shortcut('W')
  if (!near) return ''
  return d.atc
    ? tr('Station assist braking', '停車輔助煞車')
    : tr('Target brake · ', '建議煞車 · ') + notchText(d.recommendedBrake)
}

export function Journey({ sim }: SimProps) {
  const { tr, driver: d } = sim
  const state = sim.current,
    { service, stop, ended, dwelling } = state
  const [collapsed, setCollapsed] = useState(false)
  const [fallback, setFallback] = useState<SceneReport>()
  useKeys(sim)
  const near = d && !d.atPlatform && d.distance < d.stoppingDistance * 1.15
  const canSkip =
    !ended &&
    (d
      ? (stateAt(service, state.next.arr - 110).m - state.m) * service.dir > 100
      : state.next.arr - sim.time > 115)
  const cue = journeyCue(sim, !!near, dwelling)
  return (
    <main className={'journey-view' + (d ? ' driving' : ' riding') + (sim.mutedUI ? ' muted' : '')}>
      {fallback ? (
        <div className="alternate" inert>
          <NetworkMap sim={sim} filter={0} compact="journey" />
        </div>
      ) : (
        <Scene sim={sim} onFail={setFallback} />
      )}
      <div className="journey-ui">
        <div className="hud back-map">
          <button
            className="icon-button"
            aria-label={tr('Network map', '路網地圖')}
            title={tr('Network map', '路網地圖')}
            onClick={() => sim.setMode('map')}
          >
            <ArrowLeft />
          </button>
          <span className="divider" />
          <button onClick={() => sim.show('journey')} className="train-info">
            <TrainFront />
            <b>{service.id}</b>
            <DirectionTag sim={sim} dir={service.dir} />
            <ChevronDown />
          </button>
        </div>
        {fallback ? (
          <SceneNotice sim={sim} report={fallback} retry={() => setFallback(undefined)} />
        ) : (
          <Cameras sim={sim} />
        )}
        <div className="hud upper-tools">
          {!fallback && (
            <button
              className="icon-button"
              aria-pressed={sim.onboardMap}
              title={tr('Route map · G', '路線地圖 · G')}
              aria-label={tr('Route map', '路線地圖')}
              onClick={() => toggleMap(sim)}
            >
              <MapIcon />
            </button>
          )}
          {!fallback && (
            <button
              className="icon-button visit-nearest"
              onClick={() => sim.explore(nearestStation(state.m))}
              title={tr('Explore nearest station in 3D', '最近車站的站外導覽')}
              aria-label={tr('Explore nearest station in 3D', '最近車站的站外導覽')}
            >
              <Building2 />
            </button>
          )}
          <AudioButton sim={sim} />
          <button
            title={tr('How to play', '操作說明')}
            aria-label={tr('How to play', '操作說明')}
            className="icon-button journey-help"
            onClick={() => sim.show('guide')}
          >
            <CircleHelp />
          </button>
          <button
            title={tr('Settings', '設定')}
            aria-label={tr('Settings', '設定')}
            className="icon-button"
            onClick={() => sim.show('settings')}
          >
            <Settings2 />
          </button>
          <button
            title={tr('Hide HUD', '隱藏介面')}
            aria-label={tr('Hide HUD', '隱藏介面')}
            className="icon-button"
            onClick={() => hide(sim)}
          >
            <EyeOff />
          </button>
        </div>
        {!fallback && sim.onboardMap && (
          <aside className="route-mini" inert>
            <NetworkMap sim={sim} filter={0} compact />
          </aside>
        )}
        <div className="hud run-clock">
          <button
            title={sim.paused ? tr('Resume', '繼續') : tr('Pause', '暫停')}
            aria-label={sim.paused ? tr('Resume', '繼續') : tr('Pause', '暫停')}
            onClick={() => sim.togglePause()}
          >
            {sim.paused ? <Play /> : <Pause />}
          </button>
          <time>{clockText(sim.time, true)}</time>
          <select
            title={tr('Time speed', '時間倍速')}
            aria-label={tr('Time speed', '時間倍速')}
            value={sim.rate}
            onChange={(e) => {
              sim.setRate(+e.target.value)
              e.target.blur()
            }}
          >
            {rates.map((r) => (
              <option key={r} value={r}>
                {r}×
              </option>
            ))}
          </select>
          {canSkip && (
            <button
              className="skip"
              onClick={() => sim.jump(stop + 1, true)}
              title={tr('Jump to station approach', '跳至進站前')}
            >
              <FastForward />
              <span>{tr('Approach', '進站')}</span>
            </button>
          )}
        </div>
        {d && (
          <div className="hud mode-menu">
            <button onClick={() => sim.setMode('ride')}>
              <Armchair />
              {tr('Ride', '搭乘')}
            </button>
            <button onClick={() => sim.setAssist(!sim.assist)} className={sim.assist ? 'assist' : ''}>
              <Wind />
              {tr('Assist', '輔助')} {sim.assist ? 'ON' : 'OFF'}
            </button>
          </div>
        )}
        {!fallback && !d && (sim.camera === 'window' || sim.camera === 'cabin') && (
          <div className="hud mode-menu seat-menu">
            <button
              onClick={() => sim.show('seats')}
              title={tr('Choose a seat · E', '選擇座位 · E')}
              aria-label={tr('Choose a seat', '選擇座位')}
            >
              <Armchair />
              <span>
                {sim.seat.car} · {sim.seat.row}
                {sim.seat.letter}
              </span>
              <ChevronDown />
            </button>
            {sim.camera === 'window' ? (
              <button onClick={() => sim.switchSide()}>{tr('Switch side', '換邊')}</button>
            ) : (
              <button onClick={() => sim.switchClass()}>
                {sim.business ? tr('Business', '商務車廂') : tr('Standard', '標準車廂')}
              </button>
            )}
          </div>
        )}
        {!fallback && !d && sim.camera === 'trackside' && (
          <div className="hud mode-menu seat-menu">
            <button
              title={tr('Wait by the door at stops', '停站時在車門旁觀看')}
              aria-pressed={sim.byDoor}
              className={sim.byDoor ? 'assist' : ''}
              onClick={() => {
                sim.byDoor = !sim.byDoor
                sim.view('trackside')
              }}
            >
              <DoorOpen />
              {tr('By car ' + sim.seat.car + ' at stops', '停站時靠近第 ' + sim.seat.car + ' 車')}
            </button>
          </div>
        )}
        <div className="hud-base">
          <Instruments sim={sim} />
          <DriverControls sim={sim} />
        </div>
        {sim.caption && !sim.previewing && !sim.paused && !sim.notice && (
          <div className="pa-caption" role="status" lang={sim.caption.language}>
            <AudioLines aria-hidden="true" />
            <span>{sim.caption.text}</span>
          </div>
        )}
        {!ended && sim.paused && (
          <button className="cue hud resume" onClick={() => sim.togglePause()}>
            <Play />
            {tr('Resume', '繼續行駛')}
            {!sim.touch && ' · P'}
          </button>
        )}
        {!ended && !sim.paused && cue && (
          <button
            className={'cue hud' + (near ? ' warn' : '')}
            onClick={() => {
              if (d?.lateStop) {
                d.recover(sim.time)
                sim.emit()
              } else if (d?.interlocked && (d.opening || d.needsBoarding)) doors(sim)
              else if (d) sim.show('guide')
            }}
          >
            {d?.lateStop ? <RotateCcw /> : <Square />}
            {cue}
            {d?.lateStop && tr(' · Recover', ' · 回到月台')}
          </button>
        )}
        {d?.atPlatform && !ended && <StopReport sim={sim} />}
        {d && !d.atPlatform && !ended && (
          <div className="brake-info hud">
            <button
              className="icon-button"
              aria-label={tr('Acceleration', '加速度')}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <ChevronUp /> : <ChevronDown />}
            </button>
            <span>{tr('Braking distance', '煞車距離')}</span>
            <strong>{Math.round(d.stoppingDistance)} m</strong>
            {!collapsed && (
              <>
                <small>{d.a.toFixed(2)} m/s²</small>
                <small title={tr('Gradient', '坡度')}>
                  {d.slope > 0 ? '+' : ''}
                  {(d.slope * 1000).toFixed(1)}‰
                </small>
              </>
            )}
          </div>
        )}
        {ended && (
          <div className="finish panel">
            <Clock3 />
            <h2>{tr('Arrived at ', '抵達 ') + tr(stations[service.to].en, stations[service.to].zh)}</h2>
            <RouteName sim={sim} service={service} />
            {d && <StopReport sim={sim} final />}
            <div className="actions">
              <button className="secondary" onClick={() => sim.setMode('map')}>
                <ArrowLeft />
                {tr('Map', '地圖')}
              </button>
              <button className="primary" onClick={() => sim.reset()}>
                <RotateCcw />
                {tr('Replay', '重播')}
              </button>
            </div>
          </div>
        )}
      </div>
      {sim.mutedUI && (
        <button aria-label={tr('Show HUD', '顯示介面')} className="hud show-hud" onClick={() => hide(sim)}>
          <Eye />
        </button>
      )}
    </main>
  )
}
