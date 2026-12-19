import { useEffect, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { CircleHelp, Clock3, RotateCw, Smartphone, TrainFront } from 'lucide-react'
import { Simulator } from './sim.ts'
import { openReplay } from './replay.ts'
import { connectAudio } from './audio.ts'
import { NetworkMap } from './Map.tsx'
import { Traffic, TrainCard } from './Panels.tsx'
import { Header, TimeControls } from './Controls.tsx'
import { Dialogs } from './Dialogs.tsx'
import { Journey } from './Ride.tsx'
import { StationTour } from './StationTour.tsx'
import './styles.css'
import './responsive.css'
import './landscape.css'
import './tour.css'

const sim = new Simulator(import.meta.env.MODE === 'pages')
openReplay(sim, location.search)

function RotateScreen() {
  const waiting = sim.mode !== 'map'
  return (
    <main className="rotate-screen">
      <div role="status">
        <div className="rotate-device" aria-hidden="true">
          <Smartphone />
          <RotateCw />
        </div>
        <h1>{sim.tr('Rotate to landscape', '請將裝置轉為橫向')}</h1>
        <p>
          {waiting
            ? sim.tr('Trip paused. Tap Resume after rotating.', '行程已暫停，轉回橫向後點「繼續行駛」。')
            : sim.tr('Play THSR Simulator in landscape.', '高鐵模擬器支援橫向遊玩。')}
        </p>
        <small>
          {sim.tr('If needed, turn off rotation lock.', '若畫面沒有轉動，請先關閉螢幕旋轉鎖定。')}
        </small>
      </div>
    </main>
  )
}

function App() {
  useSyncExternalStore(sim.subscribe, sim.snapshot)
  const [filter, setFilter] = useState(0)
  const { tr } = sim
  useEffect(() => sim.start(), [])
  useEffect(() => {
    if (!sim.rotateRequired) return connectAudio(sim)
  }, [sim.rotateRequired])
  useEffect(() => {
    document.documentElement.lang = sim.zh ? 'zh-Hant' : 'en'
    document.title = tr('THSR Simulator · Taiwan High Speed Rail', '台灣高鐵模擬器 · THSR Simulator')
  }, [sim.zh])
  useEffect(() => {
    if (sim.rotateRequired) return
    function key(e: KeyboardEvent) {
      if (e.ctrlKey || e.altKey || e.metaKey || (e.target as HTMLElement).matches('input,textarea,select'))
        return
      const k = e.key.toLowerCase()
      if (sim.visit) {
        if (k === 'escape') {
          if (sim.mutedUI) {
            sim.mutedUI = false
            sim.emit()
          } else sim.leaveStation()
        } else if (k === 'f') {
          sim.mutedUI = !sim.mutedUI
          sim.emit()
        } else if (k === 'r') sim.explore(sim.visit.i, sim.visit.spot)
        else if (k === 'arrowright' || k === 'arrowleft')
          sim.changeStation(sim.visit.i + (k === 'arrowright' ? 1 : -1))
        return
      }
      if (sim.overlay) {
        if (k === 'escape') {
          e.preventDefault()
          sim.show(null)
        }
        return
      }
      if (k === 'm') sim.setSound(!sim.sound)
      if (k === '?' || k === 'f1') {
        e.preventDefault()
        sim.show('guide')
      }
      if (k === 'p') sim.togglePause()
      if (sim.mode !== 'map') return
      if (k === '/') {
        e.preventDefault()
        if (!sim.drawer) sim.toggleList()
        requestAnimationFrame(() => document.getElementById('train-search')?.focus())
      } else if (k === ' ' && !(e.target as HTMLElement).matches('button')) {
        e.preventDefault()
        sim.togglePause()
      } else if (k === 'escape' && sim.small) {
        sim.drawer = sim.details = false
        sim.emit()
      }
    }
    function outside(e: PointerEvent) {
      if (sim.overlay === 'timeRate' && !(e.target as HTMLElement).closest('.time-controls')) sim.show(null)
    }
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', outside)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('pointerdown', outside)
    }
  }, [sim.rotateRequired])
  if (sim.rotateRequired) return <RotateScreen />
  const left = sim.drawer && !sim.small
  const right = sim.details && !sim.small
  return (
    <div
      className={
        'app' +
        (sim.touch ? ' touch' : '') +
        (sim.small && sim.drawer ? ' show-list' : '') +
        (left ? ' left-open' : '') +
        (right ? ' right-open' : '') +
        (sim.small && sim.details ? ' show-sheet' : '')
      }
    >
      {sim.visit ? (
        <StationTour sim={sim} />
      ) : sim.mode === 'map' ? (
        <>
          <Header sim={sim} />
          <main className="network">
            <NetworkMap sim={sim} filter={filter} />
            <Traffic sim={sim} filter={filter} setFilter={setFilter} />
            <TrainCard sim={sim} />
            <TimeControls sim={sim} />
            <div className="mobile-tabs">
              <button onClick={() => sim.show('timetable')}>
                <Clock3 />
                {tr('Timetable', '時刻表')}
              </button>
              <button onClick={() => sim.show('station')}>
                <TrainFront />
                {tr('Stations', '車站')}
              </button>
            </div>
            <button
              className="guide-btn"
              title={tr('How to play', '操作說明')}
              aria-label={tr('How to play', '操作說明')}
              onClick={() => sim.show('guide')}
            >
              <CircleHelp />
            </button>
          </main>
        </>
      ) : (
        <Journey sim={sim} />
      )}
      <Dialogs sim={sim} />
      {!!sim.notice && (
        <div className="toast" role="status">
          {sim.notice}
        </div>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
