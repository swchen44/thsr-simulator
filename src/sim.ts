import { Driver, atStop } from './driving.ts'
import { announcementMode, type AnnouncementMode, type Caption } from './announcements.ts'
import { FrameMeter, type Quality } from './scene/quality.ts'
import { stationViews } from './stationViews.ts'
import { isSeat, nearestSeat, platformDoor, seatSide, type Seat } from './seating.ts'
import {
  chooseTrain,
  clamp,
  nearestStation,
  offlineSchedule,
  offlineServices,
  runningAt,
  services,
  stateAt,
  stations,
  taipei,
  timetableTimeAt,
  type Service,
  type TrainState,
  type RawSchedule,
} from './rail.ts'

export type Mode = 'map' | 'ride' | 'drive'
export type CameraView = 'cab' | 'cabin' | 'window' | 'exterior' | 'trackside'
export type Light = 'day' | 'sunset' | 'night' | 'auto'
export type { Quality }
export type Overlay =
  | 'timetable'
  | 'station'
  | 'status'
  | 'settings'
  | 'journey'
  | 'seats'
  | 'clock'
  | 'guide'
  | 'timeRate'
  | null
export type Translate = (en: string, zh: string) => string
export type Network = { normal: boolean; summary: string; checkedAt: number }
export type Crowds = { at: number; hours: Record<number, number[]> }
type FrameCallback = (realDelta: number, step: number) => void

export const rates = [1, 2, 5, 10, 30, 60] as const
// Include wide phones in landscape without putting a full-size iPad in the phone layout.
const compactScreen = '(max-width: 980px)'
const touchInput = '(any-pointer: coarse), (pointer: coarse)'
const portraitScreen = '(orientation: portrait)'

function preference(key: string, fallback = '') {
  try {
    return localStorage.getItem('thsr.' + key) ?? fallback
  } catch {
    return fallback
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem('thsr.' + key, value)
  } catch {
    /* Private browsing */
  }
}

async function source<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch('./api/' + path, { signal: AbortSignal.timeout(22000) })
    if (r.ok && r.headers.get('Content-Type')?.includes('application/json')) return await r.json()
  } catch {
    /* Remain playable from the bundled day when offline */
  }
  return null
}

export class Simulator {
  zh = preference('lang', navigator.language.startsWith('zh') ? 'zh' : 'en') === 'zh'
  tr: Translate = (en, zh) => (this.zh ? zh : en)
  sound = preference('sound', 'off') === 'on'
  volume = Number(preference('volume', '.55'))
  announcements = announcementMode(preference('announcements'))
  caption?: Caption
  previewing = false
  // An explicit replay can return to the very same leg and timestamp.
  journeyRevision = 0
  announcedLeg = ''
  lighting = preference('lighting', 'auto') as Light
  quality = preference('quality', 'auto') as Quality
  readonly rendering = new FrameMeter()
  assist = preference('assist', 'on') === 'on'
  labels = true
  traffic = true
  onboardMap = false
  mutedUI = false
  seat: Seat = { car: 4, row: 14, letter: 'E' }

  schedule = offlineServices
  date = offlineSchedule.date
  scheduleChecked = 0
  network: Network | null = null
  crowds: Crowds | null = null
  readonly staticSite: boolean
  loading: boolean
  live = true
  rate = 1
  paused = false
  time = taipei().time
  active: Service[] = []
  selected: Service
  driver: Driver | null = null
  mode: Mode = 'map'
  camera: CameraView = 'exterior'
  wayside = NaN
  byDoor = false
  overlay: Overlay = null
  station = 1
  visit?: { i: number; spot: number; light: Exclude<Light, 'auto'>; zoom: number }
  drawer = false
  details = true
  following = false
  small = matchMedia(compactScreen).matches
  touch = matchMedia(touchInput).matches
  rotateRequired = this.touch && matchMedia(portraitScreen).matches
  focus = 0
  mapStation = -1
  viewReset = 0
  notice = ''
  noticeTimer = 0
  onGesture?: () => void
  horn?: () => void
  private frames = new Set<FrameCallback>()
  private listeners = new Set<() => void>()
  private version = 0
  private lastUpdate = 0
  private lastT = 0
  private animation = 0
  private intervals: number[] = []
  private dayRevision = false
  private latestDay?: { date: string; services: Service[]; checked: number }

  constructor(staticSite = false) {
    this.staticSite = staticSite
    this.loading = !staticSite
    this.active = runningAt(this.schedule, this.time)
    if (!this.active.length) {
      this.time = 9 * 3600 + 42 * 60
      this.live = false
      this.active = runningAt(this.schedule, this.time)
    }
    this.selected = chooseTrain(this.active, this.time)
    this.drawer = !this.small
    this.details = !this.small
  }
  setLanguage() {
    this.zh = !this.zh
    save('lang', this.zh ? 'zh' : 'en')
    this.emit()
  }
  setSound(on: boolean) {
    if (on && !(this.volume > 0)) {
      this.volume = 0.55
      save('volume', String(this.volume))
    }
    this.sound = on
    save('sound', on ? 'on' : 'off')
    if (on) this.onGesture?.()
    this.emit()
  }
  setVolume(level: number) {
    this.volume = level
    save('volume', String(level))
    this.setSound(level > 0)
  }
  setAnnouncements(mode: AnnouncementMode) {
    this.previewing = false
    this.announcements = mode
    save('announcements', mode)
    this.emit()
  }
  previewAnnouncement() {
    if (this.announcements === 'off' || this.overlay !== 'settings') return
    if (!this.sound) this.setSound(true)
    else this.onGesture?.()
    this.previewing = this.sound && !this.previewing
    this.emit()
  }
  setAssist(on: boolean) {
    this.assist = on
    if (this.driver) {
      this.driver.assisted = on
      if (on && this.driver.needsBoarding && !this.driver.opening) this.driver.toggleDoors()
    }
    save('assist', on ? 'on' : 'off')
    this.emit()
  }
  setLighting(value: Light) {
    this.lighting = value
    save('lighting', value)
    this.emit()
  }
  setQuality(value: Quality) {
    this.quality = value
    save('quality', value)
    this.emit()
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }
  snapshot = () => this.version
  frame(fn: FrameCallback) {
    this.frames.add(fn)
    return () => {
      this.frames.delete(fn)
    }
  }
  emit = () => {
    this.version++
    this.listeners.forEach((f) => f())
  }
  message(value: string) {
    clearTimeout(this.noticeTimer)
    this.notice = value
    this.noticeTimer = window.setTimeout(() => {
      this.notice = ''
      this.emit()
    }, 3200)
    this.emit()
  }
  get current(): TrainState {
    return this.driver?.snapshot() ?? stateAt(this.selected, this.time)
  }
  get business() {
    return this.seat.car === 6
  }
  get windowSide() {
    return seatSide(this.seat.letter, this.selected.dir)
  }
  chooseSeat(seat: Seat) {
    if (!isSeat(seat.car, seat.row, seat.letter)) return
    this.seat = seat
    this.overlay = null
    this.view('window')
  }
  switchSide() {
    const { car, row, letter } = this.seat
    this.chooseSeat(nearestSeat(car, row, letter <= 'C' ? 'E' : 'A'))
  }
  switchClass() {
    const { row, letter } = this.seat
    this.seat = nearestSeat(this.business ? 4 : 6, row, letter)
    this.view('cabin')
  }
  get fromOfficialDay() {
    return this.scheduleChecked > 0 && this.date === taipei().date
  }
  get freshStatus() {
    return this.network && Date.now() - this.network.checkedAt < 180000 ? this.network : null
  }
  get realtime() {
    return this.live && this.fromOfficialDay
  }
  get trains() {
    if (this.driver && !this.active.some((s) => s.id === this.selected.id))
      return [this.selected, ...this.active]
    return this.active
  }
  get stopped() {
    return !this.trains.length && this.mode === 'map'
  }
  show(overlay: Overlay) {
    this.overlay = overlay
    this.emit()
  }
  showStation(i: number) {
    this.station = i
    this.show('station')
  }
  explore(i: number, spot = 0) {
    if (!stationViews[i]?.[spot]) return
    if (this.mode !== 'map') {
      this.useSim()
      this.paused = true
    }
    this.station = i
    this.visit = {
      i,
      spot,
      light: this.visit?.light ?? (this.lighting === 'auto' ? 'day' : this.lighting),
      zoom: 1,
    }
    this.mutedUI = false
    this.viewReset++
    this.show(null)
  }
  changeStation(i: number) {
    const spot = this.visit?.spot ?? 0
    const target = (i + stations.length) % stations.length
    // Keep a common perspective across the line. A named landmark is local.
    this.explore(target, spot === 1 || stationViews[target]?.[spot]?.street ? spot : 0)
  }
  leaveStation() {
    this.visit = undefined
    this.mutedUI = false
    this.viewReset++
    this.show(null)
  }
  locateStation() {
    this.mapStation = this.station
    this.overlay = null
    this.following = false
    if (this.small) this.drawer = this.details = false
    this.focus++
    this.emit()
  }
  toggleList() {
    this.drawer = !this.drawer
    if (this.small && this.drawer) this.details = false
    this.emit()
  }
  view(camera: CameraView) {
    this.camera = camera
    this.wayside = NaN
    this.viewReset++
    this.emit()
  }
  observerAt(p: TrainState) {
    const dir = p.service.dir
    const i = nearestStation(p.m)
    const near = stations[i]
    const delta = (near.m - p.m) * dir
    const gap = (this.wayside - p.m) * dir
    if (delta >= -370 && delta < 340) {
      const stop = this.byDoor && this.mode === 'ride' && p.service.stops.some((s) => s.i === i)
      this.wayside = near.m + dir * (stop ? platformDoor(this.seat.car, dir) : 158.2)
    } else if (!Number.isFinite(gap) || gap < -225 || gap > 520) this.wayside = p.m + dir * 232
    return this.wayside
  }
  open(service: Service, jump = false) {
    this.overlay = null
    this.mapStation = -1
    this.mode = 'map'
    this.mutedUI = false
    if (jump || !(this.time >= service.start - 60 && this.time < service.finish + 20)) {
      this.journeyRevision++
      this.useSim()
      this.time = service.start - 12
      this.paused = false
      this.rate = 1
      this.updateActive()
    }
    this.driver = null
    this.selected = service
    this.details = true
    if (this.small) this.drawer = false
    this.focus++
    this.emit()
  }
  setMode(mode: Mode) {
    if (mode !== 'drive' && this.driver) {
      this.time = timetableTimeAt(this.driver.snapshot())
      this.driver = null
      this.updateActive(true)
    }
    if (mode === 'map') {
      this.mode = 'map'
      this.selected = this.schedule.find((s) => s.id === this.selected.id) ?? this.selected
      this.following = false
      this.overlay = null
      this.mutedUI = false
      this.updateActive()
      this.emit()
      return
    }
    if (this.current.ended || this.time < this.selected.start - 60) this.open(this.selected, true)
    if (mode === 'drive' && !this.driver) {
      this.driver = new Driver(this.current)
      this.driver.assisted = this.assist
      this.useSim()
    }
    this.mode = mode
    this.camera = mode === 'drive' ? 'cab' : 'cabin'
    this.viewReset++
    this.overlay = null
    this.rate = 1
    this.paused = false
    this.mutedUI = false
    if (preference('sound') !== 'off') this.sound = true
    this.onGesture?.()
    this.emit()
  }
  useSim() {
    this.live = false
  }
  setRate(rate: number) {
    this.rate = rate
    this.useSim()
    this.overlay = null
    this.paused = false
    this.emit()
  }
  togglePause() {
    this.useSim()
    this.paused = !this.paused
    this.emit()
  }
  sync() {
    this.journeyRevision++
    this.driver = null
    this.live = true
    this.time = taipei().time
    this.applyDay()
    this.rate = 1
    this.paused = false
    this.overlay = null
    this.updateActive()
    if (this.mode !== 'map' && (!this.active.includes(this.selected) || this.mode === 'drive'))
      this.setMode('map')
    this.emit()
  }
  seek(time: number, keepSelected = false) {
    this.journeyRevision++
    this.useSim()
    this.wayside = NaN
    this.time = clamp(time, 3 * 3600, 27 * 3600 - 1)
    this.rate = 1
    this.paused = false
    this.overlay = null
    if (this.driver) {
      this.driver = new Driver(stateAt(this.selected, this.time))
      this.driver.assisted = this.assist
    }
    this.updateActive(keepSelected)
    this.emit()
  }
  jump(index: number, approach = false) {
    const stop = this.selected.stops[index]
    if (!stop) return
    this.seek(approach ? Math.max(this.selected.start, stop.arr - 110) : stop.dep - 9, true)
    if (this.driver && !approach) {
      this.driver = new Driver(atStop(this.selected, index))
      this.driver.assisted = this.assist
    }
    this.emit()
  }
  reset() {
    this.jump(0)
    if (this.mode === 'map') this.details = true
    this.emit()
  }

  private updateActive(keepSelected = false) {
    this.active = runningAt(this.schedule, this.time)
    if (this.mode === 'map' && !keepSelected && this.active.length && !this.active.includes(this.selected)) {
      this.selected = chooseTrain(this.active, this.time)
    }
  }
  private tick = (now: number) => {
    const delta = this.lastT ? Math.min(0.25, Math.max(0, (now - this.lastT) / 1000)) : 0
    this.lastT = now
    const step = this.paused ? 0 : delta * this.rate
    if (this.live) this.time = taipei().time
    else if (!this.paused) {
      this.time += step
      if (this.driver) this.driver.advance(step, this.time)
      if (
        this.mode !== 'map' &&
        (this.driver ? this.driver.ended && this.driver.doors >= 1 : this.time >= this.selected.finish + 4)
      )
        this.paused = true
      if (this.time >= 27 * 3600 && this.mode === 'map') this.time = 3 * 3600
    }
    if (this.mode === 'ride' && this.live && this.time >= this.selected.finish + 4) {
      this.live = false
      this.paused = true
    }
    if (now - this.lastUpdate > 200) {
      this.lastUpdate = now
      this.updateActive()
      this.emit()
    }
    this.animation = requestAnimationFrame(this.tick)
    this.frames.forEach((f) => f(delta, step))
  }
  private readStatus = async () => {
    const data = await source<Network>('status')
    if (data && typeof data.normal === 'boolean') this.network = data
    this.emit()
  }
  private readCrowds = async () => {
    this.crowds = await source<Crowds>('crowds')
    this.emit()
  }
  private applyDay() {
    const data = this.latestDay
    if (!data || data.date !== taipei().date) return
    this.schedule = data.services
    this.scheduleChecked = data.checked
    this.date = data.date
    this.selected = this.schedule.find((s) => s.id === this.selected.id) ?? this.selected
    this.updateActive()
    if (!this.dayRevision && !this.focus && this.live && this.active.length)
      this.selected = chooseTrain(this.active, this.time)
    this.dayRevision = true
  }
  private readDay = async () => {
    const data = await source<RawSchedule>('schedule')
    if (data?.date === taipei().date && data.services?.length) {
      try {
        this.latestDay = { date: data.date, services: services(data), checked: Date.now() }
        // Keep both the player's train and its neighbours on one timetable
        // when a fresh service day arrives during a replay or a manual run.
        if ((this.live && this.mode !== 'drive') || (!this.dayRevision && !this.focus && this.mode === 'map'))
          this.applyDay()
      } catch {
        /* Ignore an unreadable feed and retain the current day. */
      }
    }
    this.loading = false
    this.emit()
  }
  start() {
    const compact = matchMedia(compactScreen)
    const input = matchMedia(touchInput)
    const portrait = matchMedia(portraitScreen)
    const queries = [compact, input, portrait]
    const size = () => {
      this.touch = input.matches
      const rotate = this.touch && portrait.matches
      if (rotate !== this.rotateRequired) {
        this.rotateRequired = rotate
        this.lastT = 0
        if (rotate) {
          cancelAnimationFrame(this.animation)
          // Park the current train, including rides that were following Taipei time.
          // Keep the Driver instance, seat, camera and rate until the player resumes.
          if (this.mode !== 'map') {
            this.useSim()
            this.paused = true
            this.mutedUI = false
          }
        } else this.animation = requestAnimationFrame(this.tick)
      }
      if (!rotate && this.small !== compact.matches) {
        this.small = compact.matches
        this.drawer = !this.small
        this.details = !this.small
      }
      this.emit()
    }
    for (const query of queries) query.addEventListener('change', size)
    if (!this.rotateRequired) this.animation = requestAnimationFrame(this.tick)
    size()
    // GitHub Pages has no Node endpoints. Use the bundled day without polling.
    if (!this.staticSite) {
      this.readStatus()
      this.readDay()
      this.readCrowds()
      this.intervals = [
        window.setInterval(this.readStatus, 60000),
        window.setInterval(this.readDay, 5 * 60000),
        window.setInterval(this.readCrowds, 5 * 60000),
      ]
    }
    return () => {
      for (const query of queries) query.removeEventListener('change', size)
      cancelAnimationFrame(this.animation)
      this.intervals.forEach(clearInterval)
    }
  }
}
