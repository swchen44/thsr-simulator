import { clamp, geoAt, smooth } from './rail.ts'
import type { Light } from './sim.ts'

const rad = Math.PI / 180

// NOAA fractional-year approximation. The railway uses x east, y up and
// z south. Service times after 24:00 naturally continue into tomorrow.
// https://gml.noaa.gov/grad/solcalc/solareqns.PDF
export function sunDirection(date: string, seconds: number, lat: number, lon: number) {
  const year = Number(date.slice(0, 4))
  const start = Date.UTC(year, 0, 1)
  const fraction = (Date.parse(date) - start + (seconds - 43200) * 1000) / (Date.UTC(year + 1, 0, 1) - start)
  const a = 2 * Math.PI * fraction
  const { cos, sin } = Math
  const minutes =
    229.18 *
    (0.000075 + 0.001868 * cos(a) - 0.032077 * sin(a) - 0.014615 * cos(2 * a) - 0.040849 * sin(2 * a))
  const dec =
    0.006918 -
    0.399912 * cos(a) +
    0.070257 * sin(a) -
    0.006758 * cos(2 * a) +
    0.000907 * sin(2 * a) -
    0.002697 * cos(3 * a) +
    0.00148 * sin(3 * a)
  const hourAngle = (seconds / 240 + minutes / 4 + lon - 120 - 180) * rad
  const phi = lat * rad
  const meridian = cos(dec) * cos(hourAngle)
  return {
    x: -cos(dec) * sin(hourAngle),
    y: sin(phi) * sin(dec) + cos(phi) * meridian,
    z: sin(phi) * meridian - cos(phi) * sin(dec),
  }
}

export function skyState(lighting: Light, date: string, seconds: number, m: number) {
  if (lighting !== 'auto') {
    const golden = Number(lighting === 'sunset')
    const direction = golden ? { x: -0.95, y: 0.216, z: 0.221 } : { x: 0.605, y: 0.745, z: 0.283 }
    return { direction, golden, night: Number(lighting === 'night') }
  }
  const { lat, lon } = geoAt(m)
  const direction = sunDirection(date, seconds, lat, lon)
  const altitude = Math.asin(clamp(direction.y, -1, 1)) / rad
  const night = 1 - smooth((altitude + 8.2) / 12.2)
  const golden = (1 - smooth((altitude - 2) / 18)) * smooth((altitude + 10) / 9)
  return { direction, golden, night }
}
