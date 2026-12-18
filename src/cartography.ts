export type Place = [number, number, number, string, string]
export type Line = {
  kind: number
  size: number
  coords: Float32Array
  x: number
  y: number
  right: number
  bottom: number
}
export type Atlas = Map<number, Line[]>

// Each feature is indexed by the 32 by 32 Mercator-unit cells it crosses.
// Local coordinates are delta coded to retain sub-metre geometry in 16 bits.
export function decodeAtlas(buffer: ArrayBuffer, close: boolean): Atlas {
  const data = close ? new Int16Array(buffer) : new Uint16Array(buffer)
  const cells: Atlas = new Map()
  const scale = close ? 256 : 16
  for (let i = 0; i < data.length;) {
    const kind = data[i++],
      size = close ? data[i++] : 0,
      n = data[i++]
    if (kind < 1 || kind > 7 || n < 2 || i + n * 2 + (close ? 2 : 0) > data.length)
      throw new Error('Invalid map record')
    const coords = new Float32Array(n * 2)
    let u = close ? data[i++] * 256 : 0,
      v = close ? data[i++] * 256 : 0
    let x = Infinity,
      y = Infinity,
      right = -Infinity,
      bottom = -Infinity
    for (let j = 0; j < n; j++) {
      u = (close ? u : 0) + data[i++]
      v = (close ? v : 0) + data[i++]
      const a = (coords[j * 2] = u / scale),
        b = (coords[j * 2 + 1] = v / scale)
      x = Math.min(x, a)
      y = Math.min(y, b)
      right = Math.max(right, a)
      bottom = Math.max(bottom, b)
    }
    const line = { kind, size, coords, x, y, right, bottom }
    for (let a = Math.floor(x / 32); a <= right / 32; a++)
      for (let b = Math.floor(y / 32); b <= bottom / 32; b++) {
        const cell = a * 256 + b
        const list = cells.get(cell)
        if (list) list.push(line)
        else cells.set(cell, [line])
      }
  }
  return cells
}

export function visible(atlas: Atlas, x: number, y: number, right: number, bottom: number) {
  const result = new Set<Line>()
  for (let a = Math.floor(x / 32); a <= right / 32; a++)
    for (let b = Math.floor(y / 32); b <= bottom / 32; b++) {
      const list = atlas.get(a * 256 + b)
      if (list)
        for (const f of list) {
          if (f.right >= x && f.bottom >= y && f.x <= right && f.y <= bottom) result.add(f)
        }
    }
  return result
}
