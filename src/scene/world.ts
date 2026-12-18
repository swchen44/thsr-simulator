import * as T from 'three'
import { clamp, end, mix, sectionAt, smooth, tunnels, type TrainState } from '../rail.ts'
import type { Simulator } from '../sim.ts'
import { Alignment } from './alignment.ts'
import { nearbyTrains, stationNear } from '../layout.ts'
import { carIndex, passengerPosition } from '../seating.ts'
import { chunkSize, rails } from './infrastructure.ts'
import { refreshDepartures } from './stations.ts'
import { landscape, mountains } from './landscape.ts'
import { Materials, releaseGeometry, V, type P } from './kit.ts'
import { Train, TrainModels } from './train.ts'
import { Cab } from './cab.ts'
import { Cabin } from './cabin.ts'
import { Finish } from './finish.ts'
import { skyState } from '../solar.ts'
import { Sky } from './sky.ts'
import { PaneMirror, interiorLayer } from './glass.ts'
import { coachDetailRange, initialQuality, pixelRatio, reducedGeometry, type Preset } from './quality.ts'

interface Tile {
  track: T.Group
  high: boolean
  scenery?: T.Group
}
const temp = new V()

export class World {
  sky: Sky
  renderer: T.WebGLRenderer
  scene = new T.Scene()
  camera = new T.PerspectiveCamera(52, 1, 0.055, 18500)
  bank = new Materials()
  models: TrainModels
  consist: Train
  cab: Cab
  cabin?: Cabin
  carriageLight = new T.PointLight(0xfff5d9, 0, 10, 1.65)
  traffic: Train[] = []
  alignment: Alignment
  sim: Simulator
  tiles = new Map<number, Tile>()
  ridge?: T.Mesh
  ridgeAt = -10000
  day: T.Texture
  sunset: T.Texture
  sun = new T.DirectionalLight(0xffefe1, 2.9)
  fill = new T.HemisphereLight(0xf3f7ff, 0xcac0ac, 1.95)
  headlight = new T.SpotLight(0xfff1d5, 0, 205, 0.49, 0.965, 1.44)
  fixtures = Array.from({ length: 4 }, () => new T.PointLight(0xfff1cc, 0, 26, 1.65))
  fog = new T.FogExp2(0xc9d6d8, 0.00019)
  observer: ResizeObserver
  container: HTMLElement
  reset = -1
  pan = { yaw: 0, pitch: 0, zoom: 1 }
  pointers = new Map<number, { x: number; y: number }>()
  clean: () => void
  elapsed = 0
  ready: (() => void) | null
  firstFrames = 0
  finish?: Finish
  quality: Preset = 'balanced'
  automatic: Preset
  slowFrames = 0
  software = false
  pausedAt = 0
  lastDraw = ''
  mirror?: T.CubeCamera
  pane?: PaneMirror
  mirrorAt = -10000
  mirrorLight = ''
  mirrorTime = -1000
  constructor(
    host: HTMLElement,
    sim: Simulator,
    alignment: Alignment,
    ready: () => void,
    context?: WebGL2RenderingContext,
    failed?: (error: unknown) => void,
  ) {
    this.container = host
    this.sim = sim
    this.alignment = alignment
    this.ready = ready
    this.renderer = new T.WebGLRenderer({
      canvas: context?.canvas as HTMLCanvasElement | undefined,
      context,
      antialias: true,
      powerPreference: 'high-performance',
      logarithmicDepthBuffer: true,
    })
    const gl = this.renderer.getContext()
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    this.software =
      !!ext && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
    this.automatic = initialQuality(this.software, sim.touch, sim.small)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFSoftShadowMap
    this.renderer.outputColorSpace = T.SRGBColorSpace
    this.renderer.toneMapping = T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1
    host.appendChild(this.renderer.domElement)
    this.observer = new ResizeObserver(this.resize)
    this.observer.observe(host)
    this.resize()
    const scene = this.scene,
      sun = this.sun
    scene.fog = this.fog
    scene.add(
      sun,
      sun.target,
      this.fill,
      this.headlight,
      this.headlight.target,
      ...this.fixtures,
      this.carriageLight,
    )
    sun.castShadow = true
    sun.shadow.mapSize.width = sun.shadow.mapSize.height = sim.touch || sim.small ? 1024 : 2048
    Object.assign(sun.shadow.camera, { left: -42, right: 42, bottom: -42, top: 42, near: 1, far: 245 })
    sun.shadow.bias = -0.00016
    sun.shadow.normalBias = 0.031
    this.day = this.bank.file('day.webp')
    this.sunset = this.bank.file('golden.webp')
    this.day.mapping = this.sunset.mapping = T.EquirectangularReflectionMapping
    this.sky = new Sky(this.day, this.sunset)
    this.scene.add(this.sky.mesh)
    this.models = new TrainModels(this.bank)
    this.consist = new Train(this.models, sim.selected)
    this.cab = new Cab(this.bank)
    this.scene.add(this.consist.root, this.cab.root)
    host.addEventListener('pointerdown', this.down)
    host.addEventListener('pointermove', this.move)
    host.addEventListener('pointerup', this.up)
    host.addEventListener('pointercancel', this.up)
    host.addEventListener('lostpointercapture', this.up)
    host.addEventListener('wheel', this.wheel, { passive: false })
    host.addEventListener('dblclick', this.recenter)
    document.addEventListener('visibilitychange', this.resetMeter)
    this.clean = sim.frame((delta, step) => {
      try {
        this.draw(delta, step)
      } catch (error) {
        this.clean()
        if (failed) failed(error)
        else throw error
      }
    })
  }
  private resetMeter = () => {
    this.sim.rendering.reset(this.quality)
  }
  resize = () => {
    const w = Math.max(1, this.container.clientWidth),
      h = Math.max(1, this.container.clientHeight)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.quality = this.sim.quality === 'auto' ? this.automatic : this.sim.quality
    this.renderer.shadowMap.enabled = this.quality !== 'low'
    this.renderer.setPixelRatio(
      pixelRatio(w, h, devicePixelRatio, this.quality, this.sim.touch, this.software),
    )
    this.renderer.setSize(w, h, false)
    if (this.quality === 'high' && this.renderer.extensions.has('EXT_color_buffer_float')) {
      if (!this.finish) {
        const { width, height } = this.renderer.domElement
        this.finish = new Finish(width, height)
      }
    } else {
      this.finish?.dispose()
      this.finish = undefined
      this.pane?.dispose()
      this.pane = undefined
      if (this.mirror) {
        for (const [name, strength] of [
          ['enamel', 1.05],
          ['front-glass', 1.38],
          ['window', 1.15],
        ] as const) {
          const surface = this.bank.items.get(name) as T.MeshStandardMaterial
          surface.envMap = null
          surface.envMapIntensity = strength
          surface.needsUpdate = true
        }
        this.mirror.renderTarget.dispose()
        this.mirror = undefined
        this.mirrorLight = ''
      }
    }
    this.lastDraw = ''
  }
  down = (e: PointerEvent) => {
    if (this.pointers.size >= 2) return
    this.container.setPointerCapture(e.pointerId)
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }
  up = (e: PointerEvent) => {
    this.pointers.delete(e.pointerId)
  }
  move = (e: PointerEvent) => {
    const old = this.pointers.get(e.pointerId)
    if (!old) return
    if (this.pointers.size === 2) {
      const other = [...this.pointers.values()].find((p) => p !== old)!
      const previous = Math.hypot(old.x - other.x, old.y - other.y)
      const current = Math.hypot(e.clientX - other.x, e.clientY - other.y)
      if (Math.min(previous, current) > 6)
        this.pan.zoom = clamp((this.pan.zoom * previous) / current, 0.59, 2.85)
    } else {
      this.pan.yaw -= (e.clientX - old.x) * 0.004
      this.pan.pitch = clamp(this.pan.pitch + (e.clientY - old.y) * 0.0036, -1.07, 1.25)
    }
    old.x = e.clientX
    old.y = e.clientY
  }
  wheel = (e: WheelEvent) => {
    e.preventDefault()
    this.pan.zoom = clamp(this.pan.zoom * Math.exp(e.deltaY * 0.00085), 0.59, 2.85)
  }
  recenter = () => {
    this.pan = { yaw: 0, pitch: 0, zoom: 1 }
  }
  private scenery(m: number, dir: number, portalDistance: number) {
    const { alignment: line, bank, scene, tiles } = this
    const near = Math.floor(m / chunkSize) * chunkSize
    if (Math.abs(near - this.ridgeAt) > 2500) {
      if (this.ridge) releaseGeometry(this.ridge)
      this.ridge = mountains(line, bank, near)
      this.ridgeAt = near
      scene.add(this.ridge)
    }
    const radius = this.quality === 'low' ? 6 : this.quality === 'balanced' ? 10 : 13
    for (const [start, tile] of tiles) {
      if (Math.abs(start - near) > chunkSize * (radius + 1)) {
        releaseGeometry(tile.track)
        if (tile.scenery) releaseGeometry(tile.scenery)
        tiles.delete(start)
      }
    }
    const then = performance.now()
    for (let j = 0; j <= radius * 2; j++) {
      const k = (j % 2 === 1 ? dir : -dir) * Math.ceil(j / 2)
      const start = near + chunkSize * k
      if (start < -400 || start > end + 300) continue
      let tile = tiles.get(start)
      const detail = Math.abs(k) < (this.quality === 'low' ? 2 : 3)
      if (!tile || (!tile.high && detail) || (tile.high && Math.abs(k) > 4)) {
        if (tile) releaseGeometry(tile.track)
        const track = rails(line, bank, start, detail)
        scene.add(track)
        tile = { track, high: detail, scenery: tile?.scenery }
        tiles.set(start, tile)
      }
      if (!tile.scenery) {
        tile.scenery = landscape(line, bank, start)
        scene.add(tile.scenery)
      }
      // Prioritize immediate surroundings, and spread distant tiles over frames.
      if (j >= 2 && performance.now() - then > 6) break
    }
    // At full tunnel fog, less than 0.1% of the original colour survives
    // beyond 510 m. Keep tiles loaded for a smooth exit and cull only drawing.
    const fogged = portalDistance >= 25
    if (this.ridge) this.ridge.visible = !fogged
    for (const [start, tile] of tiles) {
      const visible = !fogged || Math.abs(start + chunkSize / 2 - m) <= 600 + chunkSize / 2
      tile.track.visible = visible
      if (tile.scenery) tile.scenery.visible = visible && portalDistance < 600
    }
  }
  private environment(m: number, dir: number, anchor: P, tunnel: number) {
    const { scene, sun, fill, bank, sim, alignment } = this
    const station = stationNear(m)
    const covered = smooth((235 - station.d) / 40)
    const sky = skyState(sim.lighting, sim.date, sim.time, m)
    const { night, golden, direction } = sky
    const daylight = 1 - night
    scene.environment = golden > 0.47 ? this.sunset : this.day
    scene.environmentIntensity = (0.1 + 0.57 * daylight) * (1 - 0.92 * tunnel)
    const fogColor = new T.Color(0xc9dae4)
      .lerp(new T.Color(0xffd8ad), golden)
      .lerp(new T.Color(0x121d31), night)
    this.fog.color.copy(fogColor).lerp(new T.Color(0x181a20), tunnel)
    this.fog.density = mix(0.00084, 0.0052, tunnel)
    this.sky.update(scene, sky, this.fog.color, tunnel)
    sun.target.position.copy(anchor)
    sun.position.set(direction.x, Math.max(0.035, direction.y), direction.z).setLength(118).add(anchor)
    sun.intensity = (3.12 * daylight * smooth((direction.y + 0.013) / 0.12) + 0.1) * (1 - 0.99 * tunnel)
    sun.color.set(0xfff5e2).lerp(new T.Color(0xffaa5a), golden).lerp(new T.Color(0xb5ceff), night)
    const lightLevel = Math.max(night, tunnel)
    fill.intensity = mix(1.41 * daylight + 0.37, 0.54, tunnel) + covered * lightLevel * 1.36
    fill.color.set(0xe8f4ff).lerp(new T.Color(0x8ba4d5), night).lerp(new T.Color(0xe9e8e6), tunnel)
    this.headlight.intensity = lightLevel * (680 - 450 * covered)
    const front = sim.current.m + 154 * dir
    this.headlight.position.copy(alignment.track(front, sim.selected)).y += 2.23
    this.headlight.target.position.copy(alignment.track(front + dir * 34, sim.selected)).y += 0.12
    // Keep a small moving set of real light sources at the positions of the
    // nearest fixed lamps. Fade out at the edges before cycling a light.
    const offset = m + dir * (sim.camera === 'cab' ? 29 : 6)
    for (const [i, light] of this.fixtures.entries()) {
      const s = (Math.floor(offset / 20) + i - 1) * 20 + 1
      const fade = smooth((40 - Math.abs(s - offset)) / 12)
      const { width, d, split, info } = stationNear(s)
      const platform = smooth((232 - d) / 33)
      const side = (s - 1) % 40 === 0 ? -dir : dir
      light.color.set(0xffe8bb).lerp(new T.Color(0xf0f6ff), platform)
      const track = alignment.track(s, sim.selected)
      const ix = alignment.frame(s)
      const lateral = split ? side * 2.55 : (width - 1) * side
      const platformSide = (info.kind === 'stacked' ? dir : -dir) * 2.85
      light.position.copy(ix.at(lateral, 2.63)).lerp(
        track
          .clone()
          .addScaledVector(new V(ix.rightX, 0, ix.rightZ), platformSide)
          .add(new V(0, 4.89, 0)),
        platform,
      )
      if (split && platform === 0) light.position.setY(track.y + 2.63)
      light.intensity = fade * (tunnel * 27 + platform * (lightLevel * 33 + 9))
    }
    const led = bank.items.get('edge-lights') as T.MeshStandardMaterial
    if (led)
      led.emissiveIntensity =
        station.d < 700 && sim.current.v > 0.05 ? 1.3 + 1.25 * Math.sin(this.elapsed * 9) : 0.04
    const lamp = bank.items.get('window') as T.MeshStandardMaterial
    lamp.emissiveIntensity = 0.15 + lightLevel * 7
    for (const name of ['facade', 'tile-wall']) {
      const blocks = bank.items.get(name) as T.MeshStandardMaterial
      if (blocks) blocks.emissiveIntensity = night * 1.65
    }
    this.renderer.toneMappingExposure = 1.04 + 0.17 * night * (1 - tunnel) + 0.11 * tunnel
    return lightLevel
  }
  private passing(state: TrainState) {
    const nearby = nearbyTrains(state, this.sim.active, this.sim.time)
    for (let i = 0; i < 2; i++) {
      const other = nearby[i]
      let train = this.traffic[i]
      if (!other) {
        if (train) train.root.visible = false
        continue
      }
      if (!train || train.dir !== other.service.dir) {
        if (train) releaseGeometry(train.root)
        this.traffic[i] = train = new Train(this.models, other.service)
        this.scene.add(train.root)
      }
      train.root.visible = true
      train.update(this.alignment, other)
    }
  }
  private reflect(m: number, at: P, inside: boolean) {
    if (!this.finish) return
    const stamp = performance.now()
    const key = this.sim.lighting + inside + Math.floor(this.sim.time / 300)
    const distance = Math.abs(this.mirrorAt - m)
    if (this.mirrorLight === key && (distance < 14 || stamp - this.mirrorTime < 130)) return
    if (!this.mirror) {
      const cube = new T.WebGLCubeRenderTarget(128, { type: T.HalfFloatType })
      this.mirror = new T.CubeCamera(0.3, 390, cube)
      for (const [name, strength] of [
        ['enamel', 0.68],
        ['front-glass', 1.05],
        ['window', 1.04],
      ] as const) {
        const surface = this.bank.items.get(name) as T.MeshStandardMaterial
        surface.envMap = cube.texture
        surface.envMapIntensity = strength
        surface.needsUpdate = true
      }
    }
    // Record the nearby sky, structures and tree line at windscreen height.
    // Skip the train surfaces that sample this very cube during the main pass.
    this.mirror.position.copy(at)
    const passing = this.traffic.filter((train) => train.root.visible)
    this.consist.root.visible = false
    for (const train of passing) train.root.visible = false
    const shadow = this.renderer.shadowMap
    const auto = shadow.autoUpdate
    shadow.autoUpdate = false
    try {
      this.mirror.update(this.renderer, this.scene)
    } finally {
      shadow.autoUpdate = auto
      this.consist.root.visible = true
      for (const train of passing) train.root.visible = true
    }
    this.mirrorLight = key
    this.mirrorAt = m
    this.mirrorTime = stamp
  }
  draw = (delta: number, step: number) => {
    const { sim, camera, alignment, scene } = this
    if (!this.ready && sim.quality === 'auto' && this.automatic !== 'low' && !sim.paused && delta > 0) {
      this.slowFrames = clamp(this.slowFrames + (delta > 0.047 ? 1 : -0.32), 0, 60)
      if (this.slowFrames > (sim.touch ? 24 : 52)) {
        this.automatic = this.automatic === 'high' ? 'balanced' : 'low'
        this.slowFrames = 0
      }
    }
    if (this.quality !== (sim.quality === 'auto' ? this.automatic : sim.quality)) this.resize()
    const drawId = [
      sim.selected.id,
      sim.viewReset,
      sim.camera,
      sim.lighting,
      sim.zh,
      sim.seat.car,
      sim.seat.row,
      sim.seat.letter,
      sim.time,
      sim.driver?.m,
      sim.driver?.notch,
      sim.driver?.opening,
      this.pan.yaw,
      this.pan.pitch,
      this.pan.zoom,
    ].join('/')
    if (!sim.paused || this.lastDraw !== drawId) this.pausedAt = 0
    else if (!this.ready && ++this.pausedAt > 40 && this.pausedAt % 120 !== 0) return
    this.lastDraw = drawId
    // Keep warning lights and cab vibration at a natural frequency even at 60×.
    if (step > 0) this.elapsed += delta
    const state = sim.current
    const { service } = state,
      dir = service.dir
    if (sim.viewReset !== this.reset) {
      this.reset = sim.viewReset
      this.recenter()
    }
    const sideView = sim.camera === 'trackside'
    const exterior = sim.camera === 'exterior' || sideView
    const onboard = sim.camera === 'window' || sim.camera === 'cabin'
    const seat = passengerPosition(sim.seat, dir, sim.camera === 'window')
    const car = onboard ? carIndex(sim.seat.car, dir) : 0
    const m = sideView ? sim.observerAt(state) : state.m + (onboard ? seat.offset : 138.5) * dir
    const sect = sectionAt(m)
    const underground = sect[2] === 'tunnel'
    const portalDistance = underground ? Math.min(m - sect[0], sect[1] - m) : 0
    const tunnel = smooth(portalDistance / 25)
    const station = stationNear(m)
    this.scenery(m, dir, portalDistance)
    if (station.d < 1200) refreshDepartures(this.bank, station.i, sim.time, sim.schedule)
    if (this.consist.dir !== dir) {
      releaseGeometry(this.consist.root)
      this.consist = new Train(this.models, service)
      scene.add(this.consist.root)
    }
    this.consist.update(alignment, state)
    this.consist.root.visible = exterior
    this.cab.root.visible = sim.camera === 'cab'
    this.passing(state)
    const base = this.consist.cars[car]
    const { yaw, pitch, zoom } = this.pan
    const pos = base.position
    const vib = clamp(state.v / 70, 0, 1)
    const shake = Math.sin(this.elapsed * 7) * 0.004 * vib
    // The trailing nose model is built facing back. The passenger compartment
    // and its occupants still face the direction of travel.
    const rotation =
      car === 11
        ? base.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(new V(0, 1, 0), Math.PI))
        : base.quaternion
    const point = (x: number, y: number, z: number) => new V(x, y, z).applyQuaternion(rotation).add(pos)
    if (this.cabin) this.cabin.root.visible = onboard
    this.carriageLight.intensity = 0
    if (onboard) {
      let cabin = this.cabin
      const reduced = reducedGeometry(this.quality, sim.touch)
      if (!cabin || cabin.plan.car !== sim.seat.car || cabin.plan.dir !== dir || cabin.reduced !== reduced) {
        if (cabin) releaseGeometry(cabin.root)
        cabin = this.cabin = new Cabin(this.bank, sim.seat.car, dir, reduced)
        cabin.root.traverse((obj) => obj.layers.enable(interiorLayer))
        scene.add(cabin.root)
      }
      cabin.root.position.copy(point(0, 0, cabin.plan.center))
      cabin.root.quaternion.copy(rotation)
      cabin.update(sim, state)
      this.carriageLight.position.copy(point(0, 3.24, seat.z - 2.2))
      this.carriageLight.intensity = 2.15
    }
    if (sideView) {
      const platform = station.d < 204
      const frame = alignment.frame(m)
      const deck = station.split && dir < 0 ? station.lower : 0
      const lateral = platform
        ? station.info.kind === 'stacked'
          ? station.stop - 3.62
          : station.stop + 4.34
        : underground
          ? station.split
            ? station.mouth + 2.22
            : station.width - 1.02
          : station.width + 6.47
      const height = platform ? 2.84 : underground ? 1.92 : 5.05
      camera.position.copy(frame.at(-dir * lateral, height + deck))
      const offset = clamp((m - state.m) * dir, -144, 144)
      const view = alignment.track(state.m + offset * dir, service)
      view.y += platform ? 2.07 : 1.85
      camera.lookAt(view)
      camera.rotateY(yaw)
      camera.rotateX(pitch)
      const gap = Math.max(0, Math.abs(m - state.m) - 152)
      const boarding =
        platform && sim.mode === 'ride' && sim.byDoor && service.stops.some((s) => s.i === station.i)
          ? smooth((28 - stationNear(state.m).d) / 23)
          : 0
      camera.rotateX(-0.148 * boarding)
      const fov = platform ? 60 + 15 * boarding : underground ? 64 : 48
      camera.fov = clamp(
        (mix(fov, 18, smooth(gap / 130)) + clamp(1.35 - camera.aspect, 0, 1) * 20) * zoom,
        15,
        99,
      )
    } else if (exterior) {
      // Move gradually inside the portal clearance envelope before reaching
      // a tunnel or an island platform, then swing back out over the viaduct.
      let gap = station.d - 265
      for (const [a, b] of tunnels) gap = Math.min(gap, Math.max(a - m, m - b) - 55)
      const tight = 1 - smooth(gap / 115)
      const angle = mix(-0.52, 0.29, tight) + yaw
      const elevation = clamp(0.158 + pitch, 0.025, 1.27)
      const rad = mix(19, 16.7, tight) * zoom
      const lateral = rad * Math.cos(elevation) * Math.sin(angle)
      const back = rad * Math.cos(elevation) * Math.cos(angle)
      const lift = rad * Math.sin(elevation)
      const target = point(0, 1.77, -7.15)
      const narrow = station.split ? smooth((station.d - 253) / 56) : 0
      const left = mix(-2.7, -1.84, narrow),
        right = mix(5.26, 2.13, narrow)
      const dx = mix(lateral, clamp(lateral, left, right), tight)
      const minHeight = 3.93 * smooth((6.6 - back) / 4.5) * smooth((2.24 - Math.abs(dx)) / 0.44)
      camera.position.copy(
        point(dx, Math.max(minHeight, 1.77 + mix(lift, Math.min(lift, 3.7), tight)), -7.15 - back),
      )
      camera.lookAt(target)
      camera.fov = 35 + 4 * tight + clamp(1.45 - camera.aspect, 0, 1) * 27
    } else {
      const cab = sim.camera === 'cab',
        windowSeat = sim.camera === 'window'
      camera.position.copy(
        cab ? point(0.1, 2.535 + shake, -6.25) : point(seat.x, (windowSeat ? 2.43 : 2.65) + shake, seat.z),
      )
      if (cab) {
        this.cab.root.position.copy(point(0.1, 2.535, -6.25))
        this.cab.root.quaternion.copy(base.quaternion)
        this.cab.update(sim, state)
      }
      camera.quaternion.copy(rotation)
      camera.rotateY(yaw + (cab ? 0 : seat.angle))
      camera.rotateX(pitch - (cab ? 0.135 : windowSeat ? 0.04 : 0.089))
      camera.fov = clamp((cab ? 62 : windowSeat ? 54 : 67) * zoom, 32, 99)
    }
    camera.updateProjectionMatrix()
    const detailRange = coachDetailRange(this.quality, sim.touch, camera.fov)
    if (exterior) this.consist.detail(camera.position, detailRange)
    for (const train of this.traffic) if (train.root.visible) train.detail(camera.position, detailRange)
    const darkness = this.environment(m, dir, temp.copy(sideView ? camera.position : pos), tunnel)
    if (this.finish && sim.camera === 'window' && this.cabin) {
      this.pane ??= new PaneMirror(this.bank, this.scene)
      this.pane.render(this.renderer, scene, camera, this.cabin.root, seat.x, darkness)
    } else this.pane?.hide()
    if (exterior && this.day.image && this.firstFrames >= 2)
      this.reflect(sideView ? state.m : m, point(0, 3.07, -8.1), underground)
    if (this.finish) this.finish.render(this.renderer, scene, camera, onboard ? 0.92 : 0.82)
    else this.renderer.render(scene, camera)
    if (this.ready || sim.paused || document.hidden) sim.rendering.reset(this.quality)
    else sim.rendering.record(performance.now(), this.quality)
    if (this.ready && this.firstFrames++ > 2 && (this.day.image || this.firstFrames > 120)) {
      this.ready()
      this.ready = null
    }
  }
  dispose() {
    document.removeEventListener('visibilitychange', this.resetMeter)
    this.sim.rendering.reset()
    this.clean()
    this.observer.disconnect()
    const host = this.container
    host.removeEventListener('pointerdown', this.down)
    host.removeEventListener('pointermove', this.move)
    host.removeEventListener('pointerup', this.up)
    host.removeEventListener('pointercancel', this.up)
    host.removeEventListener('lostpointercapture', this.up)
    host.removeEventListener('wheel', this.wheel)
    host.removeEventListener('dblclick', this.recenter)
    releaseGeometry(this.scene)
    this.sky.dispose()
    this.pane?.dispose()
    this.bank.dispose()
    this.sun.shadow.dispose()
    this.mirror?.renderTarget.dispose()
    this.finish?.dispose()
    this.renderer.dispose()
    this.renderer.domElement.remove()
    if (!this.renderer.getContext().isContextLost()) this.renderer.forceContextLoss()
  }
}
