import { isSeat, type Letter } from './seating.ts'
import type { Simulator } from './sim.ts'

// A local replay link selects a train from the included day. It starts paused
// so scene loading and browser audio permission cannot cost the first seconds.
export function openReplay(sim: Simulator, query: string) {
  const args = new URLSearchParams(query)
  const train = sim.schedule.find((service) => service.id === args.get('train'))
  if (!train) return false
  sim.open(train, true)
  const start = args.get('at')?.match(/^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/)
  if (start) {
    const hour = Number(start[1])
    const time = (hour < 3 ? hour + 24 : hour) * 3600 + Number(start[2]) * 60 + Number(start[3] ?? 0)
    if (time >= train.start - 60 && time < train.finish) sim.seek(time, true)
  }
  const lang = args.get('lang')
  if (lang === 'zh' || lang === 'en') sim.zh = lang === 'zh'
  const seat = args
    .get('seat')
    ?.toUpperCase()
    .match(/^(\d{1,2})-(\d{1,2})([A-E])$/)
  if (seat) {
    const car = Number(seat[1]),
      row = Number(seat[2]),
      letter = seat[3] as Letter
    if (isSeat(car, row, letter)) sim.seat = { car, row, letter }
  }
  const lighting = args.get('light')
  if (lighting === 'day' || lighting === 'sunset' || lighting === 'night' || lighting === 'auto')
    sim.lighting = lighting
  const mode = args.get('mode')
  if (mode === 'ride' || mode === 'drive') {
    sim.setMode(mode)
    const view = args.get('view')
    if (
      view === 'cab' ||
      view === 'cabin' ||
      view === 'window' ||
      view === 'exterior' ||
      view === 'trackside'
    )
      sim.view(view)
    if (view === 'trackside' && seat) sim.byDoor = true
  }
  sim.paused = true
  return true
}
