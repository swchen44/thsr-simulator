import test from 'node:test'
import assert from 'node:assert/strict'
import { Driver } from '../src/driving.ts'
import { offlineServices, stateAt } from '../src/rail.ts'
import { Alignment } from '../src/scene/alignment.ts'
import { SceneError, sceneAdvice, sceneFile, sceneReport } from '../src/scene/problems.ts'

const sim = {
  selected: offlineServices.find((s) => s.id === '1563'),
  date: '2026-12-18',
  mode: 'drive',
  camera: 'cab',
  time: 22 * 3600 + 50 * 60 + 16,
  rate: 1,
  quality: 'auto',
  rendering: { preset: 'balanced' },
}
const zh = (_, text) => text
const en = (text) => text

test('an unexpected render exception captures the driving situation without suggesting GPU changes', () => {
  const driver = new Driver(stateAt(sim.selected, sim.time - 30))
  driver.m = driver.next.m + 47.3
  driver.assisted = false
  const report = sceneReport(
    new TypeError("Cannot read properties of undefined (reading 'root')"),
    'render',
    {
      ...sim,
      driver,
    },
  )
  const advice = sceneAdvice(report, zh, false)
  assert.equal(report.kind, 'engine')
  assert.match(report.text, /1563 \/ 22:50:16 \/ drive \/ cab \/ 1x/)
  assert.match(report.text, /Miaoli \/ -47\.3 m \/ manual/)
  assert.match(report.text, /auto \/ balanced/)
  assert.match(report.message, /root/)
  assert.equal(advice.gpu, false)
  assert.equal(advice.reload, false)
  assert.match(advice.steps.join(' '), /重試 3D/)
  assert.doesNotMatch(advice.steps.join(' '), /圖形加速|記憶體|省電/)
})

test('WebGL startup, interruption, shader and allocation errors give distinct recovery hints', () => {
  const blocked = sceneReport(new SceneError('webgl', 'Graphics disabled'), 'webgl', sim)
  assert.match(blocked.text, /Graphics disabled/)
  assert.match(sceneAdvice(blocked, zh, false).steps.join(' '), /圖形加速/)
  assert.match(sceneAdvice(blocked, en, true).steps.join(' '), /Safari/)
  assert.doesNotMatch(sceneAdvice(blocked, zh, true).steps.join(' '), /驅動程式/)
  const titles = new Set()
  for (const error of [
    new SceneError('lost', 'webglcontextlost'),
    new Error('Shader link failed'),
    new RangeError('Array buffer allocation failed'),
  ]) {
    const advice = sceneAdvice(sceneReport(error, 'render', sim), zh, true)
    assert.equal(advice.gpu, true)
    assert.equal(advice.reload, false)
    titles.add(advice.title)
  }
  assert.equal(titles.size, 3)
})

test('module errors retain the asset name but omit paths, query strings and stack traces', () => {
  const url = 'https://example.invalid/private/world-4a21.js?token=secret'
  const error = new TypeError('Failed to fetch dynamically imported module: ' + url + '\n at local function')
  const report = sceneReport(error, 'module', sim)
  assert.match(report.text, /world-4a21.js/)
  assert.doesNotMatch(report.text, /example|private|token|secret|local function/)
  assert.equal(sceneAdvice(report, en, false).reload, true)
  const local = sceneReport(new Error('Invalid file C:\\Users\\someone\\source.ts'), 'init', sim)
  assert.doesNotMatch(local.text, /someone/)
})

test('station diagnostics retain HTTP status and location even when no train is selected', async (t) => {
  const visit = { i: 5, spot: 2, light: 'night' }
  let status = 503
  t.mock.method(globalThis, 'fetch', async () => new Response('error', { status }))
  for (status of [503, 404]) {
    await assert.rejects(
      sceneFile('./terrain/districts/miaoli.json', (r) => r.json()),
      (error) => {
        const report = sceneReport(error, 'station', { ...sim, selected: undefined, visit })
        assert.equal(report.status, status)
        assert.equal(report.file, 'terrain/districts/miaoli.json')
        assert.match(report.text, /station \/ Miaoli \/ 2 \/ night/)
        assert.match(report.text, new RegExp('HTTP ' + status))
        const advice = sceneAdvice(report, en, false)
        assert.match(advice.title, status === 404 ? /missing.*404/ : /Server.*503/)
        assert.equal(advice.gpu, false)
        assert.equal(advice.reload, status === 404)
        return true
      },
    )
  }
})

test('offline detection is restricted to network failures without an HTTP response', (t) => {
  t.mock.getter(globalThis, 'navigator', () => ({ onLine: false }))
  const offline = sceneReport(
    new SceneError('download', 'Failed to fetch', 'terrain/use.bin'),
    'terrain',
    sim,
  )
  assert.equal(offline.offline, true)
  assert.match(sceneAdvice(offline, zh, false).steps.join(' '), /網路連線/)
  assert.equal(sceneAdvice(offline, zh, false).reload, false)
  assert.equal(sceneReport(new SceneError('download', 'HTTP 404', 'x', 404), 'terrain', sim).offline, false)
  assert.equal(sceneReport(new Error('getContext failed'), 'webgl', sim).offline, false)
})

test('HTML responses and a truncated terrain binary are reported with the broken filename', async (t) => {
  t.mock.method(globalThis, 'fetch', async (path) =>
    path.endsWith('.bin')
      ? new Response(new Uint8Array(path.includes('height') ? 867 * 1200 : 12))
      : new Response('<html/>', { headers: { 'content-type': 'text/html' } }),
  )
  await assert.rejects(Alignment.load(true), { kind: 'invalid', file: 'terrain/centre.bin' })
  await assert.rejects(
    sceneFile('./fallback.json', (r) => r.json()),
    { kind: 'invalid', file: 'fallback.json' },
  )
})

test('the download deadline aborts the request, while leaving a scene cancels it silently', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const fetch = t.mock.method(
    globalThis,
    'fetch',
    (_, { signal }) =>
      new Promise((_, reject) => signal.addEventListener('abort', () => reject(signal.reason))),
  )
  const read = (r) => r.arrayBuffer()
  const load = sceneFile('./terrain/height.bin', read)
  t.mock.timers.tick(25001)
  await assert.rejects(load, { kind: 'timeout', file: 'terrain/height.bin' })
  const task = new AbortController()
  const abandoned = sceneFile('./terrain/use.bin', read, task.signal)
  task.abort()
  await assert.rejects(abandoned, { name: 'AbortError' })
  await assert.rejects(sceneFile('./terrain/use.bin', read, task.signal), { name: 'AbortError' })
  assert.equal(fetch.mock.callCount(), 2)
})
