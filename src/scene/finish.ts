import * as T from 'three'
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js'

// The route is rendered with logarithmic depth, from buttons 35 cm away to
// distant ridges. Decode that depth before measuring contact shadows in metres.
const vertexShader = `
varying vec2 screen;
void main(){
  screen=uv;
  gl_Position=vec4(position.xy,0.,1.);
}
`
const fragmentShader = `
uniform sampler2D colorMap;
uniform highp sampler2D depthMap;
uniform vec2 texel;
uniform vec2 field;
uniform float logFar;
uniform float strength;
varying vec2 screen;

vec3 positionAt(vec2 p){
  float d=textureLod(depthMap,p,0.).r;
  float z=exp2(d*logFar)-1.;
  return vec3((2.*p-1.)*field*z,-z);
}
vec3 tangentAt(vec2 p,vec3 center,vec2 offset){
  vec3 a=positionAt(p+offset)-center;
  vec3 b=center-positionAt(p-offset);
  return abs(a.z)<abs(b.z)?a:b;
}
float ambientShade(vec2 p,vec3 point){
  float z=-point.z;
  if(z>155.)return 1.;
  vec3 dx=tangentAt(p,point,vec2(texel.x,0.));
  vec3 dy=tangentAt(p,point,vec2(0.,texel.y));
  vec3 n=normalize(cross(dx,dy)+vec3(0.,0.,1e-12));
  float radius=clamp(.195+z*.13,.15,2.45);
  float span=min(47.,radius/(texel.y*2.*field.y*z));
  float occ=0.;
  // A rotated spiral in view space spans the narrow creases at armrests
  // and the larger contact patches between the rolling stock and track.
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float phi=noise*1.0472;
  vec2 direction=vec2(cos(phi),sin(phi));
  mat2 rotation=mat2(-.737369,.67549,-.67549,-.737369);
  for(int k=0;k<16;k++){
    float u=(float(k)+.5)/16.;
    vec2 q=p+texel*direction*(1.5+u*u*span);
    vec3 delta=positionAt(q)-point;
    float len=length(delta);
    float projected=max(0.,dot(n,delta)/max(.0001,len)-.078);
    occ+=projected*(1.-smoothstep(.08*radius,radius,len));
    direction=rotation*direction;
  }
  return 1.-strength*min(.68,occ*.131)*(1.-smoothstep(80.,155.,z));
}
void main(){
  vec3 center=positionAt(screen);
  vec3 rgb=texture2D(colorMap,screen).rgb;
  rgb*=ambientShade(screen,center);
  // Gentle veiling glare around bright lamps and highlights, in linear light.
  vec3 shine=vec3(0.);
  vec2 dir=vec2(.707107,.707107);
  mat2 rot=mat2(.707107,.707107,-.707107,.707107);
  for(int k=0;k<8;k++){
    vec3 a=textureLod(colorMap,screen+texel*dir*3.1,0.).rgb;
    vec3 b=textureLod(colorMap,screen+texel*dir*8.3,0.).rgb;
    shine+=clamp(a-.84,0.,2.2)+.45*clamp(b-.84,0.,2.2);
    dir=rot*dir;
  }
  rgb+=shine*.0075;
  vec2 v=screen-.5;
  rgb*=1.-.38*dot(v,v);
  gl_FragColor=vec4(max(rgb,vec3(0.)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export class Finish {
  target: T.WebGLRenderTarget
  effect: T.ShaderMaterial
  quad: FullScreenQuad
  constructor(width: number, height: number) {
    this.target = new T.WebGLRenderTarget(width, height, {
      type: T.HalfFloatType,
      samples: 4,
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      depthTexture: new T.DepthTexture(width, height, T.UnsignedIntType),
    })
    this.effect = new T.ShaderMaterial({
      name: 'RailwayContactShading',
      vertexShader,
      fragmentShader,
      uniforms: {
        texel: { value: new T.Vector2(1 / width, 1 / height) },
        field: { value: new T.Vector2() },
        logFar: { value: 0 },
        strength: { value: 1 },
        colorMap: { value: this.target.texture },
        depthMap: { value: this.target.depthTexture },
      },
      toneMapped: true,
      depthWrite: false,
      depthTest: false,
    })
    this.quad = new FullScreenQuad(this.effect)
  }
  render(renderer: T.WebGLRenderer, scene: T.Scene, camera: T.PerspectiveCamera, strength: number) {
    const { width, height } = renderer.domElement
    if (this.target.width !== width || this.target.height !== height) {
      this.target.setSize(width, height)
      this.effect.uniforms.texel.value.set(1 / width, 1 / height)
    }
    const tangent = Math.tan((camera.fov * Math.PI) / 360)
    const uniforms = this.effect.uniforms
    uniforms.field.value.set(tangent * camera.aspect, tangent)
    uniforms.logFar.value = Math.log2(camera.far + 1)
    uniforms.strength.value = strength
    renderer.setRenderTarget(this.target)
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    this.quad.render(renderer)
  }
  dispose() {
    this.target.dispose()
    this.effect.dispose()
    this.quad.dispose()
  }
}
