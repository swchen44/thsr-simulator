import test from 'node:test'
import assert from 'node:assert/strict'
import { clockText, offlineSchedule, offlineServices } from '../src/rail.ts'
import { codes, parseStatus, parseCrowds } from '../server/feeds.mjs'
import { assemble } from '../server/timetable.mjs'
import { cached } from '../server/api.mjs'

// Reconstruct each station's next-leg view from the bundled day so the tests
// are deterministic, including overnight services and non-stop runs.
function stationFeeds() {
  const stations = codes.map(() => ({
    DateStr: offlineSchedule.date.replaceAll('-', '/') + ' (五)',
    NorthTimeTableXmlData: [],
    SouthTimeTableXmlData: [],
  }))
  for (const s of offlineServices)
    for (let i = 0; i < s.stops.length - 1; i++) {
      const a = s.stops[i],
        b = s.stops[i + 1]
      const board = stations[a.i]
      const legs = s.dir === 1 ? board.SouthTimeTableXmlData : board.NorthTimeTableXmlData
      legs.push({
        TrainNumber: s.id,
        Direction: s.dir === 1 ? '1' : '0',
        Sequence: String(i + 1),
        DepartureStation: codes[a.i],
        DestinationStation: codes[b.i],
        DepartureTime: clockText(a.dep),
        ArrivalTime: clockText(b.arr),
        TerminalStation: codes[s.to],
        TerminalArrivalTime: clockText(s.finish),
      })
    }
  return stations
}

test('twelve station views reassemble the same schedule regardless of station listing order', () => {
  const views = stationFeeds()
  for (const view of views) {
    view.NorthTimeTableXmlData.reverse()
    view.SouthTimeTableXmlData.reverse()
  }
  assert.deepEqual(assemble(views), offlineSchedule)
})

test('a partial, mixed-date or out-of-order source cannot replace the timetable', () => {
  const views = stationFeeds()
  assert.throws(() => assemble(views.slice(1)), /Missing/)
  const prev = views[2].DateStr
  views[2].DateStr = '2099/01/01'
  assert.throws(() => assemble(views), /dates/)
  views[2].DateStr = prev
  const item = views[0].SouthTimeTableXmlData[0]
  item.Sequence = '88'
  assert.throws(() => assemble(views), /Inconsistent/)
  item.Sequence = '1'
  item.TerminalArrivalTime = '09:59'
  assert.throws(() => assemble(views), /Incomplete/)
  item.ArrivalTime = '99:22'
  assert.throws(() => assemble(views), /Invalid station time/)
})

test('network state is read only from the operator status region', () => {
  const normal = parseStatus('<section class="trafficstatus-container"><span>全線正常營運</span></section>')
  assert.equal(normal.normal, true)
  assert.equal(normal.summary, '全線正常營運')
  const alert = parseStatus(
    '<div>全線正常營運</div><section id="status" class="notice trafficstatus-container changed">台中站 <strong>調整班次</strong><script>hidden</script></section>',
  )
  assert.equal(alert.normal, false)
  assert.equal(alert.summary, '台中站 調整班次')
  assert.throws(() => parseStatus('<html>Missing status</html>'), /Unreadable/)
})

test('crowd levels remain separated by station, hour and direction', () => {
  const event = { StationCode: 'TaiPei', RunDirect: 1, Hour: 7, BoundStatus: 5 }
  const result = parseCrowds({
    UpdateTime: '2026/12/18 06:50',
    Data: [
      event,
      { ...event, RunDirect: 0, BoundStatus: 2 },
      { ...event, Hour: 8, BoundStatus: 3 },
      { ...event, StationCode: 'unused' },
      { ...event, BoundStatus: 8 },
      { ...event, RunDirect: 2 },
    ],
  })
  assert.equal(result.at, Date.parse('2026-12-17T22:50:00Z'))
  assert.deepEqual(result.hours[7].slice(2, 5), [2, 5, 0])
  assert.equal(result.hours[8][3], 3)
  assert.throws(() => parseCrowds({ UpdateTime: 'n/a', Data: [event] }))
  assert.throws(() => parseCrowds({ UpdateTime: '2026/12/18 06:50', Data: [] }))
})

test('parallel requests share a single read and back off on failure', async (t) => {
  let n = 0
  const read = cached(async () => {
    n++
    return n
  }, 60)
  assert.deepEqual(await Promise.all([read(), read(), read()]), [1, 1, 1])
  assert.equal(await read(), 1)
  t.mock.method(console, 'warn', () => {})
  const unavailable = cached(() => {
    n++
    throw new Error('No connection')
  }, 60)
  assert.equal(await unavailable(), undefined)
  assert.equal(await unavailable(), undefined)
  assert.equal(n, 2)
})
