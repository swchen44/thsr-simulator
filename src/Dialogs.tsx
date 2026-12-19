import { useEffect, useRef, useState } from 'react'
import {
  Accessibility,
  ArrowRight,
  ArrowUp,
  Building2,
  ChevronRight,
  CircleCheck,
  Clock3,
  ExternalLink,
  Gauge,
  Info,
  Megaphone,
  MapPin,
  Radio,
  TrainFront,
  TriangleAlert,
} from 'lucide-react'
import { Close, DirectionTag, RouteName, SetClock, Settings, type SimProps } from './Controls.tsx'
import { Filters, matches, Timeline } from './Panels.tsx'
import { clockText, departuresAt, stations, taipei } from './rail.ts'
import { cars, isSeat, isSpace, letters, seatRows } from './seating.ts'

function Seats({ sim }: SimProps) {
  const { seat, tr } = sim
  const [car, selectCar] = useState(seat.car)
  const list = useRef<HTMLDivElement>(null)
  const dir = sim.selected.dir
  const rows = seatRows(car)
  const columns = letters.filter((l) => car !== 6 || l !== 'B')
  const count = rows.reduce((n, i) => n + columns.filter((l) => isSeat(car, i, l)).length, 0)
  if (dir > 0) columns.reverse()
  else rows.reverse()
  const halves = dir === 1 || car === 6 ? 2 : 3
  const destination = stations[sim.selected.to]
  useEffect(() => {
    // The native dialog is still closed until its parent's effect runs.
    const frame = requestAnimationFrame(() => {
      const box = list.current!
      const chosen = box.querySelector<HTMLElement>('[aria-pressed=true]')
      if (chosen) box.scrollTop = chosen.offsetTop - box.clientHeight * 0.5 + 18
      else box.scrollTop = 0
    })
    return () => cancelAnimationFrame(frame)
  }, [car])
  return (
    <>
      <div className="car-strip">
        {cars.map((n) => (
          <button
            key={n}
            aria-label={tr('Car ' + n, n + ' 車')}
            aria-pressed={n === car}
            title={
              n === 6
                ? tr('Business', '商務車廂')
                : n === 7
                  ? tr('Accessible spaces', '無障礙座位')
                  : tr('Standard', '標準車廂')
            }
            className={n === 6 ? 'business-car' : n === 7 ? 'access-car' : ''}
            onClick={() => selectCar(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="car-info">
        <b>
          {car === 6
            ? tr('Business', '商務車廂')
            : car === 7
              ? tr('Accessible', '無障礙車廂')
              : tr('Standard', '標準車廂')}{' '}
          · {count} {tr('seats', '席')}
        </b>
        <span>
          <ArrowUp />
          {tr(destination.en, destination.zh)}
        </span>
      </div>
      <div className={'seat-plans' + (car === 6 ? ' business-plan' : '')} ref={list}>
        {rows.map((row) => (
          <div className="seat-row" key={row}>
            {[columns.slice(0, halves), columns.slice(halves)].map((half, k) => (
              <div key={k}>
                {half.map((letter) => {
                  if (!isSeat(car, row, letter)) return <i key={letter} />
                  const here = car === seat.car && row === seat.row && letter === seat.letter
                  const space = isSpace(car, row)
                  const id = String(row) + letter
                  return (
                    <button
                      key={letter}
                      aria-pressed={here}
                      className={space ? 'wheelchair' : ''}
                      aria-label={
                        space ? tr('Wheelchair space ' + id, '輪椅席 ' + id) : tr('Seat ' + id, '座位 ' + id)
                      }
                      onClick={() => sim.chooseSeat({ car, row, letter })}
                    >
                      {space && <Accessibility />}
                      {id}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="modal-note">
        {tr(
          'A and E are window seats. Select a seat for its view.',
          'A、E 為靠窗座位。點選座位即可切換視角。',
        )}
      </div>
    </>
  )
}

function Timetable({ sim }: SimProps) {
  const [q, setQ] = useState('')
  const [dir, changeDir] = useState(0)
  const { tr } = sim
  const results = sim.schedule.filter((s) => matches(s, q, dir))
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!list.current) return
    const initial = list.current.querySelector<HTMLElement>('[data-current="true"]')
    if (initial) list.current.scrollTop = initial.offsetTop - 4
  }, [])
  return (
    <>
      <div className="modal-sub">
        {sim.date} · {tr('Taipei time', '台北時間')} · {results.length} {tr('services', '班次')}
      </div>
      <div className="table-search">
        <Filters
          sim={sim}
          query={q}
          setQuery={(v) => {
            setQ(v)
            list.current?.scrollTo(0, 0)
          }}
          dir={dir}
          setDir={(v) => {
            changeDir(v)
            list.current?.scrollTo(0, 0)
          }}
        />
      </div>
      <div className="table-heading">
        <span>{tr('Train', '車次')}</span>
        <span>{tr('Route', '起訖站')}</span>
        <span>{tr('Departure', '發車')}</span>
        <span>{tr('Arrival', '抵達')}</span>
      </div>
      <div ref={list} className="schedule scroll-table scroller">
        {results.map((s) => {
          const active = sim.active.includes(s)
          return (
            <button
              key={s.id}
              data-current={active || s.start > sim.time}
              onClick={() => sim.open(s)}
              title={active ? tr('Select train', '選取列車') : tr('Replay from departure', '從起點出發')}
            >
              <b>
                {s.id}
                {active && <i />}
              </b>
              <RouteName service={s} sim={sim} />
              <time>{clockText(s.start)}</time>
              <time>{clockText(s.finish)}</time>
              <ChevronRight />
            </button>
          )
        })}
        {!results.length && <div className="empty">{tr('No matching trains', '查無符合的車次')}</div>}
      </div>
      <div className="modal-note">
        <i />
        {tr('In service. Other trains start in replay.', '行駛中。點選其他車次將從起點站開始模擬。')}
      </div>
    </>
  )
}
function Station({ sim }: SimProps) {
  const { tr } = sim
  const [dir, setDir] = useState(0)
  const [all, setAll] = useState(false)
  const current = stations[sim.station]
  const departures = departuresAt(sim.schedule, sim.station, dir, all ? -Infinity : sim.time - 30)
  const now = taipei().time
  const levels =
    sim.live && sim.crowds && Math.abs(Date.now() - sim.crowds.at) < 7200000
      ? sim.crowds.hours[Math.floor(now / 3600) % 24]
      : null
  return (
    <>
      <div className="station-search">
        <select
          aria-label={tr('Station', '車站')}
          value={sim.station}
          onChange={(e) => {
            sim.showStation(+e.target.value)
            setAll(false)
          }}
        >
          {stations.map((s, i) => (
            <option key={i} value={i}>
              {tr(s.en, s.zh)} · {tr(s.zh, s.en)}
            </option>
          ))}
        </select>
        <span className="muted">
          {(current.m / 1000).toFixed(1)} km · {clockText(sim.time)}
        </span>
        <button className="station-visit" onClick={() => sim.explore(sim.station)}>
          <Building2 size={17} />
          {tr('Station 3D', '站外 3D')}
        </button>
        <button
          className="icon-button"
          aria-label={tr('Show station on map', '在地圖上顯示車站')}
          title={tr('Show station on map', '在地圖上顯示車站')}
          onClick={() => sim.locateStation()}
        >
          <MapPin size={18} />
        </button>
      </div>
      {levels && (
        <div className="crowd">
          <span>{tr('Unreserved queue forecast', '自由座排隊預估')}</span>
          {[1, 0].map((d) => {
            const level = levels[2 * sim.station + d]
            return (
              level > 0 && (
                <span key={d}>
                  {d ? tr('South', '南下') : tr('North', '北上')}{' '}
                  <b className={'level-' + level}>{level}/5</b>
                </span>
              )
            )
          })}
          <small title={tr('Updated', '更新時間')}>{clockText(taipei(sim.crowds!.at).time)}</small>
        </div>
      )}
      <div className="station-controls">
        <div className="filters">
          {[0, 1, -1].map((d) => (
            <button key={d} className={dir === d ? 'active' : ''} onClick={() => setDir(d)}>
              {d === 1 ? tr('South', '南下') : d === -1 ? tr('North', '北上') : tr('All', '全部')}
            </button>
          ))}
        </div>
        <label>
          <input type="checkbox" checked={all} onChange={() => setAll(!all)} />
          {tr('All day', '當日全部')}
        </label>
      </div>
      <div className="table-heading board">
        <span>{tr('Departs', '發車')}</span>
        <span>{tr('Train', '車次')}</span>
        <span>{tr('Destination', '終點站')}</span>
        <span>{tr('Next stop', '下一站')}</span>
      </div>
      <div className="schedule board scroll-table scroller" key={sim.station + ':' + dir + ':' + all}>
        {departures.map(({ s, t, next: nextIndex }) => {
          const dest = stations[s.to],
            next = stations[nextIndex]
          return (
            <button key={s.id} onClick={() => sim.open(s)}>
              <time>{clockText(t)}</time>
              <b>
                {s.id}
                {sim.active.includes(s) && <i />}
              </b>
              <span>{tr(dest.en, dest.zh)}</span>
              <span>{tr(next.en, next.zh)}</span>
              <ChevronRight />
            </button>
          )
        })}
        {!departures.length && (
          <div className="empty">
            <b>{tr('No departures', '沒有班次')}</b>
            <button
              className="link"
              onClick={() => {
                setAll(true)
                setDir(0)
              }}
            >
              {tr('Show all departures', '查看全部班次')}
            </button>
          </div>
        )}
      </div>
      <div className="modal-note">
        {sim.date} · {tr('Select a service to view the train.', '選擇車次以查看列車資訊。')}
      </div>
    </>
  )
}

function Sources({ sim }: SimProps) {
  const { tr } = sim,
    status = sim.freshStatus
  return (
    <div className="prose scroller">
      <h3>
        {status?.normal ? <CircleCheck className="normal" /> : status ? <TriangleAlert /> : <Info />}
        {sim.staticSite
          ? tr('Timetable simulation', '時刻表模擬')
          : status?.normal
            ? tr('Normal service', '全線正常營運')
            : status
              ? tr('Service update', '營運公告')
              : tr('No current status', '無法取得最新營運狀況')}
      </h3>
      {status && !status.normal && <p>{status.summary}</p>}
      <p>
        {status
          ? tr('Checked at ', '查詢時間 ') + clockText(taipei(status.checkedAt).time, true) + ' · '
          : null}
        <a
          href="https://www.thsrc.com.tw/ArticleContent/3ec1c04f-d3de-45b1-becc-cba412d55123"
          target="_blank"
          rel="noreferrer"
        >
          {tr('THSR service status', '台灣高鐵列車運行狀況')} <ExternalLink />
        </a>
      </p>
      <h3>
        <Clock3 />
        {sim.fromOfficialDay
          ? tr('Daily THSR timetable', '高鐵當日時刻表')
          : tr('Saved timetable', '內建時刻表')}
      </h3>
      <p>
        {sim.date} · {sim.schedule.length} {tr('services', '班次')} · UTC+8
        <br />
        {sim.staticSite
          ? tr(
              'This edition runs on the saved timetable. Now matches the clock to Taipei time and keeps the saved service date. Train positions, speeds and track assignments are simulated.',
              '線上版使用內建時刻表。「現在」會同步台北時間，班表日期維持不變。列車位置、速度與軌道分配皆為模擬值。',
            )
          : tr(
              'The clock follows Taipei time in Live mode. Positions, speeds and track assignments are simulated from each train’s scheduled stops. There is no train GPS or per-train delay feed.',
              '即時模式使用台北時間，列車位置、速度與軌道分配依各車次的停站時刻模擬，未取得列車 GPS 或個別誤點資料。',
            )}
      </p>
      <p>
        {sim.staticSite
          ? tr(
              'Run the Node server locally for daily timetables, service updates and station queue forecasts. For travel information, check THSR directly.',
              '本機啟動 Node 伺服器可讀取當日班表、營運公告與自由座排隊預估。實際行程請以台灣高鐵公告為準。',
            )
          : tr(
              'Service status refreshes every minute. Station queue levels are THSR hourly forecasts from 1 (low) to 5 (high), shown when current.',
              '全線營運狀況每分鐘更新。自由座排隊等級來自高鐵每小時預估，由 1（低）至 5（高），僅在資料有效時顯示。',
            )}
      </p>
      <a
        href="https://www.thsrc.com.tw/ArticleContent/9b2cc108-9a1a-49ca-9efb-947c622f0ed6?station=taipei"
        target="_blank"
        rel="noreferrer"
      >
        {tr('Official station timetable', '官方車站時刻表')} <ExternalLink />
      </a>
      <h3>
        <TrainFront />
        {tr('Track and scenery', '路線與場景')}
      </h3>
      <p>
        {tr(
          'Routes follow mapped track geometry from Nangang to Zuoying. Elevations, platforms, scenery and the 700T model are approximations. This is an independent simulator.',
          '路線依南港至左營的圖資建置。高度、月台、場景與 700T 列車為近似重建。本模擬器為獨立作品。',
        )}
      </p>
      <p>
        <a target="_blank" rel="noreferrer" href="https://www.openstreetmap.org/copyright">
          © OpenStreetMap contributors · ODbL
        </a>{' '}
        ·{' '}
        <a
          target="_blank"
          rel="noreferrer"
          href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md"
        >
          Mapzen Terrain
        </a>
      </p>
      <p>
        <a href="./THIRD-PARTY.txt" target="_blank" rel="noreferrer">
          {tr('Credits and licenses', '資料與授權聲明')} <ExternalLink />
        </a>
      </p>
    </div>
  )
}

function Guide({ sim }: SimProps) {
  const { tr } = sim
  const keys = [
    ['W / ↑', tr('Increase power or release brakes', '增加動力或放鬆煞車')],
    ['S / ↓', tr('Reduce power or apply brakes', '減少動力或煞車')],
    ['X', tr('Coast', '惰行')],
    ['Space', tr('Emergency brake', '緊急煞車')],
    ['D', tr('Open or close doors at a stop', '停站時開關車門')],
    ['H', tr('Horn', '鳴笛')],
    ['C', tr('Change camera', '切換視角')],
    ['E', tr('Choose a seat in Ride mode', '搭乘時選擇座位')],
    ['G', tr('Show the onboard map', '顯示車上路線地圖')],
    ['R', tr('Reset camera', '重設視角')],
    ['P', tr('Pause or play', '暫停或繼續')],
    ['M', tr('Toggle sound', '切換音效')],
    ['F', tr('Hide or show HUD', '顯示或隱藏介面')],
    ['Esc', tr('Close or return to map', '關閉或返回地圖')],
  ]
  return (
    <div className="prose scroller">
      <h3>
        <Radio />
        {tr('Explore the line', '探索路線')}
      </h3>
      <p>
        {tr(
          'Select a train on the map or in the timetable. Ride follows the schedule automatically. Drive gives you the controls. Drag to look around. Pinch or use the wheel to zoom.',
          '點選地圖上的列車或從時刻表選取車次。搭乘模式將自動行駛，駕駛模式由你操控。拖曳環顧四周，使用雙指或滾輪縮放。',
        )}
      </p>
      <h3>
        <Megaphone />
        {tr('Arrival announcements', '到站廣播')}
      </h3>
      <p>
        {tr(
          'Ride or drive with sound on to hear your next scheduled stop. In Settings you can preview the announcement, choose Mandarin or English, or turn off speech. Fast forward may shorten the message.',
          '搭乘或駕駛時開啟音效，接近停靠站就會聽到廣播。可在設定中試聽、選擇國語或英文，或單獨關閉廣播。快轉時會依剩餘時間縮短內容。',
        )}
      </p>
      <h3>
        <Building2 />
        {tr('Station 3D', '站外 3D')}
      </h3>
      <p>
        {tr(
          'Choose a station to see the entrance, aerial view and two landmarks. Tap the person icon to look around at street level. Use Google Maps to compare locations. Visiting from a train pauses the trip. Return with the back arrow and tap Resume.',
          '選擇車站後，可切換站前、鳥瞰和兩個地標。點人形圖示從行人高度環顧四周，點「Google 地圖」比對位置。從車上進入會暫停旅程，按左上角箭頭返回，再點「繼續行駛」。',
        )}
      </p>
      <h3>
        <Gauge />
        {tr('Drive a 700T', '駕駛 700T')}
      </h3>
      <p>
        {tr(
          'Close the doors, wait for the lock, then apply power. P1–P5 accelerate, N coasts and B1–B7 brake. Aim to stop within 8 m of the marker. Station assist brakes automatically and opens the doors at stops.',
          '先關門並等候上鎖，再加速出發。P1–P5 加速，N 惰行，B1–B7 煞車。目標停在標記前後 8 公尺內。停車輔助會自動煞車，到站後自動開門。',
        )}
      </p>
      <p>
        {tr(
          'With Assist off, brake and open the doors yourself at intermediate stops. A negative distance means you passed the marker. Speed protection and terminal braking stay active. Arrivals within 30 seconds of the timetable count as on time.',
          '關閉停車輔助後，請自行煞車並在中途停靠站開門。距離為負值表示已超過停車標記。速限防護及終點站自動煞車仍會運作。與時刻表相差 30 秒以內視為準點。',
        )}
      </p>
      {sim.touch && (
        <p>
          {tr(
            'Tap Brake or Power to change one notch. Tap the middle notch indicator to coast. Tap EB to stop, then tap it again to release. In Ride, tap the car and seat number to change seats.',
            '點「煞車」或「加速」調整一個段位，點中間的段位切回惰行。點 EB 緊急煞車，再點一次解除。搭乘時可點車廂座號換位。',
          )}
        </p>
      )}
      {!sim.touch &&
        keys.map(([k, v]) => (
          <div className="key-row" key={k}>
            <kbd>{k}</kbd>
            {v}
          </div>
        ))}
    </div>
  )
}

export function Dialogs({ sim }: SimProps) {
  const { overlay, tr } = sim
  const dialog = useRef<HTMLDialogElement>(null)
  const titles = {
    timetable: tr('Timetable', '時刻表'),
    station: tr('Station departures', '車站發車資訊'),
    clock: tr('Simulation time', '模擬時間'),
    settings: tr('Settings', '設定'),
    status: tr('Traffic & data', '營運與資料'),
    guide: tr('How to play', '操作說明'),
    seats: tr('Choose a seat', '選擇座位'),
    journey: tr('Train ', '車次 ') + sim.selected.id,
    timeRate: '',
  }
  const visible = overlay && overlay !== 'timeRate'
  useEffect(() => {
    if (visible) dialog.current?.showModal()
    else dialog.current?.close()
  }, [visible, overlay])
  if (!visible) return null
  const state = sim.current
  return (
    <dialog
      ref={dialog}
      className={'modal panel modal-' + overlay}
      aria-labelledby="modal-name"
      onCancel={() => sim.show(null)}
      onClick={(e) => {
        if (e.target === dialog.current) {
          const r = dialog.current.getBoundingClientRect()
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
            sim.show(null)
        }
      }}
    >
      <div className="modal-heading">
        <h2 id="modal-name">{titles[overlay]}</h2>
        <Close sim={sim} />
      </div>
      {overlay === 'timetable' && <Timetable sim={sim} />}
      {overlay === 'station' && <Station sim={sim} />}
      {overlay === 'seats' && <Seats sim={sim} />}
      {overlay === 'settings' && <Settings sim={sim} />}
      {overlay === 'status' && <Sources sim={sim} />}
      {overlay === 'guide' && <Guide sim={sim} />}
      {overlay === 'clock' && <SetClock sim={sim} />}
      {overlay === 'journey' && (
        <>
          <div className="journey-intro">
            <DirectionTag sim={sim} dir={state.service.dir} />
            <RouteName service={state.service} sim={sim} />
          </div>
          <div className="stop-heading">
            <span>{tr('Station', '車站')}</span>
            <span>{tr('Arrive', '抵達')}</span>
            <span>{tr('Depart', '發車')}</span>
          </div>
          <div className="scroller">
            <Timeline sim={sim} state={state} full />
          </div>
          <div className="modal-note">
            <ArrowRight size={15} />
            {tr(
              'Select a stop to depart there, or the terminus for the final approach.',
              '選擇出發站，或點選終點站跳至進站前。',
            )}
          </div>
        </>
      )}
    </dialog>
  )
}
