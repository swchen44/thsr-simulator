const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-BX5Mln_-.js","./three.core-DjR4wLKv.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,An as r,Bn as i,C as a,Cn as o,Ct as s,E as c,F as l,Fn as u,Ft as d,G as f,Hn as p,In as m,Jn as h,K as g,Kn as _,Ln as v,Mn as y,N as b,Nn as x,O as S,On as C,P as w,Pn as T,Pt as E,Q as D,Qn as O,R as k,Rn as ee,S as A,Sn as j,St as te,T as ne,Tt as re,Xn as ie,Z as ae,Zn as M,_ as oe,_t as se,a as N,ar as ce,b as le,bn as ue,c as de,cr as fe,ct as P,d as pe,dt as me,er as he,et as ge,f as _e,ft as et,g as tt,gn as nt,gt as F,h as rt,ht as it,ir as at,j as ot,jn as I,jt as st,k as L,kn as R,kt as ct,l as lt,lt as ut,m as dt,mt as ft,nr as pt,or as mt,ot as z,p as B,pt as ht,qn as V,r as gt,rr as _t,s as en,sr as tn,st as nn,tr as rn,tt as an,ut as on,v as sn,vt as cn,w as ln,wt as un,x as dn,xn as fn,xt as pn,y as mn,yn as hn}from"./three.core-DjR4wLKv.js";import{A as gn,B as _n,C as er,D as tr,E as nr,F as rr,H as ir,I as ar,L as or,M as sr,N as cr,O as lr,P as ur,R as H,S as dr,T as fr,U as pr,V as mr,_ as hr,a as gr,c as _r,d as ei,f as ti,g as ni,h as ri,i as ii,j as ai,k as oi,l as si,m as ci,n as li,o as ui,p as di,r as fi,s as pi,t as mi,u as hi,v as gi,w as _i,x as ea,y as ta,z as na}from"./index-BYY1uX1I.js";function ra(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ia(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},W={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new _(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new _(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},aa={basic:{uniforms:mt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:mt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new B(0)}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:mt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:mt([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:mt([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new B(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:mt([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:mt([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:mt([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:mt([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:mt([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:mt([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distanceRGBA:{uniforms:mt([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distanceRGBA_vert,fragmentShader:U.distanceRGBA_frag},shadow:{uniforms:mt([W.lights,W.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};aa.physical={uniforms:mt([aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new _(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new _},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new _},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var oa={r:0,b:0,g:0},sa=new ln,ca=new nn;function la(e,t,n,r,i,a,o){let s=new B(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(oa,ce(e)),r.buffers.color.setClear(oa.r,oa.g,oa.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new P(new en(1,1,1),new j({name:`BackgroundCubeMaterial`,uniforms:rn(aa.backgroundCube.uniforms),vertexShader:aa.backgroundCube.vertexShader,fragmentShader:aa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),sa.copy(n.backgroundRotation),sa.x*=-1,sa.y*=-1,sa.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(sa.y*=-1,sa.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ca.makeRotationFromEuler(sa)),u.material.toneMapped=dt.getTransfer(r.colorSpace)!==ue,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new P(new un(2,2),new j({name:`BackgroundMaterial`,uniforms:rn(aa.background.uniforms),vertexShader:aa.background.vertexShader,fragmentShader:aa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=dt.getTransfer(r.colorSpace)!==ue,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function ua(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function da(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function fa(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function pa(e){let t=this,n=null,r=0,i=!1,a=!1,o=new s,c=new z,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(o,s,c){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?u(null):(l.value!==n&&(l.value=n,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;l.value=i,i=u(d,s,t,c);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(e,n,r,i){let a=e===null?0:e.length,s=null;if(a!==0){if(s=l.value,i!==!0||s===null){let t=r+a*4,i=n.matrixWorldInverse;c.getNormalMatrix(i),(s===null||s.length<t)&&(s=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,c),o.normal.toArray(s,n),s[n+3]=o.constant}l.value=s,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,s}}function ma(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new M(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var ha=4,ga=[.125,.215,.35,.446,.526,.582],_a=20,eo=new pn,to=new B,no=null,ro=0,io=0,ao=!1,oo=(1+Math.sqrt(5))/2,so=1/oo,co=[new V(-oo,so,0),new V(oo,so,0),new V(-so,0,oo),new V(so,0,oo),new V(0,oo,-so),new V(0,oo,so),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],lo=new V,uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lo}=i;no=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_o(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=go(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(no,ro,io),this._renderer.xr.enabled=ao,e.scissorTest=!1,mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),no=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ae,minFilter:ae,generateMipmaps:!1,type:w,format:d,colorSpace:ge,depthBuffer:!1},r=po(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=po(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fo(r)),this._blurMaterial=ho(r,e,t)}return r}_compileMaterial(e){let t=new P(this._lodPlanes[0],e);this._renderer.compile(t,eo)}_sceneToCubeUV(e,t,n,r,i){let a=new te(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(to),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new ut({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new P(new en,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(to),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;mo(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_o()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=go());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new P(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;mo(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,eo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=co[(r-t-1)%co.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new P(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):_a;m>_a&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_a}`);let h=[],g=0;for(let e=0;e<_a;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];mo(t,3*v*(r>_-ha?r-_+ha:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,eo)}};function fo(e){let t=[],n=[],r=[],i=e,a=e-ha+1+ga.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-ha?s=ga[o-e+ha-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new lt;h.setAttribute(`position`,new de(f,3)),h.setAttribute(`uv`,new de(p,2)),h.setAttribute(`faceIndex`,new de(m,1)),t.push(h),i>ha&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function po(e,t,n){let r=new O(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function mo(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ho(e,t,n){let r=new Float32Array(_a),i=new V(0,1,0);return new j({name:`SphericalGaussianBlur`,defines:{n:_a,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:es(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function go(){return new j({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:es(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _o(){return new j({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:es(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function es(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ts(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new uo(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new uo(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function ns(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fe(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function rs(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(he(n)?m:u)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function is(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function as(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function os(e,t,n){let r=new WeakMap,i=new h;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mn(h,p,m,u);g.type=L,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new _(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ss(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var cs=new x,ls=new A(1,1),us=new mn,ds=new sn,fs=new tt,ps=[],ms=[],hs=new Float32Array(16),gs=new Float32Array(9),_s=new Float32Array(4);function ec(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ps[i];if(a===void 0&&(a=new Float32Array(i),ps[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function tc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function nc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function rc(e,t){let n=ms[t];n===void 0&&(n=new Int32Array(t),ms[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tc(n,t))return;e.uniform2fv(this.addr,t),nc(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(tc(n,t))return;e.uniform3fv(this.addr,t),nc(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tc(n,t))return;e.uniform4fv(this.addr,t),nc(n,t)}}function cc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),nc(n,t)}else{if(tc(n,r))return;_s.set(r),e.uniformMatrix2fv(this.addr,!1,_s),nc(n,r)}}function lc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),nc(n,t)}else{if(tc(n,r))return;gs.set(r),e.uniformMatrix3fv(this.addr,!1,gs),nc(n,r)}}function uc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),nc(n,t)}else{if(tc(n,r))return;hs.set(r),e.uniformMatrix4fv(this.addr,!1,hs),nc(n,r)}}function dc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tc(n,t))return;e.uniform2iv(this.addr,t),nc(n,t)}}function pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tc(n,t))return;e.uniform3iv(this.addr,t),nc(n,t)}}function mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tc(n,t))return;e.uniform4iv(this.addr,t),nc(n,t)}}function hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tc(n,t))return;e.uniform2uiv(this.addr,t),nc(n,t)}}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tc(n,t))return;e.uniform3uiv(this.addr,t),nc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tc(n,t))return;e.uniform4uiv(this.addr,t),nc(n,t)}}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(ls.compareFunction=515,a=ls):a=cs,n.setTexture2D(t||a,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ds,i)}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||fs,i)}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||us,i)}function al(e){switch(e){case 5126:return ic;case 35664:return ac;case 35665:return oc;case 35666:return sc;case 35674:return cc;case 35675:return lc;case 35676:return uc;case 5124:case 35670:return dc;case 35667:case 35671:return fc;case 35668:case 35672:return pc;case 35669:case 35673:return mc;case 5125:return hc;case 36294:return gc;case 36295:return _c;case 36296:return el;case 35678:case 36198:case 36298:case 36306:case 35682:return tl;case 35679:case 36299:case 36307:return nl;case 35680:case 36300:case 36308:case 36293:return rl;case 36289:case 36303:case 36311:case 36292:return il}}function ol(e,t){e.uniform1fv(this.addr,t)}function sl(e,t){let n=ec(t,this.size,2);e.uniform2fv(this.addr,n)}function cl(e,t){let n=ec(t,this.size,3);e.uniform3fv(this.addr,n)}function ll(e,t){let n=ec(t,this.size,4);e.uniform4fv(this.addr,n)}function ul(e,t){let n=ec(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dl(e,t){let n=ec(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fl(e,t){let n=ec(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pl(e,t){e.uniform1iv(this.addr,t)}function ml(e,t){e.uniform2iv(this.addr,t)}function hl(e,t){e.uniform3iv(this.addr,t)}function gl(e,t){e.uniform4iv(this.addr,t)}function _l(e,t){e.uniform1uiv(this.addr,t)}function eu(e,t){e.uniform2uiv(this.addr,t)}function tu(e,t){e.uniform3uiv(this.addr,t)}function nu(e,t){e.uniform4uiv(this.addr,t)}function ru(e,t,n){let r=this.cache,i=t.length,a=rc(n,i);tc(r,a)||(e.uniform1iv(this.addr,a),nc(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||cs,a[e])}function iu(e,t,n){let r=this.cache,i=t.length,a=rc(n,i);tc(r,a)||(e.uniform1iv(this.addr,a),nc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ds,a[e])}function au(e,t,n){let r=this.cache,i=t.length,a=rc(n,i);tc(r,a)||(e.uniform1iv(this.addr,a),nc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||fs,a[e])}function ou(e,t,n){let r=this.cache,i=t.length,a=rc(n,i);tc(r,a)||(e.uniform1iv(this.addr,a),nc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||us,a[e])}function su(e){switch(e){case 5126:return ol;case 35664:return sl;case 35665:return cl;case 35666:return ll;case 35674:return ul;case 35675:return dl;case 35676:return fl;case 5124:case 35670:return pl;case 35667:case 35671:return ml;case 35668:case 35672:return hl;case 35669:case 35673:return gl;case 5125:return _l;case 36294:return eu;case 36295:return tu;case 36296:return nu;case 35678:case 36198:case 36298:case 36306:case 35682:return ru;case 35679:case 36299:case 36307:return iu;case 35680:case 36300:case 36308:case 36293:return au;case 36289:case 36303:case 36311:case 36292:return ou}}var cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=al(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=su(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function fu(e,t){e.seq.push(t),e.map[t.id]=t}function pu(e,t,n){let r=e.name,i=r.length;for(du.lastIndex=0;;){let a=du.exec(r),o=du.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fu(n,l===void 0?new cu(s,e,t):new lu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new uu(s),fu(n,e)),n=e}}}var mu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pu(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gu=37297,_u=0;function ed(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var td=new z;function nd(e){dt._getMatrix(td,dt.workingColorSpace,e);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(dt.getTransfer(e)){case an:return[t,`LinearTransferOETF`];case ue:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rd(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ed(e.getShaderSource(t),r)}return i}function id(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ad=new V;function od(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sd(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cd(e){return e!==``}function ld(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ud(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dd=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(e){return e.replace(dd,md)}var pd=new Map;function md(e,t){let n=U[t];if(n===void 0){let e=pd.get(t);if(e!==void 0)n=U[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return fd(n)}var hd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(e){return e.replace(hd,_d)}function _d(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ef(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function tf(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function nf(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function rf(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function af(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function of(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=tf(n),d=nf(n),f=rf(n),p=af(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cd).join(`
`),h=od(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(cd).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(cd).join(`
`)).length>0&&(v+=`
`)):(_=[ef(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cd).join(`
`),v=[ef(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:id(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=nd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dt.getLuminanceCoefficients(ad),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ad.x.toFixed(4)}, ${ad.y.toFixed(4)}, ${ad.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cd).join(`
`)),s=fd(s),s=ld(s,n),s=ud(s,n),c=fd(c),c=ld(c,n),c=ud(c,n),s=gd(s),c=gd(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=hu(a,a.VERTEX_SHADER,b),C=hu(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=rd(a,S,`vertex`),n=rd(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new mu(a,g),E=sd(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,gu)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_u++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var sf=0,cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lf(e),t.set(e,n)),n}},lf=class{constructor(e){this.id=sf++,this.code=e,this.usedTimes=0}};function uf(e,t,n,r,i,a,o){let s=new f,c=new cf,l=new Set,u=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,h={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function g(e){return l.add(e),e===0?`uv`:`uv${e}`}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,f,_){let v=f.fog,y=_.geometry,b=a.isMeshStandardMaterial?f.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=h[a.type];a.precision!==null&&(m=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,m,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,ee;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=aa[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),ee=c.getFragmentShaderID(a);let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,re=!!a.map,ie=!!a.matcap,ae=!!x,M=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap,N=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,P=a.clearcoat>0,pe=a.dispersion>0,me=a.iridescence>0,he=a.sheen>0,_e=a.transmission>0,et=fe&&!!a.anisotropyMap,tt=P&&!!a.clearcoatMap,nt=P&&!!a.clearcoatNormalMap,F=P&&!!a.clearcoatRoughnessMap,rt=me&&!!a.iridescenceMap,it=me&&!!a.iridescenceThicknessMap,at=he&&!!a.sheenColorMap,ot=he&&!!a.sheenRoughnessMap,I=!!a.specularMap,st=!!a.specularColorMap,L=!!a.specularIntensityMap,R=_e&&!!a.transmissionMap,ct=_e&&!!a.thicknessMap,lt=!!a.gradientMap,ut=!!a.alphaMap,ft=a.alphaTest>0,pt=!!a.alphaHash,mt=!!a.extensions,z=0;a.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(z=e.toneMapping);let B={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:m,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:te,instancingColor:te&&_.instanceColor!==null,instancingMorph:te&&_.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ge,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:M,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:p&&ce,emissiveMap:le,normalMapObjectSpace:N&&a.normalMapType===1,normalMapTangentSpace:N&&a.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:et,clearcoat:P,clearcoatMap:tt,clearcoatNormalMap:nt,clearcoatRoughnessMap:F,dispersion:pe,iridescence:me,iridescenceMap:rt,iridescenceThicknessMap:it,sheen:he,sheenColorMap:at,sheenRoughnessMap:ot,specularMap:I,specularColorMap:st,specularIntensityMap:L,transmission:_e,transmissionMap:R,thicknessMap:ct,gradientMap:lt,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:ut,alphaTest:ft,alphaHash:pt,combine:a.combine,mapUv:re&&g(a.map.channel),aoMapUv:M&&g(a.aoMap.channel),lightMapUv:oe&&g(a.lightMap.channel),bumpMapUv:se&&g(a.bumpMap.channel),normalMapUv:N&&g(a.normalMap.channel),displacementMapUv:ce&&g(a.displacementMap.channel),emissiveMapUv:le&&g(a.emissiveMap.channel),metalnessMapUv:ue&&g(a.metalnessMap.channel),roughnessMapUv:de&&g(a.roughnessMap.channel),anisotropyMapUv:et&&g(a.anisotropyMap.channel),clearcoatMapUv:tt&&g(a.clearcoatMap.channel),clearcoatNormalMapUv:nt&&g(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(a.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&g(a.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(a.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(a.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(a.sheenRoughnessMap.channel),specularMapUv:I&&g(a.specularMap.channel),specularColorMapUv:st&&g(a.specularColorMap.channel),specularIntensityMapUv:L&&g(a.specularIntensityMap.channel),transmissionMapUv:R&&g(a.transmissionMap.channel),thicknessMapUv:ct&&g(a.thicknessMap.channel),alphaMapUv:ut&&g(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(N||fe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(re||ut),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&dt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&dt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:mt&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return B.vertexUv1s=l.has(1),B.vertexUv2s=l.has(2),B.vertexUv3s=l.has(3),l.clear(),B},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=h[e.type],n;if(t){let e=aa[t];n=v.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new of(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function df(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ff(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mf(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ff),r.length>1&&r.sort(t||pf),i.length>1&&i.sort(t||pf)}}}function hf(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new mf,e.set(t,[i])):n>=r.length?(i=new mf,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function gf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new B};break;case`SpotLight`:n={position:new V,direction:new V,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function _f(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ep=0;function tp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function np(e){let t=new gf,n=_f(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new nn,o=new nn;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(tp);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=ep++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function rp(e){let t=new np(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function ip(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rp(e),t.set(n,[a])):r>=i.length?(a=new rp(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ap=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,op=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sp(e,t,n){let r=new ot,i=new _,a=new _,o=new h,s=new on({depthPacking:E}),c=new me,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new j({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _},radius:{value:4}},vertexShader:ap,fragmentShader:op}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute(`position`,new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new P(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==3&&this.type===3,m=y===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:F,magFilter:F};d.map!==null&&d.map.dispose(),d.map=new O(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),S(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new O(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var cp={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function lp(e,t){let n=new function(){let t=!1,n=new h,r=null,i=new h(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cp[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ee=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),ee=A>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new h().fromArray(re),M=new h().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),N(e.DEPTH_TEST),r.setFunc(3),fe(!1),P(1),N(e.CULL_FACE),de(0);function N(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(ce(e.BLEND),f=!1);else if(f===!1&&(N(e.BLEND),f=!0),t!==5){if(t!==p||u!==C){if((m!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,p=t,C=u}}else a||=n,o||=r,s||=i,(n!==m||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),m=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),p=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function P(t){t===0?ce(e.CULL_FACE):(N(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(D!==n||O!==r)&&(e.polygonOffset(n,r),D=n,O=r)):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:N,disable:ce,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:P,setLineWidth:function(t){t!==E&&(ee&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?N(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},te=null,ne={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function up(t,n,r,i,a,o,s){let c=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new _,d=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):_t(`canvas`)}function g(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function v(e){return e.generateMipmaps}function y(e){t.generateMipmap(e)}function b(e){return e.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?t.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(e,r,i,a,o=!1){if(e!==null){if(t[e]!==void 0)return t[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let s=r;if(r===t.RED&&(i===t.FLOAT&&(s=t.R32F),i===t.HALF_FLOAT&&(s=t.R16F),i===t.UNSIGNED_BYTE&&(s=t.R8)),r===t.RED_INTEGER&&(i===t.UNSIGNED_BYTE&&(s=t.R8UI),i===t.UNSIGNED_SHORT&&(s=t.R16UI),i===t.UNSIGNED_INT&&(s=t.R32UI),i===t.BYTE&&(s=t.R8I),i===t.SHORT&&(s=t.R16I),i===t.INT&&(s=t.R32I)),r===t.RG&&(i===t.FLOAT&&(s=t.RG32F),i===t.HALF_FLOAT&&(s=t.RG16F),i===t.UNSIGNED_BYTE&&(s=t.RG8)),r===t.RG_INTEGER&&(i===t.UNSIGNED_BYTE&&(s=t.RG8UI),i===t.UNSIGNED_SHORT&&(s=t.RG16UI),i===t.UNSIGNED_INT&&(s=t.RG32UI),i===t.BYTE&&(s=t.RG8I),i===t.SHORT&&(s=t.RG16I),i===t.INT&&(s=t.RG32I)),r===t.RGB_INTEGER&&(i===t.UNSIGNED_BYTE&&(s=t.RGB8UI),i===t.UNSIGNED_SHORT&&(s=t.RGB16UI),i===t.UNSIGNED_INT&&(s=t.RGB32UI),i===t.BYTE&&(s=t.RGB8I),i===t.SHORT&&(s=t.RGB16I),i===t.INT&&(s=t.RGB32I)),r===t.RGBA_INTEGER&&(i===t.UNSIGNED_BYTE&&(s=t.RGBA8UI),i===t.UNSIGNED_SHORT&&(s=t.RGBA16UI),i===t.UNSIGNED_INT&&(s=t.RGBA32UI),i===t.BYTE&&(s=t.RGBA8I),i===t.SHORT&&(s=t.RGBA16I),i===t.INT&&(s=t.RGBA32I)),r===t.RGB&&(i===t.UNSIGNED_INT_5_9_9_9_REV&&(s=t.RGB9_E5),i===t.UNSIGNED_INT_10F_11F_11F_REV&&(s=t.R11F_G11F_B10F)),r===t.RGBA){let e=o?an:dt.getTransfer(a);i===t.FLOAT&&(s=t.RGBA32F),i===t.HALF_FLOAT&&(s=t.RGBA16F),i===t.UNSIGNED_BYTE&&(s=e===`srgb`?t.SRGB8_ALPHA8:t.RGBA8),i===t.UNSIGNED_SHORT_4_4_4_4&&(s=t.RGBA4),i===t.UNSIGNED_SHORT_5_5_5_1&&(s=t.RGB5_A1)}return(s===t.R16F||s===t.R32F||s===t.RG16F||s===t.RG32F||s===t.RGBA16F||s===t.RGBA32F)&&n.get(`EXT_color_buffer_float`),s}function S(e,n){let r;return e?n===null||n===1014||n===1020?r=t.DEPTH24_STENCIL8:n===1015?r=t.DEPTH32F_STENCIL8:n===1012&&(r=t.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=t.DEPTH_COMPONENT24:n===1015?r=t.DEPTH_COMPONENT32F:n===1012&&(r=t.DEPTH_COMPONENT16),r}function C(e,t){return v(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),E(t),t.isVideoTexture&&d.delete(t)}function T(e){let t=e.target;t.removeEventListener(`dispose`,T),k(t)}function E(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=p.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&O(e),Object.keys(r).length===0&&p.delete(n)}i.remove(e)}function O(e){let n=i.get(e);t.deleteTexture(n.__webglTexture);let r=e.source,a=p.get(r);delete a[n.__cacheKey],s.memory.textures--}function k(e){let n=i.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),i.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(n.__webglFramebuffer[e]))for(let r=0;r<n.__webglFramebuffer[e].length;r++)t.deleteFramebuffer(n.__webglFramebuffer[e][r]);else t.deleteFramebuffer(n.__webglFramebuffer[e]);n.__webglDepthbuffer&&t.deleteRenderbuffer(n.__webglDepthbuffer[e])}else{if(Array.isArray(n.__webglFramebuffer))for(let e=0;e<n.__webglFramebuffer.length;e++)t.deleteFramebuffer(n.__webglFramebuffer[e]);else t.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&t.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&t.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let e=0;e<n.__webglColorRenderbuffer.length;e++)n.__webglColorRenderbuffer[e]&&t.deleteRenderbuffer(n.__webglColorRenderbuffer[e]);n.__webglDepthRenderbuffer&&t.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,n=r.length;e<n;e++){let n=i.get(r[e]);n.__webglTexture&&(t.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(r[e])}i.remove(e)}let ee=0;function A(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function j(e,n){let a=i.get(e);if(e.isVideoTexture&&function(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&a.__version!==e.version){let t=e.image;if(t===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(t.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,e,n);return}}else e.isExternalTexture&&(a.__webglTexture=e.sourceTexture?e.sourceTexture:null);r.bindTexture(t.TEXTURE_2D,a.__webglTexture,t.TEXTURE0+n)}let te={[nt]:t.REPEAT,[_e]:t.CLAMP_TO_EDGE,[it]:t.MIRRORED_REPEAT},ne={[F]:t.NEAREST,[cn]:t.NEAREST_MIPMAP_NEAREST,[se]:t.NEAREST_MIPMAP_LINEAR,[ae]:t.LINEAR,[e]:t.LINEAR_MIPMAP_NEAREST,[D]:t.LINEAR_MIPMAP_LINEAR},re={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function ie(e,r){if(r.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),t.texParameteri(e,t.TEXTURE_WRAP_S,te[r.wrapS]),t.texParameteri(e,t.TEXTURE_WRAP_T,te[r.wrapT]),(e===t.TEXTURE_3D||e===t.TEXTURE_2D_ARRAY)&&t.texParameteri(e,t.TEXTURE_WRAP_R,te[r.wrapR]),t.texParameteri(e,t.TEXTURE_MAG_FILTER,ne[r.magFilter]),t.texParameteri(e,t.TEXTURE_MIN_FILTER,ne[r.minFilter]),r.compareFunction&&(t.texParameteri(e,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(e,t.TEXTURE_COMPARE_FUNC,re[r.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=n.get(`EXT_texture_filter_anisotropic`);t.texParameterf(e,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function M(e,n){let r=!1;e.__webglInit===void 0&&(e.__webglInit=!0,n.addEventListener(`dispose`,w));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let o=A(n);if(o!==e.__cacheKey){a[o]===void 0&&(a[o]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[e.__cacheKey];i!==void 0&&(a[e.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),e.__cacheKey=o,e.__webglTexture=a[o].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function N(e,n,i,a){let o=e.updateRanges;if(o.length===0)r.texSubImage2D(t.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=oe(r.start,n.width,4),c=oe(t.start,n.width,4);r.start<=i+1&&a===c&&oe(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=t.getParameter(t.UNPACK_ROW_LENGTH),l=t.getParameter(t.UNPACK_SKIP_PIXELS),u=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,n.width);for(let e=0,s=o.length;e<s;e++){let s=o[e],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;t.pixelStorei(t.UNPACK_SKIP_PIXELS,u),t.pixelStorei(t.UNPACK_SKIP_ROWS,d),r.texSubImage2D(t.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}e.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,c),t.pixelStorei(t.UNPACK_SKIP_PIXELS,l),t.pixelStorei(t.UNPACK_SKIP_ROWS,u)}}function ce(e,n,s){let c=t.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(c=t.TEXTURE_2D_ARRAY),n.isData3DTexture&&(c=t.TEXTURE_3D);let l=M(e,n),u=n.source;r.bindTexture(c,e.__webglTexture,t.TEXTURE0+s);let d=i.get(u);if(u.version!==d.__version||l===!0){r.activeTexture(t.TEXTURE0+s);let e=dt.getPrimaries(dt.workingColorSpace),i=n.colorSpace===``?null:dt.getPrimaries(n.colorSpace),f=n.colorSpace===``||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,n.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,n.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=g(n.image,!1,a.maxTextureSize);p=et(n,p);let m=o.convert(n.format,n.colorSpace),h=o.convert(n.type),_=x(n.internalFormat,m,h,n.colorSpace,n.isVideoTexture);ie(c,n);let b,w=n.mipmaps,T=n.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=C(n,p);if(n.isDepthTexture)_=S(n.format===dn,n.type),E&&(T?r.texStorage2D(t.TEXTURE_2D,1,_,p.width,p.height):r.texImage2D(t.TEXTURE_2D,0,_,p.width,p.height,0,m,h,null));else if(n.isDataTexture){if(w.length>0){T&&E&&r.texStorage2D(t.TEXTURE_2D,O,_,w[0].width,w[0].height);for(let e=0,n=w.length;e<n;e++)b=w[e],T?D&&r.texSubImage2D(t.TEXTURE_2D,e,0,0,b.width,b.height,m,h,b.data):r.texImage2D(t.TEXTURE_2D,e,_,b.width,b.height,0,m,h,b.data);n.generateMipmaps=!1}else T?(E&&r.texStorage2D(t.TEXTURE_2D,O,_,p.width,p.height),D&&N(n,p,m,h)):r.texImage2D(t.TEXTURE_2D,0,_,p.width,p.height,0,m,h,p.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){T&&E&&r.texStorage3D(t.TEXTURE_2D_ARRAY,O,_,w[0].width,w[0].height,p.depth);for(let e=0,i=w.length;e<i;e++)if(b=w[e],n.format!==1023){if(m!==null){if(T){if(D){if(n.layerUpdates.size>0){let i=at(b.width,b.height,n.format,n.type);for(let a of n.layerUpdates){let n=b.data.subarray(a*i/b.data.BYTES_PER_ELEMENT,(a+1)*i/b.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,a,b.width,b.height,1,m,n)}n.clearLayerUpdates()}else r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,b.width,b.height,p.depth,m,b.data)}}else r.compressedTexImage3D(t.TEXTURE_2D_ARRAY,e,_,b.width,b.height,p.depth,0,b.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&r.texSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,b.width,b.height,p.depth,m,h,b.data):r.texImage3D(t.TEXTURE_2D_ARRAY,e,_,b.width,b.height,p.depth,0,m,h,b.data)}else{T&&E&&r.texStorage2D(t.TEXTURE_2D,O,_,w[0].width,w[0].height);for(let e=0,i=w.length;e<i;e++)b=w[e],n.format===1023?T?D&&r.texSubImage2D(t.TEXTURE_2D,e,0,0,b.width,b.height,m,h,b.data):r.texImage2D(t.TEXTURE_2D,e,_,b.width,b.height,0,m,h,b.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&r.compressedTexSubImage2D(t.TEXTURE_2D,e,0,0,b.width,b.height,m,b.data):r.compressedTexImage2D(t.TEXTURE_2D,e,_,b.width,b.height,0,b.data)}}else if(n.isDataArrayTexture){if(T){if(E&&r.texStorage3D(t.TEXTURE_2D_ARRAY,O,_,p.width,p.height,p.depth),D){if(n.layerUpdates.size>0){let e=at(p.width,p.height,n.format,n.type);for(let i of n.layerUpdates){let n=p.data.subarray(i*e/p.data.BYTES_PER_ELEMENT,(i+1)*e/p.data.BYTES_PER_ELEMENT);r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,i,p.width,p.height,1,m,h,n)}n.clearLayerUpdates()}else r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)}}else r.texImage3D(t.TEXTURE_2D_ARRAY,0,_,p.width,p.height,p.depth,0,m,h,p.data)}else if(n.isData3DTexture)T?(E&&r.texStorage3D(t.TEXTURE_3D,O,_,p.width,p.height,p.depth),D&&r.texSubImage3D(t.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)):r.texImage3D(t.TEXTURE_3D,0,_,p.width,p.height,p.depth,0,m,h,p.data);else if(n.isFramebufferTexture){if(E){if(T)r.texStorage2D(t.TEXTURE_2D,O,_,p.width,p.height);else{let e=p.width,n=p.height;for(let i=0;i<O;i++)r.texImage2D(t.TEXTURE_2D,i,_,e,n,0,m,h,null),e>>=1,n>>=1}}}else if(w.length>0){if(T&&E){let e=tt(w[0]);r.texStorage2D(t.TEXTURE_2D,O,_,e.width,e.height)}for(let e=0,n=w.length;e<n;e++)b=w[e],T?D&&r.texSubImage2D(t.TEXTURE_2D,e,0,0,m,h,b):r.texImage2D(t.TEXTURE_2D,e,_,m,h,b);n.generateMipmaps=!1}else if(T){if(E){let e=tt(p);r.texStorage2D(t.TEXTURE_2D,O,_,e.width,e.height)}D&&r.texSubImage2D(t.TEXTURE_2D,0,0,0,m,h,p)}else r.texImage2D(t.TEXTURE_2D,0,_,m,h,p);v(n)&&y(c),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}e.__version=n.version}function le(e,n,s){if(n.image.length!==6)return;let c=M(e,n),l=n.source;r.bindTexture(t.TEXTURE_CUBE_MAP,e.__webglTexture,t.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){r.activeTexture(t.TEXTURE0+s);let e=dt.getPrimaries(dt.workingColorSpace),i=n.colorSpace===``?null:dt.getPrimaries(n.colorSpace),d=n.colorSpace===``||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,n.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,n.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(n.image[e],!0,a.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=et(n,m[e]);let h=m[0],_=o.convert(n.format,n.colorSpace),b=o.convert(n.type),S=x(n.internalFormat,_,b,n.colorSpace),w=n.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=C(n,h),O;if(ie(t.TEXTURE_CUBE_MAP,n),f){w&&T&&r.texStorage2D(t.TEXTURE_CUBE_MAP,D,S,h.width,h.height);for(let e=0;e<6;e++){O=m[e].mipmaps;for(let i=0;i<O.length;i++){let a=O[i];n.format===1023?w?E&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,a.width,a.height,_,b,a.data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,S,a.width,a.height,0,_,b,a.data):_===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&r.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,a.width,a.height,_,a.data):r.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,S,a.width,a.height,0,a.data)}}}else{if(O=n.mipmaps,w&&T){O.length>0&&D++;let e=tt(m[0]);r.texStorage2D(t.TEXTURE_CUBE_MAP,D,S,e.width,e.height)}for(let e=0;e<6;e++)if(p){w?E&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,_,b,m[e].data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,S,m[e].width,m[e].height,0,_,b,m[e].data);for(let n=0;n<O.length;n++){let i=O[n].image[e].image;w?E&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,0,0,i.width,i.height,_,b,i.data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,S,i.width,i.height,0,_,b,i.data)}}else{w?E&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,b,m[e]):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,S,_,b,m[e]);for(let n=0;n<O.length;n++){let i=O[n];w?E&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,0,0,_,b,i.image[e]):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,S,_,b,i.image[e])}}}v(n)&&y(t.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}e.__version=n.version}function ue(e,n,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=x(a.internalFormat,d,f,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let e=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);l===t.TEXTURE_3D||l===t.TEXTURE_2D_ARRAY?r.texImage3D(l,u,p,e,i,n.depth,0,d,f,null):r.texImage2D(l,u,p,e,i,0,d,f,null)}r.bindFramebuffer(t.FRAMEBUFFER,e),ge(n)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,s,l,h.__webglTexture,0,he(n)):(l===t.TEXTURE_2D||l>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,s,l,h.__webglTexture,u),r.bindFramebuffer(t.FRAMEBUFFER,null)}function de(e,n,r){if(t.bindRenderbuffer(t.RENDERBUFFER,e),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=S(n.stencilBuffer,a),s=n.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,l=he(n);ge(n)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,l,o,n.width,n.height):r?t.renderbufferStorageMultisample(t.RENDERBUFFER,l,o,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,o,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,s,t.RENDERBUFFER,e)}else{let e=n.textures;for(let i=0;i<e.length;i++){let a=e[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=x(a.internalFormat,s,l,a.colorSpace),d=he(n);r&&ge(n)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,d,u,n.width,n.height):ge(n)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,d,u,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,u,n.width,n.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function fe(e,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(r.bindFramebuffer(t.FRAMEBUFFER,e),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=i.get(n.depthTexture);a.__renderTarget=n,a.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),j(n.depthTexture,0);let o=a.__webglTexture,s=he(n);if(n.depthTexture.format===1026)ge(n)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,o,0,s):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,o,0);else if(n.depthTexture.format===1027)ge(n)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,o,0,s):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function P(e){let n=i.get(e),a=e.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==e.depthTexture){let t=e.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),t){let e=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,t.removeEventListener(`dispose`,e)};t.addEventListener(`dispose`,e),n.__depthDisposeCallback=e}n.__boundDepthTexture=t}if(e.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let t=e.texture.mipmaps;t&&t.length>0?fe(n.__webglFramebuffer[0],e):fe(n.__webglFramebuffer,e)}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=t.createRenderbuffer(),de(n.__webglDepthbuffer[i],e,!1);else{let r=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];t.bindRenderbuffer(t.RENDERBUFFER,a),t.framebufferRenderbuffer(t.FRAMEBUFFER,r,t.RENDERBUFFER,a)}}else{let i=e.texture.mipmaps;if(i&&i.length>0?r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=t.createRenderbuffer(),de(n.__webglDepthbuffer,e,!1);else{let r=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,r,t.RENDERBUFFER,i)}}r.bindFramebuffer(t.FRAMEBUFFER,null)}let pe=[],me=[];function he(e){return Math.min(a.maxSamples,e.samples)}function ge(e){let t=i.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=ee;return e>=a.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+a.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.setTexture2D=j,this.setTexture2DArray=function(e,n){let a=i.get(e);e.isRenderTargetTexture===!1&&e.version>0&&a.__version!==e.version?ce(a,e,n):r.bindTexture(t.TEXTURE_2D_ARRAY,a.__webglTexture,t.TEXTURE0+n)},this.setTexture3D=function(e,n){let a=i.get(e);e.isRenderTargetTexture===!1&&e.version>0&&a.__version!==e.version?ce(a,e,n):r.bindTexture(t.TEXTURE_3D,a.__webglTexture,t.TEXTURE0+n)},this.setTextureCube=function(e,n){let a=i.get(e);e.version>0&&a.__version!==e.version?le(a,e,n):r.bindTexture(t.TEXTURE_CUBE_MAP,a.__webglTexture,t.TEXTURE0+n)},this.rebindTextures=function(e,n,r){let a=i.get(e);n!==void 0&&ue(a.__webglFramebuffer,e,e.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),r!==void 0&&P(e)},this.setupRenderTarget=function(e){let n=e.texture,a=i.get(e),c=i.get(n);e.addEventListener(`dispose`,T);let l=e.textures,u=e.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=t.createTexture()),c.__version=n.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let e=0;e<6;e++)if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer[e]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[e][r]=t.createFramebuffer()}else a.__webglFramebuffer[e]=t.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer=[];for(let e=0;e<n.mipmaps.length;e++)a.__webglFramebuffer[e]=t.createFramebuffer()}else a.__webglFramebuffer=t.createFramebuffer();if(d)for(let e=0,n=l.length;e<n;e++){let n=i.get(l[e]);n.__webglTexture===void 0&&(n.__webglTexture=t.createTexture(),s.memory.textures++)}if(e.samples>0&&ge(e)===!1){a.__webglMultisampledFramebuffer=t.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(t.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=x(r.internalFormat,i,s,r.colorSpace,e.isXRRenderTarget===!0),u=he(e);t.renderbufferStorageMultisample(t.RENDERBUFFER,u,c,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,a.__webglColorRenderbuffer[n])}t.bindRenderbuffer(t.RENDERBUFFER,null),e.depthBuffer&&(a.__webglDepthRenderbuffer=t.createRenderbuffer(),de(a.__webglDepthRenderbuffer,e,!0)),r.bindFramebuffer(t.FRAMEBUFFER,null)}}if(u){r.bindTexture(t.TEXTURE_CUBE_MAP,c.__webglTexture),ie(t.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ue(a.__webglFramebuffer[r][i],e,n,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ue(a.__webglFramebuffer[r],e,n,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);v(n)&&y(t.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=t.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(c=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),ie(c,o),ue(a.__webglFramebuffer,e,o,t.COLOR_ATTACHMENT0+n,c,0),v(o)&&y(c)}r.unbindTexture()}else{let i=t.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),r.bindTexture(i,c.__webglTexture),ie(i,n),n.mipmaps&&n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)ue(a.__webglFramebuffer[r],e,n,t.COLOR_ATTACHMENT0,i,r);else ue(a.__webglFramebuffer,e,n,t.COLOR_ATTACHMENT0,i,0);v(n)&&y(i),r.unbindTexture()}e.depthBuffer&&P(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(v(a)){let t=b(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),y(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(ge(e)===!1){let n=e.textures,a=e.width,o=e.height,s=t.COLOR_BUFFER_BIT,c=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,u=i.get(e),d=n.length>1;if(d)for(let e=0;e<n.length;e++)r.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,null),r.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,null,0);r.bindFramebuffer(t.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=e.texture.mipmaps;f&&f.length>0?r.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):r.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let r=0;r<n.length;r++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(s|=t.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(s|=t.STENCIL_BUFFER_BIT)),d){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let e=i.get(n[r]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}t.blitFramebuffer(0,0,a,o,0,0,a,o,s,t.NEAREST),l===!0&&(pe.length=0,me.length=0,pe.push(t.COLOR_ATTACHMENT0+r),e.depthBuffer&&e.resolveDepthBuffer===!1&&(pe.push(c),me.push(c),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,me)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,pe))}if(r.bindFramebuffer(t.READ_FRAMEBUFFER,null),r.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<n.length;e++){r.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,u.__webglColorRenderbuffer[e]);let a=i.get(n[e]).__webglTexture;r.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,a,0)}r.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&l){let n=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge}function dp(e,t){return{convert:function(n,r=``){let i,a=dt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var fp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new j({vertexShader:fp,fragmentShader:pp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hp=class extends ne{constructor(e,n){super();let r=this,a=null,o=1,s=null,l=`local-floor`,u=1,f=null,m=null,g=null,v=null,y=null,b=null,x=typeof XRWebGLBinding<`u`,S=new mp,C={},w=n.getContextAttributes(),T=null,E=null,D=[],k=[],j=new _,ne=null,re=new te;re.viewport=new h;let ie=new te;ie.viewport=new h;let ae=[re,ie],M=new gt,oe=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let n=D[e];return n===void 0&&(n=new t,D[e]=n),n.getTargetRaySpace()},this.getControllerGrip=function(e){let n=D[e];return n===void 0&&(n=new t,D[e]=n),n.getGripSpace()},this.getHand=function(e){let n=D[e];return n===void 0&&(n=new t,D[e]=n),n.getHandSpace()};function N(e){let t=k.indexOf(e.inputSource);if(t===-1)return;let n=D[t];n!==void 0&&(n.update(e.inputSource,e.frame,f||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ce(){a.removeEventListener(`select`,N),a.removeEventListener(`selectstart`,N),a.removeEventListener(`selectend`,N),a.removeEventListener(`squeeze`,N),a.removeEventListener(`squeezestart`,N),a.removeEventListener(`squeezeend`,N),a.removeEventListener(`end`,ce),a.removeEventListener(`inputsourceschange`,ue);for(let e=0;e<D.length;e++){let t=k[e];t!==null&&(k[e]=null,D[e].disconnect(t))}oe=null,se=null,S.reset();for(let e in C)delete C[e];e.setRenderTarget(T),y=null,v=null,g=null,a=null,E=null,ge.stop(),r.isPresenting=!1,e.setPixelRatio(ne),e.setSize(j.width,j.height,!1),r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,r.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,r.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return f||s},this.setReferenceSpace=function(e){f=e},this.getBaseLayer=function(){return v===null?y:v},this.getBinding=function(){return g===null&&x&&(g=new XRWebGLBinding(a,n)),g},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(t){if((a=t)!==null){if(T=e.getRenderTarget(),a.addEventListener(`select`,N),a.addEventListener(`selectstart`,N),a.addEventListener(`selectend`,N),a.addEventListener(`squeeze`,N),a.addEventListener(`squeezestart`,N),a.addEventListener(`squeezeend`,N),a.addEventListener(`end`,ce),a.addEventListener(`inputsourceschange`,ue),w.xrCompatible!==!0&&await n.makeXRCompatible(),ne=e.getPixelRatio(),e.getSize(j),x&&`createProjectionLayer`in XRWebGLBinding.prototype){let t=null,r=null,s=null;w.depth&&(s=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,t=w.stencil?dn:le,r=w.stencil?i:p);let c={colorFormat:n.RGBA8,depthFormat:s,scaleFactor:o};g=this.getBinding(),v=g.createProjectionLayer(c),a.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),E=new O(v.textureWidth,v.textureHeight,{format:d,type:ee,depthTexture:new A(v.textureWidth,v.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,t),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{let t={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};y=new XRWebGLLayer(a,n,t),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),E=new O(y.framebufferWidth,y.framebufferHeight,{format:d,type:ee,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),f=null,s=await a.requestReferenceSpace(l),ge.setContext(a),ge.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ue(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=k.indexOf(n);r>=0&&(k[r]=null,D[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=k.indexOf(n);if(r===-1){for(let e=0;e<D.length;e++)if(e>=k.length){k.push(n),r=e;break}else if(k[e]===null){k[e]=n,r=e;break}if(r===-1)break}let i=D[r];i&&i.connect(n)}}let de=new V,fe=new V;function P(e,t,n){de.setFromMatrixPosition(t.matrixWorld),fe.setFromMatrixPosition(n.matrixWorld);let r=de.distanceTo(fe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function pe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;S.texture!==null&&(S.depthNear>0&&(t=S.depthNear),S.depthFar>0&&(n=S.depthFar)),M.near=ie.near=re.near=t,M.far=ie.far=re.far=n,(oe!==M.near||se!==M.far)&&(a.updateRenderState({depthNear:M.near,depthFar:M.far}),oe=M.near,se=M.far),M.layers.mask=e.layers.mask|6,re.layers.mask=M.layers.mask&3,ie.layers.mask=M.layers.mask&5;let r=e.parent,i=M.cameras;pe(M,r);for(let e=0;e<i.length;e++)pe(i[e],r);i.length===2?P(M,re,ie):M.projectionMatrix.copy(re.projectionMatrix),me(e,M,r)};function me(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(v!==null||y!==null)return u},this.setFoveation=function(e){u=e,v!==null&&(v.fixedFoveation=e),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=e)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(M)},this.getCameraTexture=function(e){return C[e]};let he=null,ge=new ra;ge.setAnimationLoop(function(t,n){if(m=n.getViewerPose(f||s),b=n,m!==null){let t=m.views;y!==null&&(e.setRenderTargetFramebuffer(E,y.framebuffer),e.setRenderTarget(E));let n=!1;t.length!==M.cameras.length&&(M.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(y!==null)a=y.getViewport(i);else{let t=g.getViewSubImage(v,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(E,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(E))}let o=ae[r];o===void 0&&(o=new te,o.layers.enable(r),o.viewport=new h,ae[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),n===!0&&M.cameras.push(o)}let i=a.enabledFeatures;if(i&&i.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&x){g=r.getBinding();let e=g.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&S.init(e,a.renderState)}if(i&&i.includes(`camera-access`)&&x){e.state.unbindTexture(),g=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=C[n];e||(e=new c,C[n]=e);let t=g.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<D.length;e++){let t=k[e],r=D[e];t!==null&&r!==void 0&&r.update(t,n,f||s)}he&&he(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),b=null}),this.setAnimationLoop=function(e){he=e},this.dispose=function(){}}},gp=new ln,_p=new nn;function em(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,gp.copy(o),gp.x*=-1,gp.y*=-1,gp.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(gp.y*=-1,gp.z*=-1),e.envMapRotation.value.setFromMatrix4(_p.makeRotationFromEuler(gp)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ce(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function tm(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var nm=class{constructor(e={}){let{canvas:t=pt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),g=null,_=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,x=!1;this._outputColorSpace=hn;let S=0,C=0,T=null,E=-1,k=null,A=new h,j=new h,te=null,ne=new B(0),re=0,ae=t.width,M=t.height,oe=1,se=null,N=null,ce=new h(0,0,ae,M),le=new h(0,0,ae,M),ue=!1,de=new ot,P=!1,pe=!1,me=new nn,he=new V,_e=new h,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return T===null?oe:1}let F=n;function rt(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),F===null){let t=`webgl2`;if((F=rt(t,e))===null)throw rt(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let it,at,I,st,L,R,ct,lt,ut,ft,mt,z,ht,gt,_t,en,rn,an,on,sn,cn,ln,un,dn;function fn(){it=new ns(F),it.init(),ln=new dp(F,it),at=new fa(F,it,e,ln),I=new lp(F,it),at.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),st=new as(F),L=new df,R=new up(F,it,I,L,at,ln,st),ct=new ma(b),lt=new ts(b),ut=new ia(F),un=new ua(F,ut),ft=new rs(F,ut,st,un),mt=new ss(F,ft,ut,st),on=new os(F,at,R),en=new pa(L),z=new uf(b,ct,lt,it,at,un,en),ht=new em(b,L),gt=new hf,_t=new ip(it),an=new la(b,ct,lt,I,mt,f,s),rn=new sp(b,mt,at),dn=new tm(F,st,at,I),sn=new da(F,it,st),cn=new is(F,it,st),st.programs=z.programs,b.capabilities=at,b.extensions=it,b.properties=L,b.renderLists=gt,b.shadowMap=rn,b.state=I,b.info=st}fn();let pn=new hp(b,F);this.xr=pn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ae,M,!1))},this.getSize=function(e){return e.set(ae,M)},this.setSize=function(e,n,r=!0){pn.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,M=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*oe,M*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,M=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(A)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),I.viewport(A.copy(ce).multiplyScalar(oe).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),I.scissor(j.copy(le).multiplyScalar(oe).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){I.setScissorTest(ue=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){N=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(T!==null){let t=T.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=T.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,F.clearBufferuiv(F.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,F.clearBufferiv(F.COLOR,0,m))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),an.dispose(),gt.dispose(),_t.dispose(),L.dispose(),ct.dispose(),lt.dispose(),mt.dispose(),un.dispose(),dn.dispose(),z.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,rr),pn.removeEventListener(`sessionend`,ir),ar.stop()};function mn(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),x=!0}function gn(){console.log(`THREE.WebGLRenderer: Context Restored.`),x=!1;let e=st.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;fn(),st.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function _n(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function er(e){let t=e.target;t.removeEventListener(`dispose`,er),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){z.releaseProgram(e)}),e.isShaderMaterial&&z.releaseShaderCache(e))})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=pr(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;un.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=ut.get(c),(g=cn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*nt()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*nt()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)fe(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ut.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function tr(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,H(e,t,n),e.side=0,e.needsUpdate=!0,H(e,t,n),e.side=2):H(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),_=_t.get(n),_.init(t),y.push(_),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(_.pushLight(e),e.castShadow&&_.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(_.pushLight(e),e.castShadow&&_.pushShadow(e))}),_.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];tr(a,n,e),r.add(a)}else tr(t,n,e),r.add(t)}}),_=y.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){L.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let nr=null;function rr(){ar.stop()}function ir(){ar.start()}let ar=new ra;ar.setAnimationLoop(function(e){nr&&nr(e)}),typeof self<`u`&&ar.setContext(self),this.setAnimationLoop=function(e){nr=e,pn.setAnimationLoop(e),e===null?ar.stop():ar.start()},pn.addEventListener(`sessionstart`,rr),pn.addEventListener(`sessionend`,ir),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(x===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(b,e,t,T),_=_t.get(e,y.length),_.init(t),y.push(_),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),de.setFromProjectionMatrix(me,ie,t.reversedDepth),pe=this.localClippingEnabled,P=en.init(this.clippingPlanes,pe),g=gt.get(e,v.length),g.init(),v.push(g),pn.enabled===!0&&pn.isPresenting===!0){let e=b.xr.getDepthSensingMesh();e!==null&&or(e,t,-1/0,b.sortObjects)}or(e,t,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(se,N),(tt=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&an.addToRenderList(g,e),this.info.render.frame++,P===!0&&en.beginShadows();let n=_.state.shadowsArray;rn.render(n,e,t),P===!0&&en.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=g.opaque,i=g.transmissive;if(_.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)cr(r,i,e,n[t]);tt&&an.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];sr(g,e,r,r.viewport)}}else i.length>0&&cr(r,i,e,t),tt&&an.render(e),sr(g,e,t);T!==null&&C===0&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),e.isScene===!0&&e.onAfterRender(b,e,t),un.resetDefaultState(),E=-1,k=null,y.pop(),y.length>0?(_=y[y.length-1],P===!0&&en.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,v.pop(),g=v.length>0?v[v.length-1]:null};function or(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)_.pushLight(e),e.castShadow&&_.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||de.intersectsSprite(e)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let t=mt.update(e),i=e.material;i.visible&&g.push(e,t,i,n,_e.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||de.intersectsObject(e))){let t=mt.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),_e.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&g.push(e,t,s,n,_e.z,o)}}else i.visible&&g.push(e,t,i,n,_e.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)or(i[e],t,n,r)}function sr(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;_.setupLightsView(n),P===!0&&en.setGlobalState(b.clippingPlanes,n),r&&I.viewport(A.copy(r)),i.length>0&&lr(i,t,n),a.length>0&&lr(a,t,n),o.length>0&&lr(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function cr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[r.id]===void 0&&(_.state.transmissionRenderTarget[r.id]=new O(1,1,{generateMipmaps:!0,type:it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`)?w:ee,minFilter:D,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let a=_.state.transmissionRenderTarget[r.id],o=r.viewport||A;a.setSize(o.z*b.transmissionResolutionScale,o.w*b.transmissionResolutionScale);let s=b.getRenderTarget(),c=b.getActiveCubeFace(),l=b.getActiveMipmapLevel();b.setRenderTarget(a),b.getClearColor(ne),(re=b.getClearAlpha())<1&&b.setClearColor(0xffffff,.5),b.clear(),tt&&an.render(n);let u=b.toneMapping;b.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),_.setupLightsView(r),P===!0&&en.setGlobalState(b.clippingPlanes,r),lr(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,ur(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}b.setRenderTarget(s,c,l),b.setClearColor(ne,re),d!==void 0&&(r.viewport=d),b.toneMapping=u}function lr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ur(o,t,n,s,l,c)}}function ur(e,t,n,r,i,a){e.onBeforeRender(b,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(b,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,b.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,b.renderBufferDirect(n,t,r,i,e,a),i.side=2):b.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(b,t,n,r,i,a)}function H(e,t,n){t.isScene!==!0&&(t=et);let r=L.get(e),i=_.state.lights,a=_.state.shadowsArray,o=i.state.version,s=z.getParameters(e,i.state,a,t,n),c=z.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?lt:ct).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,er),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return fr(e,s),u}else s.uniforms=z.getUniforms(e),e.onBeforeCompile(s,b),u=z.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=en.uniform),fr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function dr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pr(e,t,n,r,i){t.isScene!==!0&&(t=et),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ge,c=(r.isMeshStandardMaterial?lt:ct).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(m=b.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,v=L.get(r),y=_.state.lights;if(P===!0&&(pe===!0||e!==k)){let t=e===k&&r.id===E;en.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==en.numPlanes||v.numIntersection!==en.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==g&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=H(r,t,i));let C=!1,w=!1,D=!1,O=S.getUniforms(),ee=v.uniforms;if(I.useProgram(S.program)&&(D=w=C=!0),r.id!==E&&(E=r.id,w=!0),C||k!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,he.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),k!==e&&(k=e,D=w=!0)}if(i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,R),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,R),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&on.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(ee.envMap.value=c,ee.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(F,`toneMappingExposure`,b.toneMappingExposure),v.needsLights&&mr(ee,D),a&&r.fog===!0&&ht.refreshFogUniforms(ee,a),ht.refreshMaterialUniforms(ee,r,oe,M,_.state.transmissionRenderTarget[e.id]),mu.upload(F,dr(v),ee,R)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mu.upload(F,dr(v),ee,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dn.update(n,S),dn.bind(n,S)}}return S}function mr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let hr=F.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){T=e,S=t,C=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=L.get(e);if(s.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(F.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(s.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,A.copy(e.viewport),j.copy(e.scissor),te=e.scissorTest}else A.copy(ce).multiplyScalar(oe).floor(),j.copy(le).multiplyScalar(oe).floor(),te=ue;if(n!==0&&(i=hr),I.bindFramebuffer(F.FRAMEBUFFER,i)&&r&&I.drawBuffers(e,i),I.viewport(A),I.scissor(j),I.setScissorTest(te),a){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}E=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!at.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!at.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s),F.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a))}finally{let e=T===null?null:L.get(T).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!at.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!at.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,d),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s),F.readPixels(t,n,r,i,ln.convert(l),ln.convert(u),0);let f=T===null?null:L.get(T).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,f);let p=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tn(F,p,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,d),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.deleteBuffer(d),F.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()};let gr=F.createFramebuffer(),_r=F.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(fe(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(F.UNPACK_ROW_LENGTH),b=F.getParameter(F.UNPACK_IMAGE_HEIGHT),x=F.getParameter(F.UNPACK_SKIP_PIXELS),S=F.getParameter(F.UNPACK_SKIP_ROWS),C=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,l),F.pixelStorei(F.UNPACK_SKIP_ROWS,u),F.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,o,s,f,p,o,s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,gr),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,_r);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,o,s,f,p,o,s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(F.UNPACK_ROW_LENGTH,y),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(F.UNPACK_SKIP_PIXELS,x),F.pixelStorei(F.UNPACK_SKIP_ROWS,S),F.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){S=0,C=0,T=null,I.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}},rm=new V;function im(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;rm.copy(t),rm[r]=0,rm.normalize();let l=.5*o/(o+s),u=1-rm.angleTo(e)/c;return Math.sign(rm[n])===1?u*l:s/(o+s)+l+l*(1-u)}var am=class e extends en{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=im(m,c,`z`,`y`,i,n),f[a+1]=1-im(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-im(m,c,`z`,`y`,i,n),f[a+1]=1-im(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-im(m,c,`x`,`z`,i,e),f[a+1]=im(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-im(m,c,`x`,`z`,i,e),f[a+1]=1-im(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-im(m,c,`x`,`y`,i,e),f[a+1]=1-im(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=im(m,c,`x`,`y`,i,e),f[a+1]=1-im(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},G=V,om=new B(0xffffff),sm=new Map;function cm(e=0xffffff){return e instanceof B?e:(sm.has(e)||sm.set(e,new B(e)),sm.get(e))}function lm(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function um(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new pe(r);return i.colorSpace=hn,i.wrapS=i.wrapT=nt,i.anisotropy=8,i}function K(e,t,n,r,i,a,o=`center`,s=600){e.textBaseline=`middle`,e.textAlign=o,e.font=s+` `+i+`px Inter, "Microsoft JhengHei", "Noto Sans TC", sans-serif`,e.fillStyle=a,e.fillText(t,n,r)}var dm=class{items=new Map;maps=new Map;loadedFiles=0;solids=new Map;loader=new T;plain=this.pbr(`base`,{roughness:.76});metal=this.pbr(`metal`,{roughness:.38,metalness:.52});glass=this.pbr(`glass`,{roughness:.14,metalness:.64,envMapIntensity:1.35});rubber=this.pbr(`rubber`,{roughness:.97});enamel=this.coat(`enamel`,{roughness:.3,metalness:.12,clearcoat:.44,clearcoatRoughness:.17,envMapIntensity:1.05});whiteLight=this.flat(`luminous`,{toneMapped:!1});concrete=this.pbr(`concrete`,{map:this.file(`concrete.jpg`),normalMap:this.file(`concrete-n.jpg`,!1),normalScale:new _(.48,.48),roughness:.9});gravel=this.pbr(`gravel`,{map:this.file(`asphalt.jpg`),roughness:1});tile=this.pbr(`tile`,{map:this.file(`tile.jpg`),roughness:.35});grass=this.lambert(`grass`,{map:this.file(`grass.jpg`)});matte=this.lambert(`matte`,{});file(e,t=!0){if(!this.maps.has(e)){let n=this.loader.load(`./surfaces/`+e,()=>{this.loadedFiles++});t&&(n.colorSpace=hn),n.wrapS=n.wrapT=nt,n.anisotropy=8,this.maps.set(e,n)}return this.maps.get(e)}pbr(e,t){return this.items.has(e)||this.items.set(e,new ft({side:2,vertexColors:!0,...t})),this.items.get(e)}coat(e,t){return this.items.has(e)||this.items.set(e,new ht({side:2,vertexColors:!0,...t})),this.items.get(e)}lambert(e,t){return this.items.has(e)||this.items.set(e,new et({side:2,vertexColors:!0,...t})),this.items.get(e)}flat(e,t){return this.items.has(e)||this.items.set(e,new ut({side:2,vertexColors:!0,...t})),this.items.get(e)}canvas(e,t,n,r){return this.maps.has(e)||this.maps.set(e,um(t,n,r)),this.maps.get(e)}form(e,t){return this.solids.has(e)||this.solids.set(e,t()),this.solids.get(e)}dispose(){this.items.forEach(e=>e.dispose()),this.maps.forEach(e=>e.dispose()),this.solids.forEach(e=>e.dispose())}},fm=[0,0,1,1],pm=new G,mm=new G(0,1,0),hm=class{bank;origin;roundSegments=2;bins=new Map;constructor(e,t=pm){this.bank=e,this.origin=t}data(e){return this.bins.has(e)||this.bins.set(e,{pos:[],uv:[],colors:[],indices:[],smooth:[]}),this.bins.get(e)}triangle(e,t,n,r,i,a=1){let o=this.data(i),s=o.pos.length/3,{r:c,g:l,b:u}=cm(r);for(let r of[e,t,n])o.pos.push(r.x-this.origin.x,r.y-this.origin.y,r.z-this.origin.z),o.colors.push(c,l,u),o.uv.push(r.x/a,-r.z/a);o.indices.push(s,s+1,s+2)}contact(e,t,n,r=0){let i=`ground-contact`,a=this.bank.canvas(i,64,64,e=>{let t=e.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,`#131419eb`),t.addColorStop(.45,`#15161bc0`),t.addColorStop(1,`#15161b00`),e.fillStyle=t,e.fillRect(0,0,64,64)}),o=this.bank.flat(i,{map:a,transparent:!0,depthWrite:!1,opacity:.64,forceSinglePass:!0}),s=Math.cos(r),c=Math.sin(r),l=(r,i)=>new G(e.x+r*t*s+i*n*c,e.y+.028,e.z-r*t*c+i*n*s);this.quad(l(-.5,.5),l(.5,.5),l(.5,-.5),l(-.5,-.5),om,o)}quad(e,t,n,r,i=om,a=this.bank.plain,o=fm,s=1){let c=this.data(a),l=c.pos.length/3,{x:u,y:d,z:f}=this.origin,{r:p,g:m,b:h}=cm(i);c.pos.push(e.x-u,e.y-d,e.z-f,t.x-u,t.y-d,t.z-f,n.x-u,n.y-d,n.z-f,r.x-u,r.y-d,r.z-f),c.colors.push(p*s,m*s,h*s,p*s,m*s,h*s,p,m,h,p,m,h),c.uv.push(o[0],o[1],o[2],o[1],o[2],o[3],o[0],o[3]),c.indices.push(l,l+1,l+2,l,l+2,l+3)}panel(e,t,n,r=om,i=this.bank.plain,a=0,o=fm){let s=new G(Math.cos(a)*t/2,0,-Math.sin(a)*t/2),c=e.clone().sub(s),l=e.clone().add(s);this.quad(c.clone().addScaledVector(mm,-n/2),l.clone().addScaledVector(mm,-n/2),l.addScaledVector(mm,n/2),c.addScaledVector(mm,n/2),r,i,o)}prism(e,t,n,r,i,a=this.bank.plain,o=0){let s=(i,a,o)=>e.clone().addScaledVector(t,i).addScaledVector(n,a).addScaledVector(r,o),c=s(-1,-1,1),l=s(1,-1,1),u=s(1,1,1),d=s(-1,1,1),f=s(-1,-1,-1),p=s(1,-1,-1),m=s(1,1,-1),h=s(-1,1,-1),g=o?2*t.length()/o:1,_=o?2*n.length()/o:1,v=o?2*r.length()/o:1;this.quad(c,l,u,d,i,a,[0,0,g,_],.85),this.quad(p,f,h,m,i,a,[0,0,g,_],.85),this.quad(f,c,d,h,i,a,[0,0,v,_],.85),this.quad(l,p,m,u,i,a,[0,0,v,_],.85),this.quad(d,u,m,h,i,a,[0,0,g,v]),this.quad(f,p,l,c,i,a,[0,0,g,v])}box(e,t,n,r,i,a=this.bank.plain,o=0,s=0){let c=Math.cos(o),l=Math.sin(o);this.prism(e,new G(c*t/2,0,-l*t/2),new G(0,n/2,0),new G(l*r/2,0,c*r/2),i,a,s)}beam(e,t,n,r,i,a=this.bank.plain,o=0){let s=t.clone().sub(e).multiplyScalar(.5),c=new G().crossVectors(mm,s);c.lengthSq()<1e-8&&c.set(1,0,0),c.setLength(n*.5);let l=new G().crossVectors(s,c).setLength(r*.5);this.prism(e.clone().add(s),c,l,s,i,a,o)}shape(e,t,n,r=this.bank.plain,i,a){let o=this.data(r),s=o.pos.length/3,{position:c,uv:l}=e.attributes,u=e.index,d=new G,f=cm(n),p=i?new ct().setFromEuler(i):null;e.attributes.normal&&o.smooth.push({start:s,normal:e.attributes.normal,rotation:p,scale:a});for(let e=0;e<c.count;e++)d.fromBufferAttribute(c,e),a&&d.multiply(a),p&&d.applyQuaternion(p),d.add(t).sub(this.origin),o.pos.push(d.x,d.y,d.z),o.colors.push(f.r,f.g,f.b),o.uv.push(l?.getX(e)??0,l?.getY(e)??0);for(let e=0;e<(u?.count??c.count);e++)o.indices.push(s+(u?.getX(e)??e))}rounded(e,t,n,r,i,a,o=this.bank.plain,s){let c=this.roundSegments,l=this.bank.form([t,n,r,i,c].join(`,`),()=>new am(t,n,r,c,i));this.shape(l,e,a,o,s)}tube(e,t,n,r,i=this.bank.plain,a=10){let o=this.bank.form(`tube`+a,()=>new oe(1,1,1,a,1)),s=t.clone().sub(e),c=s.length(),l=new ln().setFromQuaternion(new ct().setFromUnitVectors(mm,s.normalize()));this.shape(o,e.clone().lerp(t,.5),r,i,l,new G(n,c,n))}build(e=!0,t=!0){let n=new b;n.position.copy(this.origin);for(let[r,i]of this.bins){let a=new lt;a.setAttribute(`position`,new S(i.pos,3)),a.setAttribute(`uv`,new S(i.uv,2)),a.setAttribute(`color`,new S(i.colors,3)),a.setIndex(i.indices),a.computeVertexNormals();let o=new G;for(let{start:e,normal:t,rotation:n,scale:r}of i.smooth)for(let i=0;i<t.count;i++)o.fromBufferAttribute(t,i),r&&r.x&&r.y&&r.z&&o.divide(r).normalize(),n&&o.applyQuaternion(n),a.attributes.normal.setXYZ(e+i,o.x,o.y,o.z);a.computeBoundingSphere();let s=new P(a,r);s.castShadow=e&&!r.transparent&&!(r instanceof ut),s.receiveShadow=t,n.add(s)}return this.bins.clear(),n}};function gm(e){let t=new Set;e.traverse(e=>{e instanceof k&&e.dispose(),e instanceof P&&!t.has(e.geometry)&&(e.geometry.dispose(),t.add(e.geometry))}),e.removeFromParent()}var _m=Math.PI/180,q=(e,t,n)=>new G(e,t,n),J=0xe0dfd5,Y=0xbac3c4,eh=3686985,th=7115421,nh=q(0,1,0);function rh(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.y>n!=s.y>n&&t<(s.x-o.x)*(n-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r}function ih(e){let t=e.file(`office.webp`),n=e.canvas(`office-lights`,768,768,e=>{let t=lm(442);e.fillStyle=`#000`,e.fillRect(0,0,768,768);for(let n=0;n<6;n++)for(let r=0;r<6;r++){if(t()<.53)continue;let i=[`#98b6d6`,`#f7dbb0`,`#dca771`,`#dead70`,`#b4b4a4`][Math.floor(t()*5)],a=e.createLinearGradient(0,n*128+31,0,n*128+101);a.addColorStop(0,i),a.addColorStop(.71,i+`ac`),a.addColorStop(1,i+`34`),e.fillStyle=a,e.fillRect(r*128+7,n*128+31,114,70),e.fillStyle=`#0007`;for(let t=0;t<70;t+=6)e.fillRect(r*128+7,n*128+31+t,114,1.4);e.fillRect(r*128+62,n*128+31,4,70)}});return e.pbr(`office-glass`,{map:t,metalness:.29,roughness:.27,envMapIntensity:1.3,emissiveMap:n,emissive:0xfff5ea,emissiveIntensity:0})}function ah(e){let t=`terminal-glazing`,n=e.canvas(t,1024,512,e=>{let t=lm(755);for(let n=0;n<8;n++){let r=n*128;for(let n=0;n<2;n++){let i=n*256,a=e.createLinearGradient(0,i,0,i+256);a.addColorStop(0,`#2c414b`),a.addColorStop(.12,`#91b2b8`),a.addColorStop(.72,`#638795`),a.addColorStop(1,`#384c53`),e.fillStyle=a,e.fillRect(r,i,128,256),e.fillStyle=`rgba(20,36,40,`+t()*.32+`)`,e.fillRect(r,i,128,256),e.fillStyle=`#263f4a92`,e.fillRect(r,i+180+t()*35,128,70);for(let n=0;n<3;n++)e.fillStyle=n===0?`#c9e3df74`:`#36585c66`,e.fillRect(r,i+38+n*71,128,1+t()*2);e.fillStyle=`#20333d`,e.fillRect(r,i,4,256),e.fillRect(r,i,128,5),e.fillStyle=`#b2bdbd`,e.fillRect(r+4,i,2,256),e.fillRect(r,i+5,128,2)}}});return e.pbr(t,{map:n,roughness:.16,metalness:.54,envMapIntensity:1.35,emissiveMap:n,emissive:0xffc585,emissiveIntensity:.04})}function oh(e){let t=e.file(`concourse.webp`);return e.pbr(`concourse`,{map:t,metalness:.26,roughness:.23,envMapIntensity:1.48,emissiveMap:t,emissive:0xffce88,emissiveIntensity:0})}function sh(e,t){let n=t?`standing-seams`:`station-stone`,r=e.canvas(n,512,512,e=>{let n=lm(t?852:413);e.fillStyle=t?`#b2b6b9`:`#998e89`,e.fillRect(0,0,512,512);let r=t?32:128,i=t?256:64;for(let a=0;a<512;a+=r)for(let o=0;o<512;o+=i){let s=228+n()*17;e.fillStyle=`rgb(`+s+`,`+s+`,`+(s-1)+`)`,e.fillRect(a+1.43,o+1,r-1.46,i-1),e.fillStyle=t?`#ffffff`:`#ffffff70`,e.fillRect(a+1.6,o+1,1.38,i-1)}for(let t=0;t<22e3;t++)e.fillStyle=t%2?`#ffffff66`:`#413d3620`,e.fillRect(n()*512,n()*512,n()*1.93,n()*1.45)});return e.pbr(n,{map:r,bumpMap:r,bumpScale:.018,roughness:t?.47:.69,metalness:t?.32:.035})}var ch=class{bank;id;solid;deck;windows;glass;lobby;stone;roofing;lawn;glow;spill;signage;atlas;rows=new Map;water=[];closePeople;constructor(e,t,n=!1){this.id=t,this.closePeople=n,this.bank=e,this.solid=new hm(e),this.deck=new hm(e),this.windows=ih(e),this.glass=ah(e),this.lobby=oh(e),this.stone=sh(e,!1),this.roofing=sh(e,!0),this.lawn=e.lambert(`lawn`,{map:e.file(`grass.jpg`)}),this.lawn.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
        vec3 albedo=texture2D(map,vMapUv).rgb;
        diffuseColor.rgb*=.48+dot(albedo,vec3(1.26,1.54,.24));
      `)},this.glow=e.pbr(`plaza-lights`,{roughness:.47,emissive:0xffce8b,emissiveIntensity:.08}),this.spill=e.flat(`plaza-spill`,{transparent:!0,blending:2,depthWrite:!1,forceSinglePass:!0,opacity:0,map:e.canvas(`plaza-spill`,64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,31);t.addColorStop(0,`#fff7e4`),t.addColorStop(.34,`#ffdba977`),t.addColorStop(1,`#ffcb8400`),e.fillStyle=t,e.fillRect(0,0,64,64)})});let r=`station-atlas-`+t;this.atlas=e.canvas(r,1024,1024,()=>{}),this.signage=e.flat(r,{map:this.atlas,alphaTest:.43,toneMapped:!1})}frame(e=0,t=0,n=0){return new lh(this,e,t,n*_m)}wet(e,t){return this.water.some(n=>rh(n,e,t))}canPlant({x:e,z:t},n){if(this.wet(e,t)||this.id===5&&Math.hypot(e+118,t+316)<25)return!1;for(let{aim:r,eye:i}of ci[this.id]){if(i[1]>50)continue;let a=r[0]-i[0],o=r[2]-i[2],s=((e-i[0])*a+(t-i[2])*o)/(a*a+o*o);if(s<-.12||s>1.03||i[1]+(r[1]-i[1])*s>n*1.45)continue;let c=Math.min(21,Math.hypot(a,o)*.18)+n*.4;if(Math.hypot(e-i[0]-a*s,t-i[2]-o*s)<c)return!1}return!0}text(e,t,n,r,i=!1){let a=e+`/`+t+`/`+n+`/`+r+`/`+i;if(!this.rows.has(a)){let o=this.rows.size;if(o>=16)throw Error(`Station sign atlas full`);this.rows.set(a,o);let s=this.atlas.image?.getContext(`2d`);if(s){if(s.save(),s.translate(o%2*512,Math.floor(o/2)*128),s.clearRect(0,0,512,128),n&&(s.fillStyle=n,s.fillRect(0,0,512,128)),i){s.translate(0,128),s.rotate(-Math.PI/2),K(s,`↑`,64,43,71,r),s.fillStyle=`#ff862d`,s.fillRect(8,94,112,8);for(let[t,n]of[...e].entries())K(s,n,43,148+t*61,48,r);s.translate(96,115),s.rotate(Math.PI/2),K(s,t,0,0,23,r,`left`)}else K(s,e,256,t?46:64,Math.min(t?65:88,458/Math.max(1,e.length)),r,`center`,750),t&&K(s,t,256,101,Math.min(29,775/t.length),r);s.restore(),this.atlas.needsUpdate=!0}}let o=this.rows.get(a),s=o%2*.5,c=1-Math.floor(o/2)/8;return[s+.002,c-.123,s+.498,c-.002]}done(){let e=new b;return e.add(this.deck.build(!1),this.solid.build()),e}},lh=class{site;b;bank;yaw;center;right;out;constructor(e,t,n,r){this.site=e,this.b=e.solid,this.bank=e.bank,this.center=q(t,0,n),this.yaw=r,this.right=q(Math.cos(r),0,-Math.sin(r)),this.out=q(Math.sin(r),0,Math.cos(r))}at(e,t,n){return this.center.clone().addScaledVector(this.right,e).addScaledVector(nh,t).addScaledVector(this.out,n)}box(e,t,n,r,i,a,o,s=this.bank.plain,c=0){!c&&(s===this.bank.metal||s===this.bank.plain)&&r>11&&a>8&&i<2.9&&t>7?(s=this.site.roofing,c=11):!c&&s===this.bank.plain&&i>3&&Math.max(r,a)>7&&(s=this.site.stone,c=8),this.b.box(this.at(e,t,n),r,i,a,o,s,this.yaw,c)}strut(e,t,n,r,i=J,a=this.bank.metal){this.b.beam(e,t,n,r,i,a)}sign(e,t,n,r,i,a,o=``,s=``,c=`#fff9e7`){this.b.panel(this.at(e,t,n),r,i,0xffffff,this.site.signage,this.yaw,this.site.text(a,o,s,c))}block(e,t,n,r,i,a,o,s=this.site.windows,c=4,l=3.5,u=Y){s===this.site.glass&&i<25&&t<15&&(s=this.site.lobby);let d=s===this.site.glass,f=s===this.site.lobby,p=f?1:Math.max(1,Math.round(i/c))/(d?2:6),m=[-r/2,r/2,r/2,-r/2],h=[a/2,a/2,-a/2,-a/2];for(let c=0;c<4;c++){let u=(c+1)%4,g=f?Math.max(1,Math.round((c%2?a:r)/Math.max(12,i*1.9))):Math.max(1,Math.round((c%2?a:r)/l))/(d?8:6),_=(r,i)=>this.at(e+m[r],t+i,n+h[r]);this.b.quad(_(c,0),_(u,0),_(u,i),_(c,i),o,s,[0,0,g,p],.68)}this.box(e,t+i,n,r+.28,.38,a+.28,u,this.bank.metal)}pad(e,t,n,r,i=0xc2c0b7,a=.14,o=this.bank.tile){let s=this.at(e-n/2,a,t+r/2),c=this.at(e+n/2,a,t+r/2),l=this.at(e+n/2,a,t-r/2),u=this.at(e-n/2,a,t-r/2),d=o===this.bank.tile?this.site.stone:o===this.bank.grass?this.site.lawn:o;this.site.deck.quad(s,c,l,u,i,d,[0,0,n/6,r/6])}lighting(e,t,n,r,i=.37){this.site.deck.quad(this.at(e-n/2,i,t+r/2),this.at(e+n/2,i,t+r/2),this.at(e+n/2,i,t-r/2),this.at(e-n/2,i,t-r/2),0xffdb9b,this.site.spill)}doors(e,t,n=4,r=.18){let i=n*2.5;this.box(e,r+1.96,t,i+.64,4,.5,2107694,this.bank.metal);for(let i=0;i<n;i++){let a=e+(i-(n-1)/2)*2.5;for(let e of[-1,1]){let n=(2*i+ +(e>0))%12/12;this.b.panel(this.at(a+e*.607,r+1.63,t+.266),1.14,3.16,0xb4c7ce,this.site.lobby,this.yaw,[n,0,n+1/12,.334]),this.box(a+e*.607,r+1.35,t+.284,1.16,.085,.04,0xe7b773),this.box(a+e*.607,r+.22,t+.28,1.16,.24,.04,Y)}this.box(a+1.23,r+1.88,t+.29,.103,3.75,.08,Y,this.bank.metal),this.box(a,r+3.76,t+.29,2.42,.11,.06,J,this.site.glow)}}},uh=0x9ca8ac,dh=0xe4e7e6,fh=3555142,ph=[6325655,9082525,4485773,7644334,0xbcc8cc,7707798,0xd3d5cf,0xc2b990,0xc2c7b8,0xc4c4ae,0xa4b9b9,0xbdbbbc];function mh(e,t,n){let r=`station`+t+`:`+n,i=e.canvas(r,1024,256,e=>{e.fillStyle=`#f8faf9`,e.fillRect(0,0,1024,256),e.fillStyle=`#ec6018`,e.fillRect(0,181,1024,75);let r=ir[t];K(e,r.zh.split(``).join(`  `),512,66,96,`#121d25`),K(e,r.en,512,148,43,`#172329`);for(let r of[-1,1]){let i=ir[t+r*n];if(!i)continue;let a=r===-1?`left`:`right`;K(e,i.zh,r===-1?36:988,82,43,`#394047`,a),K(e,i.en,r===-1?36:988,133,31,`#394047`,a),K(e,r===-1?`←`:`→`,r===-1?36:988,209,74,`white`,a)}K(e,`台 灣 高 鐵     T H S R`,512,222,32,`#ffffff`)});return e.pbr(r,{map:i,emissiveMap:i,emissive:0xffffff,emissiveIntensity:.52})}function hh(e,t){let n=`car-sign`+t,r=e.canvas(n,192,224,e=>{e.fillStyle=`#18232c`,e.fillRect(0,0,192,224),e.fillStyle=`#068990`,e.fillRect(0,0,192,66),K(e,`車廂 CAR`,96,36,33,`#ffffff`),K(e,String(t),96,142,114,`#ffffff`)});return e.pbr(n,{map:r,emissiveMap:r,emissive:0xffffff,emissiveIntensity:.61})}function gh(e){let t=e.canvas(`dots`,128,128,e=>{e.fillStyle=`#f2b325`,e.fillRect(0,0,128,128);for(let t=0;t<6;t++)for(let n=0;n<6;n++){let r=(t+.5)*128/6,i=(n+.5)*128/6,a=e.createRadialGradient(r-2,i-2,0,r,i,6);a.addColorStop(0,`#fff285`),a.addColorStop(.69,`#f4ca2c`),a.addColorStop(1,`#a16b0f`),e.fillStyle=a,e.beginPath(),e.arc(r,i,5.5,0,Math.PI*2),e.fill()}e.strokeStyle=`#ae8221`,e.lineWidth=2,e.strokeRect(0,0,128,128)});return e.pbr(`tactile`,{map:t,bumpMap:t,bumpScale:.006,roughness:.75})}function _h(e,t,n){let r=`platform-board-`+t+`-`+n,i=e.canvas(r,1024,256,()=>{});return i.userData.id=t,i.userData.side=n,e.flat(r,{map:i,toneMapped:!1})}function eg(e,t,n,r){for(let[i,a]of e.maps){if(!i.startsWith(`platform-board-`))continue;let{id:e,side:o}=a.userData,s=t===0?1:t===ir.length-1?-1:-o,c=t+`-`+Math.floor(n/10);if(a.userData.stamp===c&&a.userData.schedule===r)continue;a.userData.stamp=c,a.userData.schedule=r;let l=ur(r,t,s,n-30)[0],u=[t,l?.s.id,l?.s.to,l?.t].join(`/`);if(a.userData.text===u)continue;a.userData.text=u;let d=a.image.getContext(`2d`);if(d.fillStyle=`#101a22`,d.fillRect(0,0,1024,256),K(d,s===1?`南下   Southbound`:`北上   Northbound`,38,47,43,`#ebfafa`,`left`),l){let e=ir[l.s.to];K(d,cr(l.t),744,51,60,`#edf7ea`,`right`),K(d,l.s.id,37,147,92,`#ffb94d`,`left`),K(d,`→`,354,144,68,`#a4b8b5`),K(d,e.zh,573,139,81,`#ffca70`),K(d,e.en,573,218,45,`#deefdd`),K(d,`車次   Train`,42,219,36,`#b3c5c6`,`left`)}else K(d,`本日末班車已開出`,36,141,57,`#ffca70`,`left`),K(d,`No more departures today`,38,211,43,`#deefdd`,`left`);d.fillStyle=`#007e85`,d.fillRect(787,0,237,256),K(d,`月台  Platform`,907,46,27,`#ffffff`),K(d,String(e),905,158,147,`#ffffff`),a.needsUpdate=!0}}function tg(e){let t=e.canvas(`exit-sign`,512,128,e=>{e.fillStyle=`#15191b`,e.fillRect(0,0,512,128),K(e,`↓  出口  Exit`,262,64,71,`#ffdc46`)});return e.flat(`exit-sign`,{map:t,toneMapped:!1})}function ng(e,t,n,r,i,a,o){let{metal:s,concrete:c,plain:l,whiteLight:u}=e.bank,{roof:d,underground:f}=ea[i],p=er(i),m=ta(i),h=Math.max(m.at(-1)+5.78,p.at(-1)+3.45),g=f?7.26:9.6,_=e=>{let t=e/h;switch(d){case 0:return 0;case 1:return 3.15*Math.abs(t);case 2:return 3.7*(1-t*t);case 3:return 3.9*Math.cos(t*1.67);case 4:return 2*Math.sin(t*3.14+1.5)+2.3;case 5:return 2.5*Math.abs(Math.sin(t*3.1));case 6:return 1.2+2.86*Math.abs(t);default:return 4.1-3.15*Math.abs(t)}},v=f?4:14,y=f?c:sh(e.bank,!0),b=f?u:e.bank.pbr(`platform-skylight`,{roughness:.19,metalness:.46,envMapIntensity:1.22,emissive:2177859,emissiveIntensity:.33});for(let r=0;r<v;r++){let i=h*(2*r/v-1),o=h*(2*(r+1)/v-1),c=g+_(i),l=g+_(o),u=!f&&(r===2||r===11||r===6);if(e.quad(t.at(i,c),t.at(o,l),n.at(o,l),n.at(i,c),u?7902110:f?0xa7acac:0xe4e8e8,u?b:y,[0,0,f?1:.43,2]),!f){if(r===0||r===v-1){let a=r===0?i:o,u=(r===0?c:l)-.32;e.beam(t.at(a,u),n.at(a,u),.45,.93,0xd8dcdd,s)}u&&e.beam(t.at(i,c+.08),t.at(o,l+.08),.16,.18,dh,s)}a&&(e.beam(t.at(i,c-.16),n.at(i,c-.16),.105,.31,uh,s),e.beam(t.at(i,c-.12),t.at(o,l-.12),.18,.38,dh,s),f||(e.beam(t.at(i,c-1.03),t.at(o,l-1.03),.14,.14,dh,s),e.beam(t.at(i,c-1),t.at(o,l-.2),.072,.078,uh,s),e.beam(t.at(i,c-.2),t.at(o,l-1),.072,.078,uh,s)))}if(f)for(let r of[-1,1]){e.beam(t.at(r*h,3),n.at(r*h,3),.35,g+2.2,0xc9cacc,c,3);for(let a of[1.67,3.2,4.75])e.beam(t.at(r*(h-.2),a),n.at(r*(h-.2),a),.12,.25,ph[i],l);if(a){e.beam(t.at(r*(h-.29),1.03),n.at(r*(h-.29),1.03),.24,.13,2567472,s);for(let i=0;i<3;i++)e.beam(t.at(r*(h-.32),.93-i*.143),n.at(r*(h-.32),.93-i*.143),.079,.08,5392189,s)}}if(a)for(let n of p)e.beam(t.at(n,g+_(n)-.52),t.at(n,5.16),.064,.064,fh,s),e.beam(t.at(n-.33,5.16),t.at(n+.33,5.16),.073,.07,0xbfc3c5,s);for(let[d,p]of m.entries()){let m=g+_(p),h=o||(p>0?1:-1);if(e.box(t.at(p,(m+1.05)/2),.72,m-1.03,.72,ph[i],f?l:c,t.yaw,1.8),e.box(t.at(p,1.44),.83,.86,.83,5659488,s,t.yaw),a){if(e.box(t.at(p,3.14),.75,.22,.75,ph[i],l,t.yaw),!f)for(let n of[-1,1])e.beam(t.at(p,m-4.8),t.at(p+3.5*n,m-1.01),.217,.3,dh,s);for(let r of[p-2.89,p+2.89]){let i=f?4.98:6.3;e.beam(t.at(r,i),n.at(r,i),.35,.15,uh,s),e.beam(t.at(r,i-.105),t.at(r,i-.105,9.68),.24,.064,0xfff4dc,u),e.beam(t.at(r,i),t.at(r,g+_(r)),.045,.045,uh,s)}if(!(Math.abs(r-ir[i].m)>208)){if(r%40==0||Math.abs(r%40)===20){let n=r%40!=0;for(let n of[-1,1])e.beam(t.at(p+n*1.05,4.23,3.2),t.at(p+n*1.05,m-.2,3.2),.043,.043,fh,s);e.box(t.at(p,3.99,3.2),3.24,.87,.14,2107437,s,t.yaw);for(let r of[-1,1]){let a=n?_h(e.bank,o?o>0?2:1:d+1,h):mh(e.bank,i,-r);e.panel(t.at(p,3.99,3.2+r*.074),3.17,.79,0xffffff,a,t.yaw+(r===1?Math.PI:0))}}if(r%40==0){e.box(t.at(p+1.69*h,2.51),.144,1.02,4.09,1449247,s,t.yaw);for(let n of[-1,1])e.panel(t.at(p+1.69*h-.077*n,2.51),3.98,.96,0xffffff,mh(e.bank,i,-n),t.yaw-n*Math.PI/2);for(let n of[-1,1])e.box(t.at(p+1.69*h,1.76,1.6*n),.093,1.14,.092,uh,s,t.yaw)}}}}}var rg=pi.flatMap(e=>[{car:e,at:ei(e,1,0)},{car:e,at:ei(e,1,1)}]);function ig(e){let t=e.canvas(`boarding-marks`,1536,384,e=>{for(let t of pi){let n=(t-1)%4,r=Math.floor((t-1)/4);e.save(),e.translate(n*384,r*128),e.fillStyle=t===7?`#1a5276`:`#373c3c`,e.fillRect(0,0,384,128),e.lineWidth=3,e.strokeStyle=`#e6ddbc`,e.strokeRect(10,10,364,108),K(e,`車 廂`,94,45,41,`#f6e5b3`),K(e,`C A R`,94,90,33,`#f6e5b3`),K(e,String(t),255,66,94,`#fff8ce`),e.restore()}});return e.pbr(`boarding-marks`,{map:t,roughness:.72})}function ag(e,t,n,r,i,a,o){let{metal:s}=e.bank,c=a+o*gi/2;e.beam(t.at(c,1.14),n.at(c,1.14),.11,.22,0xe6e4d9),e.beam(t.at(c-.48*o,1.254),n.at(c-.48*o,1.254),.35,.019,0xffffff,gh(e.bank),.35),e.beam(t.at(c-.79*o,1.255),n.at(c-.79*o,1.255),.072,.02,dh),e.beam(t.at(c+.032*o,.91),n.at(c+.032*o,.91),.119,.19,7632763,s);let l=e.bank.pbr(`edge-lights`,{emissive:0xff2111,emissiveIntensity:.23,roughness:.24});for(let n=0;n<4;n++)e.box(t.at(c-o*.16,1.261,n*2.5),.096,.026,.23,9248791,l,t.yaw);let u=r-ir[i].m;for(let{car:n,at:r}of rg){let i=r-u;if(i<0||i>=10)continue;let a=(n-1)%4/4,s=1-Math.floor((n-1)/4)/3,l=(e,n)=>t.at(c-e*o,1.252,i+n*o);e.quad(l(1.22,.5),l(1.22,-.5),l(.88,-.5),l(.88,.5),0xffffff,ig(e.bank),[a,s-1/3,a+.25,s]);for(let t of[-1,1])e.beam(l(.88,.57*t),l(2.27,.89*t),.05,.007,0xea7229),e.beam(l(2.27,.89*t),l(3.21,.89*t),.05,.007,0xea7229)}for(let n=1;n<=12;n++){let r=gr(n-1)-u;if(r<0||r>=10)continue;let a=c-1.41*o;e.box(t.at(a,3.87,r),.62,.72,.083,fh,s,t.yaw);for(let i of[-1,1])e.panel(t.at(a,3.87,r+i*.045),.58,.68,0xffffff,hh(e.bank,n),t.yaw+(i===1?Math.PI:0));e.beam(t.at(a,4.2,r),t.at(a,ea[i].underground?4.94:6.32,r),.041,.041,uh,s)}}function og(e,t,n,r,i,a){let{metal:o,rubber:s,whiteLight:c}=e.bank,l=n-ir[r].m,u=Math.round(l/100)*100-l;if(u>=0&&u<10){e.box(t.at(i,2.35,u),2.48,2.21,5.62,4477019,o,t.yaw),e.box(t.at(i,3.51,u),2.58,.14,5.88,0xd6d8da,o,t.yaw);for(let n of[-1,1])e.box(t.at(i+1.246*n,2.87,u),.037,.147,5.54,8972225,c,t.yaw),e.box(t.at(i+1.252*n,2.38,u),.035,.73,4.86,3361360,e.bank.glass,t.yaw),e.panel(t.at(i,3.16,u+n*2.821),1.94,.485,0xffffff,tg(e.bank),t.yaw+(n===1?Math.PI:0))}if(!(Math.abs(n%40)!==20||Math.abs(l)<8||Math.abs(l)>188))for(let n=0;n<5;n++){let r=2+n*.62;e.box(t.at(i-1.11*a,1.72,r),.45,.09,.59,9410718,o,t.yaw),e.box(t.at(i-.87*a,1.988,r),.072,.56,.59,0xb5bdc0,o,t.yaw),e.box(t.at(i-1.05*a,1.48,r),.089,.44,.11,4016725,o,t.yaw),e.box(t.at(i-1.1*a,1.868,r+.286),.36,.046,.043,4278090,s,t.yaw)}}function sg(e,t,n,r,i,a,o=0){let{metal:s,concrete:c,tile:l}=e.bank,{underground:u,kind:d}=ea[i],f=Math.abs(r-ir[i].m),p=ta(i),m=Math.max(p.at(-1)+5.78,er(i).at(-1)+3.45);if(e.beam(t.at(0,-1.27),n.at(0,-1.27),m*2,1.23,0x999d9d,c,5),!u&&r%30==0)for(let n of[p[0],0,p.at(-1)])e.box(t.at(n,-18),3.46,34,3.56,0xb5b6b3,c,t.yaw,5);if((u||f<210)&&ng(e,t,n,r,i,a,o),!(f>208))for(let o of p){let f=o>0?1:-1;if(e.beam(t.at(o,.37),n.at(o,.37),gi,1.62,0xdad9d3,c,3),e.beam(t.at(o,1.202),n.at(o,1.202),gi+.09,.085,0xc7c9c6,l,2.7),a){if(ag(e,t,n,r,i,o,-f),d!==`side`)ag(e,t,n,r,i,o,f);else if(!u){let r=o+3.87*f;for(let i of[1.51,2.04,2.37])e.beam(t.at(r,i),n.at(r,i),.063,.065,uh,s);e.box(t.at(r,1.82),.09,1.16,.09,uh,s,t.yaw),e.quad(t.at(r,1.33),n.at(r,1.33),n.at(r,2.35),t.at(r,2.35),9742769,e.bank.pbr(`barrier`,{transparent:!0,opacity:.36,depthWrite:!1,roughness:.17,metalness:.42}))}og(e,t,r,i,o,f)}}}var cg=0xb8babe,lg=7693398,ug=3683896,dg=5133657,fg=50;function pg(e,t,n,r,i,a){let{concrete:o,metal:s,plain:c}=e.bank,l=(e,n=0)=>t.at(r+n,e),u=(e,t=0)=>n.at(i+t,e);e.beam(l(-.335),u(-.335),2.64,.268,0xddddda,o,3);for(let t of[-1,1]){let n=ri*t;a?(e.beam(l(-.157,n),u(-.157,n),.154,.03,5196096,s),e.beam(l(-.091,n),u(-.091,n),.043,.128,lg,s),e.beam(l(-.022,n),u(-.022,n),.079,.044,0xe9e9df,s)):e.beam(l(-.086,n),u(-.086,n),.105,.172,cg,s)}if(!a)return;let d=t.position.distanceTo(n.position),f=Math.max(1,Math.round(d/.625));for(let t=0;t<f;t++){let n=(t+.5)/f,r=l(-.181).lerp(u(-.181),n),i=Math.atan2(l(0).x-u(0).x,l(0).z-u(0).z);e.box(r,2.36,.079,.235,t%8?0xb8b6ac:0xadaca3,c,i);for(let t of[-1,1])e.box(l(-.13,t*ri).lerp(u(-.13,t*ri),n),.349,.035,.173,ug,s,i)}}function mg(e,t,n,r,i,a){let{concrete:o,metal:s}=e.bank,c=(r+i)*.5;e.beam(t.at(0,-1.42),n.at(0,-1.42),c*2-2.6,1.18,0xa3a6ab,o,4),e.beam(t.at(0,-2.25),n.at(0,-2.25),c*2-4,.72,8554381,o,5);for(let c of[-1,1])if(e.beam(t.at(r*c,.32),n.at(i*c,.32),.25,1.98,0xe1dfd2,o,3.25),e.beam(t.at(r*c,1.35),n.at(i*c,1.35),.34,.12,0xaaa999,s),a){e.beam(t.at((r-.2)*c,.11),n.at((i-.2)*c,.11),.094,.11,8881790,s),e.beam(t.at((r-.56)*c,-.29),n.at((i-.56)*c,-.29),.75,.32,0x999996,o,3);for(let a=0;a<2;a++){let o=t.at((r-.23)*c,.97+a*.17),l=n.at((i-.23)*c,.97+a*.17);e.beam(o,l,.036,.036,9936289,s)}}}function hg(e,t,n,r,i,a,o){let{concrete:s,metal:c,whiteLight:l}=e.bank;function u(e,t,n,r=0){return e.at((t+r)*Math.cos(n),1.65+(6.18+r)*Math.sin(n))}for(let r=0;r<24;r++){let l=r*Math.PI/24,d=(r+1)*Math.PI/24,f=r/24>.36&&r/24<.64?8486e3:0xb3aea3;e.quad(u(t,i,l),u(n,a,l),u(n,a,d),u(t,i,d),f,s,[0,r*.31,2.5,(r+1)*.31]),o&&e.beam(u(t,i,l,-.06),u(t,i,d,-.06),.045,.076,6381920,c)}for(let u of[-1,1])if(e.beam(t.at(i*u,.57),n.at(a*u,.57),.17,2.26,0xb2ada6,s,4),e.beam(t.at((i-.53)*u,.04),n.at((a-.53)*u,.04),1.06,1.04,9671570,s,3),e.beam(t.at((i-.97)*u,.57),n.at((a-.97)*u,.57),.105,.042,0xf9c74b),o){for(let r=0;r<4;r++){let o=1.03+r*.16;e.beam(t.at((i-.16)*u,o),n.at((a-.16)*u,o),.115,.1,r===0?9525065:6580066,c)}e.beam(t.at((i-.29)*u,2.86),n.at((a-.29)*u,2.86),.18,.27,3883332,c),r%20==0&&(e.box(t.at((i-.38)*u,2.86,1),.18,.21,2.46,0xfff1cd,l,t.yaw),e.box(t.at((i-.185)*u,1.89,2.5),.11,.49,.32,0xb8231f,c,t.yaw))}}function gg(e,t,n,r,i){let{concrete:a,metal:o}=e.bank,s=10.75,c=n+3.35,l=(e,n,i=0)=>t.at(e,n,i*r),u=(e,t,r=0)=>l((n+t)*Math.cos(e),1.65+(6.18+t)*Math.sin(e),r);for(let t=0;t<24;t++){let r=Math.PI*t/24,i=Math.PI*(t+1)/24;e.quad(u(r,0,-.72),u(r,0),u(i,0),u(i,0,-.72),9144704,a,[0,0,.4,.3]),e.quad(u(r,0,-.72),u(r,.93,-.72),u(i,.93,-.72),u(i,0,-.72),t%3?0xe0dfd6:0xcecdc5,a,[0,0,.48,.33]),e.quad(u(r,.93,-.72),u(r,.93),u(i,.93),u(i,.93,-.72),0xa1a19b,a,[0,0,.43,.32]);let o=(n+.91)*Math.cos(r),c=(n+.91)*Math.cos(i);e.quad(u(r,.91),l(o,s),l(c,s),u(i,.91),0xbab9af,a,[0,o/3,(9.1-7.09*Math.sin(r))/3,c/3]),e.beam(u(r,0,-.72),u(i,0,-.72),.13,.195,0xb5b5ac,a,1),t%2||e.beam(u(r,0,-.725),u(r,.93,-.725),.017,.02,8288880)}for(let r of[-1,1]){let i=n+.89;e.box(l(r*(n+.465),.21,-.33),.934,2.88,.75,0xbcbcb3,a,t.yaw,2),e.box(l(r*(i+c)/2,3.175,.23),c-i,15.15,.46,0xbab9af,a,t.yaw,3.1),e.beam(l(r*(c-.36),-2,-.22),l(r*(c-.36),s,-.22),.52,.6,0xcac8bd,a,2.3),e.quad(l(r*c,-8),l(r*c,s),l(r*(c+5),.42,-16),l(r*(c+5),-8,-16),0xa4a49c,a,[0,0,5,5]),e.beam(l(r*c,s),l(r*(c+5),.42,-16),.51,.31,0xe0e1d8,a,3),e.box(l(r*(n+1.71),2.6,-.19),.42,4.8,.35,5067606,o,t.yaw);for(let i=0;i<6;i++)e.box(l(r*(n+1.71),.64+i*.75,-.38),.4,.26,.05,0xe2b344,o,t.yaw)}e.box(l(0,s,.03),c*2+.33,.44,.82,0xd8d5c9,a,t.yaw,3);let d=`portal-`+i,f=e.bank.canvas(d,384,100,e=>{e.fillStyle=`#343c3e`,e.fillRect(0,0,384,100),e.lineWidth=3,e.strokeStyle=`#dddccf`,e.strokeRect(4,4,376,92),K(e,Math.floor(i/1e3)+` + `+String(i%1e3).padStart(3,`0`),192,50,60,`#f3eee3`)});e.panel(l(0,9.67,-.047),3.22,.838,0xffffff,e.bank.pbr(d,{map:f}),t.yaw+(r>0?0:Math.PI))}function _g(e,t,n,r,i,a){let{metal:o,concrete:s}=e.bank,c=n/fg%2==0?.18:-.18;for(let n of[-1,1]){if(i)e.beam(t.at(2.76*n,7.2),t.at(2.76*n,5.34),.08,.08,5724250,o);else{let i=(r-.53)*n;if(e.box(t.at(i,4),.265,9.28,.31,0xb0b4b3,s,t.yaw,1.8),e.box(t.at(i,.04),.55,1.16,.7,0xa4a69e,s,t.yaw,1),e.beam(t.at(i-n*.36,8.34),t.at(i+n*1.32,8.34),.13,.15,cg,o),e.beam(t.at(i+n*.93,8.34),t.at(i+n*.93,7.82),.115,.115,ug,o),e.beam(t.at(i,6.71),t.at(1.1*n,6.71),.078,.09,cg,o),e.beam(t.at(i,5.3),t.at(1.9*n,6.71),.082,.082,cg,o),e.beam(t.at(i,6.27),t.at(2.94*n,5.33),.062,.062,cg,o),a){for(let r=0;r<6;r++)e.box(t.at(i-(.34+r*.087)*n,6.71),.052,.246,.24,6516840,o,t.yaw);for(let n of[4.86,5.3,6.71,7.6])e.box(t.at(i,n),.32,.106,.36,6646897,o,t.yaw)}}e.beam(t.at((i?2.76:3.56)*n,5.37),t.at(n*ni+c,5.08),.05,.05,dg,o)}}function e_(e,t,n,r,i,a,o,s){let c=e=>.18*Math.cos(e/fg*Math.PI),l=e=>5.81+.88*(Math.abs(e%fg/fg-.5)*2)**2,u=i+c(r),d=a+c(r+10);if(e.beam(t.at(u,5.05),n.at(d,5.05),.024,.024,dg,e.bank.metal),s&&(e.beam(t.at(u,l(r)),n.at(d,l(r+10)),.021,.021,dg,e.bank.metal),e.beam(t.at(u,5.05),t.at(u,l(r)),.012,.012,4147019,e.bank.metal),o)){let r=Math.sign(i);e.beam(t.at(r*6.05,7.84),n.at(r*6.05,7.84),.032,.032,dg,e.bank.metal)}}function t_(e,t,n){let r=Math.floor(n/1e3),i=`km`+r,a=e.bank.canvas(i,128,192,e=>{e.fillStyle=`#eeeadd`,e.fillRect(0,0,128,192),e.fillStyle=`#131922`,e.fillRect(0,98,128,6),K(e,String(r),64,56,58,`#161e23`),K(e,`0`,64,144,68,`#161e23`)}),o=e.bank.pbr(i,{map:a});for(let n of[-1,1])e.box(t.at(n*4.71,.02),.066,1.51,.066,7173238,e.bank.metal),e.panel(t.at(n*4.71,1.08),.359,.54,0xffffff,o,t.yaw+(n===1?Math.PI:0))}function n_(e,t,n,r,i){e.beam(t.at(0,-.655),n.at(0,-.655),r+i,.39,0xbdb9b3,e.bank.concrete,4.25),e.quad(t.at(-r+.35,-.45),t.at(r-.35,-.45),n.at(i-.35,-.45),n.at(-i+.35,-.45),8947076,e.bank.gravel,[0,0,(r+i)/2.5,4])}function r_(e,t,n,r,i,a,o,s=!1){pg(e,t,n,i,a,o),e_(e,t,n,r,i,a,s,o)}function i_(e,t,n,r,i,a,o){let s=e=>3.64+6.25*_n((520-e.d)/216),c=s(i),l=s(a);for(let s of[-1,1]){let u=t.shifted(s*i.mouth,s>0?i.lower:0),d=n.shifted(s*a.mouth,s>0?a.lower:0),f=s*(i.main-i.mouth),p=s*(a.main-a.mouth);n_(e,u,d,c,l),r_(e,u,d,r,f,p,o),Math.max(Math.abs(f),Math.abs(p))>.12&&r_(e,u,d,r,-f,-p,o),i.d<=310?sg(e,u,d,r,i.i,o,s):(hg(e,u,d,r,c,l,o),r%fg===0&&(e.beam(u.at(f,5.22),u.at(f,7.14),.047,.053,dg,e.bank.metal),Math.abs(f)>1&&e.beam(u.at(-f,5.22),u.at(-f,7.14),.047,.053,dg,e.bank.metal)))}}function a_(e,t,n,r){let i=new hm(t,e.point(n));for(let a=n;a<n+200;a+=10){let n=e.frame(a),o=e.frame(a+10),s=dr(a),c=dr(a+10),{d:l,i:u,width:d,main:f,branch:p,stop:m,outer:h}=s;if(s.split||c.split){i_(i,n,o,a,s,c,r);continue}let g=l<=310,_=na(a)[2]===`tunnel`,v=na(a+10)[2]===`tunnel`,y=c.width,b=g?Math.max(h+3.45,m+11.82):d;n_(i,n,o,b,g?b:y);for(let e of[-1,1])r_(i,n,o,a,e*f,e*c.main,r,!g&&!_&&!p),(p>.06||c.branch>.06)&&r_(i,n,o,a,e*m,e*c.stop,r),(h-m>.06||c.outer-c.stop>.06)&&r_(i,n,o,a,e*h,e*c.outer,r);g?sg(i,n,o,a,u,r):(_?hg(i,n,o,a,d,y,r):(mg(i,n,o,d,y,r),a%40==0&&(i.box(n.at(0,-18.75),3.05,33,3.2,0xb4b6b2,t.concrete,n.yaw,4),i.box(n.at(0,-3.43),7,1.82,2.98,0xaaa9a5,t.concrete,n.yaw,3))),v!==_&&gg(i,o,y,v?1:-1,a+10),a%fg===0&&_g(i,n,a,d,_,r),a>0&&a%1e3==0&&r&&l>1100&&t_(i,n,a))}return i.build()}var o_=[0xd6e0e1,3359585,5593175,7021861,0xe0e1de,2238507,0xf2f2f2,0xf0ad31];function s_(e,t,n,r,i=`far`){let{metal:a,matte:o,glass:s,rubber:c}=e.bank,l=i===`taxi`?0xf5b123:o_[Math.floor(r()*(o_.length-1))],u=new G(Math.sin(n),0,Math.cos(n)),d=new G(Math.cos(n),0,-Math.sin(n));function f(e,n,r){let i=t.clone().addScaledVector(u,r).addScaledVector(d,e);return i.y+=n,i}if(i!==`far`){let r=e.bank.pbr(`auto-paint`,{metalness:.21,roughness:.23}),u=(e,t,n,r,i)=>[f(-t+i,e,r),f(t-i,e,r),f(t,e,r-i),f(t,e,n+i),f(t-i,e,n),f(-t+i,e,n),f(-t,e,n+i),f(-t,e,r-i)],d=(t,n,r,i)=>{for(let a=0;a<8;a++){let o=(a+1)%8;e.quad(t[a],t[o],n[o],n[a],r,i,void 0,.78)}},p=u(.19,.835,-2.14,2.14,.17),m=u(.56,.897,-2.22,2.25,.135),h=u(.84,.863,-2.15,2.12,.19),g=u(.904,.83,-1.76,1.33,.1),_=u(1.418,.72,-1.158,.626,.154),v=u(1.472,.653,-1.11,.58,.18);d(p,m,l,r),d(m,h,l,r),d(h,g,l,r),d(g,_,2635847,s),d(_,v,l,r);for(let t=1;t<7;t++)e.triangle(v[0],v[t],v[t+1],l,r);e.contact(t,3.32,6.82,n);for(let t of[-1,1]){let s=t===1?2:7,u=t===1?3:6;e.beam(g[s],_[s],.055,.063,l,r),e.beam(g[u],_[u],.152,.106,l,r),e.beam(f(t*.84,.895,-.17),f(t*.72,1.424,-.225),.085,.064,2369322,c),e.box(f(t*.924,.931,.923),.216,.112,.151,l,r,n);for(let r of[-1,1]){let i=r*1.419;e.tube(f(t*.79,.317,i),f(t*.929,.317,i),.317,2105379,c,10),e.tube(f(t*.93,.317,i),f(t*.945,.317,i),.191,0xbababa,a,8),e.box(f(t*.88,.773,r*.49-.27),.025,.039,.175,9014927,a,n)}e.box(f(t*.599,.686,2.214),.353,.147,.06,0xfff1d6,e.bank.whiteLight,n),e.box(f(t*.599,.711,-2.19),.379,.142,.06,0xcc2a21,r,n),e.box(f(0,.459,t*2.214),.391,.155,.041,0xe5e4d8,o,n),i===`taxi`&&e.box(f(t*.897,.614,0),.015,.094,2.08,3422273,o,n)}e.box(f(0,.67,2.207),.77,.175,.089,2172715,c,n),i===`taxi`&&e.box(f(0,1.551,-.15),.692,.186,.29,0xffebbe,e.bank.whiteLight,n)}else{e.box(f(0,.59,0),1.85,.63,4.31,l,o,n),e.box(f(0,1.09,-.12),1.71,.55,2.69,3491665,s,n),e.box(f(0,1.4,-.12),1.76,.089,2.74,l,a,n);for(let t of[-1,1]){for(let r of[-1,1])e.box(f(.884*t,.31,r*1.37),.144,.54,.63,1579034,c,n);e.box(f(.69*t,.77,2.17),.36,.16,.046,0xfff8e4,e.bank.whiteLight,n),e.box(f(.64*t,.77,-2.17),.36,.16,.046,0xd82d19,o,n)}}}function c_(e,t,n,r,i,a,o,s,c=!1){let l=t.distanceTo(n);if(l<.2)return;let u=n.clone().sub(t).setLength(Math.min(.85,l*.09));t.sub(u),n.add(u);let d=new G(n.z-t.z,0,t.x-n.x).normalize(),f=(e,t,n)=>{let r=e.clone().addScaledVector(d,t);return r.y+=n,r},p=(r,i,a,o,s)=>{e.quad(f(t,r-i/2,a),f(t,r+i/2,a),f(n,r+i/2,a),f(n,r-i/2,a),o,s,[0,0,i*.4,l*.4])};if(i===3){p(0,r,.15,5207927,s);for(let t of[-1,1])p(r*.5*t,.53,.19,7896683,e.bank.matte);return}let{matte:m,gravel:h,metal:g}=e.bank;if(i===2&&(t.y+=.62,n.y+=.62,e.beam(t,n,r+.37,.47,0x9a9b96,m,3)),p(0,r,.24,0xa9acb1,h),c&&r>=10){for(let i of[-1,1])if(p(i*.14,.102,.275,0xffc654,m),r>=13)for(let a=4;a<l-6;a+=9){let o=t.clone().lerp(n,a/l),s=t.clone().lerp(n,(a+3.9)/l),c=r*i*.25;e.quad(f(o,c-.069,.272),f(o,c+.069,.272),f(s,c+.069,.272),f(s,c-.069,.272),0xf1ecda,m)}}else if(r>=8)p(0,.146,.27,0xffcd56,m);else if(o&&l>9){let r=t.clone().lerp(n,.23),i=t.clone().lerp(n,.57);e.beam(f(r,0,.265),f(i,0,.265),.147,.023,0xe4e1d1,m)}for(let a of[-1,1]){let s=r*.5*a;p(s-.31*a,.11,.27,0xe8e8e3,m),p(s+.42*a,.84,.29,0xa2a19c,m),c&&i===1&&r>=6&&p(s+.08*a,.158,.31,0xc83a2b,m),i===2&&o&&e.beam(f(t,s,.7),f(n,s,.7),.29,.84,0xa7a6a3,m)}if(!(!o||l<9)){if(l>15&&a()<.38){let i=a()<.5?-1:1;s_(e,f(t.clone().lerp(n,.2+a()*.6),r*.229*i,.25),Math.atan2(n.x-t.x,n.z-t.z)+(i<0?Math.PI:0),a,c?`street`:`far`)}if(r>=8&&l>18){let n=r*.5+.66,i=f(t,n,.1),a=f(t,n,6.94),o=f(t,n-1.87,7.39);e.beam(i,a,.13,.13,7566704,g),e.beam(a,o,.09,.096,9277065,g),e.beam(o,f(t,n-2.77,7.42),.32,.14,0xfff0c8,e.bank.whiteLight)}}}function l_(e,t,n,r){let{index:i,features:a}=e,o=n/200,s=[],c=new Set,l=new Set,u=(e,t)=>Math.round((e-n)/10)*1e3+Math.round(t/10),d=(e,t,n)=>{for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++)c.add(u(e+10*r,t+10*i))};function f([e,t,n,r,i,a]){let o=(n-e)*(a-t)-(i-e)*(r-t);if(o!==0)for(let s=Math.floor(Math.min(e,n,i)/10)*10;s<=Math.max(e,n,i);s+=10)for(let c=Math.floor(Math.min(t,r,a)/10)*10;c<=Math.max(t,r,a);c+=10){let d=((s-e)*(a-t)-(i-e)*(c-t))/o,f=((n-e)*(c-t)-(s-e)*(r-t))/o;if(!(d<0||f<0||d+f>1))for(let e of[-1,0,1])for(let t of[-1,0,1])l.add(u(s+10*e,c+10*t))}}let p=lm(918+n),m=(t,n)=>{let r=e.frame(t).at(n);return r.y=e.surface(t,n),r},h=e=>na(e)[2]===`tunnel`,g=(e,t)=>{let{d:n,info:r}=dr(e);return!r.underground&&n<800&&Math.abs(t)<800};if(o>=0&&o+1<i.length){let e=i[o+1];for(let c=i[o];c<e;){let e=a[c++],i=c+e,o=a[c];if(o===5)for(let e=c+2;e+5<i;e+=6){let i=[],o=[];for(let t=0;t<6;t+=2){let r=n+a[e+t],s=a[e+t+1],c=m(r,s);c.y+=.215,i.push(c),o.push(r,s),Math.abs(s)<400&&d(r,s,1)}let[s,c,l]=i;g(o[0],o[1])||h(o[0])||h(o[2])||h(o[4])||(t.quad(s,c,l,l,3693658,r),f(o))}else if(o===4){let e=n+a[c+1],t=a[c+2];if(!h(e)&&!g(e,t)&&!(dr(e).d<350&&Math.abs(t)<50)){let n=a[c+3],r=a[c+4];s.push({m:e,x:t,width:n,depth:r,yaw:a[c+5]*Math.PI/180,levels:a[c+6]}),d(e,t,Math.ceil(Math.max(n,r)/20))}}else{let e=o===3?Math.min(11,a[c+1]):a[c+1];for(let s=c+2;s+3<i;s+=2){let i=n+a[s],c=a[s+1],l=n+a[s+2],u=a[s+3];if(h(i)||h(l)||g((i+l)/2,(c+u)/2))continue;let f=m(i,c),_=m(l,u);if(Math.abs(f.y-_.y)>6)continue;let v=Math.abs(c)<255;v||e>=8||o===3?c_(t,f,_,e,o,p,v,r):t.beam(f,_,e,.37,7370099,t.bank.matte);for(let e=0;e<=1;e+=.333)d(i+(l-i)*e,c+(u-c)*e,+!!v)}}c=i}}return{plots:s.filter(e=>!l.has(u(e.m,e.x))),occupied:(e,t)=>c.has(u(e,t))||l.has(u(e,t))}}function u_(e){let t=e.canvas(`facades`,1024,1024,e=>{let t=lm(625);for(let n=0;n<8;n++){let r=e.createLinearGradient(0,n*128,0,n*128+128);r.addColorStop(0,`#686968`),r.addColorStop(.16,`#c7c5bb`),r.addColorStop(.86,`#edeae2`),r.addColorStop(1,`#a9a9a3`),e.fillStyle=r,e.fillRect(0,n*128,1024,128);for(let r=0;r<8;r++){let i=r*128,a=128*n;if(e.fillStyle=`#534e47`,e.fillRect(i+11,a+19,106,77),e.fillStyle=t()<.32?`#657480`:`#384855`,e.fillRect(i+15,a+24,98,72),e.fillStyle=`#d8d8cc`,e.fillRect(i+60,a+22,4,71),e.fillStyle=`#aebcc2`,e.fillRect(i+14,a+41,101,3),t()<.4&&(e.fillStyle=`rgba(236,232,217,.7)`,e.fillRect(i+17,a+44,41,47)),e.fillStyle=`#3d4548`,e.fillRect(i+7,a+99,116,11),e.fillStyle=`#c4c8cc`,e.fillRect(i+5,a+96,116,4),t()<.37&&(e.fillStyle=`#57574f`,e.fillRect(i+70,a+86,47,36),e.fillStyle=`#dddcd7`,e.fillRect(i+67,a+80,47,36),e.fillStyle=`#6c716b`,e.beginPath(),e.arc(i+87,a+98,14,0,Math.PI*2),e.fill()),n%3==1){e.strokeStyle=`#585e62`,e.lineWidth=3,e.strokeRect(i,a+67,128,40);for(let t=0;t<8;t++)e.fillRect(i+16*t,a+67,2,39)}}}}),n=e.canvas(`flat-lights`,512,512,e=>{let t=lm(54);e.fillStyle=`black`,e.fillRect(0,0,512,512);for(let n=0;n<8;n++)for(let r=0;r<8;r++)t()>.37||(e.fillStyle=t()<.4?`#d7e7ff`:`#ffce82`,e.fillRect(r*64+8,n*64+12,21,34),e.fillRect(r*64+33,n*64+12,22,34))});return e.pbr(`facade`,{map:t,roughness:.65,emissive:0xffe2b8,emissiveMap:n,emissiveIntensity:0})}function d_(e){let t=e.items.get(`leaves`);if(t)return t;let n=e.file(`trees.webp`);n.anisotropy=4;let r=e.lambert(`leaves`,{map:n,alphaTest:.39,emissiveMap:n,emissive:2637855});return r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`
      float incidence=abs(dot(normalize(vViewPosition),normalize(vNormal)));
      diffuseColor.a*=smoothstep(.10,.49,incidence);
      #include <alphatest_fragment>
    `).replace(`#include <normal_fragment_begin>`,`
      #include <normal_fragment_begin>
      vec2 canopy=fract(vMapUv*2.)*2.-1.;
      vec3 skyDir=viewMatrix[1].xyz;
      vec3 branch=cross(skyDir,normal)*canopy.x*faceDirection;
      normal=normalize(.51*normal+branch*.76+skyDir*(.4+.82*canopy.y));
    `)},r}function f_(e,t,n,r,i,a=!1){let o=Math.floor(r()*4),s=o%2*.5,c=Math.floor(o/2)*.5,l=r()*Math.PI,u=t.clone().add(new G(0,.436*n,0)),d=new B(0xedfff7).multiplyScalar(.86+r()*.64);for(let t=0;t<2;t++)e.panel(u,n,n,d,i,l+t*Math.PI/2,[s+.004,c+.004,s+.496,c+.496]);if(a)for(let t=0;t<4;t++){let r=l+t*2.4,a=(.48+.1*Math.sin(t*4+l))*n,o=u.clone().add(new G(Math.cos(r)*n*.18,a-n*.436,Math.sin(r)*n*.18));e.panel(o,n*.54,n*.32,d,i,Math.PI/2-r,[s+.021,c+.186,s+.479,c+.485])}}var p_=[0xfffee8,0xdadbd9,0xfffcf8,0xd8c5ae,0xe9eae6,0xd2d3d3,0xecbea4,0xbec7cb],m_=[9869209,7902621,4552853,0x9c5442,7304308,8688546,8419691];function h_(e){let t=e.canvas(`balconies`,640,640,e=>{let t=lm(780);e.fillStyle=`#000`,e.fillRect(0,0,640,640);let n=[36,154,270,381,484,578];for(let r=0;r<6;r++)for(let i=0;i<6;i++){if(t()>.45)continue;let a=i*106.66+16,o=n[r]+(i%3==1?14:0),s=r>3?45:52;e.fillStyle=[`#ffd88a`,`#9baed5`,`#f5e6bf`,`#ffb465`][Math.floor(t()*4)];for(let t=0;t<4;t++)e.fillRect(a+t*20.2,o,18.2,s);e.fillStyle=`#0009`;for(let t=0;t<7;t++)e.fillRect(a,o+s/7*t,79,1)}});return e.pbr(`tile-wall`,{map:e.file(`facade.webp`),roughness:.8,emissive:0xffecd8,emissiveMap:t,emissiveIntensity:0})}function g_(e,t,n,r,i,a,o){let s=e.bank,c=r===4,l=r===5,u=o?.levels||(c?2:2+Math.floor(n()*(l?11:4))),d=o?.width??(c?26:10)+n()*(c||l?13:7),f=3.35*u,p=o?.depth??d*(n()*.6+.64),m=o?.yaw??Math.floor(n()*3)*Math.PI/2+(n()-.5)*.4,h=(e,n,r)=>new G(t.x+e*Math.cos(m)+r*Math.sin(m),t.y+n,t.z+r*Math.cos(m)-e*Math.sin(m)),g=s.canvas(`foundation`,128,128,e=>{e.fillStyle=`black`;for(let t=1;t<25;t++)e.globalAlpha=t*.004,e.fillRect(t,t,128-2*t,128-2*t)}),_=s.lambert(`foundation`,{map:g,transparent:!0,opacity:.77,depthWrite:!1}),v=d*.79+1,y=p*.79+1;e.quad(h(-v,.21,-y),h(v,.21,-y),h(v,.21,y),h(-v,.21,y),0,_);let b=n()<.64&&!c;b&&(i=h_(s));let x=p_[Math.floor(n()*p_.length)],S=m_[Math.floor(n()*m_.length)],C=h(0,f-1,0);for(let t=0;t<4;t++){let n=[-d/2,d/2,d/2,-d/2],r=[p/2,p/2,-p/2,-p/2],a=(t+1)%4,o=Math.round((t%2?p:d)/3)/(b?6:8);e.quad(h(n[t],-3.35,r[t]),h(n[a],-3.35,r[a]),h(n[a],f,r[a]),h(n[t],f,r[t]),x,i,[0,0,o,(u+1)/(b?6:8)],.38)}if(e.box(C.add(new G(0,1.08,0)),d+.39,.34,p+.46,S,s.matte,m),a){if(e.box(h(0,-.044,0),d+1.37,.39,p+1.37,0xa1a49e,s.matte,m),!c&&d>6){let t=p*.5,r=m_[Math.floor(n()*m_.length)];e.box(h(0,1.43,t+.032),d*.94,2.73,.109,3293249,s.glass,m),e.box(h(0,2.92,t+.53),d+.28,.26,1.19,r,s.matte,m);for(let n of[-.45,-.15,.15,.45])e.box(h(d*n,1.46,t+.11),.216,2.85,.21,x,s.matte,m);u>2&&n()<.54&&e.box(h(-d*.43,4.68,t+.43),.33,2.97,.72,0xd49851,s.matte,m)}for(let t of[-1,1])e.box(h(0,f+.52,t*(p/2-.05)),d,.68,.22,x,s.matte,m),e.box(h(t*(d/2-.05),f+.52,0),.22,.68,p,x,s.matte,m);if(e.box(h(d*.28,f+1.18,p*.19),d*.34,2.35,p*.41,x,s.matte,m),c)for(let t=-1;t<=1;t++)e.box(h(t*d*.23,f+.28,0),d*.15,.11,p*.92,6585997,s.glass,m);else if(n()<.65){e.tube(h(-d*.23,f,-p*.19),h(-d*.23,f+2.8,-p*.19),1.12,0xb9bdbb,s.metal);for(let t of[.75,2.1,2.8])e.tube(h(-d*.23,f+t,-p*.19),h(-d*.23,f+t+.09,-p*.19),1.175,7238775,s.metal)}if(l&&u>=7&&n()<.6)for(let t=1;t<u;t++)e.box(h(0,t*3.35,p/2),d+.48,.27,1.45,0xd5d5ce,s.matte,m)}}var __=[0xa5b362,8559949,7508805,8888403,0xbfc979,0x9fae62,0xbac171,8951374];function e1(e,t,n,r){let i=t.bank.grass;for(let a=n;a<n+200;a+=10){let[n,o,s]=na(a);if(s!==`tunnel`)continue;let c=Math.ceil(n/10)*10,l=Math.ceil(o/10)*10,u=lm(a*3+408),d=(t,n)=>{let r=e.frame(t).at(n),i=Math.min(t-c,l-t),a=Math.abs(n),o=dr(t).width+3.35,s=_n(i/67),u=e.height(r.x,r.z)-r.y,d=14+3*Math.sin(.058*t+.046*n)+1.1*Math.sin(.22*n)+.9*Math.cos(t*.12),f=10.75+Math.max(0,1-a/o)*.05,p=H(f,Math.max(u+1,d),s);return r.y+=H(p,u-3,_n((a-o)/49)),r},f=dr(a).width+3.35,p=[0,f*.52,f,f+8,f+17,f+31,f+50];for(let e of[-1,1])for(let n=1;n<p.length;n++){let r=e*p[n-1],o=e*p[n];t.quad(d(a,r),d(a,o),d(a+10,o),d(a+10,r),9020781,i,[r/10,a/10,o/10,a/10+1])}if(!(Math.min(a-c,l-a-10)>110)){for(let e=0;e<18;e++){let e=(u()-.5)*79,n=d(a+3+u()*7,e);n.y-=1.4,f_(t,n,5+u()*10,u,r)}for(let n of[1,-1]){let o=n===1?a:a+10;if(o!==(n===1?c:l))continue;let s=e.frame(o),f=dr(o).width+3.35;for(let e of[-1,1]){let a=(t,r)=>{let i=d(o,e*(f+t)),a=s.at(e*(f+t+5),.38-t*.36,-16*n);return i.lerp(a,r)};for(let e=0;e<50;e+=5)t.quad(a(e,0),a(e+5,0),a(e+5,1),a(e,1),9677176,i,[e/9,0,(e+5)/9,2]);t.quad(a(0,1),a(50,1),s.at(e*(f+55),-38,-20*n),s.at(e*(f+5),-38,-20*n),7570777,i,[0,0,5,4]);for(let e=0;e<36;e++){let e=a(1+35*u(),u());e.y-=1.7,f_(t,e,4+8*u(),u,r)}}}}}}function t1(e,t,n){let r=new hm(t,e.point(n)),i=u_(t),a=d_(t);e1(e,r,n,a);let o=t.pbr(`water`,{metalness:.21,roughness:.39,envMapIntensity:.52}),s=lm(n*9+242),c=(t,n)=>{let r=e.frame(t),i=r.at(n);return i.y=e.ground(t,n,r),i},l=t.lambert(`plants`,{map:t.file(`grass.jpg`)}),{plots:u,occupied:d}=l_(e,r,n,o);for(let t of u){let{m:n,x:a,width:o,depth:l}=t,u=c(n,a),d=e.land(n,a);u.y=e.surface(n,a),g_(r,u,s,o*l>900?4:d===5?5:3,i,Math.abs(a)<233,t)}for(let o=n;o<n+200;o+=40){let n=e.frame(o+20),u=na(o)[2]===`tunnel`,f=new Set,p=dr(o);for(let m=-1280;m<1280;m+=40){let h=m+20,g=Math.abs(h),_=e.land(o+20,h);if(_===7){g>355&&!f.has(m-40)&&f.add(m);let t=e.land(o,h+41);_=t===7||t===6?3:t}let v=c(o,m),y=c(o+40,m+40),b=c(o,m+40),x=c(o+40,m),S=Math.min(v.y,b.y,y.y,x.y),C=_===6?7898472:_>=3?0x9a9ea0:_===2?6387281:__[Math.floor(s()*__.length)],w=new B(C).multiplyScalar(_<3?1.84:_===6?1.23:1.1+s()*.22),T=_===6?l:_>=3?t.concrete:l;if(g<36){let e=Math.sign(h)*(p.d<650?29:14),t=c(o,e),n=c(o+40,e);m<0?(r.quad(v,t,n,x,w,T,[0,0,1.4,2]),r.quad(t,b,y,n,w,T,[1.4,0,2,2])):(r.quad(v,t,n,x,w,T,[0,0,.6,2]),r.quad(t,b,y,n,w,T,[.6,0,2,2]))}else r.quad(v,b,y,x,w,T,[0,0,2,2]);if(!p.info.underground&&p.d<800&&g<800||g<36||g>1170||p.d<420&&g<65)continue;let E=g<260;if(_===6){if(E)for(let e=0;e<3;e++){let e=s(),t=s(),i=n.at(m+e*40,0,(t-.5)*40);d(o+t*40,m+e*40)||(i.y=H(H(v.y,b.y,e),H(x.y,y.y,e),t),f_(r,i,3+s()*5,s,a))}continue}if(f.has(m)){let i=c(o,h),l=c(o+40,h);i.y+=.05,l.y+=.05,r.beam(i,l,9,.15,0xb0b1b5,t.gravel,4),i.y+=.09,l.y+=.09,r.beam(i,l,.15,.02,0xe9d591);for(let t=0;t<4;t++){let i=(t%2==0?-1:1)*(7.8+s()*9),c=n.at(h+i,0,s()*39-20);c.y=e.ground(o,h+i,n),f_(r,c,5+s()*7,s,a)}continue}if(_===1||_===0){if(g<500&&(r.beam(v,b,.61,.21,9667942,t.matte),r.beam(v,x,.75,.17,6583102,t.matte),s()<.22&&g<230))for(let e=2;e<=38;e+=3)r.beam(v.clone().lerp(b,e/40),x.clone().lerp(y,e/40),.59,.35,6714934,t.matte);if(_===0&&s()<.075&&!d(o+20,h)){let e=n.at(h);e.y=S,g_(r,e,s,3,i,E);continue}}if((_===3||_===5||_===4)&&s()<(_===5?.97:.78)&&!u){let t=_===4?1:E?_===5?3:2:1;for(let a=0;a<t;a++){let c=h+(t>1?a%2?10:-10:0),l=a===2?11:t>1?-8:0;if(d(o+20+l,c))continue;let u=n.at(c,0,l);u.y=e.surface(o+20+l,c),g_(r,u,s,_,i,E)}if(_===5){for(let t=0;t<(E?4:2);t++){let i=o+3+34*s(),c=h+(t%2?17:-17);if(d(i,c))continue;let l=n.at(c,0,i-o-20);l.y=e.surface(i,c),f_(r,l,5+s()*7,s,a)}continue}}let D=_===2?E?16:7:s()<.54?E?6:3:0;for(let e=0;e<D;e++){let e=s(),t=s(),i=n.at(m+e*40,0,(t-.5)*40);d(o+t*40,m+e*40)||(i.y=H(H(v.y,b.y,e),H(x.y,y.y,e),t),f_(r,i,(_===2?8:4)+s()*12,s,a,Math.abs(m)<75))}}if(p.d>800&&!u)for(let t of[-1,1])for(let i=0;i<6;i++){let i=t*(Math.max(14,p.width+6)+s()*19),c=n.at(i,0,(s()-.5)*38),l=e.land(o,i);l>=6||d(o+20,i)||![2,3,5].includes(l)&&s()<.74||(c.y=e.ground(o,i,n),f_(r,c,6+s()*(l===2?11:6),s,a,!0))}}return r.build(!0,!0)}function n1(e,t,n){let r=e.point(n),i=new Float32Array(77763),a=new Float32Array(i.length),o=[],s=new Float32Array(25921).fill(1/0);for(let t=n-6650;t<=n+6650;t+=110){let n=e.point(t),i=(n.x-r.x)/210+80,a=(n.z-r.z)/210+80;for(let e=Math.round(a)-4;e<=a+4;e++)for(let t=Math.round(i)-4;t<=i+4;t++){let r=e*161+t,o=n.y-36+350*_n((Math.hypot(i-t,a-e)-2)/2.3);s[r]=Math.min(s[r],o)}}for(let t=0;t<=160;t++)for(let n=0;n<=160;n++){let c=(n-80)*210,l=(t-80)*210,u=t*161+n,d=e.height(r.x+c,r.z+l),f=Math.min(d-15,s[u]);i.set([c,f,l],3*u);let p=.93+.07*Math.sin(t*73+n*9),m=new B(3561536).lerp(new B(5858656),sr((d-500)/2400,0,1)).multiplyScalar(p);a.set(m.toArray(),3*u),t&&n&&o.push(u-161-1,u-1,u,u-161-1,u,u-161)}let c=new lt;c.setAttribute(`position`,new de(i,3)),c.setAttribute(`color`,new de(a,3)),c.setIndex(o),c.computeVertexNormals();let l=new P(c,t.matte);return l.position.set(r.x,0,r.z),l}var r1=256,i1=r1*10,a1={1:3563368,2:3496246,4:5605206,5:7836229,7:9605776,8:0xa58a66,9:0xe3e2e0,10:8489333,11:7375440};function o1(e,t,n,r){if(t.length!==r1*r1)throw Error(`Invalid land cover tile`);let{id:i,bank:a,deck:o}=e,s=lm(330+i*58),c=[0,1,2,4,11].includes(i),l=`land-cover-`+i,u=a.lambert(l,{map:a.canvas(l,r1,r1,e=>{let n=lm(4592+i),r=e.createImageData(r1,r1),a=[6591556,0xa3a050,7503940,5271095,6062656,9606479];for(let e=0;e<t.length;e++){let i=t[e]&15,o=t[e]>>4,s=e%r1,l=Math.floor(e/r1),u=(Math.floor(s/4)*57+Math.floor(l/7)*131)%a.length,d=i===5?a[u]:a1[i]??0xa2a285;i===7&&(d=c?9671051:9735291);let f=i===7||i===11?Math.min(1,Math.max(0,(o-2)/9)):0,p=o>12?4746037:o>8?6586430:8492108,m=.88+n()*.21;for(let t=0;t<3;t++){let n=(2-t)*8;r.data[e*4+t]=((d>>n&255)*(1-f)+(p>>n&255)*f)*m}r.data[e*4+3]=255}e.putImageData(r,0,0)})}),d=a.file(`concrete.jpg`),f=a.file(`grass.jpg`);u.onBeforeCompile=e=>{e.uniforms.grit={value:d},e.uniforms.vegetation={value:f},e.fragmentShader=`uniform sampler2D grit;uniform sampler2D vegetation;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        float plant=smoothstep(.032,.108,diffuseColor.g-diffuseColor.b);
        vec3 concreteDetail=texture2D(grit,vMapUv*192.).rgb;
        vec3 grassDetail=texture2D(vegetation,vMapUv*263.).rgb;
        float blade=dot(grassDetail,vec3(.36,.52,.12));
        diffuseColor.rgb*=mix(vec3(.61)+concreteDetail*1.28,vec3(.52+blade*3.3),plant);
      `)};let p=n?i1/2:802,m=.5-p/i1,h=1-m;o.quad(q(-p,0,p),q(p,0,p),q(p,0,-p),q(-p,0,-p),0xffffff,u,[m,m,h,h]),n&&e.frame().pad(0,0,5400,5400,c?7568248:7571543,-1.31,a.matte);let g=d_(a),_=0;for(let n=0;n<t.length;n++){let i=n*19739%t.length,a=t[i]&15,l=t[i]>>4,u=a===2?.53:a===7&&l>=12?c?.31:.15:a===11&&l>=11?.16:0;if(!u||s()>u*(r?.55:1))continue;let d=(i%r1-r1/2+s())*10,f=(Math.floor(i/r1)-r1/2+s())*10;if(Math.max(Math.abs(d),Math.abs(f))>p-10||Math.abs(d)<34||d*d+f*f<178**2)continue;let m=(a===2?7.6:4.6)+s()*(a===2?8.9:5.3),h=q(d,.06,f);if(e.canPlant(h,m)){if(++_>(r?1750:4300))break;f_(o,h,m,s,g),d*d+f*f<390**2&&o.contact(h,m*.95,m*.95)}}if(n)for(let e=0;e<1900;e++){let n=(s()-.5)*i1,r=(s()-.5)*i1;if(Math.max(Math.abs(n),Math.abs(r))<840||Math.abs(n)<68)continue;let i=t[(128+Math.floor(r/10))*r1+128+Math.floor(n/10)],l=i&15;if(l===7&&i>>4<6){let t=5+s()**2*(c?56:16),i=[0xd1cbbd,0xb1b4b1,0xe8d7c9,0xb9c3c0,9013382][e%5];o.box(q(n,t/2,r),19+s()*29,t,17+s()*30,i,a.matte)}else if(l===5||l===11)for(let e=0;e<3;e++)f_(o,q(n+e*8,.04,r+s()*11),8+s()*9,s,g)}}var s1=[0xede5d8,0xe9dbbb,0xf1f3f2,0xd2dcde,0xcdaf90,0xe0e3e4,0xb5b5b3,0xf3eee5],c1=[8161675,9014925,0x9ca4a8,9148060,8355446,7439746,8097168],l1=(e,t)=>{let n=[];for(let r=t;r<e.length;r+=2){let t=new _(e[r]*.5,e[r+1]*.5);n.at(-1)?.equals(t)||n.push(t)}return n};function u1(e,t,n,r,i,a=6){if(t.length<3)return;let s=o.triangulateShape(t,[]),c=t.map(e=>q(e.x,n,e.y));for(let[t,n,o]of s)e.triangle(c[o],c[n],c[t],r,i,a)}function d1(e,t,n,r){let{solid:i,bank:a}=e,[s,c,l]=t,u=c/10,d=l1(t,3);if(d.length<3)return;let{x:f,y:p}=new N().setFromPoints(d).getCenter(new _),m=f*f+p*p<(r?175:280)**2;if(r&&u<10&&f*f+p*p>540**2)return;let h=s===4,g=s===5;if(h||g){let t=h?Math.max(1,Math.round(u/3.5)):1;for(let n=0;n<d.length;n++){let r=d[n],o=d[(n+1)%d.length],s=r.distanceTo(o),c=(e,t)=>q(r.x+e*(o.x-r.x),t,r.y+e*(o.y-r.y));if(i.quad(c(0,0),c(1,0),c(1,u),c(0,u),h?3093563:8559270,h?a.matte:e.glass,[0,0,Math.max(.25,s/18),.5],.48),s<.55)continue;for(let n=0;n<t;n++){let r=n*u/t+.42;i.beam(c(0,r),c(1,r),.42,.84,0xd0cebf,e.stone,4),h&&i.beam(c(0,r+.61),c(1,r+.61),.35,.29,n%2?3767432:8560296,a.matte)}let l=Math.ceil(s/(h?8:2.16));for(let e=0;e<l;e++){let t=h?.67:.21;i.beam(c(e/l,0),c(e/l,u),t,t,0xb8bcb8,a.matte)}i.beam(c(0,u),c(1,u),h?.79:1.84,.54,h?0xbfc0bb:0xa8a297,e.stone,4),g&&i.beam(c(0,u-.31),c(1,u-.31),.98,.146,6523030,a.metal)}if(u1(i,d,u,h?0xd0d1d2:8623258,h?a.gravel:e.roofing),h&&m){let e=new N().setFromPoints(d),t=lm(l);for(let n=e.min.x+4;n<e.max.x-4;n+=3.2)for(let o=e.min.y+4;o<e.max.y-4;o+=15.2){if(!rh(d,n,o-3)||!rh(d,n,o+3)||(i.quad(q(n,u+.052,o+2.6),q(n+.12,u+.052,o+2.6),q(n+.12,u+.052,o-2.6),q(n,u+.052,o-2.6),0xd8d8d1,a.matte),t()>(r?.085:.17)))continue;let e=[0xd8dadd,0xa7aeae,0xd5c6b3,4343111,4738651][Math.floor(t()*5)];i.box(q(n+1.56,u+.53,o),1.86,.86,4.42,e,a.matte),i.box(q(n+1.56,u+1.11,o),1.61,.54,2.34,3554626,a.matte),i.box(q(n+1.56,u+1.42,o),1.63,.11,2.38,e,a.matte)}}return}let v=s===2,y=s===1||s===3||u>62,b=v?a.matte:y?e.windows:n,x=s1[l%s1.length],S=Math.max(1,Math.round(u/(y?3.9:3.32)))/6;o.isClockWise(d)||d.reverse();for(let e=0;e<d.length;e++){let t=d[e],n=d[(e+1)%d.length],r=t.distanceTo(n),o=q(t.x,0,t.y),s=q(n.x,0,n.y),c=q(t.x,u,t.y),f=q(n.x,u,n.y),p=Math.max(1,Math.round(r/(y?3.4:3.8)))/6;if(i.quad(o,s,f,c,x,b,[0,0,p,S],.44),m&&r>3&&(i.beam(c,f,.34,.48,0xbab8b0,a.matte),u>14&&r>8&&!v)){let e=s.clone().sub(o).normalize(),t=o.clone().addScaledVector(e,.8),n=s.clone().addScaledVector(e,-.8);t.y=n.y=3.37,i.beam(t,n,1.64,.25,l%3==0?5399651:0xc6aaa0,a.matte)}}if(u1(i,d,u,v?6655923:c1[l%c1.length],m?e.roofing:a.matte,13),m&&u>6&&rh(d,f,p)){let e=lm(l);i.box(q(f,u+.96,p),4.4,2,3.85,x,a.matte),l%3==0?i.tube(q(f,u+2,p),q(f,u+3.65,p),.69,0xd2d4d2,a.metal,8):r||i.box(q(f+e(),u+2.35,p),1.86,.66,1.8,6648688,a.matte)}}function f1(e,t,n,r,i){let{deck:a,bank:o}=e,s=d_(o),c=0;for(let l of t){let t=l[0],u=l1(l,1),d=new N().setFromPoints(u),{x:f,y:p}=d.getCenter(new _),[m,h]=d.getSize(new _).toArray(),g=f*f+p*p<410**2,v=t*.018+.035+n()*.012;if(u1(a,u,v,[0,6323781,4353645,0xe1e6ea,7640146,0xb5b2aa][t],[o.matte,e.lawn,i,o.gravel,e.lawn,e.stone][t],t===5?6:10),t===1)for(let t=0;t<Math.min(g?118:50,m*h/(g?115:270));t++){let t=f+(n()-.5)*m,r=p+(n()-.5)*h,i=q(t,0,r),o=4.2+7*n();e.canPlant(i,o)&&rh(u,t,r)&&(f_(a,i,o,n,s),g&&a.contact(q(t,v,r),o*.95,o*.95))}if(t===3&&g&&m>7&&h>7)for(let t=f-m/2+2;t<f+m/2;t+=2.78)for(let i=p-h/2+4;i<p+h/2;i+=13.5){if(!rh(u,t,i)||!rh(u,t,i+2.6)||!rh(u,t,i-2.6)||e.wet(t,i)||e.wet(t,i+2.6)||e.wet(t,i-2.6))continue;let s=t-1.34;if(a.quad(q(s,v+.022,i+2.55),q(s+.11,v+.022,i+2.55),q(s+.11,v+.022,i-2.55),q(s,v+.022,i-2.55),0xe3dfc2,o.matte),!(n()<.52||c>=(r?90:205))){if(c++,f*f+p*p<180**2&&!r)s_(a,q(t,v,i),0,n,t*t+i*i<105**2?`street`:`far`);else{let e=[0xd9d9d9,3160127,7569027,7693907,0x9e3934,0xe0e0dc,2634312][Math.floor(7*n())];a.box(q(t,v+.55,i),1.84,.98,4.31,e,o.matte),a.box(q(t,v+1.22,i),1.63,.48,2.67,3555914,o.matte),a.box(q(t,v+1.51,i),1.64,.11,2.37,e,o.matte)}}}}}function p1(e,t){let{solid:n,bank:r}=e;for(let i of t){let[t,a]=i,o=t===0||t===1&&e.id===3,s=[1.067,1.435,.762][t],c=t===2?2.2:4.2,l=l1(i,2),u=0;for(let e=1;e<l.length;e++){let t=l[e-1],i=l[e],d=t.distanceTo(i),f=i.clone().sub(t).normalize(),p=(e,n,r)=>q(t.x+e*f.x+n*f.y,a+r,t.y+e*f.y-n*f.x);if(n.beam(p(0,0,.23),p(d,0,.23),c,.24,7566189,r.gravel,3),a){n.beam(p(0,0,-.49),p(d,0,-.49),c+.45,1.22,0xbcbcb3,r.concrete,3.5);for(let e of[-1,1])n.beam(p(0,e*c*.5,.64),p(d,e*c*.5,.64),.21,.86,0xcac8bd,r.matte)}for(let e of[-1,1])n.beam(p(0,e*s*.5,.415),p(d,e*s*.5,.415),.123,.16,7893875,r.metal);for(;u<d;u+=31)a&&n.beam(p(u,0,-a),p(u,0,-.68),1.72,1.9,0xb5b9b4,r.concrete,3),o&&(n.beam(p(u,1.89,.35),p(u,1.89,6.23),.15,.17,7829625,r.metal),n.beam(p(u,1.89,6.07),p(u,-.28,6.07),.11,.12,8422016,r.metal));u-=d,o&&n.beam(p(0,0,5.92),p(d,0,5.92),.043,.043,4211521,r.matte)}}}function m1(e,t,n,r,i){let a=lm(81+e.id*7),{bank:o,deck:s}=e;e.water=t.areas.filter(e=>e[0]===2).map(e=>l1(e,1)),o1(e,n,i,r);let c=o.pbr(`water`,{metalness:.21,roughness:.39}),l=d_(o);f1(e,t.areas,a,r,c);for(let n of t.roads){let t=Math.abs(n[0])/2,i=n[1]+(n[1]&&e.id===11?4:0),u=l1(n,2);for(let d=1;d<u.length;d++){let f=q(u[d-1].x,i,u[d-1].y),p=q(u[d].x,i,u[d].y),m=Math.min(f.length(),p.length())<(r?210:338),h=f.distanceTo(p);if(n[0]<0||t<3)m&&h>.8&&s.beam(f.setY(.15),p.setY(.15),t,.046,0xb6b3a6,o.matte);else if(!(h<.1)&&(i&&(e.id<4||Math.abs(f.x)>27)&&s.beam(f.clone().setY(.1),f.clone().setY(i+.4),2.36,2.29,0xb5b4b1,o.matte),m||i?c_(s,f,p,t,i?2:1,a,m,c,Math.min(f.length(),p.length())<(r?96:145)):s.beam(f.setY(.15),p.setY(.15),t,.13,6251622,o.matte),!i&&t>=8&&h>14)){let n=q(p.z-f.z,0,f.x-p.x).setLength(t*.5+2);for(let t=8;t<h-4;t+=m?14:27){let i=f.clone().lerp(p,t/h).addScaledVector(n,a()>.5?1:-1);if(Math.abs(i.x)<30&&Math.abs(i.z)<220)continue;let o=5.3+a()*3.3;e.canPlant(i,o)&&f_(s,i,o,a,l,m&&!r)}}}}p1(e,t.rails);let u=h_(o);for(let n of t.buildings)d1(e,n,u,r)}function h1(e,t,n,r,i=2.6){let{bank:a,b:o}=e,s=lm(Math.round(r*7+n*11+t*37));e.box(t,.396,n,r,.424,i,0xacaaa0,e.site.stone,4.4),e.box(t,.641,n,r-.32,.13,i-.32,5268793,a.matte),o.contact(e.at(t,.345,n),r*1.5,i*2.1,e.yaw);let c=a.form(`shrub`,()=>new C(1,6,4)),l=d_(a),u=Math.ceil(r/1.35);for(let d=0;d<u;d++){let f=t+r*((d+.5)/u-.5),p=n+(s()-.5)*.22,m=.43+s()*.26,h=[7839826,9743447,8760936,7903063][Math.floor(s()*4)];o.shape(c,e.at(f,.74,p),h,a.grass,new ln(0,e.yaw,0),q(1.06,m,i*.44));for(let t of[-1,0,1]){let n=s()>.5?.5:0,r=s()>.5?.5:0;o.panel(e.at(f,.8+m*(t===0?.55:.18),p+t*i*.34),t===0?i:2.5,m*1.61,0xe4f4ad,l,e.yaw+(t===0?Math.PI/2:0)+(s()-.5)*.56,[n+.032,r+.196,n+.468,r+.475])}}}function g1(e,t,n,r,i,a){let{bank:o}=e;e.pad(t,n,r,i,0xcdd0d5,.261,o.gravel);for(let a of[-1,1])e.pad(t,n+a*(i/2-.1),r,.2,a<0?0xd54734:0xdddad4,.287,o.matte);for(let i=t-r/2+3;i<=t+r/2-3;i+=8)Math.abs(i-a)>5&&e.pad(i,n,4,.165,0xece8d8,.283,o.matte);for(let t=.7;t<i-.45;t+=1.06)e.pad(a,n+t-i/2,4.8,.49,0xe6e3da,.292,o.matte);e.pad(a-4.4,n+i/4,.36,i/2-.35,0xfff8e7,.289,o.matte),e.pad(a+4.4,n-i/4,.36,i/2-.35,0xfff8e7,.289,o.matte)}function X(e,t,n,r,i,a=8,o=!0){let{bank:s,site:c}=e,l=lm(381+Math.floor(t+n));for(let u=0;u<r;u++){let d=t+(u-(r-1)/2)*i;c.canPlant(e.at(d,0,n),a)&&(o&&(e.box(d,.38,n,3.7,.46,3.7,8486774,s.matte),e.box(d,.63,n,3.43,.12,3.43,0xa6f28f,s.grass)),e.b.contact(e.at(d,o?.33:.18,n),a*1.1,a*1.1),f_(c.solid,e.at(d,.26,n),a*(.91+.22*l()),l,d_(s),!0))}}function _1(e,t,n,r){let{b:i,bank:a}=e;i.contact(e.at(t,.333,n),3.24,3.24);let o=lm(Math.round(894+t*37+n*17));i.tube(e.at(t,.22,n),e.at(t+.25,r,n),.235,7823692,a.plain,7),i.tube(e.at(t+.18,r-1,n),e.at(t+.25,r+.4,n),.36,6904118,a.matte,6);for(let s=0;s<16;s++){let c=s*2.4,l=1.72+o()*2.1,u=.9-s*.18+o()*.3,d=(i,a)=>{let o=.45*a*Math.sin(Math.PI*i);return e.at(t+.25+l*i*Math.cos(c)-o*Math.sin(c),r+.82*Math.sin(Math.PI*i)+u*i-.23*Math.abs(a),n+l*i*Math.sin(c)+o*Math.cos(c))},f=[6320691,8031553,5797176,4742454][s%4];for(let e=0;e<4;e++){let t=e/4,n=t+.25;i.quad(d(t,-1),d(n,-1),d(n,0),d(t,0),f,a.matte),i.quad(d(t,0),d(n,0),d(n,1),d(t,1),f,a.matte)}}}function e0(e,t,n,r=6.5){e.box(t,r*.5,n,.13,r,.13,6644835,e.bank.metal),e.box(t,r,n,.5,.16,1.16,eh,e.bank.metal),e.box(t,r-.115,n,.45,.11,1.1,J,e.site.glow),e.box(t,.55,n,.29,.9,.29,eh),e.lighting(t,n+.65,r*2.35,r*2.35)}function t0(e,t,n,r,i=1.36){let a=e.at(t,n,r);e.b.tube(a,e.at(t,n,r+.38),i,4211520,e.bank.metal,32),e.b.tube(e.at(t,n,r+.39),e.at(t,n,r+.4),i*.92,0xf9f6e4,e.site.glow,32);for(let a=0;a<12;a++){let o=i*Math.cos(a*Math.PI/6),s=i*Math.sin(a*Math.PI/6);e.strut(e.at(t+o*.74,n+s*.74,r+.445),e.at(t+o*.88,n+s*.88,r+.445),.065,.072,eh)}e.strut(e.at(t-.38*i,n+.27*i,r+.48),e.at(t,n,r+.48),.098,.104,eh),e.strut(e.at(t,n,r+.48),e.at(t+.61*i,n+.35*i,r+.48),.078,.083,eh)}function n0(e,t,n){let{site:r,bank:i,b:a}=e,o=ir[r.id],s=r.text(`高鐵`+o.zh+`站`,`HSR `+o.en+` Station`,`#344751`,`#f9f8ef`,!0);e.box(t,2.61,n,1.02,4.62,.354,3424587,i.metal),e.box(t,.44,n,1.13,.22,.54,2566703),e.box(t,4.95,n,1.07,.087,.42,Y,i.metal);let c=(r,i)=>e.at(t+r,i,n+.184);a.quad(c(-.5,4.9),c(-.5,.9),c(.5,.9),c(.5,4.9),0xffffff,r.signage,s),a.contact(e.at(t,.339,n),2.91,1.78,e.yaw)}function r0(e,t,n,r,i=!1){e.pad(0,n+r/2,t,r,0xb9b8b2,.314);for(let i=-Math.floor(t/18);i<=Math.floor(t/18);i++)e.pad(i*9,n+r/2,.37,r,8421244,.329);for(let i=4;i<=r;i+=8)e.pad(0,n+i,t,.43,8947329,.335);for(let r=0;r<t-5;r+=14)e.lighting(r-t/2+7,n+4.42,25.25,14.56);if(i){n0(e,-Math.min(18,t*.31),n+r-3.41);for(let t of[-1,1])e.pad(3.7*t,n+r/2,.325,r,0xdab967,.343);e.pad(0,n+r-2.18,t,.35,0xdab967,.349)}for(let i of[-1,1]){let a=i*(t/2-3.4);for(let t=6;t<r-2;t+=17)e0(e,a,n+t);for(let t=0;t<Math.floor(r/14);t++){let r=n+8+t*14;e.box(a-i*2.2,.52,r,.6,.4,3.7,8811099),e.box(a-i*2.2,.78,r,.73,.12,4.2,0xc3a680)}let o=n+r-1.2;for(let n=1;n<t/6;n++){let t=3*n*i;e.box(t,.78,o,.17,.94,.17,9147288,e.bank.metal),e.box(t,1.13,o,.18,.07,.18,0xe8b655)}}}function i0(e,t,n,r,i=5.5,a=4.7){let o=Math.max(1,Math.round(r/8));e.box(t,a,n,r,.31,i,Y,e.bank.metal),e.box(t,a-.16,n+i/2,r,.42,.24,J);for(let s=0;s<=o;s++){let c=t-r/2+.47+s*(r-.94)/o;e.box(c,a/2,n-i*.29,.2,a,.22,J),e.box(c,a-.32,n,.17,.33,i,J),e.strut(e.at(c,a-1.98,n-i*.29),e.at(c,a-.39,n+i*.35),.12,.145),s<o&&e.box(c+r/(2*o),a-.23,n+.36,2.48,.12,.18,J,e.site.glow)}}function a0(e,t,n,r,i,a=6,o=6.8,s=Y){let c=Math.hypot(r-t,i-n),l=e.frame((t+r)/2,(n+i)/2,Math.atan2(n-i,r-t)/_m),u=Math.ceil(c/4.6);l.box(0,a-.45,0,c,.9,o+.36,0xaaa9a2,e.bank.concrete,3),l.block(0,a,0,c,3.96,o,0xc0e0ec,e.glass,4,1.85,s);for(let e of[-1,1]){let t=e*(o/2+.07);l.box(0,a+.33,t,c,.68,.16,0xb5b7b4),l.box(0,a+3.68,t,c,.23,.23,J);for(let e=0;e<u;e++){let n=c*(e/u-.5);l.box(n,a+2,t,.2,4,.19,J),l.strut(l.at(n,a+.44,t),l.at(n+.5*c/u,a+3.67,t),.16,.2),l.strut(l.at(n+.5*c/u,a+3.67,t),l.at(n+c/u,a+.44,t),.16,.2)}}for(let t=-c/2+18;t<c/2-3;t+=22)l.box(t,a/2,0,1.4,a,2.4,0xafaea9,e.bank.concrete,3)}function o0(e,t,n,r,i=0){let a=lm(412+Math.round(t+i)*3+e.site.id),{bank:o,b:s}=e,c=e.site.closePeople,l=[2634312,0xf5f1e7,0xb06241,0x9dc5cb,0xd4bd91,9411738,4539717,6710419,0xa43544],u=o.form(`passenger`,()=>new C(1,6,4)),d=o.form(`jacket`,()=>new oe(.99,.81,1,8)),f=[];for(let p=0;p<r;p++){let r=i+(a()-.5)*n,p=t+1.6+a()*9,m=new _(r,p);if(f.some(e=>e.distanceToSquared(m)<.85))continue;f.push(m);let h=.89+a()*.18,g=l[Math.floor(a()*l.length)],v=[0xc38c6b,0xd6a582,0xe0b18c,0xad7657][Math.floor(a()*4)],y=[2498076,3745567,1250850,5060400][Math.floor(a()*4)],b=a()>.54?3093056:5398386,x=a()<.27,S=a(),C=.88+.22*a(),w=a()<.33?.034:.075+a()*.166,T=a()*Math.PI*2,E=new ln(0,e.yaw+T,0),D=Math.cos(T),O=Math.sin(T),k=(t,n,i)=>e.at(r+(t*D+i*O)*h,.328+h*n,p+(i*D-t*O)*h),ee=(e,t,n,r,i,a,c)=>s.shape(u,k(e,t,n),c,o.matte,E,q(r*h,i*h,a*h)),A=(e,t,n,r,i,a,c)=>s.box(k(e,t,n),r*h,i*h,a*h,c,o.matte,E.y);s.contact(k(0,.023,0),1.08,1.27,E.y),s.shape(d,k(0,1.15,.022),g,o.matte,E,q(.218*h*C,.56*h,.147*h)),ee(0,1.39,.028,.214*C,.079,.142,g),ee(0,1.612,.053,.108,.141,.118,v),ee(0,1.684,.036,.115,.093,.129,y),x&&ee(0,1.526,-.032,.13,.206,.081,y),c&&(A(0,1.476,.036,.117,.105,.109,v),A(0,1.57,.163,.131,.076,.019,S<.54?0xdee8e8:v));for(let e of[-1,1]){let t=k(e*.105,.074,e*w),n=k(e*.185*C,1.38,.019),r=k(e*.256,.88,-e*w*.64+.071),i=k(e*.093,.916,0);if(c){let a=k(e*.098,.476,e*w*.54+.056);s.beam(i,a,.15*h,.155*h,b,o.matte),s.beam(a,t,.121*h,.135*h,b,o.matte);let c=k(e*.246,1.113,-e*w*.37-.028);s.beam(n,c,.108*h,.111*h,g,o.matte),s.beam(c,r,.085*h,.091*h,g,o.matte),A(e*.254,.828,-e*w*.64+.083,.065,.109,.076,v),A(e*.042,1.623,.164,.022,.014,.012,3811107)}else s.beam(i,t,.14*h,.144*h,b,o.matte),s.beam(n,r,.101*h,.103*h,g,o.matte);A(e*.105,.048,e*w+.046,.136,.091,.263,S<.43?0xe1dfd9:2170659)}if(S<.36){if(A(.379,.328,-.164,.279,.516,.218,S<.19?4543332:8859450),s.beam(k(.379,.552,-.164),k(.256,.84,-w*.64+.071),.026,.028,Y,o.matte),c){for(let e of[-1,1])A(.379+e*.091,.046,-.16,.056,.091,.073,2500651);A(.38,.322,-.158,.291,.501,.02,eh)}}else if(S<.69&&(ee(0,1.171,-.141,.166,.238,.104,3555409),c))for(let e of[-1,1])A(e*.128,1.301,.13,.04,.295,.029,3160386)}}function s0(e,t,n,r){let i=lm(r+443),a=t+3.075*(r-1),o=r*6.15+1.34;e.pad(a,n,o,3.31,0xc6cbd0,.352,e.bank.gravel);for(let i=0;i<=r;i++)e.pad(t+6.15*(i-.5),n,.114,2.87,0xffeda3,.369,e.bank.matte);e.pad(a,n-1.51,o,.156,0xf4bb3b,.368,e.bank.matte);for(let i=0;i<r;i+=2)e.lighting(t+i*6.15,n+1.51,14,9,.38);for(let a=0;a<r;a++){let r=e.at(t+a*6.15,.355,n+(i()-.5)*.226);s_(e.b,r,e.yaw+Math.PI/2,i,`taxi`)}}function c0(e,t,n,r){let{bank:i,b:a}=e;a.contact(e.at(t,.334,n),16.68,4.71,e.yaw),e.box(t,1.99,n,11.71,2.86,2.51,J),e.box(t,2.47,n,11.79,1.32,2.56,3492187,i.glass),e.box(t,1.05,n,11.78,.78,2.56,r),e.box(t,3.58,n,6.54,.31,1.81,Y),e.box(t,3.38,n,11.82,.13,2.58,r);for(let r of[1.33,4.8]){e.box(t+r,1.86,n+1.304,1.2,2.69,.056,eh);for(let a of[-1,1])e.box(t+r+.278*a,1.97,n+1.34,.49,1.92,.04,6848900,i.glass)}e.box(t+5.91,2.87,n,.052,.33,2.42,1514532);for(let r of[-1,1]){e.box(t+5.94,1.1,n+.95*r,.066,.21,.45,J,i.whiteLight),e.box(t-5.91,1.4,n+1.1*r,.058,.59,.248,0xdc3529),e.box(t+5.65,2.48,n+1.46*r,.146,.46,.18,eh),e.box(t+5.68,2.74,n+1.35*r,.09,.111,.396,eh);for(let i=-5;i<6;i++)e.box(t+i,2.47,n+r*1.29,.083,1.36,.063,eh);for(let o of[-3.62,3.65])a.tube(e.at(t+o,.78,n+.95*r),e.at(t+o,.78,n+1.34*r),.57,2172201,i.rubber,12),a.tube(e.at(t+o,.78,n+1.34*r),e.at(t+o,.78,n+1.38*r),.31,Y,i.metal,10)}}function l0(e,t,n,r,i){let{zh:a,en:o}=ir[e.site.id];e.box(t,n,r,i,i*.189,.19,2437692,e.bank.metal),e.box(t,n-i*.089,r+.11,i,.145,.1,0xf67522),e.sign(t,n,r+.13,i*.82,i*.17,`高 鐵 `+a.split(``).join(` `)+` 站`,`HSR `+o.toUpperCase()+` STATION`)}function u0(e,t,n,r,i,a,o=0xd9e5ea){e.b.panel(e.at(0,r+i/2,t),n,i,o,e.site.lobby,e.yaw,[0,0,a/12,1]);for(let o=0;o<=a;o++){let s=n*(o/a-.5);e.box(s,r+i/2,t+.08,o%4==0?.235:.103,i,.24,9871267,e.bank.metal)}for(let a=r+3.8;a<r+i;a+=3.8)e.box(0,a,t+.15,n,.116,.25,0xb5b8b5,e.bank.metal)}function d0(e,t,n,r){let i=e.frame(0,t);i.block(0,0,0,r,12.14,n,0xced6d6,e.glass),i.box(0,5.1,0,r+.81,.98,n+.88,0xafb2ad),i.box(0,11.4,0,r+.81,1.19,n+.86,0xb3b8b6);for(let t of[-1,1])for(let a=-n/2+2;a<n/2;a+=9.6)i.box(t*r/2,6,a,1.37,12,1.25,0xd1d0cb,e.bank.concrete,2.9)}function f0(e,t,n){let{site:r,bank:i}=e,a=n.length,o=a*10.4;e.block(0,0,-1,o,10.1,3.65,0xffe3bd,r.lobby);for(let t of[4.9,10.13])e.box(0,t,1.68,o+.32,.56,5.7,0xdbbb8e),e.box(0,t+.28,4.59,o+.46,.13,.44,J),e.box(0,t-.33,3.96,o,.11,.18,J,r.glow);e.box(0,5.91,4.32,o,.1,.12,eh,i.metal);for(let r=0;r<=a;r++){let o=10.4*(r-a/2);if(e.box(o,5.22,4.08,.74,10.44,.73,0xe8cfa9),e.box(o,.96,4.08,.93,1.32,.98,0xa48773),r===a)break;let s=o+5.2,c=r%2?0xe4c8a1:t;e.box(s,4.43,4.19,9.85,1.29,.81,c),e.sign(s,4.48,4.63,5.85,1.23,n[r],``,`#554035`),e.lighting(s,4.3,14,15),e.box(s,10.32,.37,10.4,r%2?1.67:3.78,2.7,c);for(let t of[.28,5.22])e.doors(s,1.17,1,t),e.box(s,t+3.4,1.53,9.72,.37,1.28,5260605);for(let t=1;t<=6;t++)e.box(o+t*10.4/7,5.53,4.32,.058,.81,.054,eh,i.metal)}}function p0(e){let{b:t,bank:n,site:r}=e,i=n.pbr(`water`,{metalness:.21,roughness:.39}),a=n.flat(`spray`,{transparent:!0,opacity:.55,depthWrite:!1,forceSinglePass:!0}),o=lm(1875);t.contact(e.at(0,.35,0),19,19),t.tube(e.at(0,.31,0),e.at(0,.78,0),6.67,0xb58875,r.stone,56),t.tube(e.at(0,.78,0),e.at(0,.82,0),6.29,7115662,i,56);for(let n=0;n<16;n++){let i=n*Math.PI/8,s=(t,n)=>e.at(t*Math.sin(i),n,t*Math.cos(i));t.tube(s(5.39,.81),s(5.39,.86),.21,0xd8edf3,r.glow,9);for(let e=0;e<5;e++){let e=s(5.39+o()*.32-.16,1.51+o()*.84);e.z+=o()*.28-.14,t.tube(s(5.39,.84),e,.029,0xd9f4ff,a,4)}if(n%2)continue;let c=e=>s(3.82-3.27*e,.84+10.6*e*(1-e));for(let e=0;e<8;e++)t.tube(c(e/8),c((e+1)/8),.041,0xe9f6ff,a,5)}e.box(0,1.19,5.9,9.8,1.74,1.41,0xb18876,r.stone,3.1),e.box(0,2.08,5.9,9.96,.1,1.51,0xd9baa1),e.box(0,1.46,6.61,9.8,1.12,.12,6438449,r.stone,2),e.sign(0,1.51,6.69,11.52,1.43,`GLORIA OUTLETS`),e.lighting(0,7.95,17,8),e.box(0,.51,7.23,9.54,.35,1.16,0xf0d2b3,r.stone,2),e.box(0,.75,7.23,9.24,.23,.95,8566605,n.grass,.88);for(let t of[-1,1])h1(e,5.67*t,6.26,1.87,2.04)}function m0(e){let t=e.frame(189.6,-19.6,-90);t.pad(-1.7,-16,45,91,0xd2a68e,.32);for(let e=-2;e<=2;e++)t.pad(e*8,-16,.24,90,0xe3cfb4,.329);for(let e=-7;e<=3;e++)t.pad(-1.7,8*e,45,.24,0xe3cfb4,.333);f0(e.frame(211,-42.35,1.36),0xbc6848,[`SPORT`,`HOME`,`CAFÉ`,`STYLE`]),f0(e.frame(210.8,-2.02,178.9),0xb3855c,[`HOME`,`STYLE`,`SHOES`,`SPORT`]),f0(e.frame(251,-24,-90),0xa8775f,[`CAFÉ`,`MARKET`,`HOME`]);for(let e of[-1,1]){let n=e*12.96-1.36;_1(t,n,8.2,9.31),_1(t,n,-18.5,8.21),_1(t,n,-48,7.33),h1(t,n,-18.5,3.65),h1(t,n,8.2,3.04),e0(t,n,-15.6,4.66),e0(t,n,-26,4.66),o0(t,-4.85,4.8,7,10.57*e)}o0(t,-24,20.7,15),o0(t,-38,17,10);for(let e of[-8,8])t.lighting(e,1,15,15);p0(t),a0(e,112,-21,162,-22,6.27,8);let n=e.frame(162,-22);for(let e=0;e<34;e++){let t=5.95*(1-e/34);n.box((e+.5)*.45,.32+t/2,0,.45,t,8,0xbdb4a7)}for(let e of[-4,-1.22,1.22,4])n.strut(n.at(0,6.6,e),n.at(15.3,.65,e),.25,1.02,Y),n.strut(n.at(0,7.13,e),n.at(15.3,1.18,e),.31,.12,eh);for(let[n,r,i]of[[-14.35,-9,13.52],[9.8,-37,13.87]]){t.box(n,i-2.23,r,7.35,4.45,7.4,0x9c765c,e.stone,2),t.box(n,i-.31,r,8.79,.66,8.55,0xeadac1);for(let e of[-1,1])t.box(n+e*3.88,i/2,r+3.8,.89,i,.96,0xe4caa7);t.box(n,i-4.48,r+3.8,8.6,.43,1.11,J),t.box(n,5.21,r,7.81,.77,8.1,J),t.sign(n,i-2.67,r+3.83,6.2,1.36,n<0?`BOUTIQUE`:`OUTLETS`)}}function h0(e,t,n,r,i){e.block(0,0,0,t,r,n,0xf2f2eb,e.site.windows,3.95,3.45);for(let a=4;a<r;a+=4)e.box(0,a,0,t+.6,.59,n+.65,i);for(let a of[-1,1])e.box((t/2-1.24)*a,r/2,0,2.65,r,n+.93,i);e.box(0,r+1.47,0,t*.76,2.95,n*.73,0x989a98);for(let t=-2;t<=2;t++)e.box(t*4.6,r+3.31,0,3.97,1.21,5.81,Y,e.bank.metal)}function g0(e){let t=e.frame(-204,-140,101),n=0xba9280;t.block(0,0,0,39,49,84,0xf5ece4);for(let e=0;e<10;e++)t.box(0,7+e*4.4,0,40,1.97,84.84,n);t.box(0,26,42.4,32.4,32,.85,0xb35448),t.sign(0,41,42.91,32,5.8,`新 光 三 越`),t.sign(0,25.2,42.91,28,4.4,`TAIPEI`,``,``,`#fff1db`);for(let e=0;e<6;e++)t.box(0,50+3*e,0,39-e,3.42,81-e*6,n);t.block(0,65,0,32.4,150,42.1,0xe9c9ba,e.windows,3.92,3.5);for(let e=0;e<37;e++)t.box(0,67+3.96*e,0,33.4,1.25,43,n);for(let e of[-1,1])for(let r of[-2,-1,1,2])t.box(7.84*r,140,20.8*e,1.16,151,1.36,n),t.box(16.14*e,140,9.97*r,1.27,151,1.01,n);for(let e=0;e<7;e++){t.box(0,214+e*2.6,0,32-e*3.8,2.72,42-e*4.37,e%2?9070177:0xc09783);for(let r of[-1,1])t.box((13.5-e*1.9)*r,216+e*2.42,0,1.28,5,40-e*4.46,n)}t.box(0,232.2,0,7.1,9,11,9790548),t.box(0,240.17,0,2.1,8,3,n);for(let e of[-1,1])t.box(16*e,218,0,2,11,9,9462612);let r=e.frame(-193,-88,100);h0(r,36,84,99,0xc1a28a),r.box(0,76,42.8,22,40,1,9337974),r.sign(0,90,43.45,21,4,`亞 洲 廣 場`),h0(e.frame(-168,-36,100),45,45,75,0xcec2b6)}function _0(e,t,n,r,i,a){let o=a=>e.at(t+a*r/2,i-1.89*a*a,n);for(let s=0;s<12;s++){let c=s/6-1,l=(s+1)/6-1;e.strut(o(c),o(l),1.1,.91,a,e.bank.plain),e.b.quad(o(c),o(l),e.at(t+l*r/2,i+2.44,n),e.at(t+c*r/2,i+2.44,n),a)}for(let o of[-1,1])e.box(t+o*r/2,(i-2)*.5,n,2.47,i-1.2,1.19,a)}function ev(e){let t=e.frame(183,-125,176);t.block(0,0,0,99,13.57,48,0x9eaebc,e.glass);let n=(e,n,r=41,i=21)=>t.at(Math.sin(e)*r,n,Math.cos(e)*i);for(let r=0;r<80;r++){let i=r*Math.PI/40,a=(r+1)*Math.PI/40;t.b.quad(n(i,13),n(a,13),n(a,97),n(i,97),6918845,e.glass,[0,0,.125,10.5],.7),t.b.quad(n(i,97),n(a,97),n(a,99.9),n(i,99.9),4875394,e.bank.metal),t.strut(n(i,14),n(i,99.9),.18,.22,r%4?0x9cacb8:0xced4dc),t.b.quad(n(i,99.75),n(a,99.75),t.at(0,99.75,0),t.at(0,99.75,0),9673115)}t.b.tube(t.at(-5,100,0),t.at(-5,101.18,0),12.5,6582653,e.bank.matte,28);for(let e=-10;e<10;e++){let n=e*4.8;t.strut(t.at(n,14+2*Math.sin(e),24.9),t.at(n+4.8,14+2*Math.sin(e+1),24.9),1.16,2.95,J),e%2==0&&t.box(n,7.1,24.5,1.1,14.08,.95,J)}t.sign(0,92.3,21.4,19.15,3.04,`AJ HOTEL`),t.sign(0,10.8,25.69,22.4,4.32,`6+ PLAZA`,``,`#343c43`),a0(e,74,-106,131,-114,6.1,4.8)}function tv(e){let t=e.frame(61,-96,99),{bank:n}=e;t.block(0,0,0,44,8.41,29,0xb4b5b3,e.glass),t.box(0,8.68,0,46,1.03,34,Y),t.box(0,10.23,16.7,46,2.13,1.58,J),t.box(0,16.25,1.2,55,.69,41,J);for(let e=-21;e<=21;e+=7){t.b.tube(t.at(e,0,17.22),t.at(e,13.4,17.22),.48,J,n.plain);for(let n of[-1,1])t.strut(t.at(e,12,17.22),t.at(e+n*3.44,16,17.22),.35,.43);t.box(e,15.43,1.22,.23,.46,40,J)}t.sign(0,17.12,20,18.8,3.86,`六 家 車 站`,`Liujia Station`,`#ced6d6`,`#1e4878`),t.doors(0,14.86,5),r0(t,53,15,15),o0(t,17,29,9);for(let e of[-1,1]){let n=16.5*e;t.strut(t.at(n,.25,26),t.at(n,8.69,14),3.3,.57,Y);for(let e=0;e<20;e++)t.box(n,.61+e*.426,26-e*.603,3.47,.45,.7,J);for(let e of[-1,1])t.strut(t.at(n+1.65*e,1.41,26),t.at(n+1.65*e,9.99,14),.15,.105,eh)}a0(e,23,-53,57,-77,6.6,6.3)}function nv(e){let{site:t}=e;function n(e){let t=e/32,n=20.6/(40-10*t),r=-57+113*t+n*(4.5-4.5*t),i=26.95+1.95*Math.sin(t*Math.PI),a=25.7+2.1*Math.sin(t*Math.PI)-25.2*t**2.84;return{u:r,h:i*(1-n)+a*n+2.95*Math.sin(n*Math.PI)-.41}}for(let r=0;r<32;r++){let i=n(r),a=n(r+1),o=e.at(i.u,i.h,38),s=e.at(a.u,a.h,38);e.b.quad(e.at(i.u,.06,38),e.at(a.u,.06,38),s,o,0xbcdae1,t.lobby,[r/12,0,(r+1)/12,(i.h+a.h)/47],.68),e.strut(e.at(i.u,0,38.22),o,.21,.23,9016729),e.strut(o,s,.4,.5);for(let t=4;t<Math.min(i.h,a.h);t+=4)e.box((i.u+a.u)/2,t,38.14,a.u-i.u,.14,.12,Y)}e.block(-42,0,33,24,14,16,0xbab8ae,t.bank.concrete,3,3);for(let t=1;t<=13;t++)e.box(-42,t,41.01,24,.066,.11,9868169);e.box(-42,7.27,41.04,3.7,14.28,.91,9869717);for(let t=-3;t<=3;t++){let n=t*6;e.box(n,12.11,39.51,.16,23.84,2.27,Y),e.box(n,7.51,39.41,.27,15.14,.7,J)}e.box(0,4.63,39.49,49,.78,2.68,J),e.doors(0,38.61,8),e.doors(-19,38.61,5),e.doors(19,38.61,5),l0(e,0,6.69,40.91,17.79),e.strut(e.at(47,9.21,46.32),e.at(57,.32,47.39),1.62,1.13,J),e.box(55,.76,47.22,6.71,1.41,4.11,J),r0(e,103,38,33,!0),e.pad(0,83,118,34,0xbcb8aa,.177);for(let t=-5;t<=5;t++)e.pad(t*9,84,.32,31,9735041,.183);for(let t of[-1,1])h1(e,29*t,79,14.32,2.9),X(e,29*t,79,2,6,6.43,!1),e0(e,16*t,78,6.42),e0(e,47*t,86,6.42);X(e,-35,63,3,10.4,7.3),o0(e,43,56,27)}function rv(e){let t=e.frame(-149,-12,111);t.block(0,7,0,65,7.01,31,0xbc8970,e.glass),t.box(0,7.02,14.55,65,13.93,8,9914935),t.box(0,15.21,0,70,.59,36,J),t.block(0,0,17.85,26,17.82,6,9745865,e.glass);for(let e=-6;e<=6;e++)t.box(e*2.21,9.7,21.3,.31,19.3,1.63,J);for(let e=0;e<=8;e++)t.box(0,2+e*2.05,21.31,26.9,.21,1.63,J);t.doors(0,21.28,6),i0(t,0,25.79,18,8.5,5),t.sign(0,6.93,22.19,13.6,2.96,`豐 富 車 站`,`Fengfu Station`,`#8c5133`);for(let n=-2;n<=2;n++){let r=n*.89;t.b.tube(t.at(4.06*Math.sin(r),11+3.37*Math.cos(r),22.4),t.at(4.06*Math.sin(r),11+3.37*Math.cos(r),22.54),.68,J,e.bank.metal,8),t.strut(t.at(3.4*Math.sin(r),10.9+2.8*Math.cos(r),22.5),t.at(2.1*Math.sin(r),10+2*Math.cos(r),22.5),.21,.22,J)}for(let e of[-1,1]){t.strut(t.at(32*e,.25,21),t.at(16*e,7.1,21),3.6,.7,J);for(let n=0;n<18;n++)t.box((32-.88*n)*e,.4+n*.39,21,1,.42,3.55,Y)}r0(t,46,19,20),o0(t,21,23,10);let n=e.frame(-91,-23,-90);n.pad(0,0,7.34,106,0xb78770,.295),i0(n,-1,-7,6,87,4.51)}function iv(e){let{bank:t}=e,n=e.frame(147,-272,186);n.box(0,8,0,207,2.1,65,0xb3b7b5,t.concrete,4),n.block(0,9,0,204,9.8,60,0xc8dfdb,e.glass);for(let e=-92;e<=98;e+=12.5){n.box(e,4,27,1.45,8,1.45,J),n.box(e,4,-25,1.45,8,1.45,J);for(let t of[-1,1])n.strut(n.at(e,14,20*t),n.at(e+3.65,19.07,31*t),.31,.34)}n.box(0,19.46,0,214,1.27,70,J,t.metal),n.block(0,.1,37,32,23,14,8100538,e.glass),n.box(13,11.54,44.26,6,22.94,.9,J);for(let e=0;e<20;e++)n.box(-3,3.1+e*.98,44.75,25,.19,1.41,eh,t.metal);n.doors(-3,44.56,4),n.box(-3,7.2,47,12,.47,6.76,J);for(let e=-2;e<=2;e++)n.strut(n.at(-3+e*2.76,7.32,50),n.at(-3+e*2,13,44.61),.14,.16,J);n.sign(0,15.2,45.6,23.61,5.06,`新 烏 日 車 站`,`Xinwuri Station`,`#344a59`),r0(n,49,43,27),o0(n,48,28,11);let r=e.frame(167,-239,-1);r.block(0,7,0,177,9.1,21,0xd8ece7,e.glass),r.box(0,9.41,0,179,1.63,22,3377252),r.box(0,16.52,0,181,.92,26,0xd7dfde);for(let e=-85;e<=85;e+=10)r.box(e,11.53,11.15,.54,9.12,.57,J),r.box(e,7.9,0,.8,.99,24,9805987);r.sign(-31,11.99,11.79,27,5.15,`高 鐵 臺 中 站`,`HSR Taichung Station`,`#167255`),r.block(6,.28,15,19,9,12,0xd0dde3,e.glass),r.doors(6,21.62,6),a0(e,36,-208,96,-245,6.24,12.1),a0(e,80,-248,122,-277,7.86,13)}function av(e){let{bank:t}=e,n=e.frame(118,144,90),r=9458993;n.box(0,.44,-5.42,55,.82,6.32,0xb6b29f),n.box(0,.89,-2.73,54,.08,.38,0xf9bf48);for(let e=-3;e<=3;e++){let t=e*7;n.box(t,2.58,-7.11,.23,4.53,.49,r),n.box(t,4.78,-5.18,.24,.32,5.24,r)}n.box(0,4.97,-5.22,44.8,.19,5.27,0xbaaf95),n.box(0,4.78,-2.57,45,.55,.19,r),n.sign(11,4.3,-2.43,8,1.43,`高 鐵 嘉 義 站`,`Sugar Railway`,`#795234`),n.box(23.6,1.97,-6.19,2.76,2.57,2.4,0xffefcf),n.box(23.6,2.28,-4.93,2,.9,.12,eh);for(let e=-4;e<=4;e++)n.box(23.6+e*.34,3.39,-5.18,.33,.23,3.9,e%2?0xc72725:J);n.sign(23.6,3.86,-4.75,3,.72,`售票處 TICKETS`,``,`#943324`);let i=0xf5af23;for(let a=0;a<4;a++){let o=17-a*8.15,s=[i,4952498,8695686,0xce874b][a];n.box(o,.96,0,7.62,.53,2.02,a===0?0xa82e1d:eh);for(let e of[-1,1])for(let r of[-1,1])n.b.tube(n.at(o+e*2.37,.69,.23*r),n.at(o+e*2.37,.69,.58*r),.29,eh,t.metal,10);if(a===0){n.box(o+.79,1.78,0,5.5,1.27,1.7,i),n.box(o-1.87,1.84,0,2.22,1.62,2.04,i),n.box(o-1.87,2.85,0,2.29,.84,2.11,eh,t.glass),n.box(o-1.87,3.36,0,2.65,.21,2.34,i),n.box(o+2.67,2.81,0,.27,1.16,.27,eh),n.box(o+3.58,1.84,0,.19,.86,1.22,eh);for(let e=0;e<10;e++)n.box(o+1+e*.22,1.8,.89,.085,.73,.07,r);for(let t of[-1,1])n.box(o-1.9,2.8,1.062*t,.083,1.03,.08,i),n.box(o+3.72,2.11,.66*t,.14,.21,.21,J,e.glow)}else{n.box(o,3.03,0,7.53,.19,2.41,0xb9c0bf);for(let e=0;e<6;e++){let t=o-3.64+e*1.45;n.box(t,1.64,0,.11,.68,1.7,s);for(let e of[-1,1])n.box(t,2.03,e*1.06,.072,1.93,.079,J),n.box(t,1.45,e*1.06,1.31,.47,.05,s)}}}for(let e=0;e<70;e++)n.box(-31+e*.83,.26,0,.18,.12,1.52,5653303,t.matte);let a=e.frame(118,144,-90);X(a,0,15,6,9,7.16,!1),o0(a,8.2,34,9)}function ov(e){let t=e.frame(-130,11,-90),n=0xc37150,r=0xe0d4bd;t.block(0,0,0,221,20.2,119,0xd3c3b0,e.windows,5.1,3.88),t.box(0,19.3,0,221.5,3.62,120,r);for(let n=0;n<13;n++){let r=n*16.6-100;t.box(r,21.25,0,12.59,.62,94,3425621,e.bank.glass);for(let n=-41;n<45;n+=7)t.box(r,21.6,n,12.55,.085,.15,8162721,e.bank.metal)}for(let t of[-1,1]){let i=e.frame(-130,11,90*t);i.box(0,12.13,60,38,24.23,2.6,n);for(let e=.6;e<24;e+=.58)i.box(0,e,61.31,38,.061,.05,8738622);for(let t=0;t<44;t++){let n=t*Math.PI/22,r=n+Math.PI/22,a=e=>i.at(9.03*Math.cos(e),9.65+9.03*Math.sin(e),61.42);i.b.quad(a(n),a(r),i.at(0,9.65,61.42),i.at(0,9.65,61.42),7643561,e.bank.glass),i.strut(a(n),a(r),.41,.43,J)}for(let e=-8;e<9;e+=2){let t=2*Math.sqrt(81-e*e);i.box(e,9.65,61.55,.098,t,.13,J),i.box(0,9.65+e,61.55,t,.098,.13,J)}i.doors(0,61.76,4),i.sign(0,21.37,61.58,32.2,4.52,`MITSUI OUTLET PARK`);for(let e of[-1,1]){for(let t=0;t<9;t++){let n=e*(20+10*t);i.box(n,10.4,60,1.42,20.21,1.68,r),i.box(n+4.33*e,5,60,9.61,1.14,1.61,r),i.box(n+4.33*e,12.3,60,9.61,1.31,1.61,r)}i.box(67*e,11.42,60,18,21,2.38,n)}r0(i,130,60,14),X(i,0,73,14,8.9,6.14)}let i=e.frame(-118,-149,-91);i.block(0,0,0,85,16.08,106,0xd8b69e),i.box(0,16.33,0,86,1.41,108,r);for(let t=-2;t<=2;t++)i.box(t*15,17,0,13,.34,89,3952730,e.bank.glass)}function sv(e){let t=e.frame(-45,158,-88);t.block(6,0,0,116,31.68,42,0x9bb3c0,e.glass);for(let n=0;n<30;n++){let r=(e,n)=>t.at(-44+23*Math.sin(e),n,23*Math.cos(e)),i=Math.PI*(n/30-1),a=i+Math.PI/30;t.b.quad(r(i,5.74),r(a,5.74),r(a,28.3),r(i,28.3),0xe4e6e5,e.bank.metal),t.b.quad(r(i,28.3),r(a,28.3),r(a,31.5),r(i,31.5),5990769),t.strut(r(i,5.7),r(a,5.7),.48,.31,eh),t.strut(r(i,28.5),r(a,28.5),.5,.44,eh),t.strut(r(i,5.87),r(i,31.46),.11,.11,Y),t.b.quad(r(i,31.7),r(a,31.7),t.at(-44,31.7,0),t.at(-44,31.7,0),Y)}t.box(-26,16.6,21.89,37,22.75,2.1,0xe1e2e0),t.sign(-32,17.26,23.02,23,6.24,`彩 虹 市 集`,`RAINBOW BAZAAR`,``,`#bd3435`);for(let e=0;e<7;e++)t.box(-2+e*2.64,17,21.98,.76,25.72,.73,[0xcb5752,0xe2814d,0xe5c351,8039270,5741487,5465477,9660802][e]);for(let e=19;e<=61;e+=4.64)t.box(e,18,21.98,.42,27.8,.6,J);t.doors(15,21.6,6),i0(t,-11,27,92),o0(t,24,69,15),s0(t,-56,34.6,4);let n=e.frame(-31,331,-83);n.block(0,0,0,129,41,48,0xe3deda,e.windows),n.box(0,33.27,23.7,127,13.2,4.16,0xd1c7b9),n.sign(0,33.65,25.99,36,8,`新 光 三 越`,`SHIN KONG MITSUKOSHI`,``,`#963636`),a0(e,-39,207,-31,275,8.91,6.87),a0(e,-39,65,-45,109,10.52,8)}function cv(e,t){let{site:n,bank:r}=e,i=t?165:185;e.block(0,11.8,0,i,16.67,t?58:74,0xb9e4de,n.glass);let a=t?29:37;e.box(0,11.57,0,i+1.6,1.64,a*2+2,J);for(let o of[-1,1]){let s=o*i*.322,c=i*.316;e.box(s,18,a-.14,c,12,3.27,J);for(let t=0;t<2;t++)e.block(s,14.3+t*4.3,a+1.31,c-1.6,2.19,2.6,0xaad6d5,n.glass,2.1,2.45,J);e.box(s,23.61,a+.36,c+2.1,.81,4.97,J);for(let t=0;t<6;t++)e.box(s+o*(c*.5-1.1),13+t*2.2,a+2.1,6.7,.52,4.37,Y);if(t){e.box(45*o,18.9,a+4.8,64,15.31,6.16,0xeff1ee);for(let t of[13.84,19.82]){e.box(45*o,t,a+7.95,64,2.12,.33,7973284,r.glass);for(let n=-7;n<=7;n++)e.box(45*o+n*4.11,t,a+8.18,.09,2.2,.11,Y)}e.box(14*o,17,a+7.62,5.91,21.48,5.8,3494491);for(let t=0;t<27;t++)e.box(14*o,7.1+t*.77,a+10.65,6.25,.14,.56,8493211,r.metal);e.sign(46*o,24.03,a+8.06,25.42,4.35,`新 左 營 車 站`,`Xinzuoying Station`,``,`#193661`)}else{e.strut(e.at(o*33,.53,a+15.46),e.at(o*9,11.38,a+15.46),6.1,1.1,Y);for(let t=0;t<32;t++)e.box(o*(33-t*.75),.47+t*.341,a+15.46,.84,.41,5.78,J);for(let t of[-1,1])e.strut(e.at(33*o,1.7,a+15.46+2.93*t),e.at(9*o,12.66,a+15.46+2.93*t),.15,.16,eh);e.box(o*4.89,11.52,a+9.65,11,.97,18.94,J)}}for(let t=-7;t<=7;t++){let n=i*t/15.2;e.b.tube(e.at(n,.2,a+4.3),e.at(n,26.4,a+4.3),.66,J,r.plain);for(let t of[-1,1])e.strut(e.at(n,24.42,a+4.31),e.at(n+5.6*t,31.34,a+4.31),.33,.39,J),e.strut(e.at(n,25.58,a+4.31),e.at(n,31.31,a+4.31+7*t),.27,.29,J)}e.strut(e.at(0,29.45,-a),e.at(0,31.98,a+16),i+11,1.21,J);for(let n=-7;n<=7;n++)e.strut(e.at(n*i/16,30.9,-a+2),e.at(n*i/16,32.39,a-2),3.73,.18,t?4281705:th,r.glass);e.block(0,0,a-1,105,10.94,13.9,0xedecea,n.glass);for(let t=-1;t<=1;t++)e.doors(19.5*t,a+6.47,5);if(t){e.box(0,11.12,a+11.6,152,1.26,14.8,0xd3d7d8);for(let t=-12;t<13;t++)e.box(t*5.84,5.44,a+16.36,.47,10.86,.46,J);e.box(0,11.61,a+19.11,152,.49,.22,eh),e.sign(0,15.6,a+4.86,18.9,3.86,`新 左 營 車 站`,`Xinzuoying Station`,`#e5e9e9`,`#183b68`)}else e.box(0,19.4,a+5.06,30.12,5.76,.46,eh,r.metal),e.sign(0,19.4,a+5.35,30,5.7,`高 鐵 左 營 站`,`HSR ZUOYING STATION`,`#2f4249`),t0(e,-18,20.48,a+1.85,1.48);r0(e,i-6,a+5.91,24.6,!t),g1(e,0,a+37,i,12.9,-6),o0(e,a+14,72,18);for(let t of[-1,1])i0(e,56*t,a+13,38),X(e,55*t,a+23,5,8,7.53),_1(e,38*t,a+19,10.53);s0(e,18,a+34,6)}var lv=[function(e){let{bank:t}=e,n=e.frame(-30,-80,-90),r=0x9c4d37;n.block(0,0,0,208,25,63,0xc5cbca,e.glass,4.2,2.45),n.box(0,24.5,0,208.6,2,64,r);for(let i of[-1,1]){let a=55*i;n.box(a,15.9,30,84,19.6,5,r),n.block(a,2,33,79,17.63,5,0xcce8fb,e.glass,4.21,2.4);for(let e=0;e<5;e++)n.box(a,3.1+e*4.12,35.72,81,.52,1.14,Y,t.metal);for(let e of[-40,40])n.box(a+e,16.2,34,1.13,20.1,5.3,r);n.box(a,21.7,35.46,47,1.47,.37,9189679),n.sign(a,22.16,35.85,19.7,3.82,`CITYLINK`,``,``,`#fff8ef`);let o=e.frame(-32,i<0?-148:-27,-90);o.block(0,25,0,60,110,34,0xb9dbf6,e.windows,4.2,3.34);for(let e of[-1,1]){o.box(e*29.81,81.66,0,2.49,113.4,35.49,0xd2d0cd),o.box(e*28,81,0,.53,111,35.7,5204088,t.metal);for(let n=-8;n<=8;n++){let r=n*3.2;o.box(r,81,e*17.2,.27,112,.57,0xb8cbd0,t.metal)}for(let n=1;n<=26;n++)o.box(0,25+n*4.18,e*17.12,56,.24,.53,8560556,t.metal);for(let n=-2;n<=2;n++)o.box(e*31.2,80,n*4,.31,110,2.88,6718352,t.glass)}o.box(0,134.41,0,56,3.43,34.7,7967907,t.metal),o.box(0,137.22,0,49,3.5,26,0x9ea7ab);for(let e=-18;e<=18;e+=6)o.box(e,139.5,-1,4.87,1.1,8.25,eh);o.sign(0,130.6,17.85,23,3.35,i<0?`南 港 車 站`:`CITYLINK`),n.doors(a,35.88,5),X(n,a,45.8,6,11,8.7)}n.block(0,0,33,26,21,7,0xa3c7e1,e.glass),n.doors(0,36.7,7),i0(n,0,40,26),n.box(0,23.94,36.42,32,1.65,9,r),n.sign(0,17.3,36.72,21,5.15,`南 港 車 站`,`NANGANG STATION`),n.pad(0,41,212,13,0x9e6d56,.295),r0(n,45,36.4,22,!0),g1(n,0,56.3,211,10,23);for(let e of[-1,1]){h1(n,e*53,63.7,72,3.52),X(n,e*53,64,7,10,9.64,!1);for(let t=0;t<5;t++)e0(n,e*(19+t*19),61,7.62)}o0(n,37,27,18),s0(n,-84,51,5),c0(n,74,53,5406097);let i=e.frame(-38,108,-84);h0(i,83,42,26,0xd7c9ba),i.sign(0,21,22,24,5,`Global Mall`,``,`#9b2f31`),a0(e,-48,21,-46,69,7,8);let a=e.frame(82,-23);a.pad(0,0,63,91,8821597,.098,t.grass);for(let e of[-1,1])X(a,0,e*38,7,8.2,10.4,!1);for(let e=0;e<8;e++)a.pad(-12+e*3,0,1.32,19,0xd4af7f,.12),e%2==0&&e0(a,-12+e*3,-12,4.2);let o=e.frame(-30,-80,90);o.box(0,8,37,207,16,12,r),o.block(0,2,43,206,11,2,0xa1c7d4,e.glass),o.doors(0,44.3,7),o.sign(0,15,44.39,26,4,`南 港 車 站`,`NANGANG STATION`),i0(o,0,47,68)},function(e){let t=e.frame(21,3,-90),n=0xb08d76;t.block(0,0,0,136,28.85,98,0xbab2a6,e.windows,4.3,2.9);for(let t=0;t<4;t++){let r=e.frame(21,3,-90+t*90),i=t%2==0?146:109,a=t%2==0?54.5:73,o=t%2==0?18:14;for(let e of[8.87,17.86,24.88,26.15])r.box(0,e,a-1.9,i+1.07,.7,6.8,n),r.box(0,e-.67,a-.7,i+.4,.6,3.63,6897974);for(let t=0;t<=o;t++){let s=i*(t/o-.5);if(r.box(s,13.41,a,1.72,26.32,2.52,n),r.box(s,1.12,a,2.05,2.23,2.8,8809561),r.box(s,26.6,a,2.52,2.31,2.89,n),t===o)continue;let c=s+i/(o*2);r.box(c,13.9,a-2.1,.75,9,1.2,n);for(let e=-1;e<=1;e++)r.box(c+e*2.01,21.33,a-.8,.49,7.18,1.8,n);r.box(c,7.64,a-1.3,5.6,.17,.27,J,e.glow)}r.box(0,27.43,a,i+5.9,2.42,9.3,7620661);for(let e=0;e<2*o;e++)r.box(i*((e+.5)/(o*2)-.5),27.36,a+3.4,.93,2.24,2.4,0xa27c60);r.box(0,28.94,a-.76,i+11.8,1.24,12.97,8409154),r.box(0,29.71,a,i+13.75,.46,13.11,0xefdbc0);for(let t of[-1,1])r.doors(t*i*.166,a-3.95,4),r.box(t*i*.166,5.21,a+1.2,14.6,.61,10.33,n),r.box(t*i*.166,5.52,a+6.36,14.6,.23,.27,J,e.glow);r.doors(0,a-3.95,6),r.box(0,6.02,a+1,21,.77,10.4,n),r.box(0,11.07,a+1.85,30,5.1,.59,6175025),r.sign(0,11.16,a+2.2,26.2,4.81,`臺 北 車 站`,`TAIPEI MAIN STATION`,``,`#ffedc7`)}t.box(0,29.87,0,155,.9,122,8801079),r0(t,158,52,28,!0),t.pad(0,104,186,72,0xb5afa6,.139);for(let e=-8;e<=8;e++)t.pad(e*10.2,110,.7,59,9079944,.144);for(let e of[-1,1]){for(let n=0;n<3;n++){let r=e*(30.5+21*n);h1(t,r,96,15.24,3.7),X(t,r,96,2,7.5,8.85,!1),e0(t,r+3.5*e,99,7.9)}t.box(e*20.82,3.37,61.65,.91,3.1,.32,7616052),t.sign(e*20.82,3.37,61.85,1.83,.88,e===1?`南 1`:`南 3`,``,`#773f34`)}for(let e=-1;e<=1;e++)t.pad(e*25,73,6.7,24,0xdbccb4,.355),o0(t,59.3,18,14,e*25);X(t,-56,74,4,8.6,8.3),X(t,56,74,4,8.6,8.3),s0(t,-60,86,6);let r=e.frame(21,3,90);i0(r,2,64,114),c0(r,-30,70,2396047),c0(r,3,70,0xb65e2e),X(r,0,77,12,10,9.3);let i=e.frame(192,12,-89);i.block(0,0,0,120,25,80,0x9d9596,e.glass);for(let e=0;e<4;e++)i.box(0,8+e*5.1,0,121,1.44,81,7233626);for(let e=-1;e<=1;e++){let t=e*39.4;i.block(t,25,0,36,34.6,60,0xd2c0aa);for(let e=0;e<8;e++)i.box(t,28.34+e*4.05,0,37,1.03,61,8746597);i.box(t,60.7,0,28,2.1,50,eh);for(let e of[-1,1])i.box(t+e*16.39,42,0,2.04,35,62,0xb1a592)}i.box(0,15.2,40.9,30,14,1.3,4339507),i.sign(0,15.4,41.57,27,7.1,`京 站`,`Q SQUARE`),i.doors(0,40.6,8),i0(i,0,45,104);let a=e.frame(196,117,-89);h0(a,101,75,38,0x9d9586),a.sign(0,12.8,38.52,30,5.43,`臺 北 轉 運 站`,`TAIPEI BUS STATION`,`#203645`),i0(a,0,41,88),g0(e)},function(e){let t=e.frame(78,18,-80),n=0xccaa97,r=0xe0c2ac;t.block(0,0,0,186,15.9,104,0xbca092,e.glass),t.box(0,13.81,0,187.7,4.19,105.01,n),t.box(0,18,0,163,4.18,76,n);for(let t of[-1,1]){let i=e.frame(78,18,t===1?-80:100);for(let e=-4;e<=4;e++){let t=e*19.6;_0(i,t,56,19.55,8,n),Math.abs(e)<2&&i.doors(t,52.3,5)}i.box(0,11.41,55,181,2,3.74,n),i.box(0,15.81,53.12,181,.86,4,r),i.sign(0,10.67,57.19,20,3.82,`板 橋 車 站`,`BANQIAO STATION`,`#ac9080`,`#ffedb4`),t0(i,0,14.69,55.28,1.48);for(let e=-8;e<=8;e++)e&&i.box(10.5*e,13.6,53.5,1.27,3.89,1.47,r)}for(let t of[-1,1]){let i=e.frame(t===-1?93:111,t===-1?-40:29,-80);i.block(0,17,0,40.1,97.6,42.4,0xb3d5df,e.glass,4.07,2.39);for(let e=0;e<24;e++)i.box(0,18.36+4.02*e,0,41.3,1.92,43.8,n);for(let e of[-1,1])for(let t=-3;t<=3;t++){let r=Math.abs(t)===3?2.4:1.34;i.box(t*6.55,66,e*21.39,r,97,1.82,n),i.box(e*20.42,66,t*6.86,1.83,97,r,n)}i.box(0,113.71,0,42.16,1.12,44.33,r),i.box(0,115.2,0,44.5,.74,46.3,n),i.box(0,116.4,0,47.12,.85,48.2,r),i.box(0,117.82,0,25.3,2.35,27,Y)}t.block(-19,23,-23,35.14,64.33,29,0xc1e4fa,e.glass,4.06,2.93);for(let e=24;e<88;e+=4.1)t.box(-19,e,-23,35.93,.64,30,th);r0(t,146,56,29,!0),g1(t,0,88,175,12.56,0);for(let e of[-1,1])h1(t,e*50,99,48,2.83),X(t,e*50,99,5,10,10,!1);s0(t,27,80.6,5),o0(t,58,92,29);let i=e.frame(-93,19,74);i.pad(0,0,137,63,0xc9ae93,.33);for(let e of[-1,1])h1(i,e*36.5,-20,42,3.1),h1(i,e*36.5,20,42,3.1),X(i,e*36.5,20,5,9,10.8,!1),X(i,e*36.5,-20,5,9,10.8,!1);for(let e=-6;e<=6;e++){i.pad(e*10,0,.56,62,9734264,.352);for(let t of[-1,1])e0(i,e*10,t*28)}for(let e of[-1,1])X(i,e*60,0,4,5,10.46);let a=e.frame(-55,29);for(let t=0;t<24;t++){let n=t*Math.PI/12,r=(e,t,n)=>a.at(Math.sin(e)*n+t*.271,t,Math.cos(e)*n),i=n+Math.PI/12;for(let[o,s,c,l]of[[0,6,7,5.4],[7,5.4,16,.45]])a.b.quad(r(n,o,s),r(i,o,s),r(i,c,l),r(n,c,l),t%3==0?7579836:4746652,e.bank.metal),a.strut(r(n,o,s),r(n,c,l),.16,.14,J)}for(let t of[-1,1]){let n=e.frame(-195+t*11,-6+t*44,74);h0(n,45,45,135,0xcebea1);for(let e of[-1,1])n.box(e*19.89,68,0,5.6,137,47,0xa9a190);n.box(0,138,0,36,5,39,0xdcd2b3),n.box(0,141,0,26,3,35,0xe7dbbd)}let o=e.frame(-195,-6,74);o.block(0,0,0,68,74,39,0xc5dce2,e.glass),o.sign(0,51,20,33,6,`新 北 市 政 府`,`NEW TAIPEI CITY`),e.frame(-54,-182,99).block(0,0,0,98,14,38,0xd2bb96);for(let t of[-1,1]){let n=e.frame(t>0?-49:-59,t>0?-154:-210,99),r=t>0?168:123;n.block(0,14,0,32.4,r-18,33,0x98b2cb,e.glass);for(let e=16;e<r-5;e+=3.81)n.box(0,e,0,32.95,.6,33.66,0xb4aaa0);for(let t of[-1,1])n.box(14*t,r/2,0,3.82,r,35,0xbeab99),n.box(0,r/2,15.92*t,34,r,1.8,7045264,e.windows);n.box(0,r-2,0,28,3.8,28,0x9aa5a5),n.box(0,r+1,0,17,3.2,19,Y)}let s=e.frame(108,167,11);s.block(0,7,0,118,14.31,30,0xcde0e4,e.glass);for(let e=-52;e<56;e+=13)s.box(e,4,0,4,8,17,0xb2b4b2);s.box(0,20,0,120,2.09,32,0xeaba35),s.sign(0,15,15.26,19,4.2,`板 橋`,`Y16 Banqiao`,`#384046`),i0(e.frame(64,-164,13),0,0,59,19),c0(e.frame(64,-164,13),16,8,9328193)},function(e){let{bank:t}=e,n=e.frame(-2,3,-90);n.block(0,0,0,116,15.81,65,0xc1d9df,e.glass,4.13,2.2),n.box(0,16.02,0,124,1.2,74,0xd6d9d6,t.metal);for(let e=-53;e<=53;e+=6.62)n.box(e,16.89,0,.14,.46,68,Y,t.metal);for(let r of[n,e.frame(-2,3,90)]){u0(r,32.58,116,0,15.5,48);for(let e=-10;e<=10;e++){let n=5.8*e;r.b.tube(r.at(n,.01,35.6),r.at(n,15.62,35.6),.38,J,t.plain,9),r.box(n,15.03,34.36,.48,.46,4.2,Y)}for(let e=-2;e<=2;e++)r.doors(e*11.6,33.08,4);t0(r,0,9.7,35.98,1.54),l0(r,0,5.5,36.19,14.6),r0(r,118,32.2,27,!0),r.pad(0,74.7,118,35.6,0xbab9ad,.185),r.pad(0,74.7,27,35.5,0xd1cec3,.197);for(let e=0;e<5;e++)r.pad(0,61+e*6,112,.39,7895415,.208);for(let e of[-1,1])h1(r,32*e,74,31.6,4.26),X(r,32*e,74,4,8.2,7.14,!1),r.pad(32*e,82,31.6,10,7968601,.224,t.grass),e0(r,16*e,74,6.4);for(let e=0;e<6;e++)for(let t of[-1,1])_1(r,(26+e*5.65)*t,48.47+e%2*2.8,9.1+Math.cos(e)*1.53);o0(r,38,60,17)}s0(n,-40,63.12,6);let r=e.frame(34,-75,90);i0(r,-27,0,65,9,5.32),c0(r,-34,6,8618925),c0(r,-9,6,4230066),h0(e.frame(-4,-177,-90),54,85,26,0xbcbebd);let i=e.frame(100,31,-90);for(let e=-64;e<74;e+=16)i.box(e,6,0,2.3,12,25,8752527,t.concrete,3),i.box(e,10.4,0,2.8,1.53,47,Y);i.block(0,10.7,0,152,12,46,0xb3cada,e.glass,4.2,2.24),i.box(0,12.68,0,154,1.36,47,7558040),i.box(0,21.45,0,155,1.17,48,Y),i.box(0,23.13,0,161,.84,54,J,t.metal);for(let e=-7;e<=7;e++)for(let t of[-1,1])i.box(e*10,17.2,t*23.91,.64,10.98,.62,Y),i.strut(i.at(e*10,17.3,t*24),i.at(e*10+4,22.7,t*26),.3,.4);i.block(0,0,0,45,11,41,0xbac1d7,e.glass),i.sign(0,16.6,24.6,29,5.5,`A18 高鐵桃園站`,`Airport MRT`,`#624684`),a0(e,32,-20,87,-20,5.8,9),m0(e);let a=e.frame(217,99,-88);a.block(0,0,0,160,8.87,40,0xc4b097,e.glass),a.box(0,8,0,161,3.18,41.4,0xc5aa89);for(let e=-77;e<=79;e+=12)a.box(e,4.8,20.96,1.2,9.1,1.61,0xbe976f),a.box(e+4.98,3.47,21,8,1.12,2.85,5134151);a.box(34,11.6,18,22,10.2,7.97,0xc4ac8f),a.sign(34,12.35,22.09,18.66,3.96,`GLORIA OUTLETS`,`華 泰 名 品 城`,`#393e37`),X(a,0,24,14,10,6.3,!1);let o=e.frame(371,291,-90);o.block(0,0,0,79,20,63,9090762,e.glass);for(let e=0;e<9;e++)o.box(e*9-36,14+Math.sin(e*1.63),32.77,9.1,12,3,4287101);o.sign(0,14,34.41,29,6,`Xpark`);let s=e.frame(374,216,-90);s.block(0,0,0,73,26,42,0xc6c8cf),s.sign(0,18,21.26,25,5,`新 光 影 城`,`CINEMAS`,`#932927`),h0(e.frame(422,294,-90),83,32,42,Y)},function(e){let t=e.frame(0,-10,-90);t.block(0,0,0,194,12.05,38.2,0xc2c6c2,e.glass);for(let t of[-1,1]){let n=e.frame(0,-10,-90*t);n.box(0,6,23,141,12,10,0xb9b8b1,e.bank.concrete,4),n.block(0,0,31.84,108,11.71,10,0xbabdbb,e.glass),nv(n),n.box(0,12.55,21,325,1.34,3,0x9ea4a4)}i0(t,-101,41,81,8,5.37),c0(t,-87,46,5215917),s0(t,-69,54.8,5),tv(e),ev(e)},function(e){d0(e,-17,135,39);for(let t of[-1,1]){let n=e.frame(0,-17,90*t);n.block(0,0,30.5,86,20.8,19,0xbed4db,e.glass),u0(n,40.11,84,0,20.6,42);for(let e of[.8,7.2,20.13])n.box(0,e,40.2,87,1.15,.98,J);n.box(0,21.21,33.8,95,.64,29,J),n.box(0,22.49,27,88,.39,21,Y);for(let e=-43;e<=43;e+=5.375)n.box(e,10.58,43.13,.81,21.25,1.03,J),n.box(e,20.24,44,.51,.91,9,Y),n.strut(n.at(e,17.24,43),n.at(e,20,47.5),.19,.29);for(let e=-40;e<=40;e++)n.box(e*1.14,21.7,46.5,.116,.52,4.85,J);i0(n,0,45,21),n.doors(0,40.8,7),l0(n,0,7.22,43.71,16),r0(n,86,40.7,22,!0),o0(n,43.2,38,15)}let t=e.frame(0,-17,90);g1(t,0,69.3,114,12.7,-4.3),t.pad(0,86,78,21,7968339,.152,e.bank.grass),t.pad(0,86,11,20.5,0xb57356,.171);for(let e of[-1,1])h1(t,e*20.2,77.2,25,2.4);for(let e of[-1,1])X(t,e*25,85,3,8,7.1);s0(t,9,67,5),c0(t,87,48,8567149),rv(e);let n=e.frame(-118,-316,36);for(let t=0;t<52;t++){let r=t*Math.PI/26,i=(t+1)*Math.PI/26,a=e=>n.at(23.2*Math.sin(e),.289,23.2*Math.cos(e));e.deck.triangle(n.at(0,.289,0),a(r),a(i),0xc4baaa,e.stone,5.2),n.strut(a(r),a(i),.29,.35,0xa2937b)}let r=e.frame(-163,-321,0);r.box(0,.44,0,3.24,.46,30.4,0xa07e54,e.stone,3.3);for(let e of[-1,1]){r.box(1.53*e,1.59,0,.14,.14,30.4,8411965);for(let t=-15;t<=15;t+=3)r.box(1.53*e,1.07,t,.16,1.16,.16,8411965)}n.pad(0,30.2,7,28,0xd4cdb8,.315),n.sign(0,6.22,17.92,4.55,1.2,`客 家 圓 樓`,``,`#61402f`);for(let e of[-1,1])X(n,31*e,22,4,5.81,6.1,!1),n.box(e*2.2,3.12,17.57,.87,6.02,.99,J);o0(n,18.3,6.51,9)},function(e){d0(e,-54,317,49);for(let t of[-1,1]){let n=e.frame(0,-54,90*t);n.block(0,0,31,320,11.85,13,0x99dce7,e.glass,4,2.53),n.box(0,12.38,31,325,1.53,16.24,J);for(let t of[3.63,7.45,10.58])n.box(0,t,37.61,319,.24,.39,eh,e.bank.metal);n.strut(n.at(-163,25.51,29),n.at(163,25.51,29),21,.74,0xe7e6de),n.box(0,13.67,37,324,1.29,2.74,Y);for(let e=-156;e<=156;e+=12){n.box(e,8.44,32,1.17,16.9,1.37,J);for(let t of[-1,1])n.strut(n.at(e,13,34),n.at(e+5.97*t,24.98,36),.68,.74),n.strut(n.at(e,18.8,34),n.at(e,25,29+t*10),.29,.47)}for(let e of[-109,-41,29,104])n.doors(e,37.99,6),i0(n,e,42,23,9,5.2),n.sign(e,6.5,46.57,15,2.24,`高 鐵 台 中 站`,`HSR TAICHUNG STATION`,`#374955`),o0(n,40,18,6,e);r0(n,297,38.3,13,!0),g1(n,0,57,311,11.74,104),X(n,0,50,17,16,7);for(let e of[-118,-74,-24,22,66,135])h1(n,e,67,23,3.81),X(n,e,67,3,8,7.22,!1);if(s0(n,-56,55,6),c0(n,72,56,7769020),t===-1){n.pad(107,90,92,54,0xbebdb2,.194);for(let e=0;e<7;e++)n.pad(74+10*e,90,.43,54,8948612,.218);for(let e of[58,130])h1(n,e,88,28.5,4.6),X(n,e,88,4,7.5,8.17,!1);for(let e of[68,101,134])e0(n,e,79,7.8)}}iv(e)},function(e){d0(e,-30,179,37);let t=e.frame(48,-28,90),{bank:n}=e;t.block(0,0,-1.7,130,16.62,36,0xd5d4af,e.glass,4.3,2.63),u0(t,16.42,128,.3,16.4,48,0xe4d9b8);let r=e=>28.73-5.51*e/69,i=e=>18.14+e*.028,a=7431508;for(let o=0;o<24;o++){let s=-69+o*5.75,c=s+5.75,l=e=>t.at(e,i(e),r(e));if(t.b.quad(l(s),l(c),t.at(c,16.82,-25),t.at(s,16.82,-25),0xa49678,n.metal),t.strut(l(s),l(c),.46,1.1,a),t.strut(t.at(s,16.5,-25),l(s),.35,.57,a),o%2==0){t.b.tube(t.at(s,0,r(s)-1.62),t.at(s,i(s),r(s)-1.62),.32,8747110,n.metal);for(let e of[-1,1])t.strut(t.at(s,14.1,r(s)-1.62),t.at(s+e*3,17,r(s)-3),.163,.24,Y)}t.strut(t.at(s,16.65,18.61),t.at(c,16.65,18.61),.17,.13,0xf5d683,e.glow)}r0(t,144,15.5,30,!0);for(let e of[-1,1])t.doors(18.6*e,16.78,6),X(t,41*e,20,5,6.72,8.3);t0(t,0,9.8,16.88,1.72),l0(t,0,5,16.96,15.5),o0(t,22,54,20),s0(t,-56,51,4),a0(e,16,-28,31,-28,6.55,15);let o=e.frame(129,-31,90);o.pad(0,0,132,58,0xbcb7a6,.238);for(let e of[-1,1])for(let t=-2;t<=2;t++){let r=t*24+e*6;o.pad(r,e*14,19.2,10.8,7639879,.271,n.grass),X(o,r,e*14,3,6.12,7.64,!1),e0(o,r,e*6.61);for(let t=0;t<4;t++)o.box(r+t*4.5-6.75,.62,e*8.91,4.28,.55,1.2,t%2?9989976:9081659)}o.pad(0,0,68,6,6587525,.286,n.glass);let s=e.frame(238,-39,-90);s.block(0,0,0,50,38.64,45,0xf4f1e4);for(let e=4;e<=39;e+=3.87)s.box(0,e,0,51,.91,45.8,0xe4ded6);for(let e=-22;e<=22;e+=5.5)s.box(e,19.53,22.89,.84,39,.91,5390136,n.metal);for(let e of[-1,1])s.box(22.3*e,20.9,0,6.39,38.33,46.51,J),s.box(19*e,21.71,24.3,2.04,39.69,1.44,7166286);s.box(0,39,0,54,.61,48,J),s.box(0,41,0,39,3.56,33,6378059),s.sign(0,37,23.78,29,4.3,`FLORAMOS HOTEL`,`馥 御 花 園 酒 店`,`#524039`),s.doors(0,23,5),i0(s,0,27,34,8),r0(s,54,24,14),X(s,0,36.6,6,8.29,6.33)},function(e){let{bank:t}=e;d0(e,-18,178,37);let n=e.frame(0,-18,-90);n.block(0,0,30.4,116,13.25,24.7,0xacc9cb,e.glass,4.37,2.69),u0(n,42.81,115,0,13.31,46);let r=e=>42.9+18.3*Math.exp(-((e/51)**2)),i=e=>11.2+3.45*Math.exp(-((e/67)**2));for(let a=-30;a<30;a++){let o=a*4.8,s=o+4.8,c=e=>n.at(e,i(e),r(e));n.b.quad(c(o),c(s),n.at(s,13.78,17),n.at(o,13.78,17),0xc0c9cc,t.metal),n.strut(c(o),c(s),.74,1.46,0xe1e5e5),n.strut(c(o),n.at(o,13.6,17),.41,.57,0xe3e6e4),a%2==0&&(n.strut(n.at(o-3.43,.15,r(o)-3),n.at(o,i(o)-.34,r(o)-1.55),.96,1.52),n.strut(n.at(o-3.43,2,r(o)-3),n.at(o-5.1,i(o)-.3,r(o)-5.3),.42,.52)),Math.abs(o)<56&&(n.strut(n.at(o,0,48),n.at(o+3.6,12.84,43),.68,.92),n.box(o,13,44,.26,.12,3.27,J,e.glow))}for(let e of[-36,-12,12,36])n.doors(e,43.12,5),n.box(e,4.79,43.66,12,.43,2.2,J);for(let e of[-1,1])n.box(e*5.84,13.21,61.26,.134,2.45,.134,eh);l0(n,0,10.97,61.54,16.7);for(let[e,t]of[-36,-12,12,36].entries())n.sign(t,5.58,44.52,2.08,1.58,String(e+1),``,`#354857`);r0(n,123,42,23,!0),g1(n,0,70.14,132,10.56,2.81);for(let e of[-1,1])h1(n,33*e,80,45,2.95),X(n,33*e,80,5,10,6.71,!1);n.pad(0,85,19,18,0xbab4a5,.187),s0(n,-36,66,4),c0(n,67,61,5611428),o0(n,45,84,32);let a=e.frame(-133,-12,-90);a.pad(0,0,146,81,9545303,.11,t.grass),a.pad(0,0,10,81,0xddd1b2,.185);for(let t of[-1,1])for(let n=0;n<=4;n++){let r=t*(12+14*n);if(a.pad(r,0,2.63,81,0xaaa591,.193),X(e.frame(-133,-12+r),0,1.6,8,10,8.2,!1),n%2==0)for(let e=-34;e<=34;e+=17)e0(a,r+1.65,e,5.65)}o0(a,-13,8,9)},function(e){d0(e,-5,169,38);let t=e.frame(69,-5,89);t.block(0,0,0,105,13.51,46,0xb7cace,e.glass,4.38,2.56),u0(t,23.07,105,0,13.22,40);for(let n of[-1,1]){let r=e.frame(69,-5,89+90*n),i=(e,t)=>r.at(e,t,51+(t-4)*.51);for(let n=-7;n<7;n++){let r=n*4;for(let n=4;n<16;n+=2){let a=n===8&&Math.abs(r)<14;t.b.quad(i(r,n),i(r+3.94,n),i(r+3.94,n+1.96),i(r,n+1.96),a?th:0xd9dddf,a?e.glass:e.bank.metal)}}t.strut(t.at(51*n,4,24),t.at(57*n,16,29),.63,.59,Y)}t.box(0,15.72,-1,115,.83,55,0xb4bdc0,e.bank.metal);for(let n=-10;n<10;n++){let r=n*5.7,i=(e,n)=>t.at(e,n,28+5.13*(e/57)**2);t.b.quad(i(r,16),i(r+5.7,16),t.at(r+5.7,15.87,-25),t.at(r,15.87,-25),Y,e.bank.metal),t.strut(i(r,15.6),i(r+5.7,15.6),1,1.09,J)}for(let e of[-37,-15,15,37])t.doors(e,23.55,6);i0(t,0,27.8,103,9,5.7),l0(t,0,7.74,28.99,21.66),r0(t,115,23.49,21.68,!0),g1(t,0,53.66,143,16,9);for(let e of[-1,1])h1(t,e*34,66,36,3.46),X(t,e*34,66,4,9.6,8.23,!1),e0(t,e*14,66,8);o0(t,26,78,26),s0(t,-37,48.94,7);let n=e.frame(85,-73,90);i0(n,0,0,34,13,5),c0(n,2,7.21,0xd77431),a0(e,16,-5,49,-5,7,16.21);for(let t of[-1,1]){let n=e.frame(169,-4);X(n,0,t*24,8,11,7.63,!1),X(n,0,t*39,8,11,9.1,!1);for(let e=-36;e<40;e+=12)e0(n,e,t*17)}av(e)},function(e){d0(e,14,145,38.7);let t=e.frame(54,14,90);t.block(0,0,0,107,13.75,46.64,0xc5d6d6,e.glass,4.47,2.28),u0(t,23.42,106,0,13.75,44);for(let n=-4;n<=4;n++){let r=n*12.56,i=14.68+2.28*(1-(r/57)**2);t.b.tube(t.at(r,0,25),t.at(r,10.11,25),.57,0xb7b8af,e.bank.plain);for(let e of[-1,1])for(let n of[-1,1])t.strut(t.at(r,8.5,25),t.at(r+6.21*n,i,25+5.58*e),.33,.45,Y);t.strut(t.at(r,8.67,25),t.at(r,13.86,25),.46,.58,J),n<4&&t.doors(r+6.28,23.83,4)}r0(t,124,23,18,!0),g1(t,0,47.08,124,11.33,6.52);for(let e of[-1,1])h1(t,34*e,54.9,30.42,2.5);o0(t,27,88,23),l0(t,0,6.55,25.64,19.45);for(let e of[-1,1])for(let n=0;n<4;n++)_1(t,e*(38+n*6.55),36,9.5);let n=e.frame(144,14,90);n.pad(0,0,125,86,9149794,.132,e.bank.grass);for(let e=-3;e<=3;e++)n.pad(e*20,0,3.58,86,0xd8d3c7,.251);for(let e=-2;e<=2;e++)n.pad(0,e*20,126,3.61,0xd8d3c7,.256);for(let t of[-1,1]){n.pad(22*t,9,32,11,5342858,.243,e.bank.glass),X(n,48*t,33,4,7.7,9.2,!1);for(let e=-51;e<=51;e+=17)e0(n,e,24*t,5.8)}let r=e.frame(41,-94,90);r.box(0,9.68,0,149,1.25,25.57,Y);for(let e=-6;e<=6;e++){r.box(e*11.22,5,8.21,1.62,10,1.73,J),r.box(e*11.22,14,11.46,.48,8.24,.43,Y);for(let t of[-1,1])r.strut(r.at(e*11.22,13.98,11.46),r.at(e*11.22+4.86*t,17.42,13.2),.25,.3,J)}r.block(0,10,9.7,139,5,5,0xbed4dd,e.glass);for(let e of[-1,1])r.strut(r.at(0,18.67,0),r.at(0,17.13,e*13.94),153,.66,Y);r.sign(0,13.42,12.83,22,4.24,`沙 崙 車 站`,`Shalun Station`,`#d7dbd5`,`#203d76`),r.box(0,10.81,14.1,139,.62,2.85,Y),r.doors(0,11.53,6),i0(r,0,15,44,5.53,4.85),r0(r,124,11,12),g1(r,0,30.3,125,13.3,8.7);for(let e of[-1,1])for(let t=0;t<6;t++)r.box((19+t*6.41)*e,1.07,20.12,5.61,.12,.13,0xd4a524),r.box((19+t*6.41)*e,.66,20.12,.12,1.1,.13,6777186);s0(r,-43,25.91,7),o0(r,12.66,45,15),ov(e)},function(e){cv(e.frame(-11,-15,-89),!1),cv(e.frame(62,-13,90),!0),sv(e)}],uv=new Set([`taipei`,`hsinchu`,`miaoli`,`tainan`]);function dv(e,t,n,r,i,a=!1){let o=new ch(e,t,a&&!i);return m1(o,n,r,i,a),lv[t](o),o.done()}var fv=class{id=-1;pending;root;extra=new Set;error;clear(e){this.pending?.abort(),this.pending=void 0,this.root&&gm(this.root),this.root=void 0;for(let e of this.extra)e.dispose();this.extra.clear();for(let t of[`station-atlas-`+this.id,`land-cover-`+this.id])e.items.get(t)?.dispose(),e.items.delete(t),e.maps.get(t)?.dispose(),e.maps.delete(t);this.id=-1,this.error=void 0}select(e,t,n,r,i,a=!1){if(e===this.id)return this.root;if(this.clear(t),e<0)return;this.id=e;let o=new AbortController;this.pending=o;let s=di(e),c=fi(`./terrain/districts/`+s+`.json`,async e=>{let t=await e.json();if(![t?.areas,t?.buildings,t?.roads,t?.rails].every(Array.isArray))throw SyntaxError(`Invalid station district`);return t},o.signal),l=fi(`./terrain/cover/`+s+`.bin`,async e=>{let t=await e.arrayBuffer();if(t.byteLength!==65536)throw RangeError(`Invalid land cover tile`);return t},o.signal),u=uv.has(s)?fi(`./models/`+s+`.glb`,async e=>{let t=await e.arrayBuffer(),n=new DataView(t);if(n.getUint32(0,!0)!==0x46546c67||n.getUint32(8,!0)!==t.byteLength)throw RangeError(`Invalid GLB header`);return t},o.signal):null;Promise.all([c,l,u]).then(async([s,c,l])=>{if(o.signal.aborted)return;let u=l?await this.readModel(l):void 0;if(o.signal.aborted){u&&this.discard(u);return}let d=n.frame(ir[e].m),f=dv(t,e,s,new Uint8Array(c),i,a);u&&(u.traverse(e=>{e instanceof P&&(e.castShadow=e.receiveShadow=!0,this.extra.add(e.material))}),f.add(u)),f.rotation.y=d.yaw,f.position.copy(d.position),f.position.y=n.plaza[e],this.root=f,r.add(f),this.pending=void 0}).catch(e=>{o.signal.aborted||(o.abort(),console.warn(`Could not load station scenery`,s,e),this.error=e,this.pending=void 0)})}async readModel(e){let{GLTFLoader:t}=await mi(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-BX5Mln_-.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1]),import.meta.url);return(await new t().parseAsync(e,``)).scene}discard(e){e.traverse(e=>{e instanceof P&&e.material.dispose()}),gm(e)}},pv=0xf1f2ee,mv=0xf6750d,hv=2107182,gv=6712176,Z=(e,t,n)=>new G(e,t,n),_v=[[0,0,.638,.69,.704,.79,0,.821,0,.81],[.045,.46,.596,.659,.674,.805,.278,.901,.198,.837],[.13,.72,.519,.636,.663,.826,.478,.973,.34,.877],[.28,1.03,.425,.594,.63,.856,.657,1.08,.431,.93],[.65,1.359,.329,.555,.61,.924,.856,1.26,.54,1.024],[1.15,1.53,.283,.56,.61,1.029,1.01,1.48,.637,1.144],[1.9,1.625,.26,.58,.69,1.165,1.116,1.79,.749,1.277],[2.65,1.65,.24,.58,.78,1.286,1.167,2.13,.819,1.42],[3.45,1.665,.23,.64,.87,1.39,1.221,2.55,.925,1.54],[4.4,1.68,.235,.73,1,1.49,1.3,2.995,1,1.7],[5.35,1.69,.24,.82,1.13,1.59,1.47,3.34,1.1,1.86],[6.3,1.69,.245,.91,1.27,1.71,1.59,3.55,1.16,2.13],[7.4,1.69,.25,.99,1.39,1.79,1.655,3.64,1.22,2.54],[8.7,1.69,.25,1.02,1.43,1.8,1.68,3.65,1.23,2.91],[10,1.69,.25,1.02,1.43,1.8,1.68,3.65,1.23,2.98],[27,1.69,.25,1.02,1.43,1.8,1.68,3.65,1.23,2.98]];function ey(e){let t=0;for(;t+2<_v.length&&_v[t+1][0]<e;)t++;let n=_v[Math.max(t-1,0)],r=_v[t],i=_v[t+1],a=_v[Math.min(t+2,_v.length-1)],o=(e-r[0])/(i[0]-r[0]),s=o*(1-o)*(i[0]-r[0]);return r.map((e,t)=>H(e,i[t],o*o*(3-2*o))+s*((1-o)*(i[t]-n[t])/(i[0]-n[0])-o*(a[t]-e)/(a[0]-r[0])))}function ty(e,t){let[,n,r,i,a,o,s,c,l,u]=ey(t?e:12),d=t?_n((e-4.1)/3.4):1,f=n-Math.min(.055,n*.13),p=t?_n((e-4.5)/4.9):1,m=s+(n-s)*p*.4,h=[[0,r+.05],[n*.65,r],[n*.85,r+.015],[f*.95,r+(i-r)*.38],[f,i-.01],[Math.max(0,n-.006),i],[n,H(i,a,t?_n((e-4.6)/3.4):1)],[n,o-.07],[f*.25+n*.75,o],[H(n,s,.36),o+.018],[s,o+.02],[s,o+.02+d*.102],[m,u],[H(m,l,.1),H(u,c,.41)],[H(m,l,.33),H(u,c,.75)],[H(m,l,.64),H(u,c,.92)],[l,c-.058*p],[l*.66,c-.022*p],[l*.33,c-.005*p],[0,c]];if(t&&e<6.5){let t=_n((6.5-e)/3.5);for(let[e,r,a]of[[7,.95,.36],[8,.79,.66],[9,.46,.85],[12,-.042,1.073]])h[e][0]=H(h[e][0],H(s,n,r),t),h[e][1]=H(h[e][1],H(i,o+.02,a),t);h[13][0]=H(h[13][0],H(h[12][0],l,.23),t),h[13][1]=H(h[13][1],H(h[12][1],c,.52),t),h[14][0]=H(h[14][0],H(h[12][0],l,.53),t),h[14][1]=H(h[14][1],H(h[12][1],c,.81),t),h[15][0]=H(h[15][0],H(h[12][0],l,.78),t),h[15][1]=H(h[15][1],H(h[12][1],c,.95),t)}return h}function ny(e,t,n){let r=new b,i=t?[0,.015,.025,.045,.062,...Array.from({length:132},(e,t)=>(t+1)/12),16,21,26.9]:[.1,24.9];for(let e of _r(t))i.push(e-.426,e+.426);i.sort((e,t)=>e-t);let a=i.map((e,n)=>n>0&&_r(t).some(t=>Math.abs((e+i[n-1])/2-t)<.426)),o=i.map(e=>ty(e,t));for(let s of[-1,1])for(let[c,l,u,d]of[[0,4,5725537,e.metal],[4,5,3685955,e.rubber],[5,6,pv,e.enamel],[6,10,mv,e.enamel],[10,11,hv,e.enamel],[11,19,pv,e.enamel]]){let e=[],f=[],p=[],m=new B(u),h=l-c+1;for(let t=0;t<o.length;t++)for(let n=c;n<=l;n++){let[r,l]=o[t][n];e.push(r*s,l,i[t]);let u=.66+.34*_n((l-.4)/1.8);if(p.push(m.r*u,m.g*u,m.b*u),t&&n>c&&!(a[t]&&n>=6&&n<=12)){let e=t*h+n-c;s>0?f.push(e-h-1,e-h,e,e-h-1,e,e-1):f.push(e-h-1,e,e-h,e-h-1,e-1,e)}}let g=new lt;if(g.setAttribute(`position`,new S(e,3)),g.setAttribute(`color`,new S(p,3)),g.setIndex(f),g.computeVertexNormals(),t&&c>=6){let e=g.attributes.normal;for(let t=0;t<i.length&&i[t]<7.5;t++){let n=(e,t)=>Z(s*o[e][t][0],o[e][t][1],i[e]);for(let r=c;r<=l;r++){let i=r===11?9:r-1,a=r===10?12:Math.min(r+1,19),o=n(t,a).sub(n(t,i)),l=n(t+1,r).sub(n(Math.max(0,t-1),r)),u=o.cross(l).multiplyScalar(s);r===19&&(u.x=0),u.lengthSq()<1e-16||(u.normalize(),e.setXYZ(t*h+r-c,u.x,u.y,u.z))}}}if(n){n.shape(g,Z(0,0,0),u,d),g.dispose();continue}let _=new P(g,d);_.castShadow=_.receiveShadow=!0,r.add(_)}return r}function ry(e,t,n=.02){let r=ty(t,!0),i=Math.abs(e);for(let a=19;a>=12;a--){let[o,s]=r[a],[c,l]=r[a-1];if(o<=i&&c>=i)return Z(e,H(s,l,(i-o)/(c-o||.001))+n,t)}return Z(e,r[12][1]+n,t)}function iy(e,t){let n=e.bank;function r(t,n,r,i,a,o,s,c,l=28){let u=(e,o)=>{let s=o/l,u=H(t,n,s),d=Math.max(0,a-Math.min(n-u,u-t)),f=H(r,i,_n(s))-a+Math.sqrt(Math.max(0,a*a-d*d));return ry((e/8-1)*f,u,c)},d=new un(1,1,16,l),f=d.attributes.position;for(let e=0;e<=l;e++)for(let t=0;t<=16;t++){let n=u(t,e);f.setXYZ(e*17+t,n.x,n.y,n.z)}d.computeVertexNormals(),e.shape(d,Z(0,0,0),o,s),d.dispose()}let i=n.coat(`front-glass`,{roughness:.104,metalness:.54,clearcoat:1,clearcoatRoughness:.075,envMapIntensity:1.38});r(2.615,6.41,.912,1.285,.307,1712169,n.enamel,.023,54),r(3.42,6.27,.954,1.21,.279,725529,n.rubber,.038,40),r(3.49,6.17,.93,1.159,.24,3622480,i,.051,40),r(2.69,3.44,.9,.946,.122,2634044,n.metal,.035,12);let a=n.coat(`lens`,{transparent:!0,opacity:.35,roughness:.17,metalness:.34,clearcoat:1,depthWrite:!1});for(let r of[-1,1]){let i=t?0xff2814:0xfff2c3,o=(e,t)=>ry((.167+.669*e+.021*t)*r,2.75+.61*t,.1);for(let t=0;t<6;t++)for(let n=0;n<3;n++)e.quad(o(t/6,n/3),o(t/6,(n+1)/3),o((t+1)/6,(n+1)/3),o((t+1)/6,n/3),0xd6e0ea,a);for(let t=0;t<6;t++)for(let r of[0,1])e.beam(o(t/6,r),o((t+1)/6,r),.012,.012,hv,n.rubber);for(let t=0;t<2;t++){let a=ry(r*(.336+.319*t),3.053,.054),o=a.clone().add(new G(0,.018,-.012));e.tube(a,o,.115,9409687,n.metal,16),e.tube(o,o.clone().add(new G(0,.007,-.006)),.067,i,n.whiteLight,20)}e.tube(ry(.73*r,5.967,.076),ry(.44*r,4.06,.109),.014,hv,n.metal,6),e.tube(ry(.55*r,4.736,.131),ry(.32*r,3.749,.091),.023,hv,n.rubber,6),e.tube(ry(.783*r,5.885,.076),ry(.5*r,4.169,.13),.01,hv,n.metal,5);let s=e=>ry(r*e*.062,1.42+6e-4*e*e,.007);for(let t=0;t<17;t++)e.beam(s(t),s(t+1),.009,.006,8751237,n.metal);let c=Z(1.59*r,.988,1.75);e.beam(s(17),c,.007,.005,9013380)}}function ay(e){let t=e.canvas(`window`,256,256,e=>{let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,`#849cab`),t.addColorStop(.45,`#475c6e`),t.addColorStop(.54,`#283845`),t.addColorStop(1,`#171e25`),e.fillStyle=t,e.fillRect(0,0,256,256);for(let t of[12,163])e.fillStyle=`#1c2834`,e.beginPath(),e.roundRect(t,112,78,175,17),e.fill(),e.fillStyle=`#52616c`,e.fillRect(t+13,113,54,28);e.fillStyle=`rgba(250,231,181,.54)`,e.fillRect(8,13,240,5),e.fillStyle=`rgba(255,255,255,.065)`,e.beginPath(),e.moveTo(95,0),e.lineTo(183,0),e.lineTo(50,256),e.lineTo(-20,256),e.fill()});return e.pbr(`window`,{map:t,envMapIntensity:1.15,roughness:.12,metalness:.48,emissive:3753036,emissiveMap:t,emissiveIntensity:.44})}function oy(e,t,n){let{windows:r,firstWindow:i,pitch:a}=n,o=e.bank,s=ay(o);for(let n of[-1,1]){let c=n*Math.PI/2,l=(t,r,i,a,o,s,c,l)=>{let u=[],d=Z(s*n,r,t);for(let e=0;e<4;e++){let c=e===0||e===3?1:-1,l=e<2?1:-1;for(let d=0;d<=4;d++){let f=(e+d/4)*Math.PI/2;u.push(Z(s*n,r+l*(a/2-o)+Math.sin(f)*o,t-n*(c*(i/2-o)+Math.cos(f)*o)))}}for(let t=0;t<u.length;t++)e.quad(d,u[t],u[(t+1)%u.length],d,l,c)};for(let t=0;t<r;t++){let r=i+t*a;l(r,2.455,.69,.79,.125,1.695,o.rubber,2566187),l(r,2.455,.642,.745,.106,1.7,o.glass,3358799),e.panel(Z(1.703*n,2.455,r),.615,.717,0xffffff,s,c)}let u=t?27:25;for(let r=t?7.7:1.8;r<u-1;r+=3.6){e.box(Z(n*1.65,.69,r),.05,.43,2.64,8948619,o.metal);for(let t=-3;t<=3;t++)e.box(Z(n*1.68,.69+t*.045,r-.67),.012,.019,1.02,2501421,o.metal)}e.box(Z(1.68*n,1.061,(u+(t?7:0))*.5),.025,.026,u-(t?7.1:.24),0xbfc0bd,o.metal),e.rounded(Z(1.686*n,3.044,i),.042,.274,.663,.02,3422522,o.rubber);for(let r of t?[8.34,9.42,15,20,25.08,26.25]:[.73,1.92,7.48,12.5,17.5,23.08,24.26])e.box(Z(n*1.691,1.226,r),.009,.353,.009,9936286,o.metal),e.box(Z(n*1.683,2.428,r),.009,.956,.007,0xa6aba9,o.metal)}}function sy(e,t){let n=e.bank,r=t?27:25;for(let i of[t?4.6:3.4,r-3.45]){e.box(Z(0,.515,i),2.86,.45,4.6,2237995,n.rubber);for(let t of[-1,1]){let r=i+1.25*t;e.tube(Z(-1.51,.397,r),Z(1.51,.397,r),.115,3685183,n.metal);for(let t of[-1,1])for(let[i,a,o,s]of[[.65,.407,.145,8750985],[.772,.315,.04,3684153],[1.42,.201,.096,3618871],[1.51,.117,.02,6645608]])e.tube(Z(t*i,.403,r),Z(t*(i+o),.403,r),a,s,n.metal,16)}}}function cy(e,t,n=!1){let r=new hm(e),i=t*Math.PI/2;if(n)return r.panel(Z(0,2.047,0),.828,1.974,pv,e.enamel,i),r.panel(Z(.02*t,1.625,0),.828,.39,mv,e.enamel,i),r.panel(Z(.02*t,1.871,0),.828,.102,hv,e.enamel,i),r.panel(Z(.03*t,2.523,0),.385,.74,2569797,e.enamel,i),r.build();r.box(Z(0,2.047,0),.032,1.974,.828,pv,e.enamel),r.box(Z(t*.02,1.625,0),.008,.39,.828,mv,e.enamel),r.box(Z(t*.02,1.871,0),.008,.102,.828,hv,e.rubber),r.rounded(Z(t*.029,2.523,0),.05,.74,.385,.025,1580322,e.rubber),r.panel(Z(t*.06,2.525,0),.331,.68,4544362,e.glass,i),r.rounded(Z(-t*.03,2.523,0),.032,.74,.385,.016,3490635,e.rubber),r.panel(Z(-t*.05,2.525,0),.331,.68,4150113,e.glass,-i),r.tube(Z(-t*.077,1.965,-.265),Z(-t*.077,1.965,.265),.016,0xadb5b9,e.metal);for(let n of[-1,1])r.tube(Z(-t*.077,1.965,n*.24),Z(0,1.965,n*.24),.022,9542307,e.metal);let a=e.canvas(`door-warning`,512,120,e=>{e.fillStyle=`#e9b521`,e.fillRect(0,0,512,120),K(e,`小 心 月 台 間 隙`,256,38,53,`#141a21`),K(e,`MIND THE GAP`,256,91,40,`#141a21`)});return r.panel(Z(-t*.022,2.092,0),.475,.11,0xffffff,e.flat(`door-warning`,{map:a}),-i),r.box(Z(.022*t,1.13,.24),.012,.026,.106,gv,e.metal),r.build()}function ly(e){let t=new hm(e);for(let n of[-1,1]){t.box(Z(n*1.17,3.83,0),.086,.52,3.98,pv,e.enamel);for(let r of[-1.5,1.5])t.tube(Z(n*.68,3.62,r),Z(n*.68,4,r),.099,gv,e.metal);t.beam(Z(n*.43,3.98,-.85),Z(n*.19,4.54,1.2),.09,.075,3225659,e.metal),t.beam(Z(n*.18,4.54,1.2),Z(n*.28,5.025,-.59),.048,.06,4145990,e.metal)}return t.box(Z(0,4,0),1.83,.105,3.25,gv,e.metal),t.tube(Z(-1.075,5.05,-.59),Z(1.075,5.05,-.59),.04,hv,e.metal),t.build()}function uy(e,t){let n=e.bank,r=n.pbr(`vestibule`,{roughness:.52,emissive:0xfef2dc,emissiveIntensity:.185});e.box(Z(0,1.123,t),3.28,.243,1.23,4342852,n.rubber),e.box(Z(0,3.088,t),3.14,.26,1.25,0xf0e9d9,r);for(let i of[-1,1]){e.box(Z(0,2.067,t+i*.555),3.08,2.05,.11,0xefeadd,r),e.box(Z(0,2.13,t+i*.491),1.16,1.86,.027,8424334,n.metal),e.box(Z(0,2.31,t+i*.468),.748,.923,.038,3028796,n.glass);for(let r of[-1.46,1.46])e.tube(Z(r,1.32,t+i*.44),Z(r,2.89,t+i*.44),.019,0xc9c9bf,n.metal)}for(let r of[-1,1]){for(let i of[-1,1])e.box(Z(1.697*r,2.052,t+i*.439),.051,2.01,.052,1844262,n.rubber),e.box(Z(1.698*r,2.052,t+i*.471),.015,2.01,.024,0xb6bdc2,n.metal);e.box(Z(1.696*r,3.038,t),.051,.067,.912,4279116,n.rubber),e.box(Z(1.697*r,1.137,t),.051,.22,.895,4870225,n.metal),e.box(Z(1.699*r,1.248,t),.068,.024,.822,0xfabd58,n.whiteLight);for(let i=0;i<5;i++)e.box(Z((1.66-i*.028)*r,1.247,t),.015,.009,.82,8884370,n.metal);e.box(Z(1.245*r,2.95,t),.54,.041,.132,0xffedcb,n.whiteLight),e.box(Z(1.689*r,3.111,t),.039,.046,.216,6434594,n.metal)}}function dy(e,t,n,r){let i=ny(e,t),a=new hm(e),o=t?27:25,s=e.canvas(`underbody`,128,256,e=>{let t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,`#0000`),t.addColorStop(.12,`#0006`),t.addColorStop(.28,`#000b`),t.addColorStop(.5,`#000c`),t.addColorStop(.72,`#000b`),t.addColorStop(.88,`#0006`),t.addColorStop(1,`#0000`),e.fillStyle=t,e.fillRect(0,0,128,256);let n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,`#0000`),n.addColorStop(.065,`#000`),n.addColorStop(.935,`#000`),n.addColorStop(1,`#0000`),e.globalCompositeOperation=`destination-in`,e.fillStyle=n,e.fillRect(0,0,128,256)}),c=e.flat(`contact`,{map:s,transparent:!0,depthWrite:!1});if(a.quad(Z(-2.46,.051,o+.45),Z(2.46,.051,o+.45),Z(2.46,.051,-.38),Z(-2.46,.051,-.38),0xffffff,c),t&&iy(a,n),oy(a,t,r),sy(a,t),a.box(Z(0,1.98,o-.123),3.12,3.1,.058,0xaaaeb0,e.metal),!t){a.box(Z(0,1.96,.025),3.17,3.18,.215,2698547,e.rubber);for(let t of[-1,1])a.box(Z(1.65*t,2,.07),.04,2.86,.08,gv,e.metal)}for(let e of _r(t))uy(a,e);if(!t){for(let t of[2.45,22.55]){a.box(Z(0,3.655,t),1.95,.038,2.16,0xd9dddb,e.metal);for(let n=-4;n<=4;n++)a.box(Z(0,3.677,t+.18*n),1.68,.017,.037,0x9d9f9d,e.metal)}for(let t of[5.25,12.5,19.75])a.box(Z(0,3.654,t),2.08,.021,.031,0xb4bbbb,e.metal)}if(t)for(let t of[-1,1])a.box(Z(t*1.69,2.39,7.83),.018,1.63,.012,gv),a.box(Z(t*1.686,2.62,7.52),.01,.37,.31,2636360,e.glass);return i.add(a.build()),i}function fy(e,t){let n=new hm(e);ny(e,!1,n);let r=ay(e);for(let i of[-1,1]){let a=i*Math.PI/2;for(let e=0;e<t.windows;e++){let o=t.firstWindow+e*t.pitch;n.panel(Z(1.703*i,2.455,o),.66,.76,0xffffff,r,a)}for(let t of _r(!1))n.panel(Z(1.52*i,2.05,t),1.1,2.1,4538427,e.rubber,a)}n.box(Z(0,1.96,.025),3.17,3.18,.215,2698547,e.rubber),n.box(Z(0,1.98,24.877),3.12,3.1,.058,0xaaaeb0,e.metal);for(let t of[3.4,21.55])n.box(Z(0,.32,t),2.86,.6,4.6,2237995,e.rubber);return n.build()}var py=class{shells=new Map;doors;power;bank;constructor(e){this.bank=e,this.doors=[cy(e,-1),cy(e,1)],this.power=ly(e)}shell(e,t){let n=ii(e,1),r=e===1||e===12,i=[n.windows,n.firstWindow,n.pitch,t].join(`-`);return this.shells.has(i)||this.shells.set(i,dy(this.bank,r,t,n)),this.shells.get(i).clone()}distant(e){let t=ii(e,1),n=`distant-`+t.windows+`-`+t.pitch;return this.shells.has(n)||this.shells.set(n,fy(this.bank,t)),this.shells.get(n).clone()}distantDoor(e){let t=`door-`+e;return this.shells.has(t)||this.shells.set(t,cy(this.bank,e,!0)),this.shells.get(t).clone()}plate(e){let t=`car`+e,n=this.bank.canvas(t,512,128,t=>{t.fillStyle=`#4e5859`,t.fillRect(0,0,128,128),K(t,String(e),64,68,88,`#fff`),t.fillStyle=`#333637`,t.fillRect(155,68,53,11),t.fillRect(211,68,6,11),t.lineWidth=5,t.strokeStyle=`#535557`,t.beginPath(),t.moveTo(213,63),t.bezierCurveTo(218,39,191,53,193,32),t.stroke(),t.strokeStyle=`#b92a1d`,t.lineWidth=10,t.beginPath(),t.arc(192,64,50,0,Math.PI*2),t.moveTo(156,28),t.lineTo(228,100),t.stroke(),t.fillStyle=`#154679`,t.fillRect(256,0,128,128),t.fillStyle=t.strokeStyle=`#fff`,t.beginPath(),t.arc(307,20,11,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(305,81,30,.32,4.55),t.stroke(),t.beginPath(),t.moveTo(308,34),t.lineTo(314,70),t.lineTo(345,70),t.lineTo(359,100),t.lineTo(369,95),t.moveTo(311,49),t.lineTo(341,49),t.stroke(),t.strokeStyle=t.fillStyle=`#713a1c`,t.lineWidth=3.7,t.beginPath(),t.roundRect(392,8,112,112,14),t.stroke();for(let e of[404,492])for(let n of[20,108])t.beginPath(),t.arc(e,n,4.5,0,Math.PI*2),t.fill()});return this.bank.pbr(t,{map:n,roughness:.5,alphaTest:.44})}destination(e){let t=`destination-`+e,n=this.bank.canvas(t,512,192,t=>{t.fillStyle=`#151718`,t.fillRect(0,0,512,192);let{zh:n,en:r}=ir[e];K(t,n.split(``).join(`  `),256,69,99,`#ff513a`),K(t,r,256,151,51,`#fa674d`),t.fillStyle=`rgba(16,19,22,.38)`;for(let e=0;e<192;e+=6)t.fillRect(0,e,512,1.4);for(let e=0;e<512;e+=6)t.fillRect(e,0,1.4,192)});return this.bank.flat(t,{map:n,toneMapped:!1})}},my=class{root=new b;cars=[];doors=[];coaches=[];lamps=[];displays=[];models;destination;dir;constructor(e,t){this.dir=t.dir,this.models=e,this.destination=t.to;let n=e.bank,r=n.canvas(`halo`,128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#fff9df`),t.addColorStop(.13,`#ffe6a6b4`),t.addColorStop(.34,`#ffbf6835`),t.addColorStop(1,`#ffab4500`),e.fillStyle=t,e.fillRect(0,0,128,128)});n.items.has(`halo`)||n.items.set(`halo`,new y({map:r,opacity:.88,transparent:!0,blending:2,depthWrite:!1}));for(let r=0;r<12;r++){let i=new b,a=r===0||r===11,o=a?27:25,s=this.dir===1?r+1:12-r;i.userData.car=s;let c=e.shell(s,r===11);c.position.z=-o/2;let l=[];a||this.coaches.push({base:i,full:c,panels:l});let u=new hm(n),d=new hm(n),{firstWindow:f}=ii(s,1);for(let n of[-1,1]){d.panel(Z(n*1.711,3.044,f),.614,.227,0xffffff,e.destination(t.to),n*Math.PI/2);for(let t of _r(a)){let i=e.doors[+(n===1)].clone();i.position.set(1.733*n,0,t),c.add(i),l.push({door:i,sign:t<12?1:-1,z:t,left:(r===11?1:-1)===n});let a=(r,i,a,o,c=o)=>u.panel(Z(n*(r===3?1.695:1.712),a,t+(t<12?1:-1)*i),o,c,0xffffff,e.plate(s),n*Math.PI/2,[(r+.01)/4,.01,(r+.99)/4,.99]);a(0,.61,2.878,.19),a(1,.814,2.878,.146),s===7&&a(2,1.018,2.878,.161),a(3,.83,1.604,.27,.194)}}if(this.doors.push(...l),r===0)for(let e of[-1,1]){let t=new I(n.items.get(`halo`));t.position.copy(ry(.48*e,3.1,.125)),t.position.z-=.1,t.scale.set(1.06,1.06,1),c.add(t),this.lamps.push(t)}c.add(u.build(!1));let p=d.build(!1,!1);this.displays.push(p.children[0]),c.add(p),i.add(c),(s===4||s===9)&&i.add(e.power.clone()),this.root.add(i),this.cars.push(i)}}detail(e,t){for(let n of this.coaches){let r=t*(n.full.visible?1.06:.94),i=n.base.position.distanceToSquared(e)<=r*r;if(i!==n.full.visible){if(!n.simple){let e=this.models.distant(n.base.userData.car);e.position.copy(n.full.position);for(let t of n.panels)t.simple=this.models.distantDoor(Math.sign(t.door.position.x)),t.simple.position.copy(t.door.position),e.add(t.simple);n.base.add(e),n.simple=e}n.full.visible=i,n.simple.visible=!i}}}update(e,t){let{m:n,service:r,doors:i}=t;if(this.destination!==r.to){this.destination=r.to;let e=this.models.destination(r.to);for(let t of this.displays)t.material=e}for(let t=0;t<12;t++){let i=gr(t);e.place(this.cars[t],n+r.dir*i,r,t===11)}let a=dr(n).info.kind!==`stacked`;for(let e of this.doors){let t=e.left===a?i:0;e.door.position.z=e.z+e.sign*t*.88,e.door.position.x=Math.sign(e.door.position.x)*(1.733-.146*sr(t*7,0,1)),e.simple?.position.copy(e.door.position)}}},hy=1580320,gy=4411482,_y=9279900,e2=0xa5b2b6,t2=Math.PI,n2=new ln(-.255,0,0),Q=(e,t,n)=>new G(e,t,n),r2=(e,t,n)=>e.flat(t,{map:n,toneMapped:!1});function i2(e,t,n,r){e.save(),e.translate(t,n);for(let[t,n]of[[110,`#020508`],[106,`#53606a`],[102,`#161f27`]])e.fillStyle=n,e.beginPath(),e.arc(0,0,t,0,2*t2),e.fill();for(let t=0;t<=30;t++){let n=(145+250*t/30)*t2/180,r=Math.cos(n),i=Math.sin(n);e.strokeStyle=t<25?`#e7f0e8`:`#f58a67`,e.lineWidth=t%5?2:5,e.beginPath(),e.moveTo(r*96,i*96),e.lineTo(r*(t%5?87:82),i*(t%5?87:82)),e.stroke(),t%5==0&&K(e,``+t*10,r*69,i*69,18,`#f2f9fd`)}K(e,`km/h`,0,48,18,`#8dabb5`);let i=(145+250*r/300)*t2/180;e.strokeStyle=`#ff7040`,e.lineWidth=5,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(i)*90,Math.sin(i)*90),e.stroke(),e.fillStyle=`#a9b9b8`,e.beginPath(),e.arc(0,0,11,0,t2*2),e.fill(),e.restore()}function a2(e,t,n){e.fillStyle=`#080e13`,e.fillRect(0,0,960,416);let r=Math.round(t.v*3.6),i=mr(t.m);i2(e,142,185,r),K(e,`700T`,145,340,20,`#e0e4d2`),K(e,(or(t.m,t.service.dir)*1e3).toFixed(1)+` ‰`,145,382,23,`#91aeb3`),K(e,`ATC`,366,67,27,`#d7e8ec`),e.fillStyle=`#101d24`,e.fillRect(470,30,385,90),K(e,String(i),655,76,72,`#8ef46e`),K(e,`km/h`,784,99,20,`#6e9b86`),e.strokeStyle=`#41474a`,e.lineWidth=2,e.strokeRect(303,137,600,153);for(let t=0;t<=60;t++){let n=321+t*9.35;e.fillStyle=t*5<=r?`#eff574`:`#313937`,e.fillRect(n,166,6,32),e.fillStyle=`#e8eedd`,e.fillRect(n,206,1.5,t%5?6:12),t%10==0&&K(e,String(t*5),n,237,18,`#d1d7c9`)}e.fillStyle=`#ff6d40`,e.fillRect(321+r*1.87,150,5,57),e.fillStyle=`#102124`,e.fillRect(438,257,304,128),K(e,String(r).padStart(3,`0`),590,318,113,`#baffab`),K(e,`km/h`,815,355,24,`#a8bdbe`),K(e,n.driver?ai(n.driver.notch):`ATO`,354,349,36,`#e3f495`)}function o2(e,t,n){e.fillStyle=`#0b202f`,e.fillRect(0,0,640,416),e.fillStyle=`#276071`,e.fillRect(0,0,640,50),K(e,n.tr(`TRAIN MONITOR`,`列車監視`),16,25,23,`#d3e8ec`,`left`),K(e,cr(n.time,!0),620,25,25,`#edf6ed`,`right`),K(e,t.service.id,22,94,47,`#d1f9ff`,`left`),K(e,n.tr(ir[t.service.to].en,ir[t.service.to].zh),612,94,39,`#ffffff`,`right`);for(let n=0;n<12;n++)e.strokeStyle=`#9ebac7`,e.strokeRect(23+n*50,160,44,48),e.fillStyle=t.doors>0?`#ffb348`:`#5fca8d`,e.fillRect(26+n*50,166,38,9),K(e,``+(t.service.dir>0?n+1:12-n),45+n*50,193,17,`#c8dce4`);e.fillStyle=`#142f42`,e.fillRect(18,244,603,85),K(e,n.tr(`NEXT`,`下站`),36,287,22,`#95c5d2`,`left`),K(e,n.tr(ir[t.next.i].en,ir[t.next.i].zh),149,287,32,`#e0f4f6`,`left`),K(e,cr(t.next.arr),589,287,34,`#cff6a8`,`right`);for(let t=0;t<6;t++)e.fillStyle=t===0?`#296076`:`#213c4e`,e.fillRect(20+t*101,356,94,48),K(e,[`MAIN`,`DOOR`,`PWR`,`BRAKE`,`AC`,`INFO`][t],66+t*101,380,17,`#d7e8e9`)}function s2(e,t){e.fillStyle=`#10191e`,e.fillRect(0,0,640,416),K(e,`PNEUMATIC SYSTEM`,320,35,20,`#98a5ad`);for(let n=0;n<2;n++){let r=n===0?9:Math.min(6,Math.max(.1,t.dwelling?3:-t.a*6));e.save(),e.translate(160+320*n,187);for(let[t,n]of[[127,`#343d42`],[124,`#919a94`],[119,`#0a1319`]])e.fillStyle=n,e.beginPath(),e.arc(0,0,t,0,2*t2),e.fill();for(let t=0;t<=60;t++){let n=(150+t*4)*t2/180,r=Math.sin(n),i=Math.cos(n);e.lineWidth=t%5==0?3:1,e.strokeStyle=`#ded9c8`,e.beginPath(),e.moveTo(i*108,r*108),e.lineTo(i*97,r*97),e.stroke(),t%10==0&&K(e,String(t/5),i*80,r*80,21,`#ddded8`)}let i=(150+20*r)*t2/180;e.lineWidth=5,e.strokeStyle=`#ee7245`,e.beginPath(),e.moveTo(0,0),e.lineTo(92*Math.cos(i),92*Math.sin(i)),e.stroke(),K(e,n===0?`MR`:`BC`,0,52,26,`#dae6df`),e.restore()}for(let n=0;n<6;n++)e.fillStyle=n===0&&t.doors>0?`#d77038`:n<3?`#448564`:`#202f33`,e.fillRect(23+n*101,346,93,42),K(e,[`DOOR`,`ATP`,`ATC`,`EB`,`FAULT`,`TEMP`][n],69+n*101,367,18,`#f0ead8`)}var c2=class{root=new b;main;secondary;pressure;lever=new b;brake=new b;key=``;constructor(e){let t=new hm(e),{rubber:n,plain:r,metal:i}=e,a=e.pbr(`dashboard`,{roughness:.67,metalness:.15}),o=e.pbr(`windscreen`,{transparent:!0,depthWrite:!1,opacity:.033,metalness:.35,roughness:.05});t.quad(Q(-1.19,-.35,-1.63),Q(1.19,-.35,-1.63),Q(.99,.51,-.9),Q(-.99,.51,-.9),0xb5c6cd,o),t.box(Q(0,.73,-.07),3.04,.34,2.28,0x9ca7a9,r),t.rounded(Q(0,.535,-.878),2.33,.178,.245,.048,gy,a),t.rounded(Q(0,.463,-.95),2.211,.054,.228,.023,2238766,n),t.box(Q(0,-.982,-.6),2.65,.64,1.63,_y,r),t.box(Q(0,-1.19,.18),2.97,.23,2.97,gy,n),t.box(Q(0,-.1,1.17),3,2.2,.16,_y,r);for(let e of[-1,1]){let o=(t,n,r)=>Q(t*e,n,r);t.box(o(1.46,-.12,.1),.28,1.83,2.63,9016983,r),t.beam(o(1.108,.55,-.88),o(1.325,-.42,-1.67),.293,.368,e2,a),t.beam(o(.973,.49,-.89),o(1.199,-.362,-1.63),.084,.105,1252127,n),t.beam(o(.929,.454,-.883),o(1.142,-.367,-1.625),.027,.03,4475211,i),t.box(o(1.215,.108,-.97),.19,1.12,.44,_y,r,e*.17),t.rounded(o(1.155,-.48,-1.16),.44,.42,.5,.048,gy,a),t.tube(o(.793,-.31,-1.58),o(1.053,.075,-1.253),.009,hy,i),t.tube(o(1.118,-.187,-1.465),o(.93,.25,-1.106),.015,hy,n),t.tube(o(.755,-.309,-1.59),o(1.047,.086,-1.253),.006,gy,i),t.rounded(o(.776,-.296,-1.49),.15,.08,.136,.022,hy,n),t.box(o(1.245,-.13,-.77),.18,.135,.44,hy,a),t.box(o(1.27,-.83,-.16),.27,.44,.85,_y,r)}t.rounded(Q(0,-.441,-1.414),2.66,.213,.474,.034,3422782,a),t.rounded(Q(0,-.309,-1.329),2.56,.045,.565,.021,2238765,n),t.rounded(Q(0,-.304,-1.045),2.46,.032,.031,.012,5660512,a),t.rounded(Q(0,-.485,-1.115),2.39,.379,.094,.022,2435886,a,n2),t.rounded(Q(0,-.726,-.78),2.53,.139,.768,.057,_y,a),t.rounded(Q(0,-.66,-.79),2.375,.027,.704,.013,5660773,n),this.main=e.canvas(`instruments`,960,416,()=>{}),this.secondary=e.canvas(`monitor`,640,416,()=>{}),this.pressure=e.canvas(`pressure`,640,416,()=>{});let s=r2(e,`instruments`,this.main),c=r2(e,`monitor`,this.secondary);for(let[n,r,o]of[[0,.68,s],[.656,.485,c],[-.645,.459,r2(e,`pressure`,this.pressure)]]){let e=Q(n,-.491,-1.04),s=(t,n,r)=>new G(t,n,r).applyEuler(n2).add(e);t.rounded(e,r+.043,.33,.033,.015,1053977,a,n2),t.quad(s(-r/2,-.14,.019),s(r/2,-.14,.019),s(r/2,.14,.019),s(-r/2,.14,.019),0xffffff,o);for(let e of[-1,1])for(let n of[-1,1])t.tube(s(e*(r/2+.01),n*.153,.015),s(e*(r/2+.01),n*.153,.019),.0046,0xbac0bd,i)}for(let e=0;e<8;e++)t.box(Q(-1.01,-.427+e*.014,-.98),.108,.007,.027,856339,n);for(let r=0;r<13;r++){let i=-.48+r*.084,o=r===1||r===2||r===6||r===8;t.rounded(Q(i,-.641,-.862),.067,.013,.052,.005,1975593,a),t.box(Q(i,-.632,-.862),.043,.009,.031,o?r<3?4509591:0xffb234:5661805,o?e.whiteLight:n)}for(let r of[-1,1]){let o=r*.371;t.rounded(Q(o,-.633,-.624),.117,.017,.361,.008,hy,a),t.box(Q(o,-.621,-.624),.038,.013,.32,724497,n);for(let e=0;e<8;e++)t.box(Q(o+.036,-.618,-.49-e*.041),.018,.003,.005,0xddddcd);let s=new hm(e);s.tube(Q(0,0,0),Q(0,.16,0),.014,0xc6cac7,i),s.rounded(Q(0,.19,0),.146,.068,.071,.03,1317149,n),s.box(Q(0,.222,0),.074,.006,.019,5331808,i);let c=r===-1?this.brake:this.lever;c.add(s.build()),c.position.set(o,-.632,-.662),this.root.add(c)}for(let e of[-1,1])for(let n=0;n<5;n++){let i=e*(.556+n*.068);t.tube(Q(i,-.653,-.71),Q(i,-.625,-.71),.027,hy,a,16),t.tube(Q(i,-.625,-.71),Q(i,-.613,-.71),.019,[8096139,4500613,2724285,0xffad33,0xe04324][n],r,16)}let l=t.build(!1,!0);this.root.add(l)}update(e,t){let n=e.driver?.notch??(t.a<-.05?-4:t.a>.04?4:0);this.lever.rotation.x=-Math.max(0,n)*.085,this.brake.rotation.x=-Math.min(0,n)*.059;let r=[t.service.id,t.stop,Math.floor(e.time),Math.round(t.v*3.6),mr(t.m),n,e.zh,t.doors>0].join(`/`);this.key!==r&&(this.key=r,a2(this.main.image.getContext(`2d`),t,e),o2(this.secondary.image.getContext(`2d`),t,e),s2(this.pressure.image.getContext(`2d`),t),this.main.needsUpdate=this.secondary.needsUpdate=this.pressure.needsUpdate=!0)}},l2=1.682;function u2(e){let t=`cabin-glass`;return e.items.has(t)||e.items.set(t,new j({name:`PassengerWindow`,side:2,transparent:!0,depthWrite:!1,uniforms:{mirror:{value:null},strength:{value:0}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec3 clip;
        void main(){
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          clip=gl_Position.xyw;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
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
        }`})),e.items.get(t)}var d2=class{camera=new te(54,1,.1,31);target=new O(576,360,{depthBuffer:!0,samples:2});glass;direction=new V;normal=new V;constructor(e,t){this.glass=u2(e),this.camera.layers.set(1),t.traverse(e=>{e instanceof g&&e.layers.enable(1)})}render(e,t,n,r,i,a){let o=Math.sign(i),s=this.normal.set(o,0,0).applyQuaternion(r.quaternion),c=n.getWorldDirection(this.direction),l=s.dot(c),u=this.glass.uniforms;if(!o||l<.14){u.strength.value=0;return}let d=this.camera,f=l2-Math.abs(i);d.fov=n.fov,d.aspect=n.aspect,d.near=sr(f-.021,.05,2),d.position.copy(n.position).addScaledVector(s,2*f),d.up.set(0,1,0).applyQuaternion(n.quaternion).reflect(s),d.lookAt(c.reflect(s).add(d.position)),d.updateProjectionMatrix();let p=Math.round(sr(n.aspect*360,196,768));this.target.width!==p&&this.target.setSize(p,360);let m=e.getRenderTarget(),h=e.shadowMap.autoUpdate;this.glass.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(this.target),e.render(t,d)}finally{e.setRenderTarget(m),this.glass.visible=!0,e.shadowMap.autoUpdate=h}u.mirror.value=this.target.texture,u.strength.value=(.044+.154*a)*_n((l-.14)/.58)}hide(){this.glass.uniforms.strength.value=0}dispose(){this.hide(),this.glass.uniforms.mirror.value=null,this.target.dispose()}},f2=0xe1dfd4,p2=0xece8da,m2=0xb1b3ae,h2=2370090,g2=Math.PI/2,_2=new ln(.108,0,0),$=(e,t,n)=>new G(e,t,n);function e4(e,t){let n=t?`wine`:`teal`,r=e.canvas(n,512,512,e=>{let n=lm(765),r=t?[`#6f3337`,`#773737`,`#884341`,`#823937`,`#8e5553`,`#91615a`]:[`#234854`,`#335b61`,`#2d5561`,`#365f69`,`#416b70`,`#4e7878`];e.fillStyle=r[2],e.fillRect(0,0,512,512);for(let t=0;t<3800;t++)e.fillStyle=r[Math.floor(n()*r.length)],e.fillRect(Math.floor(n()*64)*8,Math.floor(n()*100)*5,n()*69+4,5);for(let t=0;t<512;t+=3)e.fillStyle=`#09030a29`,e.fillRect(t,0,1,512),e.fillStyle=`#cfefdf12`,e.fillRect(0,t,512,1)});return e.pbr(n,{map:r,roughness:.97,emissiveMap:r,emissive:6317152,emissiveIntensity:.56})}function t4(e){let t=e.canvas(`cloth`,256,256,e=>{let t=lm(494),n=e.createLinearGradient(0,0,256,0);n.addColorStop(0,`#bfc3bd`),n.addColorStop(.1,`#e6e6df`),n.addColorStop(.8,`#fcfaf6`),n.addColorStop(1,`#c4c7c3`),e.fillStyle=n,e.fillRect(0,0,256,256);for(let n=0;n<2e4;n++)e.fillStyle=t()<.5?`#08081510`:`#ffffff28`,e.fillRect(t()*256,t()*256,1,1);e.save(),e.translate(78,158),e.scale(1.1,1.1),e.fillStyle=`#dd692d`;for(let t=0;t<3;t++)e.fillRect(-11+3*t,7-t*6,29-t*6,4);e.restore(),K(e,`台灣高鐵`,139,157,18,`#697279`),K(e,`TAIWAN HIGH SPEED RAIL`,140,172,6,`#67747b`)});return e.pbr(`cloth`,{map:t,roughness:.98,emissive:3420456,emissiveMap:t})}function n4(e,t,n,r){let{car:i,business:a,dir:o}=t,s=new hm(e);r&&(s.roundSegments=1);let{metal:c,plain:l,rubber:u}=e,d=e4(e,a),f=t4(e),p=n?a?[`A`,`C`]:[`A`,`B`,`C`]:[`D`,`E`],m=a?.594:.477,h=a?.63:.51,g=p.map(e=>ti(i,e,o)).sort((e,t)=>e-t);{let e=(g[0]+g.at(-1))*.5;s.box($(e,1.49,.015),g.length*h-.125,.13,.27,3620161,u);for(let t of[-1,1])s.box($(e+t*.33,1.355,.04),.094,.255,.32,5725276,c);for(let e of g){let t=(t,n)=>$(e,t,n);s.rounded(t(1.65,-.068),m,.18,.534,.074,0xffffff,d),s.rounded(t(1.575,-.074),m+.009,.095,.522,.036,6186342,l),s.rounded(t(2.031,.182),m+.009,.938,.151,.072,0xffffff,d,_2),s.rounded(t(2.385,.19),m+.006,.264,.193,.058,0xffffff,d,_2);let n=[[2.294,.305],[2.445,.312],[2.494,.3],[2.519,.273],[2.526,.225],[2.528,.163],[2.52,.128],[2.497,.103],[2.446,.093],[2.278,.081]];for(let t=0;t<n.length-1;t++){let[r,i]=n[t],[a,o]=n[t+1],c=t===0?.129:.137,l=t===n.length-2?.13:.137;s.quad($(e-c,r,i),$(e+c,r,i),$(e+l,a,o),$(e-l,a,o),0xffffff,f,[0,t<2?t*.64:.98,1,t===0?.64:.999])}s.beam($(e-.127,2.296,.305),$(e+.127,2.296,.305),.005,.005,0xbebeb6,l);for(let t of[-1,1])s.rounded($(e+t*(m/2-.056),2.013,.081),.108,.57,.111,.045,0xd6d6d6,d,_2),s.box($(e+t*(m/2-.035),1.983,.243),.009,.206,.011,9014409,c);s.rounded(t(2.072,.273),m-.065,.291,.043,.017,6512477,u,_2),s.rounded(t(2.074,.282),m-.079,.27,.048,.017,0xb9b7ac,l,_2),s.rounded(t(2.195,.325),.069,.027,.023,.009,6448999,c),s.box(t(2.178,.312),.028,.027,.016,5397080,u);for(let t of[-1,1])s.box($(e+t*(m/2-.085),1.932,.307),.036,.017,.032,5593950,c),s.box($(e+t*(m/2-.078),2.074,.301),.006,.213,.011,0x9b9995,u);s.rounded(t(1.826,.251),m-.082,.157,.049,.022,4411732,u,_2),s.box(t(1.91,.267),m-.076,.017,.028,2501937,u),s.box($(e-.056,1.913,.262),.185,.061,.018,0xd3cdb4,l);for(let e=0;e<4;e++)s.box(t(1.772+e*.035,.279),m-.09,.004,.008,2897208,u)}let t=g[0]-h/2;for(let e=0;e<=g.length;e++){let n=t+e*h;s.rounded($(n,1.865,-.021),.068,.078,.536,.029,6778478,l),s.rounded($(n,1.894,-.033),.058,.036,.496,.016,3489345,u),s.box($(n,1.738,.13),.059,.266,.104,5331805,c),(e===0||e===g.length)&&(s.tube($(n,2.38,.217),$(n,2.512,.227),.027,7831421,l),s.rounded($(n,2.526,.232),.057,.053,.097,.026,6909547,l))}}return s.build(!1)}function r4(e,t,n,r,i){let a=e.bank,o=1.555;function s(e,r,a,o,s=!1){let c=[];for(let l=0;l<4;l++)for(let u=0;u<=i;u++){let d=(l+u/i)*g2,f=l===0||l===3?1:-1,p=l<2?1:-1;c.push($(o*t,2.454+p*(r/2-a)+Math.sin(d)*(s?0:a),n+f*(e/2-a)+Math.cos(d)*(s?0:a)))}return c}function c(t,n,r,i=a.plain){for(let a=0;a<t.length;a++){let o=(a+1)%t.length;e.quad(t[a],t[o],n[o],n[a],r,i)}}let l=s(r,1.072,0,o,!0),u=s(.812,.926,.176,o),d=s(.769,.881,.161,1.547),f=s(.694,.787,.137,1.5939999999999999),p=s(.664,.76,.129,1.633),m=s(.625,.719,.114,1.682);c(l,u,f2),c(u,d,0xe9e6dc),c(d,f,0xbbb8af),c(f,p,6381659,a.metal),c(p,m,1646370,a.rubber);let h=u2(a);for(let r=0;r<m.length;r++){let i=$(t*1.683,2.454,n);e.quad(i,m[r],m[(r+1)%m.length],i,9084074,h)}e.box($(t*1.545,2.932,n),.029,.042,.749,0xb0ada3,a.metal),e.box($(t*1.539,2.911,n),.021,.031,.189,8619393,a.rubber)}function i4(e,t,n){let{business:r,car:i,dir:a,half:o,pitch:s,windows:c,bay:l}=t,u=o*2,d=new hm(e),{plain:f,metal:p,rubber:m,whiteLight:h}=e,g=e.canvas(`floor`,512,512,e=>{let t=lm(381);e.fillStyle=`#48433e`,e.fillRect(0,0,512,512);for(let n=0;n<48e3;n++)e.fillStyle=t()<.48?`#7a7464`:`#333433`,e.fillRect(t()*512,t()*512,2,2)}),_=e.pbr(`aisle`,{map:g,roughness:.44});d.box($(0,1.17,0),3.33,.112,u,0xffffff,_,0,1.4),d.box($(0,3.533,0),3.46,.124,u+.24,p2,f),d.box($(0,3.458,0),1.09,.043,u,0xd8d5c9,f);for(let t of[-1,1]){let g=(e,n,r=0)=>$(t*e,n,r),_=t===a;d.box(g(1.625,1.575),.143,.695,u,f2),d.box(g(1.54,1.887),.039,.059,u,0x9e9c95,m),d.box(g(1.532,1.269),.023,.105,u,5463389,m),d.box(g(1.615,3.207),.15,.442,u,f2);for(let e of[-1,1])d.box(g(1.617,2.454,(o-.155)*e),.146,1.072,.313,f2);for(let a=1;a<=c;a++){let o=l(a);r4(d,t,o,s,n?6:12),d.box(g(1.553,2.444,o+s/2-.002),.012,1.06,.004,0xb2afa5);let c=i===7&&a>=13,u=c?a===14?13:a===16?14:0:a;if(u>0&&si(i,u,_?`A`:`E`)){let n=c?_?`A`:`E`:_?r?`A  C`:`A  B  C`:`D  E`,i=`seat-`+n+`-`+u,a=e.canvas(i,256,64,e=>{e.fillStyle=c?`#24689d`:`#e4e0d5`,e.fillRect(0,0,256,64),K(e,u+`   `+n,128,32,34,c?`#e9f7ff`:`#313c43`)});d.panel(g(1.532,2.93,o+.396),.19,.047,0xffffff,e.pbr(i,{map:a}),-t*g2)}c?(d.tube(g(1.434,1.866,o-s/2),g(1.434,1.866,o+s/2),.023,0xb4bbc2,p),d.box(g(1.49,1.86,o),.138,.052,.051,8291463,p),d.box(g(.991,1.23,o),.03,.006,s,0xf4ce61)):si(i,a,_?`A`:`E`)||(d.box(g(.952,1.253,o),1.06,.045,.854,8356218,p),d.rounded(g(.93,1.59,o-.134),.482,.624,.314,.066,a%2?4607319:6377797,m),d.rounded(g(.935,1.917,o-.135),.166,.051,.043,.02,3159606,f),d.box(g(.916,1.631,o+.269),1.25,.819,.04,f2))}for(let e=0;e<10;e++){let t=(e,t)=>g(.92+.65*Math.sin(e*.15708),3.072+.388*Math.cos(e*.15708),t);d.quad(t(e,-o),t(e,o),t(e+1,o),t(e+1,-o),e===6?0xbcbab3:f2,f)}for(let e of[.964,.981,.998,1.015])d.box(g(e,3.443),.008,.012,u,5725532,m);d.box(g(.775,3.412),.368,.106,u,p2,f),d.box(g(.72,3.35),.184,.031,u,0xfff8db,h),d.box(g(.72,3.325),.158,.028,u,0xfffdee,h),d.box(g(1.229,3.017),.685,.066,u,8817797,p),d.box(g(1.235,3.057),.665,.019,u,6448996,m),d.box(g(.892,3.045),.08,.137,u,m2,p),d.box(g(.843,3.075),.033,.061,u,3569542,p),d.tube(g(.822,3.12,-o),g(.822,3.12,o),.022,m2,p),d.box(g(1.232,2.975),.383,.032,u,0xdedbd0,f),d.box(g(.563,3.445),.039,.018,u,5923424,p);for(let e=1;e<=c;e++){let t=l(e);if(d.box(g(.284,3.431,t),.554,.009,.008,8948611,p),d.box(g(1.13,2.953,t),.125,.026,.06,0xf6e9cc,h),d.box(g(.724,3.317,t),.22,.013,.012,0xadaba1,f),e%4==0&&(d.rounded(g(1.24,3.19,t),.64,.24,.035,.015,0x9d9d92,f),e%8==0)){d.rounded(g(1.192,3.177,t-.489),.405,.217,.647,.065,6706506,m);for(let e of[-.2,.2])d.box(g(.988,3.176,t-.489+e),.026,.183,.047,3815737,m)}}}for(let t of[-1,1])d.box($(0,2.33,+o*t),3.19,2.32,.15,f2),d.rounded($(0,2.184,(o-.128)*t),1.045,1.93,.115,.04,7831426,p),d.box($(0,2.186,(o-.195)*t),.976,1.887,.028,0xd0d2ca),d.rounded($(0,2.374,(o-.237)*t),.699,1.06,.046,.021,h2,m),d.box($(0,2.383,(o-.265)*t),.661,1.007,.02,3426125,e.glass),d.box($(0,3.271,(o-.166)*t),1.38,.263,.104,2105629,m),d.box($(0,2.092,(o-.287)*t),.61,.047,.015,0xf48a4e);return d.build(!0,!0)}var a4=class{root=new b;sign;text=``;plan;reduced;constructor(e,t,n,r=!1){this.reduced=r;let i=this.plan=ii(t,n);this.root.add(i4(e,i,r));for(let n of[!0,!1]){let a=n4(e,i,n,r),o=Array.from({length:i.windows},(e,t)=>t+1).filter(e=>si(t,e,n?`C`:`D`));for(let e of a.children){if(!(e instanceof P))continue;let t=new k(e.geometry,e.material,o.length);o.forEach((e,n)=>t.setMatrixAt(n,new nn().makeTranslation(0,0,i.rowZ(e)))),t.receiveShadow=!0,this.root.add(t)}}this.sign=e.canvas(`pids`,1024,160,()=>{});let a=e.flat(`pids`,{map:this.sign,toneMapped:!1}),o=new hm(e);for(let e of[-1,1])o.panel($(0,3.268,(i.half-.226)*e),1.31,.214,0xffffff,a,e===-1?0:Math.PI);this.root.add(o.build(!1))}update(e,t){let n=ir[t.dwelling?t.service.stops[t.stop].i:t.next.i],r=!t.dwelling&&Math.floor(e.time/5)%3==2?e.tr(`Speed  `,`時速  `)+Math.round(t.v*3.6)+` km/h`:(t.dwelling?e.tr(`Station `,`停靠 `):e.tr(`Next stop  `,`下一站  `))+e.tr(n.en,n.zh),i=cr(e.time);if(this.text===r+i)return;this.text=r+i;let a=this.sign.image.getContext(`2d`);a.fillStyle=`#0b1314`,a.fillRect(0,0,1024,160),K(a,String(this.plan.car),65,82,69,`#f3f5ee`),K(a,r,421,82,Math.min(66,1030/r.length),`#ffac4b`),K(a,i,879,82,60,`#9ef78d`),this.sign.needsUpdate=!0}},o4=new pn(-1,1,1,-1,0,1),s4=new class extends lt{constructor(){super(),this.setAttribute(`position`,new S([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new S([0,2,0,0,2,0],2))}},c4=class{constructor(e){this._mesh=new P(s4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,o4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},l4=`
varying vec2 screen;
void main(){
  screen=uv;
  gl_Position=vec4(position.xy,0.,1.);
}
`,u4=`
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
`,d4=class{target;effect;quad;constructor(e,t){this.target=new O(e,t,{type:w,samples:4,minFilter:ae,magFilter:ae,depthTexture:new A(e,t,p)}),this.effect=new j({name:`RailwayContactShading`,vertexShader:l4,fragmentShader:u4,uniforms:{texel:{value:new _(1/e,1/t)},field:{value:new _},logFar:{value:0},strength:{value:1},colorMap:{value:this.target.texture},depthMap:{value:this.target.depthTexture}},toneMapped:!0,depthWrite:!1,depthTest:!1}),this.quad=new c4(this.effect)}render(e,t,n,r){let{width:i,height:a}=e.domElement;(this.target.width!==i||this.target.height!==a)&&(this.target.setSize(i,a),this.effect.uniforms.texel.value.set(1/i,1/a));let o=Math.tan(n.fov*Math.PI/360),s=this.effect.uniforms;s.field.value.set(o*n.aspect,o),s.logFar.value=Math.log2(n.far+1),s.strength.value=r,e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(null),this.quad.render(e)}dispose(){this.target.dispose(),this.effect.dispose(),this.quad.dispose()}},f4=Math.PI/180;function p4(e,t,n,r){let i=Number(e.slice(0,4)),a=Date.UTC(i,0,1),o=(Date.parse(e)-a+(t-43200)*1e3)/(Date.UTC(i+1,0,1)-a),s=2*Math.PI*o,{cos:c,sin:l}=Math,u=229.18*(75e-6+.001868*c(s)-.032077*l(s)-.014615*c(2*s)-.040849*l(2*s)),d=.006918-.399912*c(s)+.070257*l(s)-.006758*c(2*s)+907e-6*l(2*s)-.002697*c(3*s)+.00148*l(3*s),f=(t/240+u/4+r-120-180)*f4,p=n*f4,m=c(d)*c(f);return{x:-c(d)*l(f),y:l(p)*l(d)+c(p)*m,z:l(p)*m-c(p)*l(d)}}function m4(e,t,n,r){if(e!==`auto`){let t=Number(e===`sunset`);return{direction:t?{x:-.95,y:.216,z:.221}:{x:.605,y:.745,z:.283},golden:t,night:Number(e===`night`)}}let{lat:i,lon:a}=ar(r),o=p4(t,n,i,a),s=Math.asin(sr(o.y,-1,1))/f4,c=1-_n((s+8.2)/12.2);return{direction:o,golden:(1-_n((s-2)/18))*_n((s+10)/9),night:c}}var h4=class{uniforms={noon:{value:null},evening:{value:null},sun:{value:new V},twilight:{value:0},dark:{value:0},horizon:{value:new B},exposure:{value:1},rotation:{value:0}};mesh;constructor(e,t){this.uniforms.noon.value=e,this.uniforms.evening.value=t;let n=new j({uniforms:this.uniforms,side:1,depthWrite:!1,vertexShader:`
        varying vec3 ray;
        void main(){
          ray=position;
          vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
          gl_Position=p.xyww;
        }
      `,fragmentShader:`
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
      `});this.mesh=new P(new en(2,2,2),n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e4}update(e,t,n,r){let{night:i,golden:a,direction:o}=t,{x:s,y:c,z:l}=o,u=this.uniforms;u.sun.value.set(s,c,l).normalize(),u.twilight.value=a,u.dark.value=i,u.exposure.value=1-.78*r,u.horizon.value.copy(n),u.rotation.value=.59-Math.atan2(l,s),e.environmentRotation.y=u.rotation.value}dispose(){this.mesh.material.dispose()}},g4=new G,_4=[[`facade`,.63],[`tile-wall`,.64],[`office-glass`,.74],[`terminal-glazing`,.77],[`plaza-lights`,3.75],[`concourse`,1.14]],e3=class{sky;renderer;scene=new fn;camera=new te(52,1,.055,18500);bank=new dm;train;cabin;carriageLight=new re(0xfff5d9,0,10,1.65);traffic=[];alignment;sim;tiles=new Map;district=new fv;tourReady;tourAt=-1;shadowKey=``;ridge;ridgeAt=-1e4;day;sunset;sun=new a(0xffefe1,2.9);fill=new l(0xf3f7ff,0xcac0ac,1.95);headlight=new r(0xfff1d5,0,205,.49,.965,1.44);fixtures=Array.from({length:4},()=>new re(0xfff1cc,0,26,1.65));fog=new n(0xc9d6d8,19e-5);observer;container;reset=-1;pan={yaw:0,pitch:0,zoom:1};pointers=new Map;clean;elapsed=0;ready;firstFrames=0;skyDeadline=performance.now()+3e3;finish;quality=`balanced`;automatic;slowFrames=0;drawBudget=new _i;software=!1;sceneryReady=!1;lastDraw=``;mirror;pane;mirrorAt=-1e4;mirrorLight=``;mirrorTime=-1e3;constructor(e,t,n,r,i,a,o){this.container=e,this.sim=t,this.alignment=n,this.ready=r,this.tourReady=o,this.renderer=new nm({canvas:i?.canvas,context:i,...nr(t.quality),logarithmicDepthBuffer:!0});let s=this.renderer.getContext();this.renderer.debug.onShaderError=(e,t,n,r)=>{if(e.isContextLost())throw new li(`lost`,`webglcontextlost`);let i=e.getShaderInfoLog(n)||e.getShaderInfoLog(r)||e.getProgramInfoLog(t);throw new li(`shader`,i||`Shader link failed`)};let c=s.getExtension(`WEBGL_debug_renderer_info`);this.software=!!c&&/swiftshader|llvmpipe|software rasterizer/i.test(s.getParameter(c.UNMASKED_RENDERER_WEBGL)),this.automatic=tr(this.software,t.touch,t.small),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.outputColorSpace=hn,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,e.appendChild(this.renderer.domElement),this.resize();let l=this.scene,u=this.sun;if(l.fog=this.fog,l.add(u,u.target,this.fill,this.headlight,this.headlight.target,...this.fixtures,this.carriageLight),u.castShadow=!0,u.shadow.mapSize.width=u.shadow.mapSize.height=t.touch||t.small?1024:2048,Object.assign(u.shadow.camera,{left:-42,right:42,bottom:-42,top:42,near:1,far:245}),t.visit&&(this.renderer.shadowMap.autoUpdate=!1,u.shadow.camera.far=1240),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-16e-5,u.shadow.normalBias=.031,this.day=this.bank.file(`day.webp`),this.sunset=this.bank.file(`golden.webp`),this.day.mapping=this.sunset.mapping=303,this.sky=new h4(this.day,this.sunset),this.scene.add(this.sky.mesh),!t.visit){let e=new py(this.bank),n=new my(e,t.selected),r=new c2(this.bank);this.train={models:e,consist:n,cab:r},this.scene.add(n.root,r.root)}let d=e=>{if(this.clean(),this.observer.disconnect(),a)a(e);else throw e};this.observer=new ResizeObserver(()=>{try{this.resize()}catch(e){d(e)}}),this.observer.observe(e),e.addEventListener(`pointerdown`,this.down),e.addEventListener(`pointermove`,this.move),e.addEventListener(`pointerup`,this.up),e.addEventListener(`pointercancel`,this.up),e.addEventListener(`lostpointercapture`,this.up),e.addEventListener(`wheel`,this.wheel,{passive:!1}),e.addEventListener(`dblclick`,this.recenter),document.addEventListener(`visibilitychange`,this.resetMeter),this.clean=t.frame((e,t)=>{try{this.draw(e,t)}catch(e){d(e)}})}resetMeter=()=>{this.sim.rendering.reset(this.quality)};resize=()=>{let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);if(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.quality=gn(this.sim.quality,this.automatic),this.renderer.shadowMap.enabled=this.quality!==`low`,this.renderer.setPixelRatio(lr(e,t,devicePixelRatio,this.quality,this.sim.touch,this.software)),this.renderer.setSize(e,t,!1),this.quality===`high`&&this.renderer.extensions.has(`EXT_color_buffer_float`)){if(!this.finish){let{width:e,height:t}=this.renderer.domElement;this.finish=new d4(e,t)}}else if(this.finish?.dispose(),this.finish=void 0,this.pane?.dispose(),this.pane=void 0,this.mirror){for(let[e,t]of[[`enamel`,1.05],[`front-glass`,1.38],[`window`,1.15]]){let n=this.bank.items.get(e);n.envMap=null,n.envMapIntensity=t,n.needsUpdate=!0}this.mirror.renderTarget.dispose(),this.mirror=void 0,this.mirrorLight=``}this.lastDraw=``,this.shadowKey=``};down=e=>{this.pointers.size>=2||(this.container.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))};up=e=>{this.pointers.delete(e.pointerId)};move=e=>{let t=this.pointers.get(e.pointerId);if(t){if(this.pointers.size===2){let n=[...this.pointers.values()].find(e=>e!==t),r=Math.hypot(t.x-n.x,t.y-n.y),i=Math.hypot(e.clientX-n.x,e.clientY-n.y);Math.min(r,i)>6&&(this.pan.zoom=sr(this.pan.zoom*r/i,.59,2.85))}else this.pan.yaw-=(e.clientX-t.x)*.004,this.pan.pitch=sr(this.pan.pitch+(e.clientY-t.y)*.0036,-1.07,1.25);t.x=e.clientX,t.y=e.clientY}};wheel=e=>{e.preventDefault(),this.pan.zoom=sr(this.pan.zoom*Math.exp(e.deltaY*85e-5),.59,2.85)};recenter=()=>{this.pan={yaw:0,pitch:0,zoom:1},this.sim.visit&&(this.sim.visit.zoom=1)};scenery(e,t,n){let{alignment:r,bank:i,scene:a,tiles:o}=this,s=Math.floor(e/200)*200;Math.abs(s-this.ridgeAt)>2500&&(this.ridge&&gm(this.ridge),this.ridge=n1(r,i,s),this.ridgeAt=s,a.add(this.ridge));let c=this.quality===`low`?6:this.quality===`balanced`?10:13;for(let[e,t]of o)Math.abs(e-s)>200*(c+1)&&(gm(t.track),t.scenery&&gm(t.scenery),o.delete(e));let l=performance.now();this.sceneryReady=!0;for(let e=0;e<=c*2;e++){let n=(e%2==1?t:-t)*Math.ceil(e/2),u=s+200*n;if(u<-400||u>rr+300)continue;let d=o.get(u),f=Math.abs(n)<(this.quality===`low`?2:3);if(!d||!d.high&&f||d.high&&Math.abs(n)>4){d&&gm(d.track);let e=a_(r,i,u,f);a.add(e),d={track:e,high:f,scenery:d?.scenery},o.set(u,d)}if(d.scenery||(d.scenery=t1(r,i,u),a.add(d.scenery)),e>=2&&e<c*2&&performance.now()-l>6){this.sceneryReady=!1;break}}let u=n>=25;this.ridge&&(this.ridge.visible=!u);for(let[t,r]of o){let i=!u||Math.abs(t+100-e)<=700;r.track.visible=i,r.scenery&&(r.scenery.visible=i&&n<600)}}environment(e,t,n,r){let{scene:i,sun:a,fill:o,bank:s,sim:c,alignment:l}=this,u=dr(e),d=c.visit?0:_n((235-u.d)/40),f=m4(c.visit?.light??c.lighting,c.date,c.time,e),{night:p,golden:m,direction:h}=f,g=1-p;i.environment=m>.47?this.sunset:this.day,i.environmentIntensity=(.1+.57*g)*(1-.92*r);let _=new B(0xc9dae4).lerp(new B(0xffd8ad),m).lerp(new B(1187121),p);this.fog.color.copy(_).lerp(new B(1579552),r),this.fog.density=H(84e-5,.0052,r),this.sky.update(i,f,this.fog.color,r),a.target.position.copy(n),a.position.set(h.x,Math.max(.035,h.y),h.z).setLength(c.visit?610:118).add(n),a.intensity=(3.12*g*_n((h.y+.013)/.12)+.1)*(1-.99*r),a.color.set(0xfff5e2).lerp(new B(0xffaa5a),m).lerp(new B(0xb5ceff),p);let v=Math.max(p,r);o.intensity=H(1.41*g+.37,.54,r)+d*v*1.36,o.color.set(0xe8f4ff).lerp(new B(9151701),p).lerp(new B(0xe9e8e6),r),this.headlight.intensity=c.visit?0:v*(680-450*d);let y=c.current.m+154*t;this.headlight.position.copy(l.track(y,c.selected)).y+=2.23,this.headlight.target.position.copy(l.track(y+t*34,c.selected)).y+=.12;let b=e+t*(c.camera===`cab`?29:6);for(let[e,n]of this.fixtures.entries()){let i=(Math.floor(b/20)+e-1)*20+1,a=_n((40-Math.abs(i-b))/12),{width:o,d:s,split:u,info:d}=dr(i),f=_n((232-s)/33),p=(i-1)%40==0?-t:t;n.color.set(0xffe8bb).lerp(new B(0xf0f6ff),f);let m=l.track(i,c.selected),h=l.frame(i),g=u?p*2.55:(o-1)*p,_=(d.kind===`stacked`?t:-t)*2.85;n.position.copy(h.at(g,2.63)).lerp(m.clone().addScaledVector(new G(h.rightX,0,h.rightZ),_).add(new G(0,4.89,0)),f),u&&f===0&&n.position.setY(m.y+2.63),n.intensity=a*(r*27+f*(v*33+9))}let x=s.items.get(`edge-lights`);x&&(x.emissiveIntensity=u.d<700&&c.current.v>.05?1.3+1.25*Math.sin(this.elapsed*9):.04);let S=s.items.get(`window`);S&&(S.emissiveIntensity=.15+v*7);let C=s.items.get(`plaza-spill`);C&&(C.opacity=p*.37+m*.1);for(let[e,t]of _4){let n=s.items.get(e);n&&(n.emissiveIntensity=(p+m*.25)*t)}return this.renderer.toneMappingExposure=1.04+.17*p*(1-r)+.11*r,v}passing(e,t){let n=hr(e,this.sim.active,this.sim.time),r=[];for(let e=0;e<2;e++){let i=n[e],a=this.traffic[e];i?(a&&a.dir===i.service.dir||(a&&gm(a.root),this.traffic[e]=a=new my(t,i.service),this.scene.add(a.root)),a.root.visible=!0,a.update(this.alignment,i),r.push(a)):a&&(a.root.visible=!1)}return r}reflect(e,t,n,r,i){if(!this.finish)return;let a=performance.now(),o=this.sim.lighting+n+Math.floor(this.sim.time/300),s=Math.abs(this.mirrorAt-e);if(this.mirrorLight===o&&(s<14||a-this.mirrorTime<130))return;if(!this.mirror){let e=new M(128,{type:w});this.mirror=new rt(.3,390,e);for(let[t,n]of[[`enamel`,.68],[`front-glass`,1.05],[`window`,1.04]]){let r=this.bank.items.get(t);r.envMap=e.texture,r.envMapIntensity=n,r.needsUpdate=!0}}this.mirror.position.copy(t),r.root.visible=!1;for(let e of i)e.root.visible=!1;let c=this.renderer.shadowMap,l=c.autoUpdate;c.autoUpdate=!1;try{this.mirror.update(this.renderer,this.scene)}finally{c.autoUpdate=l,r.root.visible=!0;for(let e of i)e.root.visible=!0}this.mirrorLight=o,this.mirrorAt=e,this.mirrorTime=a}get waitingForSky(){return!this.day.image&&performance.now()<this.skyDeadline}tour(e){let{sim:t,camera:n,bank:r,scene:i,alignment:a,district:o}=this,{i:s,spot:c,light:l}=e;t.viewReset!==this.reset&&(this.reset=t.viewReset,this.pan={yaw:0,pitch:0,zoom:1});let u=oi(this.quality,t.touch),d=o.select(s,r,a,i,u,!0);if(o.error)throw o.error;if(!d){this.tourAt!==-1&&(this.tourAt=-1,this.tourReady?.(-1));return}if(this.ready&&this.waitingForSky)return;let f=ir[s].m,p=this.tourAt!==s;if(p){this.shadowKey=``;for(let e of this.tiles.values())gm(e.track);if(this.tiles.clear(),this.ridge&&gm(this.ridge),this.ridge=n1(a,r,f),i.add(this.ridge),s>=4){let e=Math.floor(f/200)*200;for(let t=e-1200;t<e+1400;t+=200){if(t>rr+300)continue;let e=a_(a,r,t,!1);i.add(e),this.tiles.set(t,{track:e,high:!1})}}this.tourAt=s}let{yaw:m,pitch:h,zoom:g}=this.pan,_=r.loadedFiles,v=[s,c,l,m,h,g,e.zoom,_].join(`/`);if(!this.ready&&!p&&v===this.lastDraw)return;this.lastDraw=v;let y=ci[s][c],b=new G(...y.aim),x=new G(...y.eye).sub(b),S=[s,c,l,_].join(`/`);if(this.shadowKey!==S){this.shadowKey=S;let e=sr(x.length()*.92,88,433),t=this.sun.shadow.camera;Object.assign(t,{left:-e,right:e,bottom:-e,top:e}),t.updateProjectionMatrix(),this.renderer.shadowMap.needsUpdate=!0}let C=sr(e.zoom*g,.28,2.7);if(y.street)n.position.set(...y.eye),n.fov=sr((55+Math.max(0,1.68-n.aspect)*23)*C,22,83);else{let e=new R().setFromVector3(x);e.theta+=m,e.phi=sr(e.phi-h,.055,2.12),e.radius*=C,n.position.setFromSpherical(e).add(b),n.position.y=Math.max(1.7,n.position.y),n.fov=47+Math.max(0,1.68-n.aspect)*24}d.localToWorld(n.position),d.localToWorld(b),n.lookAt(b),y.street&&(n.rotation.reorder(`YXZ`),n.rotation.y+=m,n.rotation.x=sr(n.rotation.x+h,-1.48,1.48));let{clientWidth:w,clientHeight:T}=this.container;T<=520&&y.aim[1]<30&&w>0&&T>0?n.setViewOffset(w,T,0,T*.046,w,T):n.view?.enabled&&n.clearViewOffset(),n.updateProjectionMatrix(),this.environment(f,1,b,0),this.finish?this.finish.render(this.renderer,i,n,.92):this.renderer.render(i,n),p&&this.tourReady?.(s),this.ready&&=(this.ready(),null)}draw=(e,t)=>{let{sim:n,camera:r,alignment:i,scene:a}=this;if(t>0&&(this.elapsed+=e),!this.drawBudget.due(performance.now(),n.quality))return;if(!n.visit&&!this.ready&&n.quality===`auto`&&this.automatic!==`low`&&!n.paused&&e>0&&(this.slowFrames=sr(this.slowFrames+(e>.047?1:-.32),0,60),this.slowFrames>(n.touch?24:52)&&(this.automatic=this.automatic===`high`?`balanced`:`low`,this.slowFrames=0)),this.quality!==gn(n.quality,this.automatic)&&this.resize(),n.visit){this.train||this.tour(n.visit);return}let o=this.train;if(!o)return;let s=[n.selected.id,n.viewReset,n.camera,n.lighting,n.zh,n.seat.car,n.seat.row,n.seat.letter,n.time,this.district.root?.id,this.bank.loadedFiles,n.driver?.m,n.driver?.notch,n.driver?.opening,this.pan.yaw,this.pan.pitch,this.pan.zoom].join(`/`);if(n.paused&&this.sceneryReady&&!this.ready&&this.lastDraw===s)return;this.lastDraw=s;let c=n.current,{service:l}=c,u=l.dir;n.viewReset!==this.reset&&(this.reset=n.viewReset,this.recenter());let d=n.camera===`trackside`,f=n.camera===`exterior`||d,p=n.camera===`window`||n.camera===`cabin`,m=hi(n.seat,u,n.camera===`window`),h=p?ui(n.seat.car,u):0,g=d?n.observerAt(c):c.m+(p?m.offset:138.5)*u,_=na(g),v=_[2]===`tunnel`,y=v?Math.min(g-_[0],_[1]-g):0,b=_n(y/25),x=dr(g);if(this.district.select(!x.info.underground&&x.d<2400?x.i:-1,this.bank,i,a,oi(this.quality,n.touch)),this.district.root&&(this.district.root.visible=b<1),this.scenery(g,u,y),this.ready&&n.paused&&(!this.sceneryReady||this.waitingForSky))return;x.d<1200&&eg(this.bank,x.i,n.time,n.schedule),o.consist.dir!==u&&(gm(o.consist.root),o.consist=new my(o.models,l),a.add(o.consist.root));let{consist:S}=o;S.update(i,c),S.root.visible=f,o.cab.root.visible=n.camera===`cab`;let C=this.passing(c,o.models),w=S.cars[h],{yaw:T,pitch:E,zoom:D}=this.pan,O=w.position,k=sr(c.v/70,0,1),ee=Math.sin(this.elapsed*7)*.004*k,A=h===11?w.quaternion.clone().multiply(new ct().setFromAxisAngle(new G(0,1,0),Math.PI)):w.quaternion,j=(e,t,n)=>new G(e,t,n).applyQuaternion(A).add(O);if(this.cabin&&(this.cabin.root.visible=p),this.carriageLight.intensity=0,p){let e=this.cabin,t=oi(this.quality,n.touch);e&&e.plan.car===n.seat.car&&e.plan.dir===u&&e.reduced===t||(e&&gm(e.root),e=this.cabin=new a4(this.bank,n.seat.car,u,t),e.root.traverse(e=>e.layers.enable(1)),a.add(e.root)),e.root.position.copy(j(0,0,e.plan.center)),e.root.quaternion.copy(A),e.update(n,c),this.carriageLight.position.copy(j(0,3.24,m.z-2.2)),this.carriageLight.intensity=2.15}if(d){let e=x.d<204,t=i.frame(g),a=x.split&&u<0?x.lower:0,o=e?x.info.kind===`stacked`?x.stop-3.62:x.stop+4.34:v?x.split?x.mouth+2.22:x.width-1.02:x.width+6.47,s=e?2.84:v?1.92:5.05;r.position.copy(t.at(-u*o,s+a));let d=sr((g-c.m)*u,-144,144),f=i.track(c.m+d*u,l);f.y+=e?2.07:1.85,r.lookAt(f),r.rotateY(T),r.rotateX(E);let p=Math.max(0,Math.abs(g-c.m)-152),m=e&&n.mode===`ride`&&n.byDoor&&l.stops.some(e=>e.i===x.i)?_n((28-dr(c.m).d)/23):0;r.rotateX(-.148*m);let h=e?60+15*m:v?64:48;r.fov=sr((H(h,18,_n(p/130))+sr(1.35-r.aspect,0,1)*20)*D,15,99)}else if(f){let e=x.d-265;for(let[t,n]of pr)e=Math.min(e,Math.max(t-g,g-n)-55);let t=1-_n(e/115),n=H(-.52,.29,t)+T,i=sr(.158+E,.025,1.27),a=H(19,16.7,t)*D,o=a*Math.cos(i)*Math.sin(n),s=a*Math.cos(i)*Math.cos(n),c=a*Math.sin(i),l=j(0,1.77,-7.15),u=x.split?_n((x.d-253)/56):0,d=H(-2.7,-1.84,u),f=H(5.26,2.13,u),p=H(o,sr(o,d,f),t),m=3.93*_n((6.6-s)/4.5)*_n((2.24-Math.abs(p))/.44);r.position.copy(j(p,Math.max(m,1.77+H(c,Math.min(c,3.7),t)),-7.15-s)),r.lookAt(l),r.fov=35+4*t+sr(1.45-r.aspect,0,1)*27}else{let e=n.camera===`cab`,t=n.camera===`window`;r.position.copy(e?j(.1,2.535+ee,-6.25):j(m.x,(t?2.43:2.65)+ee,m.z)),e&&(o.cab.root.position.copy(j(.1,2.535,-6.25)),o.cab.root.quaternion.copy(w.quaternion),o.cab.update(n,c)),r.quaternion.copy(A),r.rotateY(T+(e?0:m.angle)),r.rotateX(E-(e?.135:t?.04:.089)),r.fov=sr((e?62:t?54:67)*D,32,99)}r.updateProjectionMatrix();let te=fr(this.quality,n.touch,r.fov);f&&S.detail(r.position,te);for(let e of C)e.detail(r.position,te);let ne=this.environment(g,u,g4.copy(d?r.position:O),b);this.finish&&n.camera===`window`&&this.cabin?(this.pane??=new d2(this.bank,this.scene),this.pane.render(this.renderer,a,r,this.cabin.root,m.x,ne)):this.pane?.hide(),f&&this.day.image&&this.firstFrames>=1&&this.reflect(d?c.m:g,j(0,3.07,-8.1),v,S,C),this.finish?this.finish.render(this.renderer,a,r,p?.92:.82):this.renderer.render(a,r),this.ready||n.paused||document.hidden?n.rendering.reset(this.quality):n.rendering.record(performance.now(),this.quality);let re=n.paused?f&&this.finish?2:1:4;this.ready&&++this.firstFrames>=re&&!this.waitingForSky&&(this.ready(),this.ready=null)};dispose(){document.removeEventListener(`visibilitychange`,this.resetMeter),this.sim.rendering.reset(),this.clean(),this.observer.disconnect();let e=this.container;e.removeEventListener(`pointerdown`,this.down),e.removeEventListener(`pointermove`,this.move),e.removeEventListener(`pointerup`,this.up),e.removeEventListener(`pointercancel`,this.up),e.removeEventListener(`lostpointercapture`,this.up),e.removeEventListener(`wheel`,this.wheel),e.removeEventListener(`dblclick`,this.recenter),this.district.clear(this.bank),gm(this.scene),this.sky.dispose(),this.pane?.dispose(),this.bank.dispose(),this.sun.shadow.dispose(),this.mirror?.renderTarget.dispose(),this.finish?.dispose(),this.renderer.dispose(),this.renderer.domElement.remove(),this.renderer.getContext().isContextLost()||this.renderer.forceContextLoss()}};export{e3 as World};