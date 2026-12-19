import { useState } from 'react'
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  MapPinned,
  Minus,
  Moon,
  PersonStanding,
  Plus,
  RotateCcw,
  Sun,
  Sunset,
} from 'lucide-react'
import type { SimProps } from './Controls.tsx'
import { Scene } from './Ride.tsx'
import { clamp, stations } from './rail.ts'
import { mapsURL, stationViews } from './stationViews.ts'

export function StationTour({ sim }: SimProps) {
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const { tr } = sim,
    visit = sim.visit!
  const { i, spot, light } = visit
  const station = stations[i]
  const lights = {
    day: [Sun, tr('Day', '白天')],
    sunset: [Sunset, tr('Sunset', '黃昏')],
    night: [Moon, tr('Night', '夜晚')],
  } as const
  const [Light, title] = lights[light]
  const back = sim.mode === 'map' ? tr('Back to map', '返回地圖') : tr('Back to train', '返回列車')
  const toggle = () => {
    sim.mutedUI = !sim.mutedUI
    sim.emit()
  }
  const zoom = (scale: number) => {
    visit.zoom = clamp(visit.zoom * scale, 0.5, 2.5)
    sim.emit()
  }
  const choose = (id: number) => {
    sim.changeStation(id)
    setFailed(false)
  }
  const street = stationViews[i][spot].street
  const map = tr('Google Maps', 'Google 地圖')
  const gesture = street ? tr('Drag to look around', '拖曳環顧四周') : tr('Drag to orbit', '拖曳旋轉')
  return (
    <main
      className={'journey-view station-tour' + (sim.mutedUI ? ' muted' : '')}
      aria-label={tr('Station tour', '站外導覽')}
    >
      {!failed ? (
        <Scene sim={sim} attempt={attempt} onFail={() => setFailed(true)} />
      ) : (
        <div className="tour-error" role="alert">
          <strong>{tr('Could not load the 3D station.', '無法載入車站 3D 畫面。')}</strong>
          <button
            className="primary"
            onClick={() => {
              setAttempt(attempt + 1)
              setFailed(false)
            }}
          >
            {tr('Retry', '再試一次')}
          </button>
        </div>
      )}
      <div className="journey-ui">
        <div className="tour-stop tour-panel">
          <button aria-label={back} title={back} className="tour-back" onClick={() => sim.leaveStation()}>
            <ArrowLeft />
          </button>
          <button aria-label={tr('Previous station', '上一站')} onClick={() => choose(i - 1)}>
            <ChevronLeft />
          </button>
          <label>
            <span className="tour-index">{String(i + 1).padStart(2, '0')}</span>
            <strong>{tr(station.en, station.zh)}</strong>
            <ChevronDown />
            <select
              aria-label={tr('Station', '選擇車站')}
              value={i}
              onChange={(e) => {
                choose(Number(e.currentTarget.value))
                e.currentTarget.blur()
              }}
            >
              {stations.map((s, j) => (
                <option key={s.en} value={j}>
                  {s.zh} · {s.en}
                </option>
              ))}
            </select>
          </label>
          <button aria-label={tr('Next station', '下一站')} onClick={() => choose(i + 1)}>
            <ChevronRight />
          </button>
        </div>
        <div className="tour-tools tour-panel">
          <button
            className="tour-light"
            onClick={() => {
              visit.light = light === 'day' ? 'sunset' : light === 'sunset' ? 'night' : 'day'
              sim.emit()
            }}
            aria-label={tr('Change light', '切換光線') + ' · ' + title}
            title={tr('Change light', '切換光線')}
          >
            <Light />
            <span>{title}</span>
          </button>
          <a aria-label={map} href={mapsURL(i, spot)} target="_blank" rel="noopener noreferrer">
            <MapPinned />
            <span>{map}</span>
          </a>
          <button
            aria-label={tr('Hide controls', '隱藏介面')}
            title={tr('Hide controls (F)', '隱藏介面 (F)')}
            onClick={toggle}
          >
            <EyeOff />
          </button>
        </div>
        <div className="tour-orbit tour-panel">
          <button aria-label={tr('Zoom in', '放大')} onClick={() => zoom(0.8)}>
            <Plus />
          </button>
          <button aria-label={tr('Zoom out', '縮小')} onClick={() => zoom(1.25)}>
            <Minus />
          </button>
          <button
            title={tr('Reset (R)', '重置視角 (R)')}
            aria-label={tr('Reset view', '重置視角')}
            onClick={() => sim.explore(i, spot)}
          >
            <RotateCcw />
          </button>
        </div>
        <nav className="tour-spots tour-panel" aria-label={tr('Viewpoints', '選擇視角')}>
          {stationViews[i].map((s, j) => (
            <button
              key={s.en}
              aria-label={tr(s.en, s.zh)}
              aria-pressed={j === spot}
              onClick={() => sim.explore(i, j)}
            >
              {s.street ? (
                <>
                  <PersonStanding />
                  <span className="street-label">{tr(s.en, s.zh)}</span>
                </>
              ) : (
                tr(s.en, s.zh)
              )}
            </button>
          ))}
        </nav>
        <span className="tour-guide">
          {gesture} · {sim.touch ? tr('Pinch to zoom', '雙指縮放') : tr('Scroll to zoom', '滾輪縮放')}
        </span>
        <div className="tour-credit">
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
            © OpenStreetMap {tr('contributors', '貢獻者')}
          </a>
          <a
            href="./THIRD-PARTY.txt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tr('Land cover and data credits', '地表資料來源與授權')}
          >
            IO · Copernicus
          </a>
        </div>
      </div>
      {sim.mutedUI && (
        <button className="show-hud" aria-label={tr('Show controls', '顯示介面')} onClick={toggle}>
          <Eye />
        </button>
      )}
    </main>
  )
}
