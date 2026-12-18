import { codes, stationFeeds } from './feeds.mjs'

function minute(value) {
  if (!/^\d\d:\d\d$/.test(value)) throw new Error('Invalid station time')
  const [h, m] = value.split(':').map(Number)
  if (h > 25 || m > 59) throw new Error('Invalid station time')
  return (h < 3 ? 24 + h : h) * 60 + m
}

// The schedule exposed at each station describes the leg to the next scheduled
// stop. Join by train and sequence, verifying continuity before publishing a day.
export function assemble(schedules) {
  if (schedules.length !== codes.length) throw new Error('Missing stations')
  const dates = schedules.map((s) => s.DateStr.match(/^\d{4}\/\d\d\/\d\d/)?.[0])
  if (!dates[0] || new Set(dates).size !== 1) throw new Error('Mixed operating dates')
  const date = dates[0].replaceAll('/', '-')
  if (!Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date)
    throw new Error('Invalid operating date')
  const groups = new Map()
  for (const [index, s] of schedules.entries()) {
    const legs = [...(s.NorthTimeTableXmlData ?? []), ...(s.SouthTimeTableXmlData ?? [])]
    if (!legs.length) throw new Error('Empty station schedule')
    for (const item of legs) {
      const id = String(item.TrainNumber)
      if (codes[index] !== item.DepartureStation || !/^\d{3,5}$/.test(id))
        throw new Error('Unexpected station record')
      if (!groups.has(id)) groups.set(id, [])
      groups.get(id).push(item)
    }
  }
  const services = []
  for (const [id, legs] of groups) {
    legs.sort((a, b) => a.Sequence - b.Sequence)
    const first = legs[0]
    if (!['0', '1'].includes(String(first.Direction))) throw new Error('Invalid direction')
    const sign = Number(first.Direction) === 1 ? 1 : -1
    const departure = minute(first.DepartureTime)
    const stops = [[codes.indexOf(first.DepartureStation), departure, departure]]
    for (const [i, leg] of legs.entries()) {
      const prev = stops.at(-1)
      const to = codes.indexOf(leg.DestinationStation)
      const dep = minute(leg.DepartureTime),
        arr = minute(leg.ArrivalTime)
      if (
        Number(leg.Sequence) !== i + 1 ||
        String(leg.Direction) !== String(first.Direction) ||
        leg.DepartureStation !== codes[prev[0]] ||
        to === -1 ||
        sign * (to - prev[0]) <= 0 ||
        dep < prev[1] ||
        arr <= dep
      )
        throw new Error('Inconsistent leg for ' + id)
      prev[2] = dep
      stops.push([to, arr, arr])
    }
    const last = stops.at(-1)
    if (last[0] !== codes.indexOf(first.TerminalStation) || last[1] !== minute(first.TerminalArrivalTime)) {
      throw new Error('Incomplete schedule for ' + id)
    }
    services.push({ id, stops })
  }
  services.sort((a, b) => a.stops[0][2] - b.stops[0][2] || a.id.localeCompare(b.id))
  return { date, services }
}

export async function timetable() {
  return assemble(await stationFeeds())
}
