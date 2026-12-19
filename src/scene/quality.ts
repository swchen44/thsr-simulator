export type Preset = 'high' | 'balanced' | 'low'
export type Quality = 'auto' | 'eco' | Preset

export function resolveQuality(choice: Quality, automatic: Preset): Preset {
  return choice === 'auto' ? automatic : choice === 'eco' ? 'low' : choice
}

export function contextOptions(choice: Quality): WebGLContextAttributes {
  return { antialias: choice !== 'eco', powerPreference: choice === 'eco' ? 'low-power' : 'high-performance' }
}

// Throttle only WebGL work. Input, sound and the simulation clock continue
// to advance on browser ticks. Drop any backlog after a long frame.
export class DrawBudget {
  private next = 0

  due(now: number, choice: Quality) {
    if (choice !== 'eco') {
      this.next = 0
      return true
    }
    if (now + 0.5 < this.next) return false
    const step = 1000 / 30
    this.next = (!this.next || now - this.next > step ? now : this.next) + step
    return true
  }
}

export function initialQuality(software: boolean, touch: boolean, compact: boolean): Preset {
  if (software) return 'low'
  return touch || compact ? 'balanced' : 'high'
}

export function reducedGeometry(quality: Preset, touch: boolean) {
  return quality === 'low' || (touch && quality === 'balanced')
}

// Narrow fields of view keep detailed cars farther down the platform.
export function coachDetailRange(quality: Preset, touch: boolean, fov: number) {
  if (!reducedGeometry(quality, touch)) return Infinity
  const distance = (quality === 'low' ? 14 : 20) / Math.tan((fov * Math.PI) / 360)
  return Math.max(38, distance)
}

// Limit just the WebGL drawing buffer. Text, controls and the map stay at CSS resolution.
export function pixelRatio(
  width: number,
  height: number,
  density: number,
  quality: Preset,
  touch: boolean,
  software: boolean,
) {
  if (quality === 'high') return Math.min(density, 1.65, Math.sqrt(3_100_000 / (width * height)))
  const low = quality === 'low'
  const balancedPixels = touch ? 1_200_000 : 1_750_000
  const performancePixels = software ? 340_000 : touch ? 560_000 : 900_000
  const pixels = low ? performancePixels : balancedPixels
  const limit = touch ? (low ? 1 : 1.35) : 1.65
  return Math.min(density, limit, Math.sqrt(pixels / (width * height)))
}

// Count completed render calls against wall time, independent of the simulated
// clock, its 0.25 s step limit and the selected playback rate.
export class FrameMeter {
  preset?: Preset
  fps?: number
  private since?: number
  private frames = 0

  reset(preset?: Preset) {
    this.preset = preset
    this.fps = undefined
    this.since = undefined
    this.frames = 0
  }

  record(now: number, preset: Preset) {
    if (this.preset !== preset) this.reset(preset)
    if (this.since === undefined) {
      this.since = now
      return
    }
    this.frames++
    const elapsed = now - this.since
    if (elapsed < 1500) return
    this.fps = Math.round((this.frames * 1000) / elapsed)
    this.since = now
    this.frames = 0
  }
}
