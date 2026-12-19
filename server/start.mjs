import { createServer } from 'node:http'
import { createReadStream, existsSync, stat } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { extname, resolve, sep } from 'node:path'
import { api } from './api.mjs'

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4173)
const root = fileURLToPath(new URL('../dist/', import.meta.url))
if (!existsSync(root + 'index.html')) throw new Error('Run npm run build before starting the simulator')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
  '.glb': 'model/gltf-binary',
  '.woff2': 'font/woff2',
  '.ogg': 'audio/ogg',
  '.mp3': 'audio/mpeg',
}
createServer((req, res) =>
  api(req, res, () => {
    const url = req.url.split('?')[0]
    const path = resolve(root, '.' + (url === '/' ? '/index.html' : url))
    if (!path.startsWith(resolve(root) + sep) || !['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(403).end()
      return
    }
    stat(path, (err, s) => {
      if (err || !s.isFile()) return res.writeHead(404).end()
      res.writeHead(200, {
        'Content-Type': types[extname(path)] || 'application/octet-stream',
        'Content-Length': s.size,
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      })
      if (req.method === 'HEAD') return res.end()
      createReadStream(path)
        .on('error', () => res.destroy())
        .pipe(res)
    })
  }),
).listen(port, host, () => console.log('THSR Simulator running at http://' + host + ':' + port + '/'))
