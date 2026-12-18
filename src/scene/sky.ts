import * as T from 'three'
import type { skyState } from '../solar.ts'

// Blend both panoramas before tone mapping. Draw at the far plane, without
// parallax when the train moves or the reflection cube changes its origin.
export class Sky {
  uniforms = {
    noon: { value: null as T.Texture | null },
    evening: { value: null as T.Texture | null },
    sun: { value: new T.Vector3() },
    twilight: { value: 0 },
    dark: { value: 0 },
    horizon: { value: new T.Color() },
    exposure: { value: 1 },
    rotation: { value: 0 },
  }
  mesh: T.Mesh<T.BoxGeometry, T.ShaderMaterial>
  constructor(day: T.Texture, sunset: T.Texture) {
    this.uniforms.noon.value = day
    this.uniforms.evening.value = sunset
    const material = new T.ShaderMaterial({
      uniforms: this.uniforms,
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 ray;
        void main(){
          ray=position;
          vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
          gl_Position=p.xyww;
        }
      `,
      fragmentShader: `
        varying vec3 ray;
        uniform sampler2D noon,evening;
        uniform vec3 sun,horizon;
        uniform float twilight,dark,exposure,rotation;
        void main(){
          vec3 d=normalize(ray);
          vec2 uv=vec2((atan(d.z,d.x)+rotation)*.159154943+.5,asin(clamp(d.y,-1.,1.))*.318309886+.5);
          // atan wraps at the back of the panorama. Choose the short UV
          // derivative to avoid a line of blurred mip samples on that seam.
          vec2 dx=dFdx(uv),dy=dFdy(uv);
          dx.x-=floor(dx.x+.5);
          dy.x-=floor(dy.x+.5);
          vec3 rgb=mix(textureGrad(noon,uv,dx,dy).rgb,textureGrad(evening,uv,dx,dy).rgb,twilight);
          float facing=max(dot(sun,d),0.);
          float glow=.54*pow(facing,140.)+.23*pow(facing,19.)+4.*smoothstep(.999965,.999995,facing);
          rgb+=mix(vec3(1.,.98,.88),vec3(1.,.56,.22),twilight)*glow*(1.-dark);
          vec3 nightSky=vec3(.0017,.0041,.0128)+rgb*vec3(.009,.014,.023);
          rgb=mix(rgb*1.34,nightSky,dark);
          rgb=mix(horizon,rgb,smoothstep(-.019,.068,d.y));
          gl_FragColor=vec4(rgb*exposure,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    })
    this.mesh = new T.Mesh(new T.BoxGeometry(2, 2, 2), material)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 10000
  }
  update(scene: T.Scene, state: ReturnType<typeof skyState>, fog: T.Color, tunnel: number) {
    const { night, golden, direction } = state
    const { x, y, z } = direction
    const u = this.uniforms
    u.sun.value.set(x, y, z).normalize()
    u.twilight.value = golden
    u.dark.value = night
    u.exposure.value = 1 - 0.78 * tunnel
    u.horizon.value.copy(fog)
    // The bright part of both panoramas is near longitude +34 degrees.
    u.rotation.value = 0.59 - Math.atan2(z, x)
    scene.environmentRotation.y = u.rotation.value
  }
  dispose() {
    this.mesh.material.dispose()
  }
}
