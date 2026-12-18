import type { Direction } from './rail.ts'

export type Letter = 'A' | 'B' | 'C' | 'D' | 'E'
export interface Seat {
  car: number
  row: number
  letter: Letter
}
export const letters: Letter[] = ['A', 'B', 'C', 'D', 'E']
export const cars = Array.from({ length: 12 }, (_, i) => i + 1)

// Each entry gives the first and last row on the west side (A..C), then
// the east side (D,E), and the number of window bays. Rows start in the south.
// Source: THSR Seat Map & Amenities, including the two partial end cars.
const layout = [
  [1, 13, 2, 13, 13],
  [1, 20, 2, 19, 20],
  [2, 18, 2, 18, 19],
  [1, 20, 2, 19, 20],
  [2, 17, 2, 17, 18],
  [2, 17, 1, 17, 17],
  [1, 11, 1, 12, 17],
  [1, 20, 2, 19, 20],
  [2, 18, 2, 18, 19],
  [1, 20, 2, 19, 20],
  [2, 18, 2, 18, 19],
  [1, 14, 1, 13, 14],
] as const
export const isSpace = (car: number, row: number) => car === 7 && (row === 13 || row === 14)
export function isSeat(car: number, row: number, letter: Letter) {
  if (!layout[car - 1] || !Number.isInteger(row) || !letters.includes(letter)) return false
  if (isSpace(car, row)) return letter === 'A' || letter === 'E'
  if (car === 6 && letter === 'B') return false
  const [a, b, d, e] = layout[car - 1]
  return letter <= 'C' ? row >= a && row <= b : row >= d && row <= e
}
export const seatRows = (car: number) =>
  Array.from({ length: layout[car - 1][4] }, (_, i) => i + 1).filter((row) =>
    letters.some((l) => isSeat(car, row, l)),
  )
export function nearestSeat(car: number, row: number, letter: Letter): Seat {
  if (letter === 'B' && car === 6) letter = 'C'
  const rows = seatRows(car).filter((n) => isSeat(car, n, letter))
  return { car, row: rows.reduce((a, b) => (Math.abs(a - row) <= Math.abs(b - row) ? a : b)), letter }
}

export const carIndex = (car: number, dir: Direction) => (dir > 0 ? car - 1 : 12 - car)
export const carCenter = (index: number) => (index === 0 ? 138.5 : index === 11 ? -138.5 : 137.5 - index * 25)
export const doorPositions = (lead: boolean) => (lead ? [8.86, 25.68] : [1.32, 23.68])
export function platformDoor(car: number, dir: Direction, entrance: 0 | 1 = 0) {
  const index = carIndex(car, dir)
  const end = index === 0 || index === 11
  return carCenter(index) + (index === 11 ? -1 : 1) * ((end ? 13.5 : 12.5) - doorPositions(end)[entrance])
}
export const seatSide = (letter: Letter, dir: Direction) => (letter <= 'C' ? dir : -dir)
export function seatX(car: number, letter: Letter, dir: Direction) {
  const xs =
    car === 6
      ? { A: 1.22, B: 0, C: 0.589, D: -0.589, E: -1.22 }
      : { A: 1.309, B: 0.799, C: 0.289, D: -0.78, E: -1.29 }
  return xs[letter] * dir
}
export function cabinPlan(car: number, dir: Direction) {
  const windows = layout[car - 1][4]
  const pitch = car === 6 ? 1.16 : 1.04
  const [doorA, doorB] = doorPositions(true)
  const offset = (doorA + doorB) / 2 - 13.5
  const center = dir * (car === 1 ? offset : car === 12 ? -offset : 0)
  const half = (windows * pitch) / 2 + 0.31
  // The end shells are measured from the tip of each nose, while the
  // passenger camera measures from the centre of the car facing forward.
  const firstWindow = (car === 1 || car === 12 ? 13.5 : 12.5) + Math.abs(center) - ((windows - 1) * pitch) / 2
  const bay = (i: number) => dir * (i - (windows + 1) / 2) * pitch
  const rowZ = (i: number) => bay(isSpace(car, i) ? (i === 13 ? 14 : 16) : i)
  return { car, dir, windows, pitch, center, firstWindow, half, bay, rowZ, business: car === 6 }
}
export type CabinPlan = ReturnType<typeof cabinPlan>

export function passengerPosition(seat: Seat, dir: Direction, windowView: boolean) {
  const { car, row, letter } = seat
  const { center, half, rowZ } = cabinPlan(car, dir)
  const z = center + (windowView ? rowZ(row) - 0.067 : half * 0.52)
  const side = seatSide(letter, dir)
  const atWindow = letter === 'A' || letter === 'E'
  const x = windowView
    ? seatX(car, letter, dir) * (isSpace(car, row) ? 0.78 : 0.975)
    : car === 6
      ? 0
      : -0.247 * dir
  const angle = windowView ? -side * (atWindow ? 1.635 : letter === 'B' ? 0.66 : 0.17) : 0
  return { x, z, angle, offset: carCenter(carIndex(car, dir)) - z }
}
