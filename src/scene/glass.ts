import * as T from 'three'
import { clamp, smooth } from '../rail.ts'
import type { Materials } from './kit.ts'

export const interiorLayer = 1
const paneOffset = 1.682
export function windowGlass(bank: Materials) {
  const key = 'cabin-glass'
  if (!bank.items.has(key)) {
    bank.items.set(
      key,
      new T.ShaderMaterial({
        name: 'PassengerWindow',
        side: T.DoubleSide,
        transparent: true,
        depthWrite: false,
        uniforms: { mirror: { value: null }, strength: { value: 0 } },
        vertexShader: `
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec3 clip;
        void main(){
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          clip=gl_Position.xyw;
          #include <logdepthbuf_vertex>
        }`,
        fragmentShader: `
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying vec3 clip;
        uniform sampler2D mirror;
        uniform float strength;
        void main(){
          #include <logdepthbuf_fragment>
          vec2 uv=.5+vec2(-.5,.5)*clip.xy/clip.z;
          vec3 glass=vec3(.031,.049,.068);
          vec3 interior=texture2D(mirror,uv).rgb;
          // A weaker secondary image simulates the second pane.
          interior=mix(interior,texture2D(mirror,uv+vec2(.005,.002)).rgb,.17);
          float alpha=.055+strength;
          gl_FragColor=vec4((glass*.055+interior*strength)/alpha,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      }),
    )
  }
  return bank.items.get(key) as T.ShaderMaterial
}

// A virtual eye on the opposite side of the selected window looks back into
// the actual carriage. Only the interior and its light sources are on layer 1.
export class PaneMirror {
  camera = new T.PerspectiveCamera(54, 1, 0.1, 31)
  target = new T.WebGLRenderTarget(576, 360, { depthBuffer: true, samples: 2 })
  glass: T.ShaderMaterial
  direction = new T.Vector3()
  normal = new T.Vector3()
  constructor(bank: Materials, scene: T.Scene) {
    this.glass = windowGlass(bank)
    this.camera.layers.set(interiorLayer)
    scene.traverse((node) => {
      if (node instanceof T.Light) node.layers.enable(interiorLayer)
    })
  }
  render(
    renderer: T.WebGLRenderer,
    scene: T.Scene,
    eye: T.PerspectiveCamera,
    cabin: T.Group,
    x: number,
    darkness: number,
  ) {
    const side = Math.sign(x)
    const n = this.normal.set(side, 0, 0).applyQuaternion(cabin.quaternion)
    const forward = eye.getWorldDirection(this.direction)
    const alignment = n.dot(forward)
    const u = this.glass.uniforms
    if (!side || alignment < 0.14) {
      u.strength.value = 0
      return
    }
    const v = this.camera
    const gap = paneOffset - Math.abs(x)
    v.fov = eye.fov
    v.aspect = eye.aspect
    v.near = clamp(gap - 0.021, 0.05, 2)
    v.position.copy(eye.position).addScaledVector(n, 2 * gap)
    v.up.set(0, 1, 0).applyQuaternion(eye.quaternion).reflect(n)
    v.lookAt(forward.reflect(n).add(v.position))
    v.updateProjectionMatrix()
    const width = Math.round(clamp(eye.aspect * 360, 196, 768))
    if (this.target.width !== width) this.target.setSize(width, 360)
    const original = renderer.getRenderTarget()
    const shadow = renderer.shadowMap.autoUpdate
    // Hide the glass during its own render to avoid framebuffer feedback.
    this.glass.visible = false
    renderer.shadowMap.autoUpdate = false
    try {
      renderer.setRenderTarget(this.target)
      renderer.render(scene, v)
    } finally {
      renderer.setRenderTarget(original)
      this.glass.visible = true
      renderer.shadowMap.autoUpdate = shadow
    }
    u.mirror.value = this.target.texture
    u.strength.value = (0.044 + 0.154 * darkness) * smooth((alignment - 0.14) / 0.58)
  }
  hide() {
    this.glass.uniforms.strength.value = 0
  }
  dispose() {
    this.hide()
    this.glass.uniforms.mirror.value = null
    this.target.dispose()
  }
}
