// Real-time, sample-rate independent synthesis for a two-channel railway soundscape.
// The same renderer is used by the worklet and by the offline signal tests.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const TAU = Math.PI * 2
const wave = Float32Array.from({ length: 16384 }, (_, i) => Math.sin((TAU * i) / 16384))
const sin = (cycles) => wave[Math.floor(cycles * 16384) & 16383]
const envelope = (t, attack, hold, release) =>
  t < 0 ? 0 : Math.min(1, t / attack) * clamp(1 - (t - hold) / release)
const decay = (t, tau) => (t >= 0 && t < tau * 8 ? Math.exp(-t / tau) : 0)

class Resonance {
  constructor(hz, q, sr) {
    const w = (TAU * hz) / sr,
      a = Math.sin(w) / (2 * q)
    this.b = a / (1 + a)
    this.a1 = (2 * Math.cos(w)) / (1 + a)
    this.a2 = (a - 1) / (a + 1)
    this.x1 = this.x2 = this.y1 = this.y2 = 0
  }
  sample(x) {
    const y = this.b * (x - this.x2) + this.a1 * this.y1 + this.a2 * this.y2
    this.x2 = this.x1
    this.x1 = x
    this.y2 = this.y1
    this.y1 = y
    return y
  }
}

export class RailSound {
  constructor(sampleRate) {
    this.sr = sampleRate
    this.dt = 1 / sampleRate
    this.seed = 7141819
    this.motor = this.drive = this.high = this.wheel = this.roll = this.flutter = 0
    this.position =
      this.time =
      this.velocity =
      this.force =
      this.gain =
      this.tunnel =
      this.outdoor =
      this.pan =
      this.passing =
        0
    this.motion = { v: 0, a: 0, gain: 0, tunnel: 0, outdoor: 0, pan: 0 }
    this.joint = this.door = this.stop = this.brake = this.horn = this.bell = 20
    this.shut = false
    this.axle = 0
    this.cutL = this.cutR = this.tail = 0
    this.L = new Float32Array(Math.round(0.127 * sampleRate))
    this.R = new Float32Array(Math.round(0.181 * sampleRate))
    this.l = this.r = 0
    this.fan = new Resonance(174, 0.83, sampleRate)
    this.body = new Resonance(63, 1.04, sampleRate)
    this.rumble = new Resonance(132, 1.1, sampleRate)
    this.rail = new Resonance(725, 1.6, sampleRate)
    this.wind = new Resonance(353, 0.79, sampleRate)
    this.vent = new Resonance(2400, 0.78, sampleRate)
    this.metal = new Resonance(1460, 4.8, sampleRate)
    this.hiss = new Resonance(4260, 0.72, sampleRate)
    this.knock = new Resonance(316, 3.1, sampleRate)
    this.thud = new Resonance(93, 2.8, sampleRate)
    this.glide = 1 - Math.exp(-this.dt * 16)
    this.fade = 1 - Math.exp(-this.dt * 24)
    this.ambience = 1
    this.duck = 1 - Math.exp(-this.dt * 15)
    this.release = 1 - Math.exp(-this.dt * 4)
  }
  noise() {
    let x = this.seed | 0
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    this.seed = x
    return x / 2147483648
  }
  set(data) {
    if (data.reset) {
      this.velocity = data.v
      this.force = data.a
      this.gain = 0
      this.tunnel = data.tunnel
      this.passing = 0
      this.L.fill(0)
      this.R.fill(0)
      this.cutL = this.cutR = 0
      this.joint = this.door = this.stop = this.brake = this.horn = this.bell = 20
    }
    if (data.event === 'horn') this.horn = 0
    if (data.event === 'close' || data.event === 'open') {
      this.shut = data.event === 'close'
      this.door = 0
      if (this.shut) this.bell = 0
    }
    if (data.event === 'brake') this.brake = 0
    if (data.event === 'stop') this.stop = 0
    if (data.gain !== undefined) this.motion = data
  }
  // Mechanical door rail, two-note warning, air valve and heavy end stops.
  doorSound(noise, air) {
    const t = this.door,
      dt = this.dt
    this.door += dt
    this.bell += dt
    let signal = 0
    if (this.bell < 2.25) {
      for (let k = 0; k < 2; k++) {
        const b = this.bell - k * 0.27
        const f = k === 0 ? 987.77 : 739.99
        if (b >= 0)
          signal +=
            0.127 *
            envelope(b, 0.012, 0.18, 1.2) *
            decay(b, 0.44) *
            (sin(b * f) + 0.25 * sin(b * f * 2.008) + 0.088 * sin(b * f * 3.98))
      }
    }
    if (t < 4.5) {
      const u = t - (this.shut ? 1.8 : 0.03)
      const pressure = envelope(u, 0.035, 0.18, 0.6) + envelope(u - 1.75, 0.025, 0.15, 0.4) * 0.64
      const move = envelope(u, 0.25, 1.74, 0.32)
      signal +=
        air * pressure * 0.32 +
        move * (this.vent.sample(noise) * 0.16 + 0.021 * sin(234 * u + 2.4 * sin(0.93 * u)))
      const latch = decay(u - 0.012, 0.053) + decay(u - 2.01, 0.044) + decay(u - 2.155, 0.063)
      const lock = decay(u - 2.02, 0.075) + 0.64 * decay(u - 2.155, 0.06)
      const metal = this.knock.sample(noise)
      const body = this.thud.sample(noise)
      signal += latch * (metal * 2.1 + 0.21 * sin(346 * u)) + lock * (body * 3.7 + 0.18 * sin(89 * u))
    }
    return signal
  }
  render(left, right) {
    const dt = this.dt,
      input = this.motion
    const target = input.announcing ? 0.28 : 1
    const ramp = input.announcing ? this.duck : this.release
    const quiet = input.gain === 0 && this.gain < 0.00001
    if (quiet) {
      left.fill(0)
      right.fill(0)
      return
    }
    for (let i = 0; i < left.length; i++) {
      const n = this.noise(),
        n2 = this.noise(),
        t = (this.time += dt)
      const v = (this.velocity += (input.v - this.velocity) * this.glide)
      const acc = (this.force += (input.a - this.force) * this.glide)
      const vol = (this.gain += (input.gain - this.gain) * this.fade)
      const bed = (this.ambience += (target - this.ambience) * ramp)
      const tunnel = (this.tunnel += (input.tunnel - this.tunnel) * this.glide * 0.27)
      const exterior = (this.outdoor += (input.outdoor - this.outdoor) * this.glide * 0.3)
      const pan = (this.pan += (input.pan - this.pan) * this.glide * 0.3)
      const passing = (this.passing += ((input.passing || 0) - this.passing) * this.glide)
      const speed = clamp(v / 83.333),
        moving = clamp(v / 2.5),
        rolling = Math.sqrt(speed)
      const power = clamp(acc * 2.34),
        braking = clamp(-acc * 1.65)
      const vent = this.fan.sample(n2),
        sub = this.body.sample(n),
        low = this.rumble.sample(n2)
      const steel = this.rail.sample(n),
        wind = this.wind.sample(n),
        high = this.hiss.sample(n2)
      const noise = this.metal.sample(n)
      // Traction inverter carrier, rotor and gear mesh. Harmonic transitions
      // follow wheel speed, independent of the time acceleration setting.
      this.wheel += (v / 2.7) * dt
      this.motor += (24 + v * 3.04 + 2.7 * power) * dt
      this.drive += (54 + v * 7.46) * dt
      const carrier = 520 + Math.min(7, Math.floor(v / 4.1)) * 84 + v * 3.86
      this.high += carrier * dt
      const tone =
        sin(this.motor) + sin(this.motor * 2 + 0.05 * sin(this.wheel)) * 0.42 + 0.23 * sin(this.motor * 4.01)
      const pwm = sin(this.high + 0.36 * sin(this.drive)) + 0.38 * sin(this.high + 0.32 * this.drive)
      const gearbox = sin(this.drive + 0.03 * sin(this.wheel)) + 0.22 * sin(this.drive * 2.013)
      const load = (0.08 + 0.9 * power + 0.48 * braking) * (1 - 0.6 * speed) * moving
      const motors = load * (tone * 0.056 + gearbox * 0.026 + pwm * 0.017) + 0.007 * rolling * gearbox
      const air = 0.058 * vent + 0.004 * sin(60 * t) + 0.0024 * sin(120.5 * t)
      const rush = speed * speed * (wind * 0.55 + high * 0.081) * (1 + exterior * 1.35)
      const running =
        (sub * 1.08 + low * 0.53 + steel * 0.21 + noise * 0.091) * rolling * (0.96 + 0.064 * sin(this.wheel))
      // Wheelsets on a 25 m carriage, with a quieter second impact as the
      // following axle passes an expansion joint on the guideway.
      this.position += v * dt
      const phase = this.position % 25
      const axle = phase < 2.5 ? 0 : phase < 7.5 ? 1 : phase < 10 ? 2 : 3
      if (axle !== this.axle) {
        this.axle = axle
        this.joint = 0
      }
      this.joint += dt
      const bump = decay(this.joint, 0.026) * (0.65 + 0.35 * sin(this.position / 93))
      const joint = (low * 1.24 + steel * 0.53 + sin(this.joint * 91) * 0.052) * bump * clamp(v / 9)
      // Regenerative effort gives way to pneumatic friction at low speed.
      this.flutter += (951 + 5.9 * v + 7 * sin(t * 1.87) + 0.8 * sin(t * 19.63)) * dt
      const squeal =
        (0.016 * sin(this.flutter) + 0.008 * sin(this.flutter * 1.922) + 0.13 * noise) *
        (0.7 + 0.3 * sin(this.wheel * 1.9))
      const brake = braking * moving * (squeal * clamp(1 - v / 34) + high * 0.038)
      this.stop += dt
      this.brake += dt
      const pressure =
        envelope(this.brake, 0.09, 0.24, 0.81) * 0.121 + envelope(this.stop, 0.016, 0.19, 0.72) * 0.27
      const hiss = pressure * (high + 1.21 * steel)
      const doors = this.doorSound(n, high)
      this.horn += dt
      let horn = 0
      if (this.horn < 1.43) {
        const u = this.horn,
          e = envelope(u, 0.066, 0.91, 0.47)
        horn =
          e *
          (0.098 * sin(u * 311) +
            0.094 * sin(u * 370) +
            0.041 * sin(u * 622.4) +
            0.024 * sin(u * 930.7) +
            0.032 * steel)
      }
      const passingTrain =
        passing *
        (wind * 1.15 + sub * 1.58 + high * 0.146 + steel * 0.33) *
        (0.94 + 0.12 * sin(this.wheel * 0.47))
      // Let speech sit above the running noise without masking the horn or doors.
      const mid =
        (air + motors + running + joint + brake + rush + passingTrain) * (1 + 0.32 * tunnel) * bed +
        hiss +
        horn
      const side =
        ((0.009 + rolling * 0.025 + speed * exterior * 0.044) * (n2 * 0.46 - n * 0.48) -
          passingTrain * 0.29) *
        bed
      const echo = 0.17 + tunnel * 0.43
      const l = mid + side + doors * (1 + pan) + this.R[this.r] * echo
      const r = mid - side + doors * (1 - pan) + this.L[this.l] * echo
      this.L[this.l] = l
      this.R[this.r] = r
      this.l = (this.l + 1) % this.L.length
      this.r = (this.r + 1) % this.R.length
      const filter = 0.25 + 0.49 * exterior + 0.04 * tunnel
      this.cutL += filter * (l - this.cutL)
      this.cutR += filter * (r - this.cutR)
      left[i] = Math.tanh(this.cutL * vol * 1.65)
      right[i] = Math.tanh(this.cutR * vol * 1.65)
    }
  }
}
