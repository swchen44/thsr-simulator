import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  AudioLines,
  Building2,
  ChevronDown,
  CircleHelp,
  Clock3,
  Expand,
  Gauge,
  Globe2,
  Map as MapIcon,
  Megaphone,
  Pause,
  Play,
  Radio,
  Settings2,
  Square,
  TrainFront,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { clockText, stations, type Direction, type Service } from './rail.ts'
import { rates, type Simulator } from './sim.ts'

export type SimProps = { sim: Simulator }
export function Dir({ dir }: { dir: Direction }) {
  return dir === 1 ? <ArrowDown size={14} strokeWidth={2.4} /> : <ArrowUp size={14} strokeWidth={2.4} />
}
export const dirClass = (dir: Direction) => (dir === 1 ? 'south' : 'north')
export function DirectionTag({ dir, sim }: { dir: Direction } & SimProps) {
  return (
    <span className={'direction-tag ' + dirClass(dir)}>
      <Dir dir={dir} />
      {dir > 0 ? sim.tr('Southbound', '南下') : sim.tr('Northbound', '北上')}
    </span>
  )
}
export function RouteName({ sim, service }: { service: Service } & SimProps) {
  const a = stations[service.from],
    b = stations[service.to]
  return (
    <span className="route-name">
      {sim.tr(a.en, a.zh)}
      <ArrowRight size={15} />
      {sim.tr(b.en, b.zh)}
    </span>
  )
}
export function AudioButton({ sim }: SimProps) {
  const text = sim.sound ? sim.tr('Mute audio', '靜音') : sim.tr('Enable audio', '開啟音效')
  return (
    <button title={text} aria-label={text} className="icon-button" onClick={() => sim.setSound(!sim.sound)}>
      {sim.sound ? <Volume2 /> : <VolumeX />}
    </button>
  )
}
export function Header({ sim }: SimProps) {
  const { tr } = sim
  return (
    <header className="topbar">
      <button
        className="brand"
        onClick={() => {
          sim.setMode('map')
          sim.show(null)
        }}
        aria-label={tr('THSR Simulator home', '台灣高鐵模擬器首頁')}
      >
        <img src="./rail.svg" width="52" alt="" />
        <span>THSR</span>
        <b>{tr('Simulator', '模擬器')}</b>
      </button>
      <nav aria-label={tr('Views', '檢視模式')}>
        <button
          className={sim.overlay !== 'timetable' && sim.overlay !== 'station' ? 'active' : ''}
          onClick={() => {
            sim.show(null)
            sim.setMode('map')
          }}
        >
          <MapIcon />
          {tr('Network map', '路網地圖')}
        </button>
        <button className={sim.overlay === 'timetable' ? 'active' : ''} onClick={() => sim.show('timetable')}>
          <Clock3 />
          {tr('Timetable', '時刻表')}
        </button>
        <button
          className={sim.overlay === 'station' ? 'active' : ''}
          onClick={() => sim.showStation(sim.station)}
        >
          <TrainFront />
          {tr('Stations', '車站資訊')}
        </button>
        <button
          className="view-district"
          aria-label={tr('Explore stations in 3D', '3D 站外導覽')}
          onClick={() => sim.explore(sim.station)}
        >
          <Building2 />
          <span>{tr('Station 3D', '站外 3D')}</span>
        </button>
      </nav>
      <div className="top-actions">
        <button
          className="time-display"
          onClick={() => sim.show('clock')}
          title={tr('Taipei time · Change time', '台北時間 · 調整時間')}
        >
          <span className={'time-source ' + (sim.realtime ? 'synced' : '')}>
            <i />
            {sim.realtime ? tr('LIVE', '即時') : sim.live ? tr('TPE', '台北') : tr('SIM', '模擬')}
          </span>
          <strong>{clockText(sim.time, true)}</strong>
        </button>
        <span className="divider" />
        <AudioButton sim={sim} />
        <button
          className="language"
          title={tr('繁體中文', 'English')}
          aria-label={tr('繁體中文', 'English')}
          onClick={() => sim.setLanguage()}
        >
          <Globe2 />
          {tr('繁中', 'EN')}
        </button>
        <button
          className="icon-button settings"
          title={tr('Settings', '設定')}
          aria-label={tr('Settings', '設定')}
          onClick={() => sim.show('settings')}
        >
          <Settings2 />
        </button>
      </div>
    </header>
  )
}

export function TimeControls({ sim }: SimProps) {
  const { tr } = sim
  const label = sim.paused ? tr('Play', '播放') : tr('Pause', '暫停')
  return (
    <div className="time-controls panel">
      <button title={label} aria-label={label} className="icon-button play" onClick={() => sim.togglePause()}>
        {sim.paused ? <Play size={17} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
      </button>
      <span className="divider" />
      <button
        className="rate"
        onClick={() => sim.show(sim.overlay === 'timeRate' ? null : 'timeRate')}
        aria-expanded={sim.overlay === 'timeRate'}
        title={tr('Time speed', '時間倍速')}
      >
        {sim.rate}×<ChevronDown size={15} />
      </button>
      {sim.overlay === 'timeRate' && (
        <div className="rate-menu panel">
          {rates.map((r) => (
            <button className={r === sim.rate ? 'active' : ''} onClick={() => sim.setRate(r)} key={r}>
              {r}×
            </button>
          ))}
        </div>
      )}
      <span className="divider" />
      <button className="set-time" aria-label={tr('Set time', '設定時間')} onClick={() => sim.show('clock')}>
        <Clock3 />
        {tr('Set time', '設定時間')}
      </button>
      <span className="divider" />
      <button
        className={'live-btn' + (sim.live ? ' synced' : '')}
        onClick={() => sim.sync()}
        title={tr('Return to Taipei time', '回到台北時間')}
      >
        <Radio />
        {sim.fromOfficialDay ? tr('Live', '即時') : tr('Now', '現在')}
      </button>
    </div>
  )
}

export function Settings({ sim }: SimProps) {
  const { tr } = sim
  const { preset, fps } = sim.rendering
  const preview = sim.previewing
    ? tr('Stop', '停止')
    : !sim.sound && sim.announcements !== 'off'
      ? tr('Unmute & play', '開音效試聽')
      : tr('Preview', '試聽')
  const quality = {
    auto: tr('Automatic', '自動'),
    high: tr('High', '精緻'),
    balanced: tr('Balanced', '平衡'),
    low: tr('Performance', '效能優先'),
    eco: tr('Eco · 30 FPS', '省電 · 30 FPS'),
  }
  return (
    <div className="settings-form">
      <label>
        <Globe2 />
        {tr('Language', '語言')}
        <select value={sim.zh ? 'zh' : 'en'} onChange={() => sim.setLanguage()}>
          <option value="zh">繁體中文</option>
          <option value="en">English</option>
        </select>
      </label>
      <label>
        <AudioLines />
        {tr('Train sounds', '列車音效')}
        <input
          aria-label={tr('Volume', '音量')}
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={sim.sound ? sim.volume : 0}
          onChange={(e) => sim.setVolume(+e.target.value)}
        />
        <AudioButton sim={sim} />
      </label>
      <div className="announcement-settings">
        <div>
          <Megaphone aria-hidden="true" />
          <label htmlFor="announcements">{tr('Announcements', '到站廣播')}</label>
          <select
            id="announcements"
            value={sim.announcements}
            onChange={(e) => sim.setAnnouncements(e.target.value as Simulator['announcements'])}
          >
            <option value="both">{tr('Bilingual', '國語＋英文')}</option>
            <option value="zh">{tr('Mandarin', '國語')}</option>
            <option value="en">English</option>
            <option value="off">{tr('Off', '關閉')}</option>
          </select>
          <button
            className="pa-preview"
            disabled={sim.announcements === 'off'}
            aria-pressed={sim.previewing}
            onClick={() => sim.previewAnnouncement()}
          >
            {sim.previewing ? <Square /> : <Play />}
            {preview}
          </button>
        </div>
        {sim.previewing && (
          <p role="status" lang={sim.caption?.language}>
            {sim.caption?.text ?? tr('Arrival announcement', '到站廣播試聽中')}
          </p>
        )}
      </div>
      <label>
        <Clock3 />
        {tr('3D lighting', '3D 光照')}
        <select
          value={sim.lighting}
          onChange={(e) => sim.setLighting(e.target.value as Simulator['lighting'])}
        >
          <option value="auto">{tr('Match clock', '依照時間')}</option>
          <option value="day">{tr('Daylight', '白天')}</option>
          <option value="sunset">{tr('Golden hour', '夕陽')}</option>
          <option value="night">{tr('Night', '夜晚')}</option>
        </select>
      </label>
      <label>
        <Settings2 />
        <span>
          {tr('3D quality', '3D 畫質')}
          {preset && (
            <small className="frame-rate">
              {sim.quality === 'eco' ? tr('Eco', '省電') : quality[preset]} ·{' '}
              {sim.paused
                ? tr('Paused', '已暫停')
                : fps === undefined
                  ? tr('Measuring…', '測量中…')
                  : fps + ' FPS'}
            </small>
          )}
        </span>
        <select
          aria-label={tr('3D quality', '3D 畫質')}
          value={sim.quality}
          onChange={(e) => sim.setQuality(e.target.value as Simulator['quality'])}
        >
          {Object.entries(quality).map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        <Gauge />
        {tr('Station braking assist', '停車輔助')}
        <input type="checkbox" checked={sim.assist} onChange={() => sim.setAssist(!sim.assist)} />
      </label>
      {document.fullscreenEnabled && (
        <button
          onClick={async () => {
            try {
              if (document.fullscreenElement) await document.exitFullscreen()
              else await document.documentElement.requestFullscreen()
            } catch {
              sim.message(tr('Fullscreen unavailable', '無法進入全螢幕'))
            }
          }}
        >
          <Expand />
          {tr('Toggle fullscreen', '切換全螢幕')}
        </button>
      )}
      <button onClick={() => sim.show('guide')}>
        <CircleHelp />
        {tr('How to play', '操作說明')}
      </button>
      <button onClick={() => sim.show('status')}>
        <Radio />
        {tr('Traffic and data sources', '營運狀況與資料來源')}
      </button>
    </div>
  )
}

export function SetClock({ sim }: SimProps) {
  const { tr } = sim
  const [value, setValue] = useState(clockText(sim.time))
  const [hh, mm] = value.split(':').map(Number)
  const seconds = ((hh < 3 ? hh + 24 : hh) * 60 + mm) * 60
  const count = sim.schedule.filter((s) => s.start - 60 <= seconds && s.finish + 20 > seconds).length
  return (
    <div className="set-clock">
      <span className="muted">
        {tr('Service day', '營運日')} · {sim.date} · {tr('Taipei', '台北')} (UTC+8)
      </span>
      <input
        aria-label={tr('Time', '時間')}
        type="time"
        required
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <div className="time-examples">
        {['06:30', '09:15', '13:00', '17:30', '21:05'].map((s) => (
          <button key={s} onClick={() => setValue(s)}>
            {s}
          </button>
        ))}
      </div>
      <p>
        {count
          ? tr(count + ' trains in service', '有 ' + count + ' 班列車行駛中')
          : tr('No scheduled trains at this time.', '此時段沒有列車行駛。')}
      </p>
      <div className="actions">
        <button className="secondary" onClick={() => sim.sync()}>
          <Radio />
          {tr('Live time', '現在時間')}
        </button>
        <button disabled={!value} className="primary" onClick={() => sim.seek(seconds)}>
          {tr('Set time', '設定時間')}
        </button>
      </div>
    </div>
  )
}

export function Close({ sim, action }: { action?: () => void } & SimProps) {
  return (
    <button
      aria-label={sim.tr('Close', '關閉')}
      title={sim.tr('Close', '關閉')}
      className="icon-button close"
      onClick={action ?? (() => sim.show(null))}
    >
      <X />
    </button>
  )
}
