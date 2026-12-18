import { useEffect, useRef, useState } from 'react'
import {
  Armchair,
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  Clock3,
  Gauge,
  Info,
  MapPin,
  PanelLeft,
  Radio,
  Search,
  TrainFront,
  X,
} from 'lucide-react'
import { clamp, clockText, stateAt, stations, type Service, type TrainState } from './rail.ts'
import { Close, DirectionTag, dirClass, RouteName, type SimProps } from './Controls.tsx'

export function matches(s: Service, query: string, dir: number) {
  const q = query.trim().normalize('NFKC').toLowerCase().replaceAll('臺', '台').replace(/站$/, '')
  return (
    (!dir || s.dir === dir) &&
    (!q ||
      s.id.includes(q) ||
      s.stops.some(({ i }) => stations[i].en.toLowerCase().includes(q) || stations[i].zh.includes(q)))
  )
}

export function Filters({
  sim,
  query,
  setQuery,
  dir,
  setDir,
  shortcuts = false,
}: SimProps & {
  query: string
  setQuery: (q: string) => void
  dir: number
  setDir: (d: number) => void
  shortcuts?: boolean
}) {
  const { tr } = sim
  return (
    <>
      <label className="search">
        <Search size={17} />
        <input
          id={shortcuts ? 'train-search' : undefined}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && shortcuts) {
              e.preventDefault()
              setQuery('')
              e.currentTarget.blur()
            }
          }}
          placeholder={tr(sim.touch ? 'Train or station' : 'Train number or station', '搜尋車次或車站')}
          aria-label={tr('Train number or station', '搜尋車次或車站')}
        />
        {query ? (
          <button aria-label={tr('Clear search', '清除搜尋')} onClick={() => setQuery('')}>
            <X size={16} />
          </button>
        ) : shortcuts ? (
          <kbd>/</kbd>
        ) : null}
      </label>
      <div className="filters">
        {([0, 1, -1] as const).map((d) => (
          <button
            key={d}
            aria-pressed={dir === d}
            className={(dir === d ? 'active ' : '') + (d ? dirClass(d) : '')}
            onClick={() => setDir(d)}
          >
            {d === 1 ? <ArrowDown /> : d === -1 ? <ArrowUp /> : null}
            {d === 1 ? tr('South', '南下') : d === -1 ? tr('North', '北上') : tr('All', '全部')}
          </button>
        ))}
      </div>
    </>
  )
}

export function StatusRow({ sim }: SimProps) {
  const { tr } = sim
  const status = sim.freshStatus
  if (sim.staticSite)
    return (
      <button className="status-row" onClick={() => sim.show('status')}>
        <Clock3 />
        <span>
          {tr('Timetable simulation', '時刻表模擬')} · {sim.date}
        </span>
        <Info />
      </button>
    )
  return (
    <button
      className={'status-row' + (status?.normal ? ' ok' : status ? ' warning' : '')}
      onClick={() => sim.show('status')}
    >
      {status?.normal ? <CircleCheck /> : status ? <CircleAlert /> : <Radio />}
      <span>
        {status?.normal
          ? tr('Normal service', '全線正常營運')
          : status
            ? tr('Service update', '營運公告')
            : sim.loading
              ? tr('Checking service', '查詢營運狀況中')
              : tr('Status unavailable', '無法取得營運狀況')}
      </span>
      <Info />
    </button>
  )
}

export function Traffic({
  sim,
  filter,
  setFilter,
}: SimProps & { filter: number; setFilter: (n: number) => void }) {
  const { tr } = sim
  const [query, setQuery] = useState('')
  const list = useRef<HTMLDivElement>(null)
  const selected = sim.selected.id
  const trains = sim.trains.filter((t) => matches(t, query, filter))
  const others = query.trim()
    ? sim.schedule.filter((s) => !sim.active.includes(s) && matches(s, query, filter))
    : []
  const count = trains.length
  useEffect(() => {
    if (!list.current || !sim.drawer) return
    const selectedNode = list.current.querySelector<HTMLElement>('.chosen')
    if (selectedNode) {
      const box = list.current
      if (
        selectedNode.offsetTop < box.scrollTop ||
        selectedNode.offsetTop + selectedNode.offsetHeight > box.scrollTop + box.clientHeight
      )
        box.scrollTop = selectedNode.offsetTop - 6
    }
  }, [selected, sim.drawer, sim.focus])
  if (!sim.drawer)
    return (
      <button
        className="panel open-drawer"
        onClick={() => sim.toggleList()}
        title={tr('Active trains', '行駛中列車')}
      >
        <PanelLeft />
        {tr('Trains', '列車')}
        <span>{count}</span>
      </button>
    )
  return (
    <aside className="traffic panel">
      <div className="traffic-top">
        <div className="panel-heading">
          <h2>{query.trim() ? tr('Search results', '搜尋結果') : tr('Active trains', '行駛中列車')}</h2>
          <span className="count">{count + others.length}</span>
          <button
            onClick={() => sim.toggleList()}
            title={tr('Collapse list', '收起清單')}
            aria-label={tr('Collapse list', '收起清單')}
            className="icon-button"
          >
            {sim.small ? <X /> : <ChevronsLeft />}
          </button>
        </div>
        <Filters
          sim={sim}
          query={query}
          dir={filter}
          shortcuts
          setQuery={(q) => {
            setQuery(q)
            list.current?.scrollTo({ top: 0 })
          }}
          setDir={(d) => {
            setFilter(d)
            list.current?.scrollTo({ top: 0 })
          }}
        />
      </div>
      <div ref={list} className="train-list scroller">
        {!!query.trim() && count > 0 && (
          <div className="search-rest">
            <Radio size={14} />
            {tr('Active trains', '行駛中列車')} ({count})
          </div>
        )}
        {trains.map((service) => {
          const p = stateAt(service, sim.time)
          return (
            <button
              className={'train-row ' + dirClass(service.dir) + (service.id === selected ? ' chosen' : '')}
              key={service.id}
              aria-pressed={selected === service.id}
              onClick={() => sim.open(service)}
            >
              <span className="train-icon">
                <TrainFront size={21} />
              </span>
              <span className="train-summary">
                <span>
                  <b>{service.id}</b>
                  {service.dir === 1 ? <ArrowDown /> : <ArrowUp />}
                </span>
                <RouteName service={service} sim={sim} />
              </span>
              {p.dwelling ? (
                <span className="at-stop">
                  <MapPin size={13} />
                  {tr('Stopped', '停站')}
                </span>
              ) : (
                <span className="row-speed">
                  <b>{Math.round(p.v * 3.6)}</b>
                  <em>km/h</em>
                </span>
              )}
            </button>
          )
        })}
        {others.length > 0 && (
          <>
            <div className="search-rest">
              <Clock3 size={14} />
              {tr('Timetable', '時刻表')} · {tr('Replay', '重播')} ({others.length})
            </div>
            {others.map((service) => (
              <button
                className={'train-row ' + dirClass(service.dir)}
                key={service.id}
                onClick={() => sim.open(service, true)}
              >
                <span className="train-icon">
                  <Clock3 size={19} />
                </span>
                <span className="train-summary">
                  <span>
                    <b>{service.id}</b>
                    {service.dir > 0 ? <ArrowDown /> : <ArrowUp />}
                  </span>
                  <RouteName service={service} sim={sim} />
                </span>
                <span className="at-stop">{clockText(service.start)}</span>
              </button>
            ))}
          </>
        )}
        {!count && !others.length && (
          <div className="empty">
            <TrainFront />
            <b>
              {!sim.trains.length
                ? tr('No trains running', '目前沒有列車行駛')
                : tr('No matching trains', '找不到符合的列車')}
            </b>
            <button
              className="link"
              onClick={() => {
                if (!sim.trains.length) sim.show('timetable')
                else {
                  setFilter(0)
                  setQuery('')
                }
              }}
            >
              {!sim.trains.length ? tr('Browse timetable', '查看時刻表') : tr('Clear filters', '清除篩選')}
            </button>
          </div>
        )}
      </div>
      <StatusRow sim={sim} />
    </aside>
  )
}

export function Dial({ speed, limit = 300 }: { speed: number; limit?: number }) {
  const point = (r: number, t: number) => {
    const a = ((151 + 238 * t) * Math.PI) / 180
    return [80 + Math.cos(a) * r, 78 + Math.sin(a) * r]
  }
  const arc = (r: number) => {
    const start = point(r, 0),
      stop = point(r, 1)
    return 'M' + start.join(' ') + 'A' + r + ' ' + r + ' 0 1 1 ' + stop.join(' ')
  }
  return (
    <div className="dial">
      <svg viewBox="0 0 160 118" aria-hidden>
        <path d={arc(66)} stroke="#314052" fill="none" strokeWidth="6" strokeLinecap="round" />
        <path
          d={arc(66)}
          pathLength={300}
          stroke={speed > limit + 1 ? '#ff475a' : '#ff7a37'}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={clamp(speed, 0, 300) + ' 300'}
        />
        {Array.from({ length: 31 }, (_, i) => {
          const [x1, y1] = point(i % 5 ? 56 : 52, i / 30),
            [x2, y2] = point(59, i / 30)
          return (
            <line
              x1={x1}
              x2={x2}
              y1={y1}
              y2={y2}
              key={i}
              stroke={i % 5 ? '#627081' : '#c4cdd6'}
              strokeWidth={i % 5 ? 1 : 1.4}
            />
          )
        })}
        {limit < 300 && (
          <circle cx={point(66, limit / 300)[0]} cy={point(66, limit / 300)[1]} r={4.5} fill="#ff465c" />
        )}
      </svg>
      <strong>{Math.round(speed)}</strong>
      <small>km/h</small>
    </div>
  )
}
export function Timeline({ sim, state, full = false }: SimProps & { state: TrainState; full?: boolean }) {
  const { service, stop, dwelling } = state
  const start = full ? 0 : clamp(stop, 0, Math.max(0, service.stops.length - 3))
  const active = dwelling ? stop : stop + 1
  const progress =
    state.ended || dwelling
      ? 0
      : Math.abs((state.m - service.stops[stop].m) / (state.next.m - service.stops[stop].m))
  return (
    <div className={'stop-line' + (full ? ' full' : '')}>
      {service.stops.slice(start, full ? undefined : start + 3).map((st, k) => {
        const i = start + k
        const station = stations[st.i]
        const finalApproach = full && i === service.stops.length - 1
        return (
          <button
            key={i}
            className={'line-stop' + (i < active ? ' past' : '') + (i === active ? ' next' : '')}
            onClick={() => {
              if (full) sim.jump(i, finalApproach)
              else sim.showStation(st.i)
            }}
            title={
              finalApproach
                ? sim.tr('Jump to final approach', '跳至終點站進站前')
                : full
                  ? sim.tr('Start from this stop', '從此站出發')
                  : sim.tr('Station board', '車站看板')
            }
          >
            <span className="stop-dot">{i < active && <Check />}</span>
            {i === stop && progress > 0 && (
              <span className="line-movement" style={{ top: 50 + progress * 100 + '%' }} />
            )}
            <span>{sim.tr(station.en, station.zh)}</span>
            {full && <small>{sim.tr(station.zh, station.en)}</small>}
            <time>{clockText(i === 0 ? st.dep : st.arr)}</time>
            {full && <time>{i === service.stops.length - 1 ? '—' : clockText(st.dep)}</time>}
            {full && <ChevronRight />}
          </button>
        )
      })}
    </div>
  )
}

export function TrainCard({ sim }: SimProps) {
  const { tr } = sim
  const state = sim.current
  const { service, next, v, stop, dwelling } = state
  const station = stations[next.i]
  const [expanded, expand] = useState(false)
  const dist = Math.abs(state.m - next.m)
  if (sim.stopped)
    return (
      <div className="train-card panel empty">
        <Clock3 />
        <b>{tr('Between services', '非營運時段')}</b>
        <button className="primary" onClick={() => sim.seek(9 * 3600 + 42 * 60)}>
          {tr('Start daytime replay', '日間模擬')}
        </button>
      </div>
    )
  if (!sim.details)
    return (
      <button
        className={'panel open-card ' + dirClass(service.dir)}
        onClick={() => {
          sim.details = true
          if (sim.small) sim.drawer = false
          sim.emit()
        }}
      >
        <TrainFront />
        {service.id}
        <ChevronDown />
      </button>
    )
  return (
    <aside className={'train-card panel ' + dirClass(service.dir) + (expanded ? ' expanded' : '')}>
      <div className="hero">
        <span className="model">
          <TrainFront />
          700T
        </span>
        <Close
          sim={sim}
          action={() => {
            sim.details = false
            sim.emit()
          }}
        />
      </div>
      <div className="card-body scroller">
        <div className="card-title">
          <div className="service-heading">
            <h2>
              {tr('Train ', '')}
              {service.id}
              {tr('', ' 車次')}
            </h2>
            <DirectionTag sim={sim} dir={service.dir} />
          </div>
          <RouteName sim={sim} service={service} />
          <button
            className="icon-button mobile-expand"
            onClick={() => expand(!expanded)}
            aria-expanded={expanded}
            title={tr('Details', '詳細資訊')}
          >
            <ChevronDown />
          </button>
        </div>
        <div className="stats">
          <Dial speed={v * 3.6} />
          <div className="next-stop">
            <span>{state.ended ? tr('Terminus', '終點站') : tr('Next stop', '下一站')}</span>
            <strong>{tr(station.en, station.zh)}</strong>
            <div>
              <Clock3 size={13} />
              {clockText(next.arr)}
              <i /> {dist >= 1000 ? (dist / 1000).toFixed(1) + ' km' : Math.round(dist) + ' m'}
            </div>
          </div>
        </div>
        <div className="journey">
          <div className="journey-heading">
            <span>
              {dwelling && !state.ended
                ? tr('Departs ', '發車 ') + clockText(service.stops[stop].dep)
                : tr('Route progress', '停靠站')}
            </span>
            <button className="link" onClick={() => sim.show('journey')}>
              {tr('All stops', '全部停靠站')}
              <ChevronRight />
            </button>
          </div>
          <Timeline sim={sim} state={state} />
        </div>
      </div>
      <div className="card-actions">
        <div className="actions">
          <button className="secondary" onClick={() => sim.setMode('ride')}>
            <Armchair />
            {tr('Ride', '搭乘')}
          </button>
          <button className="primary" onClick={() => sim.setMode('drive')}>
            <Gauge />
            {tr('Drive', '駕駛')}
          </button>
        </div>
        <button className="estimate" onClick={() => sim.show('status')}>
          <CircleHelp />
          {sim.staticSite || sim.fromOfficialDay || sim.loading
            ? tr('Positions estimated from timetable', '位置依時刻表推算')
            : tr('Saved schedule · ', '內建時刻表 · ') + sim.date}
        </button>
      </div>
    </aside>
  )
}
