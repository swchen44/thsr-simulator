import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import test from 'node:test'
import { setImmediate as settle } from 'node:timers/promises'
import {
  announcementLines,
  announcementMode,
  approach,
  connectAnnouncements,
  playlist,
} from '../src/announcements.ts'
import { offlineServices, stateAt, stations } from '../src/rail.ts'
import { Simulator } from '../src/sim.ts'

const local = offlineServices.find((s) => s.stops.length === 12 && s.dir === 1)
const stationAt = (s, i, seconds = 110) => stateAt(s, s.stops[i].arr - seconds)

test('every scheduled approach names the actual stop, including express and short services', async () => {
  const files = new Set(['chime.mp3'])
  const seen = new Set()
  const terminals = new Set()
  for (const s of offlineServices) {
    for (let i = 1; i < s.stops.length; i++) {
      const next = s.stops[i]
      const p = stationAt(s, i)
      const t = next.arr - 110
      const station = stations[next.i]
      const lines = announcementLines(p, 'both')
      const terminal = i === s.stops.length - 1
      assert.equal(lines[0].text, '下一站，' + station.zh + '。')
      assert.equal(lines[2].text, 'Our next stop is ' + station.en + '.')
      assert.equal(lines[1].text.includes('終點站'), terminal)
      assert.equal(lines[3].text.includes('final stop'), terminal)
      assert.deepEqual(
        lines.map((v) => v.language),
        ['zh', 'zh', 'en', 'en'],
      )
      assert.ok(approach(p, t, false, 1).due)
      assert.ok(approach(p, t, true, 1).due)
      assert.equal(approach(stateAt(s, next.arr), next.arr, false, 1), undefined)
      seen.add(station.zh)
      if (terminal) terminals.add(station.zh)
      for (const v of lines) files.add(v.file)
    }
  }
  assert.equal(seen.size, stations.length)
  assert.ok(terminals.has('台中') && terminals.has('台北'))
  const root = new URL('../public/audio/pa/', import.meta.url)
  assert.deepEqual(new Set(await readdir(root)), files)
  for (const file of files) {
    const bytes = await readFile(new URL(file, root))
    assert.ok(bytes.length > 5000 && bytes.length < 80000, file)
    assert.equal(bytes.toString('ascii', 0, 3), 'ID3', file)
  }
})

test('early and late drivers use actual movement and signed distance, with no station or overrun calls', () => {
  for (const dir of [1, -1]) {
    const s = offlineServices.find((train) => train.dir === dir && train.stops.length === 12)
    const p = stationAt(s, 3)
    assert.equal(approach(p, p.next.arr + 600, true, 1).due, true)
    assert.equal(approach(p, p.next.arr - 600, true, 1).due, true)
    assert.equal(approach(p, p.next.arr - 600, false, 1).due, false)
    assert.equal(approach({ ...p, v: 1 }, p.next.arr - 2, true, 1).due, false)
    assert.equal(approach({ ...p, v: 0 }, p.next.arr - 2, true, 1), undefined)
    assert.equal(approach({ ...p, m: p.next.m + dir * 100 }, p.next.arr, true, 1), undefined)
  }
})

test('fast forward fits complete names before transfers, never stretches speech', () => {
  const p = stationAt(local, 4)
  const voices = announcementLines(p, 'both').map((v) => ({ ...v, audio: { duration: v.name ? 1.8 : 4 } }))
  const plan = (seconds) => playlist(voices, { duration: 1.4 }, seconds).map((s) => s.caption?.file)
  assert.deepEqual(plan(20), [
    undefined,
    'hsinchu-zh.mp3',
    'liujia-zh.mp3',
    'hsinchu-en.mp3',
    'liujia-en.mp3',
  ])
  assert.deepEqual(plan(7), [undefined, 'hsinchu-zh.mp3', 'hsinchu-en.mp3'])
  assert.deepEqual(plan(4), [undefined, 'hsinchu-zh.mp3'])
  assert.deepEqual(plan(1.5), [])
  assert.deepEqual(announcementLines(p, 'off'), [])
  assert.deepEqual(
    announcementLines(p, 'en').map((v) => v.file),
    ['hsinchu-en.mp3', 'liujia-en.mp3'],
  )
  assert.equal(announcementMode('corrupt'), 'both')
  const fast = stationAt(local, 4, 200)
  assert.equal(approach(fast, fast.next.arr - 200, false, 60).due, true)
  assert.equal(approach(fast, fast.next.arr - 200, false, 1).due, false)
})

function setup(t, respond) {
  const baseURI = 'https://example.org/thsr-simulator/'
  const saved = new Map()
  const requests = []
  let player
  t.after(() => player?.disconnect())
  const globals = {
    window: Object.assign(new EventTarget(), { setTimeout }),
    document: Object.assign(new EventTarget(), { baseURI, hidden: false }),
    localStorage: { getItem: (key) => saved.get(key), setItem: (key, value) => saved.set(key, value) },
    matchMedia: () => ({ matches: false }),
  }
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original)
      else delete globalThis[key]
    })
  }
  t.mock.method(globalThis, 'fetch', async (url, { signal }) => {
    const file = url.href.replace(baseURI + 'audio/pa/', '')
    requests.push({ file, signal })
    return respond ? respond(file) : new Response(file)
  })
  const sim = new Simulator(true)
  sim.open(local, true)
  sim.setMode('ride')
  sim.jump(4, true)
  sim.togglePause()
  const nodes = []
  const context = {
    state: 'running',
    currentTime: 0,
    destination: {},
    async decodeAudioData(data) {
      return { duration: 2, file: new TextDecoder().decode(data) }
    },
    createGain() {
      return {
        gain: {
          value: 0,
          setTargetAtTime(v) {
            this.value = v
          },
        },
        connect() {},
        disconnect() {},
      }
    },
    createBufferSource() {
      const node = {
        connect(gain) {
          this.gain = gain
        },
        start(time, offset) {
          nodes.push({ time, offset, node: this, file: this.buffer.file })
        },
        stop() {
          this.stopped = true
        },
        disconnect() {},
      }
      return node
    },
  }
  player = connectAnnouncements(sim, context)
  function advance(t) {
    context.currentTime += t
    sim.emit()
  }
  return { sim, requests, nodes, player, advance }
}

test('pause resumes the same phrase, camera and driving changes preserve the leg, seeking replays it', async (t) => {
  const { sim, requests, nodes, player, advance } = setup(t)
  assert.equal(requests.length, 0)
  sim.togglePause()
  await settle()
  assert.deepEqual(
    nodes.map((n) => n.file),
    ['chime.mp3', 'hsinchu-zh.mp3', 'liujia-zh.mp3', 'hsinchu-en.mp3', 'liujia-en.mp3'],
  )
  assert.equal(player.audible, true)
  advance(2.7)
  assert.equal(sim.caption.text, '下一站，新竹。')
  sim.setVolume(0.3)
  assert.equal(nodes[0].node.gain.gain.value, 0.3)
  sim.togglePause()
  assert.ok(nodes.every((n) => n.node.stopped))
  assert.equal(player.audible, false)
  assert.equal(sim.caption, undefined)
  advance(600)
  sim.togglePause()
  assert.equal(nodes[5].file, 'hsinchu-zh.mp3')
  assert.ok(Math.abs(nodes[5].offset - 0.63) < 0.001)
  advance(12)
  sim.view('cab')
  sim.setMode('drive')
  sim.setMode('ride')
  await settle()
  assert.equal(player.audible, false)
  assert.equal(nodes.length, 9)
  sim.jump(4, true)
  await settle()
  assert.equal(nodes[9].file, 'chime.mp3')
  sim.setSound(false)
  assert.ok(nodes.every((n) => n.node.stopped))
  sim.setSound(true)
  await settle()
  assert.equal(nodes.length, 14)
})

test('mute, hidden document, changing stops and station tours invalidate pending or active speech', async (t) => {
  const delayed = Promise.withResolvers()
  const { sim, requests, nodes, player } = setup(t, (file) =>
    file === 'hsinchu-zh.mp3' ? delayed.promise : new Response(file),
  )
  sim.togglePause()
  await settle()
  sim.jump(5, true)
  await settle()
  assert.equal(requests[0].signal.aborted, true)
  assert.equal(nodes[1].file, 'miaoli-zh.mp3')
  delayed.resolve(new Response('hsinchu-zh.mp3'))
  await settle()
  assert.equal(nodes.length, 5)
  sim.explore(5)
  assert.equal(player.audible, false)
  sim.leaveStation()
  sim.jump(6, true)
  await settle()
  assert.equal(player.audible, true)
  document.hidden = true
  document.dispatchEvent(new Event('visibilitychange'))
  assert.equal(player.audible, false)
  document.hidden = false
  sim.jump(7, true)
  await settle()
  sim.setMode('map')
  assert.equal(player.audible, false)
  assert.ok(nodes.every((n) => n.node.stopped))
})

test('a settings preview is independent of a paused ride and language survives reload', async (t) => {
  const { sim, nodes, requests, player } = setup(t)
  sim.show('settings')
  sim.setAnnouncements('off')
  sim.previewAnnouncement()
  assert.equal(requests.length, 0)
  sim.setAnnouncements('en')
  sim.previewAnnouncement()
  await settle()
  assert.equal(new Simulator(true).announcements, 'en')
  assert.equal(player.audible, true)
  assert.deepEqual(
    nodes.map((n) => n.file),
    ['chime.mp3', 'hsinchu-en.mp3', 'liujia-en.mp3'],
  )
  sim.show(null)
  assert.ok(sim.paused && !sim.previewing && !player.audible)
  sim.togglePause()
  await settle()
  assert.equal(nodes.length, 6)
  sim.setAnnouncements('off')
  assert.ok(sim.sound && !player.audible)
})

test('speeding up while speaking cancels the queued phrases that would arrive too late', async (t) => {
  const { sim, nodes, advance, player } = setup(t)
  sim.togglePause()
  await settle()
  advance(2.7)
  sim.setRate(30)
  assert.ok(nodes.slice(0, 5).every((n) => n.node.stopped))
  assert.deepEqual(
    nodes.slice(5).map((n) => n.file),
    ['hsinchu-zh.mp3'],
  )
  advance(2)
  assert.ok(!player.audible && !sim.caption)
  sim.jump(4, true)
  await settle()
  sim.setRate(60)
  assert.ok(!player.audible && !sim.caption)
})

test('a missing audio file falls back to timed captions and leaves train sounds enabled', async (t) => {
  const { sim, nodes, advance } = setup(t, () => new Response(null, { status: 404 }))
  sim.togglePause()
  await settle()
  advance(0.5)
  assert.equal(nodes.length, 0)
  assert.equal(sim.caption.text, '下一站，新竹。')
  assert.ok(sim.sound)
  advance(20)
  assert.equal(sim.caption, undefined)
})
