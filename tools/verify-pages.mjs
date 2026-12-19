import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Verify a static deployment against the exact build it was made from.
// Skip the .nojekyll marker, which GitHub need not serve over HTTP.
const dir = fileURLToPath(new URL('../dist-pages/', import.meta.url))
const base = new URL(process.argv[2] || 'http://127.0.0.1:4183/')
if (!base.pathname.endsWith('/')) base.pathname += '/'
const pending = []
async function list(path = '') {
  for (const entry of await readdir(join(dir, path), { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const file = path + entry.name
    if (entry.isDirectory()) await list(file + '/')
    else if (entry.isFile()) pending.push(file)
  }
}
await list()
if (!pending.includes('index.html')) throw new Error('Run npm run build:pages first')

const mime = {
  '.css': /text\/css/,
  '.html': /text\/html/,
  '.js': /(?:application|text)\/javascript/,
  '.mp3': /audio\/(?:mpeg|mp3)/,
}
const errors = []
let verified = 0
async function check() {
  while (pending.length) {
    const file = pending.pop()
    const url = new URL(file === 'index.html' ? './' : file, base)
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) })
      if (!response.ok) throw new Error('HTTP ' + response.status)
      const type = response.headers.get('Content-Type') ?? ''
      if (mime[file.slice(file.lastIndexOf('.'))]?.test(type) === false)
        throw new Error('unexpected content type ' + type)
      const expected = await readFile(join(dir, file))
      if (!expected.equals(Buffer.from(await response.arrayBuffer()))) throw new Error('content differs')
      verified++
    } catch (error) {
      errors.push(file + ' — ' + error.message)
    }
  }
}
await Promise.all(Array.from({ length: 4 }, check))
console.log(verified, 'matching files at', base.href)
if (errors.length) {
  console.error(errors.sort().join('\n'))
  process.exitCode = 1
}
