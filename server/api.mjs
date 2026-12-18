import { network, crowds } from './feeds.mjs'
import { timetable } from './timetable.mjs'

// Coalesce requests across tabs. Only cache validated responses. Short backoff
// on errors protects the operator and lets clients fall back independently.
export function cached(load, seconds) {
  let expires = 0,
    value,
    pending
  return async function read() {
    if (Date.now() >= expires && !pending) {
      pending = Promise.resolve()
        .then(load)
        .then((data) => {
          value = data
          expires = Date.now() + seconds * 1000
        })
        .catch((error) => {
          console.warn('THSR feed unavailable:', error.message)
          value = undefined
          expires = Date.now() + 30000
        })
        .finally(() => {
          pending = undefined
        })
    }
    await pending
    return value
  }
}

const sources = new Map([
  ['/api/status', cached(network, 60)],
  ['/api/crowds', cached(crowds, 5 * 60)],
  ['/api/schedule', cached(timetable, 15 * 60)],
])

export async function api(req, res, next) {
  const read = sources.get(req.url?.split('?')[0])
  if (!read || req.method !== 'GET') return next()
  const data = await read()
  res.writeHead(data ? 200 : 503, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(JSON.stringify(data ?? { error: 'THSRC unavailable' }))
}
