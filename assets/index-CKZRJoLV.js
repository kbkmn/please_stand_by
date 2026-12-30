import{a as p,i as N,n as he,t as lt}from"./audio-CQd-4cQe.js";import{A as i,D as a,E as o,F as s,J as c,L as l,M as u,N as d,O as f,P as e,Qt as m,S as h,T as g,Y as _,_ as v,a as y,an as b,at as x,b as S,c as C,cn as w,d as T,dt as E,f as D,fn as O,ft as k,g as A,gt as j,h as M,i as ee,it as te,j as ne,k as re,l as t,m as P,nn as F,o as I,on as L,ot as ie,p as R,pt as ae,rt as oe,s as se,st as ce,tn as le,tt as ue,u as z,ut as de,v as B,x as fe}from"./kit-D2jOO5wu.js";import{t as pe}from"./crew-BMfpw6T3.js";import{A as me,C as n,D as ge,E as _e,M as et,O as tt,T as V,g as nt,h as rt,j as it,l as at,m as H,n as ot,r as U,v as W,w as st,x as ct}from"./brushes-Cjb2Am6R.js";import{r,t as ut}from"./CatmullRomCurve3-DZCTWLhE.js";import{t as dt}from"./TubeGeometry-CL4V2tYQ.js";import{t as ft}from"./SpotLight-6I3iyZq4.js";import{t as pt}from"./BoxGeometry-D6DBFY5-.js";import{o as mt,r as ht,t as gt}from"./maths-B51DntDm.js";import{a as _t,o as en,r as tn,t as nn}from"./OrthographicCamera-CyzqBTdK.js";var rn=class extends et{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=E,this.minFilter=E,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}},an=class extends et{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=E,this.minFilter=E,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},on=class extends et{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};function sn(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cn(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){n.isInterleavedBufferAttribute&&(n=n.data);let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var G={alphahash_fragment:``,alphahash_pars_fragment:``,alphamap_fragment:`#ifdef USE_ALPHAMAP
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
#endif`,aomap_fragment:``,aomap_pars_fragment:``,batching_pars_vertex:``,batching_vertex:``,begin_vertex:`vec3 transformed = vec3( position );`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );`,bsdfs:`float G_BlinnPhong_Implicit(  ) {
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
float G = G_BlinnPhong_Implicit(  );
float D = D_BlinnPhong( shininess, dotNH );
return F * ( G * D );
}`,iridescence_fragment:``,bumpmap_pars_fragment:``,clipping_planes_fragment:``,clipping_planes_pars_fragment:``,clipping_planes_pars_vertex:``,clipping_planes_vertex:``,color_fragment:`#if defined( USE_COLOR_ALPHA )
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
}`,cube_uv_reflection_fragment:``,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
mat3 im = mat3( instanceMatrix );
transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
transformedNormal = im * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
transformedNormal = - transformedNormal;
#endif`,displacementmap_pars_vertex:``,displacementmap_vertex:``,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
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
}`,envmap_fragment:``,envmap_common_pars_fragment:``,envmap_pars_fragment:``,envmap_pars_vertex:``,envmap_physical_pars_fragment:``,envmap_vertex:``,fog_vertex:`#ifdef USE_FOG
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
#endif`,gradientmap_pars_fragment:``,lightmap_pars_fragment:``,lights_lambert_fragment:`LambertMaterial material;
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
#endif`,lights_toon_fragment:``,lights_toon_pars_fragment:``,lights_phong_fragment:`BlinnPhongMaterial material;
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
material.roughness = max( roughnessFactor, 0.0525 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
material.ior = ior;
#ifdef USE_SPECULAR
float specularIntensityFactor = specularIntensity;
vec3 specularColorFactor = specularColor;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
vec3 diffuseColor;
float roughness;
vec3 specularColor;
float specularF90;
float dispersion;
#ifdef IOR
float ior;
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
float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
float D = D_GGX( alpha, dotNH );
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
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
vec2 fab = DFGApprox( normal, viewDir, roughness );
vec3 Fr = specularColor;
vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
float Ess = fab.x + fab.y;
float Ems = 1.0 - Ess;
vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;
vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
singleScatter += FssEss;
multiScatter += Fms * Ems;
}
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
vec3 irradiance = dotNL * directLight.color;
reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
vec3 singleScattering = vec3( 0.0 );
vec3 multiScattering = vec3( 0.0 );
vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,lights_fragment_begin:`vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:``,logdepthbuf_pars_fragment:``,logdepthbuf_pars_vertex:``,logdepthbuf_vertex:``,map_fragment:`#ifdef USE_MAP
vec4 sampledDiffuseColor = texture2D( map, vMapUv );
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;`,metalnessmap_pars_fragment:``,morphinstance_vertex:``,morphcolor_vertex:``,morphnormal_vertex:``,morphtarget_pars_vertex:``,morphtarget_vertex:``,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
varying vec3 vNormal;
#endif`,normal_vertex:`#ifndef FLAT_SHADED
vNormal = normalize( transformedNormal );
#endif`,normalmap_pars_fragment:`#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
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
#endif`,clearcoat_normal_fragment_begin:``,clearcoat_normal_fragment_maps:``,clearcoat_pars_fragment:``,iridescence_pars_fragment:``,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;
const float UnpackDownscale = 255. / 256.;
const float ShiftRight8 = 1. / 256.;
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
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;`,roughnessmap_pars_fragment:``,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
}
vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
return unpackRGBATo2Half( texture2D( shadow, uv ) );
}
float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
float occlusion = 1.0;
vec2 distribution = texture2DDistribution( shadow, uv );
float hard_shadow = step( compare , distribution.x );
if (hard_shadow != 1.0 ) {
float distance = compare - distribution.x ;
float variance = max( 0.00000, distribution.y * distribution.y );
float softness_probability = variance / (variance + distance * distance );
softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );
occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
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
float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );
dp += shadowBias;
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
#endif`,specularmap_fragment:`float specularStrength;
specularStrength = 1.0;`,specularmap_pars_fragment:``,tonemapping_fragment:`#if defined( TONE_MAPPING )
gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:``,transmission_fragment:``,transmission_pars_fragment:``,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
varying vec2 vUv;
#endif
#ifdef USE_MAP
varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
varying vec2 vAlphaMapUv;
#endif
#ifdef USE_EMISSIVEMAP
varying vec2 vEmissiveMapUv;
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
#ifdef USE_EMISSIVEMAP
uniform mat3 emissiveMapTransform;
varying vec2 vEmissiveMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
worldPosition = instanceMatrix * worldPosition;
#endif
worldPosition = modelMatrix * worldPosition;
#endif`,depth_vert:`#include <common>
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
float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
#if DEPTH_PACKING == 3200
gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
#elif DEPTH_PACKING == 3201
gl_FragColor = packDepthToRGBA( fragCoordZ );
#elif DEPTH_PACKING == 3202
gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
#elif DEPTH_PACKING == 3203
gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
#endif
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
reflectedLight.indirectDiffuse += vec3( 1.0 );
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
}`},ln={basic:{uniforms:t([r.common,r.specularmap,r.envmap,r.aomap,r.lightmap,r.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:t([r.common,r.specularmap,r.envmap,r.aomap,r.lightmap,r.emissivemap,r.bumpmap,r.normalmap,r.displacementmap,r.fog,r.lights,{emissive:{value:new B(0)}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:t([r.common,r.specularmap,r.envmap,r.aomap,r.lightmap,r.emissivemap,r.bumpmap,r.normalmap,r.displacementmap,r.fog,r.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:t([r.common,r.envmap,r.aomap,r.lightmap,r.emissivemap,r.bumpmap,r.normalmap,r.displacementmap,r.roughnessmap,r.metalnessmap,r.fog,r.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},points:{uniforms:t([r.points,r.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},depth:{uniforms:t([r.common,r.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},sprite:{uniforms:t([r.sprite,r.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag}};ln.physical={uniforms:t([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new e},clearcoatNormalScale:{value:new s(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new e},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new e},transmissionSamplerSize:{value:new s},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new e},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new e},anisotropyVector:{value:new s},anisotropyMap:{value:null},anisotropyMapTransform:{value:new e}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var un={r:0,b:0,g:0},K=new fe,dn=new h;function fn(e,t,n,r,i,o,s){let c=new B(0),l=o===!0?0:1,u,d,f=null,p=0,m=null;function h(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function g(t,n){t.getRGB(un,C(e)),r.buffers.color.setClear(un.r,un.g,un.b,n,s)}return{getClearColor:function(){return c},setClearColor:function(e,t=1){c.set(e),l=t,g(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(e){l=e,g(c,l)},render:function(t){let n=!1,i=h(t);i===null?g(c,l):i&&i.isColor&&(g(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,s):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=h(n);r&&r.mapping===306?(d===void 0&&(d=new z(new pt(1,1,1),new y({name:`BackgroundCubeMaterial`,uniforms:se(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute(`normal`),d.geometry.deleteAttribute(`uv`),d.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),K.copy(n.backgroundRotation),K.x*=-1,K.y*=-1,K.z*=-1,d.material.uniforms.envMap.value=r,d.material.uniforms.flipEnvMap.value=1,d.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(dn.makeRotationFromEuler(K)),d.material.toneMapped=a.getTransfer(r.colorSpace)!==F,(f!==r||p!==r.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=r,p=r.version,m=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null)):r&&r.isTexture&&(u===void 0&&(u=new z(new tt(2,2),new y({name:`BackgroundMaterial`,uniforms:se(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=r,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.toneMapped=a.getTransfer(r.colorSpace)!==F,r.matrixAutoUpdate===!0&&r.updateMatrix(),u.material.uniforms.uvTransform.value.copy(r.matrix),(f!==r||p!==r.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,f=r,p=r.version,m=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null))}}}function pn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=l(e.createVertexArray()),s[a]=c),c}(h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function mn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}}function hn(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reverseDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,precision:o,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}var gn=()=>{},_n=class{constructor(){Object.assign(this,{uniform:{value:null,needsUpdate:!1},numPlanes:0,numIntersection:0,init:()=>!1,beginShadows:gn,endShadows:gn,setGlobalState:gn,setState:gn})}},er=function(){return{get:e=>e,dispose:()=>{}}},tr=function(){return{get:e=>e,dispose:()=>{}}};function nr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&d(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function rr(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(f(n)?M:P)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function ir(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}}function ar(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t}}}}var or=function(){return{update:()=>{}}};function sr(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var cr=class extends et{constructor(e,t,n,r,i,a,o,s,c,l=_){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=w),n===void 0&&l===1027&&(n=L),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?E:o,this.minFilter=s===void 0?E:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}},lr=new et,ur=new cr(1,1),dr=new rn,fr=new an,pr=new on,mr=[],hr=[],gr=new Float32Array(16),_r=new Float32Array(9),ei=new Float32Array(4);function ti(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mr[i];if(a===void 0&&(a=new Float32Array(i),mr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function q(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ni(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ri(e,t){let n=hr[t];n===void 0&&(n=new Int32Array(t),hr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ii(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ai(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(q(n,t))return;e.uniform2fv(this.addr,t),ni(n,t)}}function oi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(q(n,t))return;e.uniform3fv(this.addr,t),ni(n,t)}}function si(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(q(n,t))return;e.uniform4fv(this.addr,t),ni(n,t)}}function ci(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(q(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ni(n,t)}else{if(q(n,r))return;ei.set(r),e.uniformMatrix2fv(this.addr,!1,ei),ni(n,r)}}function li(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(q(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ni(n,t)}else{if(q(n,r))return;_r.set(r),e.uniformMatrix3fv(this.addr,!1,_r),ni(n,r)}}function ui(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(q(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ni(n,t)}else{if(q(n,r))return;gr.set(r),e.uniformMatrix4fv(this.addr,!1,gr),ni(n,r)}}function di(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function fi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(q(n,t))return;e.uniform2iv(this.addr,t),ni(n,t)}}function pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(q(n,t))return;e.uniform3iv(this.addr,t),ni(n,t)}}function mi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(q(n,t))return;e.uniform4iv(this.addr,t),ni(n,t)}}function hi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(q(n,t))return;e.uniform2uiv(this.addr,t),ni(n,t)}}function _i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(q(n,t))return;e.uniform3uiv(this.addr,t),ni(n,t)}}function ea(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(q(n,t))return;e.uniform4uiv(this.addr,t),ni(n,t)}}function ta(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(ur.compareFunction=515,a=ur):a=lr,n.setTexture2D(t||a,i)}function na(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fr,i)}function ra(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||pr,i)}function ia(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dr,i)}function aa(e,t){e.uniform1fv(this.addr,t)}function oa(e,t){let n=ti(t,this.size,2);e.uniform2fv(this.addr,n)}function sa(e,t){let n=ti(t,this.size,3);e.uniform3fv(this.addr,n)}function ca(e,t){let n=ti(t,this.size,4);e.uniform4fv(this.addr,n)}function la(e,t){let n=ti(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ua(e,t){let n=ti(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function da(e,t){let n=ti(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fa(e,t){e.uniform1iv(this.addr,t)}function pa(e,t){e.uniform2iv(this.addr,t)}function ma(e,t){e.uniform3iv(this.addr,t)}function ha(e,t){e.uniform4iv(this.addr,t)}function ga(e,t){e.uniform1uiv(this.addr,t)}function _a(e,t){e.uniform2uiv(this.addr,t)}function eo(e,t){e.uniform3uiv(this.addr,t)}function to(e,t){e.uniform4uiv(this.addr,t)}function no(e,t,n){let r=this.cache,i=t.length,a=ri(n,i);q(r,a)||(e.uniform1iv(this.addr,a),ni(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||lr,a[e])}function ro(e,t,n){let r=this.cache,i=t.length,a=ri(n,i);q(r,a)||(e.uniform1iv(this.addr,a),ni(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fr,a[e])}function io(e,t,n){let r=this.cache,i=t.length,a=ri(n,i);q(r,a)||(e.uniform1iv(this.addr,a),ni(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||pr,a[e])}function ao(e,t,n){let r=this.cache,i=t.length,a=ri(n,i);q(r,a)||(e.uniform1iv(this.addr,a),ni(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dr,a[e])}var oo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ii;case 35664:return ai;case 35665:return oi;case 35666:return si;case 35674:return ci;case 35675:return li;case 35676:return ui;case 5124:case 35670:return di;case 35667:case 35671:return fi;case 35668:case 35672:return pi;case 35669:case 35673:return mi;case 5125:return hi;case 36294:return gi;case 36295:return _i;case 36296:return ea;case 35678:case 36198:case 36298:case 36306:case 35682:return ta;case 35679:case 36299:case 36307:return na;case 35680:case 36300:case 36308:case 36293:return ra;case 36289:case 36303:case 36311:case 36292:return ia}}(t.type)}},so=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return aa;case 35664:return oa;case 35665:return sa;case 35666:return ca;case 35674:return la;case 35675:return ua;case 35676:return da;case 5124:case 35670:return fa;case 35667:case 35671:return pa;case 35668:case 35672:return ma;case 35669:case 35673:return ha;case 5125:return ga;case 36294:return _a;case 36295:return eo;case 36296:return to;case 35678:case 36198:case 36298:case 36306:case 35682:return no;case 35679:case 36299:case 36307:return ro;case 35680:case 36300:case 36308:case 36293:return io;case 36289:case 36303:case 36311:case 36292:return ao}}(t.type)}},co=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},lo=/(\w+)(\])?(\[|\.)?/g;function uo(e,t){e.seq.push(t),e.map[t.id]=t}function fo(e,t,n){let r=e.name,i=r.length;for(lo.lastIndex=0;;){let a=lo.exec(r),o=lo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){uo(n,l===void 0?new oo(s,e,t):new so(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new co(s),uo(n,e)),n=e}}}var po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fo(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mo(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ho=37297,go=0,_o=new e,es=new g;function ts(e){return e!==``}function ns(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var is=/^[ \t]*#include +<([\w\d./]+)>/gm;function as(e){return e.replace(is,ss)}var os=new Map;function ss(e,t){let n=G[t];if(n===void 0){let e=os.get(t);if(e!==void 0)n=G[e];else throw Error(`Can not resolve #include <`+t+`>`)}return as(n)}var cs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ls(e){return e.replace(cs,us)}function us(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ds(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function fs(e,t,n,r){var i;let o=e.getContext(),s=n.defines,c=n.vertexShader,l=n.fragmentShader,u=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),d=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),f=function(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}(n),p=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),m=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),h=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ts).join(`
`),g=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(s),_=o.createProgram(),v,y,b=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g].filter(ts).join(`
`)).length>0&&(v+=`
`),(y=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g].filter(ts).join(`
`)).length>0&&(y+=`
`)):(v=[ds(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+f:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ts).join(`
`),y=[ds(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMap?`#define `+p:``,m?`#define CUBEUV_TEXEL_WIDTH `+m.texelWidth:``,m?`#define CUBEUV_TEXEL_HEIGHT `+m.texelHeight:``,m?`#define CUBEUV_MAX_MIP `+m.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:n=`Linear`}return`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){a._getMatrix(_o,a.workingColorSpace,e);let t=`mat3( ${_o.elements.map(e=>e.toFixed(4))} )`;switch(a.getTransfer(e)){case ce:return[t,`LinearTransferOETF`];case F:return[t,`sRGBTransferOETF`];default:return[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(a.getLuminanceCoefficients(es),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${es.x.toFixed(4)}, ${es.y.toFixed(4)}, ${es.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ts).join(`
`)),c=as(c),c=ns(c,n),c=rs(c,n),l=as(l),l=ns(l,n),l=rs(l,n),c=ls(c),l=ls(l),n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,v=[h,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+v,y=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+y);let x=b+v+c,S=b+y+l,C=mo(o,o.VERTEX_SHADER,x),w=mo(o,o.FRAGMENT_SHADER,S);o.attachShader(_,C),o.attachShader(_,w),n.index0AttributeName===void 0?n.morphTargets===!0&&o.bindAttribLocation(_,0,`position`):o.bindAttribLocation(_,0,n.index0AttributeName),o.linkProgram(_);function T(e){o.deleteShader(C),o.deleteShader(w),E=new po(o,_),D=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(o,_)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let D;this.getAttributes=function(){return D===void 0&&T(this),D};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=o.getProgramParameter(_,ho)),O},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=go++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=w,this}var ps=0,ms=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hs(e),t.set(e,n)),n}},hs=class{constructor(e){this.id=ps++,this.code=e,this.usedTimes=0}};function gs(e,t,n,r,i,a,o){let s=new S,c=new ms,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),a.precision);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=ln[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=_.isInstancedMesh===!0,te=!!a.map,ne=!!a.matcap,re=!!x,N=!!a.aoMap,P=!!a.lightMap,F=!!a.bumpMap,I=!!a.normalMap,L=!!a.displacementMap,R=!!a.emissiveMap,ae=!!a.metalnessMap,oe=!!a.roughnessMap,se=a.anisotropy>0,ce=a.clearcoat>0,le=a.dispersion>0,ue=a.iridescence>0,z=a.sheen>0,de=a.transmission>0,B=se&&!!a.anisotropyMap,fe=ce&&!!a.clearcoatMap,pe=ce&&!!a.clearcoatNormalMap,me=ce&&!!a.clearcoatRoughnessMap,he=ue&&!!a.iridescenceMap,ge=ue&&!!a.iridescenceThicknessMap,_e=z&&!!a.sheenColorMap,et=z&&!!a.sheenRoughnessMap,tt=!!a.specularMap,V=!!a.specularColorMap,nt=!!a.specularIntensityMap,rt=de&&!!a.transmissionMap,it=de&&!!a.thicknessMap,at=!!a.gradientMap,H=!!a.alphaMap,ot=a.alphaTest>0,U=!!a.alphaHash,W=!!a.extensions,st=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:!1,glslVersion:a.glslVersion,precision:p,batching:!1,batchingColor:!1,instancing:ee,instancingColor:ee&&_.instanceColor!==null,instancingMorph:ee&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ie,alphaToCoverage:!!a.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:N,lightMap:P,bumpMap:F,normalMap:I,displacementMap:f&&L,emissiveMap:R,normalMapObjectSpace:I&&a.normalMapType===1,normalMapTangentSpace:I&&a.normalMapType===0,metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:B,clearcoat:ce,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,dispersion:le,iridescence:ue,iridescenceMap:he,iridescenceThicknessMap:ge,sheen:z,sheenColorMap:_e,sheenRoughnessMap:et,specularMap:tt,specularColorMap:V,specularIntensityMap:nt,transmission:de,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:H,alphaTest:ot,alphaHash:U,combine:a.combine,mapUv:te&&h(a.map.channel),aoMapUv:N&&h(a.aoMap.channel),lightMapUv:P&&h(a.lightMap.channel),bumpMapUv:F&&h(a.bumpMap.channel),normalMapUv:I&&h(a.normalMap.channel),displacementMapUv:L&&h(a.displacementMap.channel),emissiveMapUv:R&&h(a.emissiveMap.channel),metalnessMapUv:ae&&h(a.metalnessMap.channel),roughnessMapUv:oe&&h(a.roughnessMap.channel),anisotropyMapUv:B&&h(a.anisotropyMap.channel),clearcoatMapUv:fe&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:pe&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:et&&h(a.sheenRoughnessMap.channel),specularMapUv:tt&&h(a.specularMap.channel),specularColorMapUv:V&&h(a.specularColorMap.channel),specularIntensityMapUv:nt&&h(a.specularIntensityMap.channel),transmissionMapUv:rt&&h(a.transmissionMap.channel),thicknessMapUv:it&&h(a.thicknessMap.channel),alphaMapUv:H&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(I||se),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(te||H),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&!1,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:M,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&!1,decodeVideoTextureEmissive:R&&!1,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:W&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(W&&a.extensions.multiDraw===!0||!1)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),n.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),n.push(s.mask),n.push(e.outputColorSpace),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=ln[t];n=I.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new fs(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function _s(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ec(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nc(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ec),r.length>1&&r.sort(t||tc),i.length>1&&i.sort(t||tc)}}}function rc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new nc,e.set(t,[i])):n>=r.length?(i=new nc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ic(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new g,color:new B};break;case`SpotLight`:n={position:new g,direction:new g,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new g,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new g,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new g,halfWidth:new g,halfHeight:new g}}return e[t.id]=n,n}}}var ac=0;function oc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sc(e){let t=new ic,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new g);let i=new g;return new h,new h,{setup:function(e){for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;e.sort(oc);for(let p=0,m=e.length;p<m;p++){let m=e[p],h=m.color,g=m.intensity,_=m.distance,v=m.shadow&&m.shadow.map?m.shadow.map.texture:null;if(m.isDirectionalLight){let e=t.get(m);if(e.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let e=m.shadow,t=n.get(m);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[i]=t,r.directionalShadowMap[i]=v,r.directionalShadowMatrix[i]=m.shadow.matrix,c++}r.directional[i]=e,i++}else if(m.isSpotLight){let e=t.get(m);e.position.setFromMatrixPosition(m.matrixWorld),e.color.copy(h).multiplyScalar(g),e.distance=_,e.coneCos=Math.cos(m.angle),e.penumbraCos=Math.cos(m.angle*(1-m.penumbra)),e.decay=m.decay,r.spot[o]=e;let i=m.shadow;if(m.map&&(r.spotLightMap[d]=m.map,d++,i.updateMatrices(m),m.castShadow&&f++),r.spotLightMatrix[o]=i.matrix,m.castShadow){let e=n.get(m);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[o]=e,r.spotShadowMap[o]=v,u++}o++}else if(m.isPointLight){let e=t.get(m);if(e.color.copy(m.color).multiplyScalar(m.intensity),e.distance=m.distance,e.decay=m.decay,m.castShadow){let e=m.shadow,t=n.get(m);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[a]=t,r.pointShadowMap[a]=v,r.pointShadowMatrix[a]=m.shadow.matrix,l++}r.point[a]=e,a++}else if(m.isHemisphereLight){let e=t.get(m);e.skyColor.copy(m.color).multiplyScalar(g),e.groundColor.copy(m.groundColor).multiplyScalar(g),r.hemi[s]=e,s++}}r.ambient[0]=0,r.ambient[1]=0,r.ambient[2]=0;let p=r.hash;(p.directionalLength!==i||p.pointLength!==a||p.spotLength!==o||p.rectAreaLength!==0||p.hemiLength!==s||p.numDirectionalShadows!==c||p.numPointShadows!==l||p.numSpotShadows!==u||p.numSpotMaps!==d||p.numLightProbes!==0)&&(r.directional.length=i,r.spot.length=o,r.rectArea.length=0,r.point.length=a,r.hemi.length=s,r.directionalShadow.length=c,r.directionalShadowMap.length=c,r.pointShadow.length=l,r.pointShadowMap.length=l,r.spotShadow.length=u,r.spotShadowMap.length=u,r.directionalShadowMatrix.length=c,r.pointShadowMatrix.length=l,r.spotLightMatrix.length=u+d-f,r.spotLightMap.length=d,r.numSpotLightShadowsWithMaps=f,r.numLightProbes=0,p.directionalLength=i,p.pointLength=a,p.spotLength=o,p.rectAreaLength=0,p.hemiLength=s,p.numDirectionalShadows=c,p.numPointShadows=l,p.numSpotShadows=u,p.numSpotMaps=d,p.numLightProbes=0,r.version=ac++)},setupView:function(e,t){let n=0,a=0,o=0,s=0,c=t.matrixWorldInverse;for(let t=0,l=e.length;t<l;t++){let l=e[t];if(l.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(l.matrixWorld),i.setFromMatrixPosition(l.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(c),n++}else if(l.isSpotLight){let e=r.spot[o];e.position.setFromMatrixPosition(l.matrixWorld),e.position.applyMatrix4(c),e.direction.setFromMatrixPosition(l.matrixWorld),i.setFromMatrixPosition(l.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(c),o++}else if(l.isPointLight){let e=r.point[a];e.position.setFromMatrixPosition(l.matrixWorld),e.position.applyMatrix4(c),a++}else if(l.isHemisphereLight){let e=r.hemi[s];e.direction.setFromMatrixPosition(l.matrixWorld),e.direction.transformDirection(c),s++}}},state:r}}function cc(e){let t=new sc(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function lc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cc(e),t.set(n,[a])):r>=i.length?(a=new cc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var uc=class extends v{static get type(){return`MeshDistanceMaterial`}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dc(e,t,n){let r=new _t,i=new s,a=new s,o=new it,c=new ge({depthPacking:j}),l=new uc,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new y({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new s},radius:{value:4}},vertexShader:``,fragmentShader:``}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new T;h.setAttribute(`position`,new D(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new z(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==3&&this.type===3,m=v===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0||u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let h=u.getFrameExtents();if(i.multiply(h),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,u.mapSize.y=a.y)),u.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:E,magFilter:E};u.map!==null&&u.map.dispose(),u.map=new me(i.x,i.y,e),u.map.texture.name=l.name+`.shadowMap`,u.camera.updateProjectionMatrix()}e.setRenderTarget(u.map),e.clear();let g=u.getViewportCount();for(let e=0;e<g;e++){let t=u.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),u.updateMatrices(l,e),r=u.getFrustum(),S(n,s,u.camera,l,this.type)}u.isPointLightShadow!==!0&&this.type===3&&b(u,s),u.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,u)};function b(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new me(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}return a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight,a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var fc={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function pc(e,t){let n=new function(){let t=!1,n=new it,r=null,i=new it(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fc[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o={},s=new WeakMap,c=[],l=null,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=new B(0,0,0),y=0,b=!1,x=null,S=null,C=null,w=null,T=null,E=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,k=e.getParameter(e.VERSION);k.indexOf(`WebGL`)===-1?k.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=O>=1);let A=null,j={},M=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new it().fromArray(M),ne=new it().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),R(!1),ae(1),P(e.CULL_FACE),ie(0);function P(t){a[t]!==!0&&(e.enable(t),a[t]=!0)}function F(t){a[t]!==!1&&(e.disable(t),a[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,x){if(t===0)u===!0&&(F(e.BLEND),u=!1);else if(u===!1&&(P(e.BLEND),u=!0),t!==5){if(t!==d||x!==b){if((f!==100||h!==100)&&(e.blendEquation(e.FUNC_ADD),f=100,h=100),x)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR)}p=null,m=null,g=null,_=null,v.set(0,0,0),y=0,d=t,b=x}}else a||=n,o||=r,s||=i,(n!==f||a!==h)&&(e.blendEquationSeparate(I[n],I[a]),f=n,h=a),(r!==p||i!==m||o!==g||s!==_)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),p=r,m=i,g=o,_=s),(c.equals(v)===!1||l!==y)&&(e.blendColor(c.r,c.g,c.b,l),v.copy(c),y=l),d=t,b=!1}function R(t){x!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),x=t)}function ae(t){t===0?F(e.CULL_FACE):(P(e.CULL_FACE),t!==S&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),S=t}function oe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(w!==n||T!==r)&&(e.polygonOffset(n,r),w=n,T=r)):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:F,bindFramebuffer:function(t,n){return o[t]!==n&&(e.bindFramebuffer(t,n),o[t]=n,t===e.DRAW_FRAMEBUFFER&&(o[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(o[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=c,i=!1;if(t){(r=s.get(n))===void 0&&(r=[],s.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return l!==t&&(e.useProgram(t),l=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),R(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:ae,setLineWidth:function(t){t!==C&&(D&&e.lineWidth(t),C=t)},setPolygonOffset:oe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+E-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+E-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch{}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch{}},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch{}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch{}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch{}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),a={},A=null,j={},o={},s=new WeakMap,c=[],l=null,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=new B(0,0,0),y=0,b=!1,x=null,S=null,C=null,w=null,T=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function mc(e,t,n,r,o,l,u){let d=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,f=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),p=new s,h,g=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):i(`canvas`)}function y(e,t,n){let r=1,i=z(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=v(n,a));let o=t?v(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),o}return`data`in e,e}return e}function b(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return e.TEXTURE_2D}function w(n,r,i,o,s=!1){if(n!==null&&e[n]!==void 0)return e[n];let c=r;if(r===e.RED&&(i===e.FLOAT&&(c=e.R32F),i===e.HALF_FLOAT&&(c=e.R16F),i===e.UNSIGNED_BYTE&&(c=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.R8UI),i===e.UNSIGNED_SHORT&&(c=e.R16UI),i===e.UNSIGNED_INT&&(c=e.R32UI),i===e.BYTE&&(c=e.R8I),i===e.SHORT&&(c=e.R16I),i===e.INT&&(c=e.R32I)),r===e.RG&&(i===e.FLOAT&&(c=e.RG32F),i===e.HALF_FLOAT&&(c=e.RG16F),i===e.UNSIGNED_BYTE&&(c=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.RG8UI),i===e.UNSIGNED_SHORT&&(c=e.RG16UI),i===e.UNSIGNED_INT&&(c=e.RG32UI),i===e.BYTE&&(c=e.RG8I),i===e.SHORT&&(c=e.RG16I),i===e.INT&&(c=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.RGB8UI),i===e.UNSIGNED_SHORT&&(c=e.RGB16UI),i===e.UNSIGNED_INT&&(c=e.RGB32UI),i===e.BYTE&&(c=e.RGB8I),i===e.SHORT&&(c=e.RGB16I),i===e.INT&&(c=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),i===e.UNSIGNED_INT&&(c=e.RGBA32UI),i===e.BYTE&&(c=e.RGBA8I),i===e.SHORT&&(c=e.RGBA16I),i===e.INT&&(c=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.RGBA){let t=s?ce:a.getTransfer(o);i===e.FLOAT&&(c=e.RGBA32F),i===e.HALF_FLOAT&&(c=e.RGBA16F),i===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),c}function T(e,t){return b(e)===!0?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:1}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&A(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}(t)}function O(t){let n=t.target;n.removeEventListener(`dispose`,O),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer);let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),u.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function A(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],u.memory.textures--}let j=0,M={[m]:e.REPEAT,[c]:e.CLAMP_TO_EDGE,[de]:e.MIRRORED_REPEAT},ee={[E]:e.NEAREST,[ae]:e.NEAREST_MIPMAP_NEAREST,[k]:e.NEAREST_MIPMAP_LINEAR,[oe]:e.LINEAR,[x]:e.LINEAR_MIPMAP_NEAREST,[te]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter),e.texParameteri(n,e.TEXTURE_WRAP_S,M[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,M[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,M[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,o.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function N(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&A(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function P(t,i,s){let c=e.TEXTURE_2D,u=N(t,i),d=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(d);if(d.version!==f.__version||u===!0){n.activeTexture(e.TEXTURE0+s);let t=a.getPrimaries(a.workingColorSpace),r=i.colorSpace===``?null:a.getPrimaries(i.colorSpace),p=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);let m=y(i.image,!1,o.maxTextureSize);m=ue(i,m);let h=l.convert(i.format,i.colorSpace),g=l.convert(i.type),_=w(i.internalFormat,h,g,i.colorSpace,!1);re(c,i);let v,x=i.mipmaps,C=f.__version===void 0||u===!0,E=d.dataReady,D=T(i,m);if(i.isDataTexture){if(x.length>0){C&&n.texStorage2D(e.TEXTURE_2D,D,_,x[0].width,x[0].height);for(let t=0,r=x.length;t<r;t++)v=x[t],E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,h,g,v.data);i.generateMipmaps=!1}else C&&n.texStorage2D(e.TEXTURE_2D,D,_,m.width,m.height),E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m.width,m.height,h,g,m.data)}else if(x.length>0){if(C){let t=z(x[0]);n.texStorage2D(e.TEXTURE_2D,D,_,t.width,t.height)}for(let t=0,r=x.length;t<r;t++)v=x[t],E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h,g,v);i.generateMipmaps=!1}else{if(C){let t=z(m);n.texStorage2D(e.TEXTURE_2D,D,_,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,h,g,m)}b(i)&&S(c),f.__version=d.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function F(t,i,a,o,s,c){let u=l.convert(a.format,a.colorSpace),f=l.convert(a.type),p=w(a.internalFormat,u,f,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,u,f,null):n.texImage2D(s,c,p,t,r,0,u,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),le(i)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,se(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){n.depthTexture;let i=n.stencilBuffer?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,a=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,o=se(n);le(n)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,o,i,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,o,i,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,i,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,a,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=l.convert(a.format,a.colorSpace),s=l.convert(a.type),c=w(a.internalFormat,o,s,a.colorSpace),u=se(n);r&&le(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,n.width,n.height):le(n)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,u,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function L(t){let i=r.get(t);if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){let r=i.__webglFramebuffer;throw n.bindFramebuffer(e.FRAMEBUFFER,r),t.depthTexture,Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`)}if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),I(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ie=[],R=[];function se(e){return Math.min(o.maxSamples,e.samples)}function le(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ue(e,t){let n=e.colorSpace;return e.format,e.type,n!==`srgb-linear`&&n!==``&&a.getTransfer(n),t}function z(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(p.width=e.naturalWidth||e.width,p.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(p.width=e.displayWidth,p.height=e.displayHeight):(p.width=e.width,p.height=e.height),p}this.allocateTextureUnit=function(){let e=j;return o.maxTextures,j+=1,e},this.resetTextureUnits=function(){j=0},this.setTexture2D=function(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e!==null&&e.complete!==!1){P(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)},this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?P(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?P(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,i,s){if(i.image.length!==6)return;let c=N(t,i),u=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=a.getPrimaries(a.workingColorSpace),r=i.colorSpace===``?null:a.getPrimaries(i.colorSpace),f=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=i.image[0].isCompressedTexture,m=i.image[0]&&i.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=y(i.image[e],!0,o.maxCubemapSize):h[e]=m?i.image[e].image:i.image[e],h[e]=ue(i,h[e]);let g=h[0],_=l.convert(i.format,i.colorSpace),v=l.convert(i.type),x=w(i.internalFormat,_,v,i.colorSpace),C=d.__version===void 0||c===!0,E=u.dataReady,D=T(i,g),O;if(re(e.TEXTURE_CUBE_MAP,i),p){C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,g.width,g.height);for(let t=0;t<6;t++){O=h[t].mipmaps;for(let r=0;r<O.length;r++){let a=O[r];i.format===1023?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):_!==null&&E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data)}}}else{if(O=i.mipmaps,C){O.length>0&&D++;let t=z(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,t.width,t.height)}for(let t=0;t<6;t++)if(m){E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data)}}else{E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]);for(let r=0;r<O.length;r++){let i=O[r];E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t])}}}b(i)&&S(e.TEXTURE_CUBE_MAP),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(s,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&L(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,O);let s=t.textures,c=s.length>1;if(c||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,u.memory.textures++),i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),u.memory.textures++)}if(t.samples>0&&le(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=l.convert(r.format,r.colorSpace),o=l.convert(r.type),c=w(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),I(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}if(c){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o);n.bindTexture(e.TEXTURE_2D,c.__webglTexture),re(e.TEXTURE_2D,o),F(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,0),b(o)&&S(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if(n.bindTexture(r,o.__webglTexture),re(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)&&S(r),n.unbindTexture()}t.depthBuffer&&L(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(le(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),f===!0&&(ie.length=0,R.length=0,ie.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ie.push(c),R.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,R)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ie))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&f){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=F,this.useMultisampledRTT=le}function hc(e,t){return{convert:function(n,r=``){let i,o=a.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return o===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return o===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var gc=()=>{},_c=class{constructor(){Object.assign(this,{enabled:!1,isPresenting:!1,cameraAutoUpdate:!1,addEventListener:gc,removeEventListener:gc,setAnimationLoop:gc,dispose:gc,hasDepthSensing:()=>!1,getEnvironmentBlendMode:()=>void 0})}},el=new fe,tl=new h;function nl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,el.copy(o),el.x*=-1,el.y*=-1,el.z*=-1,e.envMapRotation.value.setFromMatrix4(tl.makeRotationFromEuler(el)),e.flipEnvMap.value=1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,C(e)),n.isFog&&(t.fogNear.value=n.near,t.fogFar.value=n.far)},refreshMaterialUniforms:function(e,t,i,a,o){t.isMeshBasicMaterial||t.isMeshLambertMaterial?r(e,t):t.isMeshPhongMaterial?(r(e,t),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,t)):t.isMeshStandardMaterial?(r(e,t),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,t)):t.isMeshDepthMaterial?r(e,t):t.isLineBasicMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,t):t.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,t,i,a):t.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,t):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}var rl=function(){return{bind:()=>{},update:()=>{},dispose:()=>{}}},il=class{constructor(e={}){let{canvas:t=re(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=o;let v=new Uint32Array(4),y=new Int32Array(4),x=null,S=null,C=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=le,this.toneMapping=0,this.toneMappingExposure=1;let T=this,E=!1,D=0,O=0,k=null,A=-1,j=null,M=new it,ee=new it,N=null,P=new B(0),F=0,I=t.width,L=t.height,R=1,ae=new it(0,0,I,L),oe=new it(0,0,I,L),se=!1,ce=new _t,z=!1,de=!1,fe=new h,pe=new h,he=new g,ge=new it,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return k===null?R:1}let V=n;function nt(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r170`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,cr,!1),V===null){let t=`webgl2`;if((V=nt(t,e))===null)throw nt(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw e}let rt,at,H,ot,U,W,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,en,tn,nn,rn,an,on,G,ln;function un(){rt=new nr(V),rt.init(),on=new hc(V,rt),at=new hn(V,rt,e,on),H=new pc(V,rt),at.reverseDepthBuffer&&m&&H.buffers.depth.setReversed(!0),ot=new ar(V),U=new _s,W=new mc(V,rt,H,U,at,on,ot),st=new er(T),ct=new tr(T),lt=new cn(V),G=new pn(V,lt),ut=new rr(V,lt,ot,G),dt=new sr(V,ut,lt,ot),nn=new or(V,at,W),gt=new _n(U),ft=new gs(T,st,ct,rt,at,G,gt),pt=new nl(T,U),mt=new rc,ht=new lc(rt),tn=new fn(T,st,ct,H,dt,_,c),en=new dc(T,dt,at),ln=new rl(V,ot,at,H),rn=new mn(V,rt,ot),an=new ir(V,rt,ot),ot.programs=ft.programs,T.capabilities=at,T.extensions=rt,T.properties=U,T.renderLists=mt,T.shadowMap=en,T.state=H,T.info=ot}un();let K=new _c(T,V);function dn(e){e.preventDefault(),E=!0}function gn(){E=!1;let e=ot.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;un(),ot.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function cr(e){}function lr(e){let t=e.target;t.removeEventListener(`dispose`,lr),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial&&ft.releaseShaderCache(e))})(e),U.remove(e)}(t)}function ur(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ei(e,t,n),e.side=0,e.needsUpdate=!0,ei(e,t,n),e.side=2):ei(e,t,n)}this.xr=K,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&(R=e,this.setSize(I,L,!1))},this.setSize=function(e,n,r=!0){K.isPresenting||(I=e,L=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),H.viewport(M.copy(ae).multiplyScalar(R).round())},this.setScissorTest=function(e){H.setScissorTest(se=e)},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor.apply(tn,arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha.apply(tn,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(k!==null){let t=k.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=k.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferuiv(V.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,V.clearBufferiv(V.COLOR,0,y))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,cr,!1),mt.dispose(),ht.dispose(),U.dispose(),st.dispose(),ct.dispose(),dt.dispose(),G.dispose(),ln.dispose(),ft.dispose(),K.dispose(),K.removeEventListener(`sessionstart`,fr),K.removeEventListener(`sessionend`,pr),mr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=_e),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ie,c=(r.isMeshStandardMaterial?ct:st).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=S.state.lights;if(z===!0&&(de===!0||e!==j)){let t=e===j&&r.id===A;gt.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?v.batching===!0||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gt.numPlanes||v.numIntersection!==gt.numIntersection)?b=!0:v.vertexAlphas===l&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h?v.morphTargetsCount!==_&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=ei(r,t,i));let C=!1,w=!1,E=!1,D=x.getUniforms(),O=v.uniforms;if(H.useProgram(x.program)&&(E=w=C=!0),r.id!==A&&(A=r.id,w=!0),C||j!==e){H.buffers.depth.getReversed()?(fe.copy(e.projectionMatrix),ne(fe),u(fe),D.setValue(V,`projectionMatrix`,fe)):D.setValue(V,`projectionMatrix`,e.projectionMatrix),D.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(V,he.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&D.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),j!==e&&(j=e,E=w=!0)}if(i.isSkinnedMesh){D.setOptional(V,i,`bindMatrix`),D.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(V,`boneTexture`,e.boneTexture,W))}let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&nn.update(i,n,x),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(V,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(O.envMap.value=c,O.flipEnvMap.value=1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),w&&(D.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,E),a&&r.fog===!0&&pt.refreshFogUniforms(O,a),pt.refreshMaterialUniforms(O,r,R,L,S.state.transmissionRenderTarget[e.id]),po.upload(V,ti(v),O,W)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(po.upload(V,ti(v),O,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(V,`center`,i.center),D.setValue(V,`modelViewMatrix`,i.modelViewMatrix),D.setValue(V,`normalMatrix`,i.normalMatrix),D.setValue(V,`modelMatrix`,i.matrixWorld),r.isShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,x),ln.bind(n,x)}}return x}(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let d=n.drawRange,f=n.attributes.position,p=d.start*l,m=(d.start+d.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let h=m-p;if(h<0||h===1/0)return;G.setup(i,r,s,n,c);let g,_=rn;if(c!==null&&(g=lt.get(c),(_=an).setIndex(g)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*tt()),_.setMode(V.LINES)):_.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*tt()),i.isLineSegments?_.setMode(V.LINES):_.setMode(V.LINE_STRIP)}else i.isPoints?_.setMode(V.POINTS):i.isSprite&&_.setMode(V.TRIANGLES);if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),S=ht.get(n),S.init(t),w.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ur(a,n,e),r.add(a)}else ur(t,n,e),r.add(t)}}),w.pop(),S=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){U.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dr=null;function fr(){mr.stop()}function pr(){mr.start()}let mr=new sn;function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ce.intersectsSprite(e)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let t=dt.update(e),i=e.material;i.visible&&x.push(e,t,i,n,ge.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ce.intersectsObject(e))){let t=dt.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ge.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&x.push(e,t,s,n,ge.z,o)}}else i.visible&&x.push(e,t,i,n,ge.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function gr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&_r(o,t,n,s,c,l)}}function _r(e,t,n,r,i,a){e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ei(e,t,n){t.isScene!==!0&&(t=_e);let r=U.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ct:st).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lr),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return q(e,s),u}else s.uniforms=ft.getUniforms(e),e.onBeforeCompile(s,T),u=ft.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return e.isShaderMaterial&&e.clipping!==!0||(d.clippingPlanes=gt.uniform),q(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function ti(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=po.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function q(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}mr.setAnimationLoop(function(e){dr&&dr(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){dr=e,K.setAnimationLoop(e),e===null?mr.stop():mr.start()},K.addEventListener(`sessionstart`,fr),K.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0||E===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(t),t=K.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,k),S=ht.get(e,w.length),S.init(t),w.push(S),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(pe),de=this.localClippingEnabled,z=gt.init(this.clippingPlanes,de),x=mt.get(e,C.length),x.init(),C.push(x),K.enabled===!0&&K.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,T.sortObjects)}hr(e,t,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(null,null),(et=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1)&&tn.addToRenderList(x,e),this.info.render.frame++,z===!0&&gt.beginShadows();let n=S.state.shadowsArray;en.render(n,e,t),z===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=x.opaque,o=x.transmissive;S.setupLights(),o.length>0&&function(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[r.id]===void 0&&(S.state.transmissionRenderTarget[r.id]=new me(1,1,{generateMipmaps:!0,type:rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`)?ue:b,minFilter:te,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:a.workingColorSpace}));let o=S.state.transmissionRenderTarget[r.id],s=r.viewport||M;o.setSize(s.z,s.w);let c=T.getRenderTarget();T.setRenderTarget(o),T.getClearColor(P),(F=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),et&&tn.render(n);let l=T.toneMapping;T.toneMapping=0;let u=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),z===!0&&gt.setGlobalState(T.clippingPlanes,r),gr(e,n,r),W.updateMultisampleRenderTarget(o),W.updateRenderTargetMipmap(o),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,_r(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(o),W.updateRenderTargetMipmap(o))}T.setRenderTarget(c),T.setClearColor(P,F),u!==void 0&&(r.viewport=u),T.toneMapping=l}(r,o,e,t),et&&tn.render(e),function(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;S.setupLightsView(n),z===!0&&gt.setGlobalState(T.clippingPlanes,n),i.length>0&&gr(i,t,n),a.length>0&&gr(a,t,n),o.length>0&&gr(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}(x,e,t),k!==null&&(W.updateMultisampleRenderTarget(k),W.updateRenderTargetMipmap(k)),e.isScene===!0&&e.onAfterRender(T,e,t),G.resetDefaultState(),A=-1,j=null,w.pop(),w.length>0?(S=w[w.length-1],z===!0&&gt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,C.pop(),x=C.length>0?C[C.length-1]:null},this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTarget=function(e,t=0,n=0){k=e,D=t,O=n;let r=!0,i=null;if(e){let t=U.get(e);if(t.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(V.FRAMEBUFFER,null),r=!1;else if(t.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(t.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let n=e.depthTexture;if(t.__boundDepthTexture!==n){if(n!==null&&U.has(n)&&(e.width!==n.image.width||e.height!==n.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}e.texture;let a=U.get(e).__webglFramebuffer;i=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(a)?a[n]:a,M.copy(e.viewport),ee.copy(e.scissor),N=e.scissorTest}else M.copy(ae).multiplyScalar(R).floor(),ee.copy(oe).multiplyScalar(R).floor(),N=se;H.bindFramebuffer(V.FRAMEBUFFER,i)&&r&&H.drawBuffers(e,i),H.viewport(M),H.scissor(ee),H.setScissorTest(N),A=-1},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0){e.isTexture!==!0&&(d(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],i=arguments[3]||0,n=null);let a,o,s,c,l,u,f,p,m,h=e.image;n===null?(a=h.width,o=h.height,s=h.depth||1,u=l=c=0):(a=n.max.x-n.min.x,o=n.max.y-n.min.y,s=n.isBox3?n.max.z-n.min.z:1,c=n.min.x,l=n.min.y,u=n.isBox3?n.min.z:0),r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;W.setTexture2D(t,0),v=V.TEXTURE_2D,V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(V.UNPACK_ROW_LENGTH),b=V.getParameter(V.UNPACK_IMAGE_HEIGHT),x=V.getParameter(V.UNPACK_SKIP_PIXELS),S=V.getParameter(V.UNPACK_SKIP_ROWS),C=V.getParameter(V.UNPACK_SKIP_IMAGES);if(V.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,c),V.pixelStorei(V.UNPACK_SKIP_ROWS,l),V.pixelStorei(V.UNPACK_SKIP_IMAGES,u),e.isRenderTargetTexture){let n=U.get(e),r=U.get(t),u=U.get(n.__renderTarget),d=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,u.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let e=0;e<s;e++)V.copyTexSubImage2D(v,i,f,p,m+e,c,l,a,o);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,i,f,p,a,o,g,_,h.data):V.texSubImage2D(V.TEXTURE_2D,i,f,p,a,o,g,_,h);V.pixelStorei(V.UNPACK_ROW_LENGTH,y),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(V.UNPACK_SKIP_PIXELS,x),V.pixelStorei(V.UNPACK_SKIP_ROWS,S),V.pixelStorei(V.UNPACK_SKIP_IMAGES,C),i===0&&t.generateMipmaps&&V.generateMipmap(v),H.unbindTexture()},this.initTexture=function(e){W.setTexture2D(e,0),H.unbindTexture()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return O}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=a._getDrawingBufferColorSpace(e),t.unpackColorSpace=a._getUnpackColorSpace()}},al=class extends v{static get type(){return`MeshStandardMaterial`}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.color=new B(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ol=[{title:`Knight Rider`,style:`knight_rider`,load:async()=>{let[{createFilm:e,TOTAL_BEATS:t},{createSynth:n},{createNarrator:r}]=await Promise.all([p(()=>import(`./film-B6zI0h3y.js`),[],import.meta.url),p(()=>import(`./synth-C5fb_by2.js`),[],import.meta.url),p(()=>import(`./voice-fNwHvlFX.js`),[],import.meta.url)]);return{bpm:118,total_beats:t,createFilm:e,createSynth:n,createNarrator:r}}},{title:`Airwolf`,style:`airwolf`,load:async()=>{let[{createAirwolfFilm:e,AIRWOLF_BPM:t,AIRWOLF_TOTAL_BEATS:n},{createAirwolfSynth:r}]=await Promise.all([p(()=>import(`./film-9hR7RCGh.js`),[],import.meta.url),p(()=>import(`./synth-DdfAl7JV.js`),[],import.meta.url)]);return{bpm:t,total_beats:n,createFilm:e,createSynth:r}}},{title:`Rescue Rangers`,style:`rescue_rangers`,load:async()=>{let[{createRescueRangersFilm:e,RESCUE_RANGERS_BPM:t,RESCUE_RANGERS_TOTAL_BEATS:n},{createRescueRangersSynth:r},{createNarrator:i}]=await Promise.all([p(()=>import(`./film-C_jIo0NU.js`),[],import.meta.url),p(()=>import(`./synth-Casrok-_.js`),[],import.meta.url),p(()=>import(`./voice-fNwHvlFX.js`),[],import.meta.url)]);return{bpm:t,total_beats:n,createFilm:e,createSynth:r,createNarrator:()=>i(`rescue_rangers`)}}}],sl=e=>{let t=null;return()=>t??=e().catch(e=>{throw t=null,e})},cl=ol.map((e,t)=>({...e,load:sl(e.load),id:String(t+1).padStart(2,`0`),digit:String(t+1),button:`channel_${t+1}`,name:e.title.toUpperCase()})),ll=.12,ul=()=>{let e={time:0,is_playing:!1};return{state:e,tick:t=>(e.is_playing&&(e.time+=t),e.time),follow:t=>{let n=t-e.time;return e.time+=Math.abs(n)>ll?n:n*.12,e.time},toggle:()=>{e.is_playing=!e.is_playing},seek:t=>{e.time=t}}},dl=11,fl={value:0},pl=e=>{fl.value=e*dl%9700},ml=`
  uniform float snow_tick;

  const vec3 SNOW_DARK = vec3(0.028, 0.034, 0.044);

  float snowHash(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float snowGrain(vec2 at, float tick) {
    vec2 cell = floor(at * vec2(300.0, 225.0));
    float fine = snowHash(vec3(cell, tick));
    float streak = snowHash(vec3(floor((cell.x + snowHash(vec3(cell.y, tick, 7.0)) * 9.0) / 5.0), cell.y, tick + 40.0));
    float level = fine * 0.45 + streak * 0.55;

    return level * level * level;
  }

  vec3 snowPicture(vec2 at) {
    float tick = floor(snow_tick);
    float snow = mix(snowGrain(at, mod(tick, 97.0)), snowGrain(at, mod(tick + 1.0, 97.0)), fract(snow_tick));
    float band = 0.82 + 0.18 * sin(at.y * 5.0 + snow_tick * 0.16);

    return SNOW_DARK + vec3(0.42, 0.47, 0.54) * snow * band;
  }
`,hl=.95,gl=1.25,_l=.75,eu=[.34,.6],tu=[.2,.55],nu=[3.6,7.4],ru=[.005,.02],iu=4.2,au=1.5,ou=([e,t])=>e+Math.random()*(t-e),su=()=>Math.random()<.5?-1:1,cu=e=>{let t=new y({depthTest:!1,depthWrite:!1,uniforms:{snow_tick:fl,uPicture:{value:e},uTime:{value:0},uIsOn:{value:1},uTape:{value:_l},uClock:{value:0},uRewind:{value:0},uJump:{value:1},uLeap:{value:new g}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
varying vec2 vUv;
uniform sampler2D uPicture;
uniform float uTime;
uniform float uIsOn;
uniform float uTape;
uniform float uClock;
uniform float uRewind;
uniform float uJump;
uniform vec3 uLeap;
${ml}
const vec3 PALE = vec3(0.83, 0.925, 1.0);
const float THIN = 0.006;
float share(float from, float to) {
return clamp((uTime - from) / (to - from), 0.0, 1.0);
}
float leap(float jump, float height, float swing) {
return height * pow(1.0 - jump, 3.0) * cos(jump * swing);
}
float hash(vec2 p) {
vec3 q = fract(vec3(p.xyx) * 0.1031);
q += dot(q, q.yzx + 33.33);
return fract((q.x + q.y) * q.z);
}
float seen(vec2 at, float tall, float wide, float roll, int channel) {
vec2 place = vec2(at.x / max(wide, 0.001), at.y / max(tall, 0.001));
if (wide < 0.01 || abs(place.x) > 0.5 || abs(place.y) > 0.5) return 0.0;
float row = fract(place.y + 0.5 + roll);
float gap = 0.07 * smoothstep(0.0, 0.04, abs(roll));
float shown = smoothstep(gap - 0.01, gap + 0.01, row + step(gap, 0.0001));
return texture2D(uPicture, vec2(place.x + 0.5, row))[channel] * shown;
}
void main() {
vec2 at = vUv - 0.5;
float tall;
float wide;
float ember;
float roll = 0.0;
float shift = 0.0;
float tape = max(clamp(1.0 - uTape / ${_l.toFixed(2)}, 0.0, 1.0), uRewind * 0.5);
float beat = floor(uClock * 30.0);
float bars = uRewind * smoothstep(0.76, 0.9, fract(vUv.y * 2.5 + uClock * 2.3));
float band = step(0.62, hash(vec2(floor(vUv.y * 14.0), beat)));
float tear = (hash(vec2(floor(vUv.y * 120.0), beat + 9.0)) - 0.5) * (0.025 + band * 0.14);
float bend = exp(-abs(vUv.y - fract(0.15 + uClock * 1.9)) * 16.0) * 0.12;
if (uIsOn < 0.5) {
float squeeze = share(0.0, 0.34);
float narrow = share(0.34, 0.56);
tall = max(THIN, 1.0 - squeeze * squeeze * squeeze);
wide = 1.0 - narrow * narrow;
ember = narrow * pow(1.0 - share(0.56, 0.92), 1.6);
} else {
float spread = 1.0 - pow(1.0 - share(0.08, 0.26), 3.0);
float open = share(0.24, 0.52);
float jump = share(0.42, 0.95);
tall = max(THIN, 1.0 - pow(1.0 - open, 2.5));
wide = spread;
ember = share(0.0, 0.08) * (1.0 - spread);
roll = leap(jump, 0.42, 5.2);
shift = 0.012 * (1.0 - share(0.5, 1.2));
}
at.x += (tear + bend) * tape * tape + tear * bars;
roll += 0.55 * pow(clamp(1.0 - uTape / 0.4, 0.0, 1.0), 3.0);
roll += leap(uJump, uLeap.x, uLeap.y);
shift += 0.022 * tape + uLeap.z * (1.0 - uJump);
float heat = 1.0 - tall;
float fringe = heat * 0.07 + step(0.001, heat) * 0.015;
float spill = shift + heat * 0.01;
float lit = step(0.004, wide);
vec3 color = vec3(
seen(at - vec2(spill, 0.0), tall * (1.0 + fringe), wide, roll, 0),
seen(at, tall, wide, roll, 1),
seen(at + vec2(spill, 0.0), tall * (1.0 - fringe), wide, roll, 2)
);
float inside = smoothstep(tall * 0.5 + 0.002, tall * 0.5 - 0.002, abs(at.y)) * smoothstep(wide * 0.5 + 0.004, wide * 0.5 - 0.004, abs(at.x)) * lit;
float halo = exp(-max(abs(at.y) - tall * 0.5, 0.0) * 26.0) * smoothstep(wide * 0.5 + 0.09, wide * 0.5 - 0.02, abs(at.x)) * lit;
float dot_far = length(at * vec2(1.3333, 1.0));
color = mix(color * (1.0 + heat * 0.8), PALE, inside * heat * heat * 0.92);
float reveal = smoothstep(0.03, 0.42, uTape);
vec3 snow = snowPicture(vUv);
color = mix(color, snow, max(1.0 - reveal, bars * 0.9));
color += (snow - SNOW_DARK) * tape * (0.35 + band * 0.45) * reveal * (1.0 - bars);
color += PALE * halo * heat * heat * 0.34;
color += PALE * ember * (exp(-dot_far * dot_far * 5200.0) * 1.3 + exp(-dot_far * 16.0) * 0.32);
gl_FragColor = vec4(min(color, 1.0) * (1.0 - (1.0 - uIsOn) * share(0.88, 0.94)), 1.0);
}
`}),n=new _e,r=new z(new tt(2,2),t),{uTime:i,uIsOn:a,uTape:o,uClock:s,uRewind:c,uJump:l,uLeap:u}=t.uniforms,d=matchMedia(`(prefers-reduced-motion: reduce)`).matches;i.value=gl,r.frustumCulled=!1,n.add(r);let f=e=>{a.value=+!!e,i.value=d?gl:0},p=()=>{o.value=d?_l:0,s.value=0},m=e=>{c.value=e&&!d?1:0},h=1,_=()=>{d||i.value<gl||(h=ou(eu),u.value.set(ou(tu)*su(),ou(nu),ou(ru)*su()),l.value=0)},v=e=>{s.value+=e,o.value=Math.min(_l,o.value+e),l.value=Math.min(1,l.value+e/h),i.value=Math.min(gl,i.value+e*(a.value?au:iu))},b=()=>a.value===1&&i.value>=gl&&o.value>=_l&&c.value===0&&l.value===1,x=()=>a.value?!b():!S(),S=()=>a.value===0&&i.value>=hl;return{scene:n,setPower:f,startTape:p,setRewind:m,jump:_,step:v,isWhole:b,isDark:S,isMoving:x}},J=1200,Y=900,lu=`"Barlow Condensed", "Arial Narrow", sans-serif`,uu=`"Big Shoulders Display", "Barlow Condensed", "Arial Narrow", sans-serif`,du=`"VT323", "Courier New", monospace`,fu=`#7deb91`,pu=84,mu=16,hu=300,gu=1.15,_u=1.5,ed=2.2,td=[[256,192,.34,b,1],[64,48,.45,b,1],[64,48,.7,ue,2.2]],nd=7,rd=212,id=20,ad=110,od=60,sd=320,cd=15,ld=(e,t,n=1)=>{let r=document.createElement(`canvas`),i=r.getContext(`2d`);r.width=Math.round(e*n),r.height=Math.round(t*n);let a=new st(r),o=new A({map:a,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,premultipliedAlpha:!0}),s=new z(new tt(e,t),o);return a.colorSpace=le,a.premultiplyAlpha=!0,{mesh:s,material:o,paint:r=>{i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,e,t),r(i),a.needsUpdate=!0},place:(n,r,i)=>{s.position.set(n+e/2-J/2,Y/2-r-t/2,0),s.renderOrder=i},width:e,height:t}},ud=(e,t,n)=>{let r=t.split(` `);if(Math.ceil(e.measureText(t).width/n)<=1)return[t];let i=t=>{let n=[``];for(let i of r){let r=n.at(-1)?`${n.at(-1)} ${i}`:i;e.measureText(r).width>t&&n.at(-1)?n.push(i):n[n.length-1]=r}return n},a=i(n).length,o=e.measureText(t).width/a;for(;o<n&&i(o).length>a;)o+=12;return i(Math.min(o,n))},dd={knight_rider:70,airwolf:115,rescue_rangers:242},fd=e=>{let t=new me(J,Y,{samples:4,internalFormat:`RGBA8`,resolveDepthBuffer:!1,colorSpace:le,generateMipmaps:!1}),n=new me(J,Y,{internalFormat:`RGBA8`,colorSpace:le,generateMipmaps:!1,depthBuffer:!1}),r=cu(t.texture),i={value:t.texture},a=td.map(([e,t,,n])=>new me(e,t,{type:n,depthBuffer:!1})),o=new _e,c=new nn(-600,J/2,Y/2,-450,-1,1);t.isXRRenderTarget=n.isXRRenderTarget=!0;let l=ld(J,Y),u=ld(J,330),d=ld(1e3,250,1.3),f=ld(1160,250,1.3),p=ld(J,220),m=ld(J,560),h=ld(J,180),g=new z(new tt(1,1),new y({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{dot_size:nt,uAlpha:{value:0},uAt:{value:0},uWide:{value:1},uTint:{value:new B(1,.13,.07)},tails:{value:new s}},vertexShader:`varying vec2 spot; void main() { spot = (modelMatrix * vec4(position, 0.0)).xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
varying vec2 spot;
uniform float uAlpha;
uniform float uAt;
uniform float uWide;
uniform vec3 uTint;
uniform vec2 tails;
${H}
${rt}
void main() {
vec2 at = vec2(spot.x - uAt, spot.y);
vec2 box = vec2(${ad/2}.0, ${id/2}.0);
bool is_strip = abs(spot.x) < uWide * 0.5 && abs(spot.y) < box.y;
vec3 strip = mix(vec3(0.02, 0.02, 0.024), uTint, trail(at, box, tails, vec2(24.0)));
gl_FragColor = is_strip ? vec4(strip, uAlpha) : vec4(uTint * 0.95, dithered(trail(at, box, tails, vec2(${od}.0)) * 0.4, 0.0) * uAlpha);
}
`})),_=new z(new tt(J,Y),new y({depthTest:!1,depthWrite:!1,uniforms:{snow_tick:fl},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
varying vec2 vUv;
${ml}
void main() {
gl_FragColor = vec4(snowPicture(vUv), 1.0);
}
`})),v=(e=>{let t=new z(new tt(J,Y),new A({color:0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return t.renderOrder=e,t})(6);l.place(0,0,1),u.place(0,dd.knight_rider,3),g.renderOrder=2,d.place(70,560,4),f.place(20,632,5),_.renderOrder=7,p.place(0,0,8),m.place(0,hu,8),h.place(0,460,8),o.add(l.mesh,u.mesh,g,d.mesh,f.mesh,v,_,p.mesh,m.mesh,h.mesh);let b={id:`01`,name:`KNIGHT RIDER`,style:`knight_rider`},x=(e,t,n)=>{let r=e.createRadialGradient(J/2,Y/2,340,J/2,Y/2,720),[i,a]=[J/2,Y/2],o=1-(1-gt(t/.34))**3,s=t>=.34,c=s?`#ff684a`:`#5eeeff`,l=340-208*o,u=(t,n,r)=>{for(let[o,s]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[c,l]=[i+o*t,a+s*n];e.beginPath(),e.moveTo(c-o*r,l),e.lineTo(c,l),e.lineTo(c,l-s*r),e.stroke()}};r.addColorStop(0,`rgba(8, 28, 48, 0)`),r.addColorStop(1,`rgba(6, 20, 42, 0.65)`),e.fillStyle=r,e.fillRect(0,0,J,Y),e.strokeStyle=`rgba(72, 224, 255, 0.72)`,e.lineWidth=3,u(J/2-n,Y/2-n,70),e.beginPath();for(let r=0;r<13;r++){let o=a-180+(r*30+t*210)%390,s=r%3?14:30;for(let t of[-1,1])e.moveTo(i+t*(J/2-n-14),o),e.lineTo(i+t*(J/2-n-14-s),o)}e.stroke(),e.strokeStyle=c,e.lineWidth=4,u(l,l*.72,34),e.beginPath();for(let[t,n]of[[-1,0],[1,0],[0,-1],[0,1]])e.moveTo(i+t*10,a+n*10),e.lineTo(i+t*26,a+n*26);e.stroke(),e.font=`600 28px ${lu}`,e.textBaseline=`middle`,e.fillStyle=`#5eeeff`,e.textAlign=`left`,e.fillText(`AIRWOLF TACTICAL`,n+18,n+32),e.fillText(`RANGE ${Math.round(1900-t*980)} M`,n+18,Y-n-32),e.textAlign=`right`,e.fillText(t<.13?`ADF 1 AWAY`:`ADF 2 AWAY`,J-n-18,n+32),e.fillStyle=c,e.fillText(s?`TARGET LOCKED`:`SEEKING`,J-n-18,Y-n-32),s&&(e.textAlign=`center`,e.fillStyle=`#fff0dc`,e.fillText(`FUEL DEPOT`,i,a-l*.72-24))},S=(e,t=0)=>{l.paint(n=>{if(e===`airwolf`){x(n,t,44);return}let r=n.createRadialGradient(J/2,Y/2,360,J/2,Y/2,720);r.addColorStop(0,`rgba(7, 34, 20, 0)`),r.addColorStop(1,`rgba(7, 34, 20, 0.7)`),n.fillStyle=r,n.fillRect(0,0,J,Y),n.fillStyle=`rgba(0, 0, 0, 0.16)`;for(let e=0;e<Y;e+=6)n.fillRect(0,e,J,3);n.strokeStyle=`#080a0f`,n.lineWidth=88,n.strokeRect(0,0,J,Y),n.strokeStyle=`rgba(40, 224, 124, 0.5)`,n.lineWidth=3,n.strokeRect(44,44,1112,812),n.font=`600 26px ${lu}`,n.fillStyle=`#46ff9e`,n.textBaseline=`middle`,n.textAlign=`left`,n.fillText(`K.I.T.T. MONITOR`,50,25),n.textAlign=`right`,n.fillText(`CH-01`,1150,25)})},C=({name:e,style:t})=>{u.paint(n=>{if(t===`rescue_rangers`)return;if(t===`airwolf`){n.save();let t=J/2;n.translate(t,196),n.transform(1.16,0,-.22,1,0,0),n.font=`800 184px ${uu}`,n.letterSpacing=`16px`,n.textAlign=`center`,n.textBaseline=`alphabetic`;for(let t=14;t>=1;t--)n.fillStyle=t>9?`#05070e`:t>4?`#161d2e`:`#2d3b54`,n.fillText(e,t*.9,t*.95);n.lineJoin=`miter`,n.lineWidth=10,n.strokeStyle=`#080d18`,n.strokeText(e,0,0);let r=n.createLinearGradient(0,-150,0,6);r.addColorStop(0,`#dcecff`),r.addColorStop(.18,`#5fa4eb`),r.addColorStop(.42,`#19366a`),r.addColorStop(.5,`#ffffff`),r.addColorStop(.54,`#141824`),r.addColorStop(.7,`#4a5366`),r.addColorStop(.86,`#c8d4e6`),r.addColorStop(1,`#ffffff`),n.fillStyle=r,n.fillText(e,0,0),n.lineWidth=2.6,n.strokeStyle=`rgba(245, 250, 255, 0.92)`,n.strokeText(e,0,0),n.restore();let i=n.createLinearGradient(130,0,1070,0);i.addColorStop(0,`rgba(255, 45, 20, 0)`),i.addColorStop(.12,`#ff3b1f`),i.addColorStop(.5,`#ffae5c`),i.addColorStop(.88,`#ff3b1f`),i.addColorStop(1,`rgba(255, 45, 20, 0)`),n.save(),n.shadowColor=`rgba(255, 58, 24, 0.95)`,n.shadowBlur=16,n.fillStyle=i,n.fillRect(130,224,940,6),n.fillStyle=`rgba(255, 244, 224, 0.9)`,n.fillRect(210,225.5,780,2.5),n.restore();let a=(e,t,r)=>{n.save(),n.translate(e,t);let i=n.createRadialGradient(0,0,0,0,0,r*.7);i.addColorStop(0,`rgba(255, 255, 255, 0.95)`),i.addColorStop(.4,`rgba(180, 226, 255, 0.45)`),i.addColorStop(1,`rgba(180, 226, 255, 0)`),n.fillStyle=i,n.beginPath(),n.arc(0,0,r*.7,0,Math.PI*2),n.fill(),n.fillStyle=`#ffffff`;for(let e of[0,Math.PI/2,Math.PI/4,-Math.PI/4]){n.save(),n.rotate(e);let t=e%(Math.PI/2)==0?r:r*.45;n.beginPath(),n.moveTo(-t,0),n.lineTo(0,-2.5),n.lineTo(t,0),n.lineTo(0,2.5),n.closePath(),n.fill(),n.restore()}n.restore()};a(286,62,34),a(678,56,26);return}n.font=`800 ${rd}px ${uu}`,n.letterSpacing=`6px`,n.textAlign=`center`,n.textBaseline=`alphabetic`;let r=Math.min(1100,n.measureText(e).width);n.fillStyle=`#050506`,n.fillText(e,612,202,1100),n.fillStyle=`#ffffff`,n.fillText(e,J/2,190,1100),g.material.uniforms.uTint.value.setRGB(1,.13,.07),g.scale.set(r+120,140,1),g.material.uniforms.uWide.value=r,g.position.set(4,Y/2-70-226,0)})};S(b.style),C(b);let w=matchMedia(`(prefers-reduced-motion: reduce)`).matches,T=1,E=``,D=``,O=``,k=`choose`,j=-1,M=0,ee=(e,t,n=``)=>{let r=`${e}|${t}|${n}|${T}`;r!==E&&(E=r,d.paint(r=>{let i=Math.min(82,62*T),a=Math.min(56,38*T),o=n?156:206,s=(e,t)=>[0,1].forEach(()=>r.fillText(e,10,t,970));r.shadowColor=`rgba(0, 0, 0, 0.9)`,r.shadowBlur=14,r.shadowOffsetY=4,r.textBaseline=`alphabetic`,r.letterSpacing=`4px`,r.font=`600 ${Math.min(44,28*T)}px ${lu}`,r.fillStyle=`#ffae42`,s(e.toUpperCase(),o-76),r.font=`700 ${i}px ${lu}`,r.fillStyle=`#fff6ea`,s(t,o),r.font=`700 ${a}px ${lu}`,s(n,o+a*1.22)}))},te=e=>{f.paint(t=>{let n=Math.min(56,36*T);t.font=`italic 500 ${n}px ${lu}`,t.textAlign=`center`,t.textBaseline=`middle`;let r=ud(t,e,f.width-60),i=Math.max(...r.map(e=>t.measureText(e).width))+40,a=n*1.25,o=r.length*a+14,s=f.height-o-6;t.fillStyle=`rgba(5, 5, 10, 0.7)`,t.fillRect((f.width-i)/2,s,i,o),t.fillStyle=`#f7e6cb`,r.forEach((e,n)=>t.fillText(e,f.width/2,s+8+a*(n+.5)))})},ne=(e,t,n,r,i,a)=>(e.font=`${i}px ${du}`,e.textAlign=a,e.textBaseline=`middle`,e.fillStyle=`rgba(0, 0, 0, 0.85)`,e.fillText(t,n+4,r+4),e.fillStyle=fu,e.fillText(t,n,r),e.measureText(t).width),re=(e,{share:t=0,message:n=``}={})=>{let r=Math.round(gt(t)*mu),i=`${e}|${b.id}|${r}|${n}|${T}`;if(i===O)return;O=i,k=e;let a=Math.min(128,66*T);p.paint(e=>ne(e,`CHANNEL ${b.id}`,1116,pu+a*.35,a,`right`)),P[e]({size:a,lit:r,message:n})},N=(e,t)=>{let{name:n}=b,r=t*gu;e.font=`${r*_u}px ${du}`;let i=r*Math.min(1,1032/e.measureText(n).width);return ne(e,n,J/2,100,i*_u,`center`),i},P={choose:({size:e})=>m.paint(t=>ne(t,`SELECT A CHANNEL`,J/2,Y/2-hu,e*gu,`center`)),ready:({size:e})=>{let t=0;m.paint(n=>{t=N(n,e)}),h.paint(e=>ne(e,`PRESS PLAY`,J/2,90,t,`center`))},failure:({size:e,message:t})=>m.paint(n=>{n.font=`${e}px ${du}`;let r=ud(n,t,1032);r.forEach((t,i)=>ne(n,t,J/2,160+(i-(r.length-1)/2)*e,e,`center`))}),tuning:({size:e,lit:t})=>m.paint(n=>{N(n,e);let r=m.height-pu-e*.35,i=pu+ne(n,`TUNING`,pu,r,e,`left`)+e*.5,a=Math.min(e*.36,(1116-i)/mu),o=e*.5,s=(e,t)=>{for(let s=0;s<e;s++)n.fillRect(i+s*a+t,r-o/2+t,a*.55,o)};n.fillStyle=`#000000`,s(mu,4),n.fillStyle=fu,s(t,0)})},F=({is_on:e,frame:t,line:n,delta:i,now:a,time:o=0})=>{let s=!!(e&&n);s&&`${n}|${T}`!==D&&(D=`${n}|${T}`,te(n)),e&&t.caption&&ee(...t.caption);let c=M;M=gt(M+(s?1:-1)*i*nd),r.step(i),w||pl(a);let y=e?t.titleAlpha:0,x=a/1.65%2-1,C=Math.abs(x),{uAlpha:E,uAt:O,uWide:A,tails:ne}=g.material.uniforms,re=A.value-ad,N=C*C*(3-2*C);if(b.style===`airwolf`&&e&&t.crt){let e=Math.floor(t.p*cd);e!==j&&S(`airwolf`,e/cd),j=e}l.material.opacity=e&&t.crt?1:0,u.material.opacity=y,d.material.opacity=e?t.captionAlpha:0,f.material.opacity=M,v.material.opacity=e?1-t.fade:0,E.value=y,O.value=(N-.5)*re,W(ne.value,sd,(x>0?N:1-N)*re,x);for(let e of[l,u,d,f])e.mesh.visible=e.material.opacity>.002;return v.visible=v.material.opacity>.002,g.visible=b.style===`knight_rider`&&y>.002,_.visible=m.mesh.visible=!e,p.mesh.visible=e?o<ed:k!==`choose`,h.mesh.visible=!e&&k===`ready`&&a%1.1<.6,r.isMoving()||!r.isDark()&&(!e||g.visible||M!==c)},I=new _e,L=new y({depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:null},uStep:{value:new s},uPower:{value:1}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
varying vec2 vUv;
uniform sampler2D uFrom;
uniform vec2 uStep;
uniform float uPower;
void main() {
vec3 sum = vec3(0.0);
float total = 0.0;
for (int i = -3; i <= 3; i++) {
for (int j = -3; j <= 3; j++) {
float weight = exp(-float(i * i + j * j) * 0.16);
sum += texture2D(uFrom, vUv + vec2(float(i), float(j)) * uStep).rgb * weight;
total += weight;
}
}
gl_FragColor = vec4(pow(sum / total, vec3(uPower)), 1.0);
}
`}),ie=new z(new tt(2,2),L);ie.frustumCulled=!1,I.add(ie);let R=()=>{e.autoClear=!1,e.setRenderTarget(t),e.render(o,c),e.autoClear=!0;let s=r.isWhole(),l=s?t:n;i.value=l.texture,s||(e.setRenderTarget(n),e.render(r.scene,c)),a.forEach((t,n)=>{let[r,i,o,,s]=td[n];L.uniforms.uFrom.value=(a[n-1]??l).texture,L.uniforms.uPower.value=s,L.uniforms.uStep.value.set(o/r,o/i),e.setRenderTarget(t),e.render(I,c)}),e.setRenderTarget(null)};return{titleSheet:e=>({map:u.material.map,width:u.width,height:u.height,top:dd[e],frame_height:Y}),target:t,tube:r,screen:i,soft_texture:a.at(-1).texture,resize:(e,r)=>{let i=Math.round(gt(e,480,1920)/4)*4;if(i!==t.width)for(let e of[t,n])e.setSize(i,i*3/4);T=Math.max(1,440/r)},show:F,setScreen:re,setChannel:e=>{b=e,u.place(0,dd[e.style],3),O=``,E=``,M=0,j=-1,S(b.style),C(b)},finish:R,warmUp:()=>{ee(` `,` `),te(` `);for(let e of o.children)e.visible=!0;e.compile(r.scene,c),R()}}},pd={width:2.76,height:2.07,y:1.877,z:-.4},md={width:3.24,height:2.225,y:1.8675},hd=`0.5`,gd=`0.9`,_d=`
  float grainAt(vec2 spot) {
    vec2 noise = fract(sin(vec2(dot(spot, vec2(12.9898, 78.233)), dot(spot, vec2(39.3468, 11.1351)))) * 43758.5453);

    return (noise.x + noise.y - 1.0) / 255.0;
  }
`,ef=`
  uniform sampler2D uSoft;
  uniform float uSpill;
  uniform float uGloss;
  uniform float uRough;
  uniform float uWrap;
  varying vec3 vRoom;

  const vec2 SIZE = vec2(${pd.width.toFixed(3)}, ${pd.height.toFixed(3)});
  const vec2 HOLE = vec2(${(md.width/2).toFixed(3)}, ${(md.height/2).toFixed(3)});
  const float SCREEN_Y = ${pd.y.toFixed(3)};
  const float SCREEN_Z = ${pd.z.toFixed(3)};

  vec3 softPicture(vec2 uv) {
    return texture2D(uSoft, uv).rgb;
  }

  float throughOpening(vec3 from, vec3 to, vec2 blur) {
    if (from.z <= 0.0) return 1.0;

    vec2 at = mix(from.xy, to.xy, from.z / (from.z - to.z)) - vec2(0.0, SCREEN_Y);
    vec2 inside = smoothstep(HOLE + blur, HOLE - blur, abs(at));

    return inside.x * inside.y;
  }

  bool canSeeScreen(vec3 point, vec3 normal) {
    vec3 middle = vec3(0.0, SCREEN_Y, SCREEN_Z) - point;

    return middle.z < 0.0 && dot(normal, middle) + dot(abs(normal.xy), SIZE) * 0.5 + uWrap * (length(middle) + length(SIZE)) > 0.0;
  }

  vec3 screenLight(vec3 point, vec3 normal, float ease) {
    if (!canSeeScreen(point, normal)) return vec3(0.0);

    vec3 sum = vec3(0.0);
    float spread = max(point.z, 0.0) / max(point.z - SCREEN_Z, 0.01);
    vec2 blur = (0.09 + SIZE / vec2(5.0, 4.0) * spread) * ease;

    for (int i = 0; i < 5; i++) {
      for (int j = 0; j < 4; j++) {
        vec2 uv = vec2((float(i) + 0.5) / 5.0, (float(j) + 0.5) / 4.0);
        vec3 source = vec3((uv.x - 0.5) * SIZE.x, SCREEN_Y + (uv.y - 0.5) * SIZE.y, SCREEN_Z);
        vec3 ray = source - point;
        float far = dot(ray, ray) + 0.03;
        vec3 way = ray / sqrt(far);
        float share = max(-way.z, 0.0) * max((dot(normal, way) + uWrap) / (1.0 + uWrap), 0.0) / far;

        if (share > 0.0) sum += softPicture(uv) * share * throughOpening(point, source, blur);
      }
    }

    return sum * SIZE.x * SIZE.y / 20.0 / 3.1416;
  }

  vec3 screenGlare(vec3 point, vec3 normal, vec3 view) {
    vec3 ray = reflect(-view, normal);
    if (ray.z > -0.02 || point.z < SCREEN_Z) return vec3(0.0);

    float reach = (SCREEN_Z - point.z) / ray.z;
    vec3 hit = point + ray * reach;
    vec2 uv = (hit.xy - vec2(0.0, SCREEN_Y)) / SIZE + 0.5;
    float blur = 0.02 + uRough * reach;
    vec3 sum = vec3(0.0);

    for (int i = -2; i <= 2; i++) {
      for (int j = -2; j <= 2; j++) {
        vec2 at = uv + vec2(float(i), float(j)) * blur * vec2(0.36, 0.48);
        vec2 inside = smoothstep(vec2(0.5 + blur * 0.3), vec2(0.5 - blur * 0.3), abs(at - 0.5));
        sum += softPicture(clamp(at, 0.02, 0.98)) * inside.x * inside.y;
      }
    }

    float fresnel = 0.045 + 0.955 * pow(1.0 - clamp(dot(normal, view), 0.0, 1.0), 5.0);

    return sum / 25.0 * fresnel * throughOpening(point, hit, vec2(0.05 + blur * 0.4));
  }
`,tf=[384,192],nf=[160,80],rf=`
  uniform vec3 uEye;
  varying vec2 vUv;
  ${ef}

  const float DROP = 0.8;

  vec3 floorPoint() {
    float side = vUv.x * 2.0 - 1.0;

    return vec3(side * ${4 .toFixed(1)} / (1.0 - abs(side)), 0.0, ${(-.4).toFixed(1)} + vUv.y * ${4 .toFixed(1)} / (1.0 - vUv.y));
  }
`,af=`
${rf}
const ivec2 TAPS = ivec2(16, 12);
const float REACH = 1.125;
const float BELL = 1.05103;
void main() {
vec3 point = floorPoint();
vec3 view = normalize(uEye - point);
vec3 ray = reflect(-view, vec3(0.0, 1.0, 0.0));
float reach = (SCREEN_Z - point.z) / min(ray.z, -0.02);
vec3 hit = point + ray * reach;
vec2 uv = (hit.xy - vec2(0.0, SCREEN_Y - DROP)) / SIZE + 0.5;
float near = max(point.z - SCREEN_Z, 0.0);
vec2 blur = vec2(0.16 + near * uRough * 1.9, 0.07 + near * uRough * 1.35);
vec2 edge = 0.5 + blur * 0.6;
vec2 low = max(uv - blur * REACH, 0.5 - edge);
vec2 high = min(uv + blur * REACH, 0.5 + edge);
vec2 stride = (high - low) / vec2(TAPS);
vec3 image = vec3(0.0);
gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
if (stride.x <= 0.0 || stride.y <= 0.0) return;
float rows[TAPS.y];
float shares[TAPS.y];
for (int j = 0; j < TAPS.y; j++) {
float at = low.y + (float(j) + 0.5) * stride.y;
float offset = (at - uv.y) / blur.y;
rows[j] = clamp(at, 0.02, 0.98);
shares[j] = smoothstep(edge.y, 0.5 - blur.y * 0.6, abs(at - 0.5)) * exp(-offset * offset * 2.8);
}
for (int i = 0; i < TAPS.x; i++) {
float at = low.x + (float(i) + 0.5) * stride.x;
float offset = (at - uv.x) / blur.x;
float column = clamp(at, 0.02, 0.98);
vec3 strip = vec3(0.0);
for (int j = 0; j < TAPS.y; j++) strip += softPicture(vec2(column, rows[j])) * shares[j];
image += strip * smoothstep(edge.x, 0.5 - blur.x * 0.6, abs(at - 0.5)) * exp(-offset * offset * 2.8);
}
vec2 cell = stride / blur / BELL;
gl_FragColor.rgb = image * cell.x * cell.y * uGloss * exp(-max(point.z, 0.0) * 0.42) * smoothstep(0.02, 0.3, -ray.z);
}
`,of=`
${rf}
void main() {
vec3 point = floorPoint();
gl_FragColor = vec4(screenLight(vec3(point.x, DROP * 0.9, max(point.z, 0.001)), vec3(0.0, 1.0, 0.0), 3.0) * uSpill, 1.0);
}
`,sf=`
uniform sampler2D uImage;
uniform sampler2D uHaze;
varying vec3 vRoom;
void main() {
float deep = max(vRoom.z - ${(-.4).toFixed(1)}, 0.0);
vec2 at = vec2(vRoom.x / (${4 .toFixed(1)} + abs(vRoom.x)) * 0.5 + 0.5, deep / (${4 .toFixed(1)} + deep));
float front = mix(smoothstep(-0.12, 0.25, vRoom.z), smoothstep(-0.3, 2.2, vRoom.z), smoothstep(1.3, 4.2, abs(vRoom.x))) * smoothstep(180.0, 60.0, length(vRoom.xz));
vec3 color = (texture2D(uImage, at).rgb + texture2D(uHaze, at).rgb) * front;
float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
gl_FragColor = vec4(pow(max(color, 0.0), vec3(1.0 / 2.2)) + grain / 255.0, 1.0);
}
`,cf=`
uniform sampler2D uPaint;
uniform float uRoom;
uniform float uNear;
varying vec2 vPaint;
varying vec3 vWall;
${_d}
${ef}
void main() {
vec2 at = (vRoom.xy - vec2(0.0, SCREEN_Y)) / SIZE;
vec2 over = max(abs(at) - 0.49, 0.0);
vec2 rim = (HOLE * 2.0 / SIZE - 1.0) * 0.5 + 0.01;
vec2 span = min(over / rim, 1.2);
float out_share = clamp(pow(pow(span.x, 4.0) + pow(span.y, 4.0), 0.25), 0.0, 1.0);
vec2 mirrored = sign(at) * (min(abs(at), 0.49) - over * 1.5);
float blur = 0.012 + out_share * mix(0.085, 0.05, uNear);
vec3 image = vec3(0.0);
float total = 0.0;
for (int i = -3; i <= 3; i++) {
for (int j = -3; j <= 3; j++) {
vec2 offset = vec2(float(i), float(j)) / 3.0;
float weight = exp(-dot(offset, offset) * 1.8);
image += softPicture(clamp(mirrored + 0.5 + offset * blur, 0.015, 0.985)) * weight;
total += weight;
}
}
float lift = normalize(vWall).y * 0.5 + 0.5;
vec3 paint = pow(texture2D(uPaint, vPaint).rgb, vec3(2.2)) * mix(0.35, 1.75, smoothstep(0.0, 1.0, lift));
float fall = mix(1.0, 0.16, pow(out_share, 0.75));
vec3 seen = image / total;
float peak = max(seen.r, max(seen.g, seen.b));
seen *= mix(1.0, 1.25 * smoothstep(0.03, 0.6, peak), uNear);
vec3 color = paint * uRoom * mix(0.55, 0.12, uNear) + seen * uGloss * fall * (0.82 + paint * 5.0);
gl_FragColor = vec4(pow(max(color, 0.0), vec3(1.0 / 2.2)) + grainAt(gl_FragCoord.xy), 1.0);
}
`,lf=(e,t)=>{let n=new _e,r=new z(new tt(2,2),new y({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:e}));return r.frustumCulled=!1,n.add(r),n},uf=e=>{let t={uSoft:{value:e}};return{light:(e,{gloss:n=1,rough:r=.12,spill:i=1.5,wrap:a=0}={})=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,t,{uGloss:{value:n},uRough:{value:r},uSpill:{value:i},uWrap:{value:a}}),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec3 vRoom;
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
vRoom = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${_d}
${ef}
void main() {`).replace(`#include <opaque_fragment>`,`vec3 room_normal = inverseTransformDirection(normal, viewMatrix);
outgoingLight += screenLight(vRoom, room_normal, 1.0) * diffuseColor.rgb * uSpill;
outgoingLight += screenGlare(vRoom, room_normal, normalize(cameraPosition - vRoom)) * uGloss;
outgoingLight *= exp(min(vRoom.z + ${hd}, 0.0) * ${gd});
#include <opaque_fragment>`).replace(`#include <dithering_fragment>`,`gl_FragColor.rgb += grainAt(gl_FragCoord.xy);`)},e.customProgramCacheKey=()=>`screen-glow`,e),createMirror:({gloss:e,rough:n,spill:r})=>{let i=new g,a={...t,uEye:{value:i},uGloss:{value:e},uRough:{value:n},uSpill:{value:r},uWrap:{value:0}},[o,s]=[[tf,af],[nf,of]].map(([e,t])=>({target:new me(...e,{type:ue,depthBuffer:!1}),quad:lf(t,a)}));return{material:new y({uniforms:{uImage:{value:o.target.texture},uHaze:{value:s.target.texture}},vertexShader:`varying vec3 vRoom; void main() { vRoom = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vRoom, 1.0); }`,fragmentShader:sf}),update:(e,t)=>{let n=e.getRenderTarget();i.copy(t.position);for(let{target:n,quad:r}of[o,s])e.setRenderTarget(n),e.render(r,t);e.setRenderTarget(n)}}},createFrame:()=>new y({uniforms:{...t,uPaint:{value:null},uRoom:{value:1},uNear:{value:0},uGloss:{value:.5},uRough:{value:0},uSpill:{value:0},uWrap:{value:0}},vertexShader:`varying vec3 vRoom; varying vec2 vPaint; varying vec3 vWall; void main() { vPaint = uv; vWall = normal; vRoom = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vRoom, 1.0); }`,fragmentShader:cf}),setFramePaint:({uniforms:e},t)=>{let n=t.clone();n.colorSpace=``,e.uPaint.value=n}}},df=5,ff=.5,pf=1-Math.SQRT1_2,mf=[[1,1],[-1,1],[-1,-1],[1,-1]],hf=(e,t,n,r,[i,a]=[0,0],o=ff)=>{let s=mf.map(([s,c],l)=>{let u=c>0?i:a,[d,f]=[s*e/2,c*t/2+n],p=[d,f-c*u,r],m=[d-s*u,f,r],h=[d-s*u*o,f-c*u*o,r];return l%2?[m,h,p]:[p,h,m]});return s.flatMap(([e,t,n],r)=>{let[i]=s[(r+1)%4];return[e,t,...Array.from({length:df},(e,t)=>n.map((e,n)=>ht(e,i[n],t/df)))]})},gf=e=>{let t=e[0].length,n=[],r=[];for(let i=0;i<e.length-1;i++){let a=n.length;n.push(...e[i],...e[i+1]);for(let e=0;e<t;e++){let n=a+e,i=a+(e+1)%t;r.push(n,i,n+t,i,i+t,n+t)}}let i=new T;return i.setAttribute(`position`,new R(n.flat(),3)),i.setIndex(r),i.computeVertexNormals(),i},_f=(e,t,n,r,i)=>{let a=e.attributes.position,o=Array.from({length:a.count},(e,o)=>[(a.getX(o)-r)/t+.5,(a.getY(o)-i)/n+.5]);return e.setAttribute(`uv`,new R(o.flat(),2)),e},ep=(e,t,n)=>{let r=n=>mf.map(([r,i])=>[r*e/2,i*t/2,n]),i=gf([r(-n/2),r(n/2)]);return i.setIndex([...i.index.array,4,5,6,4,6,7]),_f(i,e,t,0,0)},tp={width:3.46,height:2.73,y:1.905,density:220},np={width:3.42,height:.51,y:.288,z:-.035,density:300},rp={height:.16,depth:.12,y:.157,travel:.066},ip={y:.3,half:.172,back:-.08,front:.14,bend:.06,bend_steps:3,thick:.04},ap=.85,op=.4,sp={width:3.02,height:2.78,y:1.66,z:-3.86,density:220},cp={y:.82,pitch:.24,first:.86},lp=[0xe8b21c,0xd9d6cc,0xc4281c],up=2,dp={outer:[.055,0],opening:[.055,.055],screen:[.055,.055]},fp={height:.1,y:.451,font:.108},pp=(fp.y-fp.height/2+rp.y+rp.height/2)/2-.0065,mp={floor:.07,slot:.238,keys:.4},hp={first:-.525,pitch:.405,button:.31,plate:-.8,key:.199,key_pitch:.239},gp={first:-1.24,pitch:.545,button:.45,plate:-1.55,key:.285,key_pitch:.545},_p=1.55,em=.55,tm=.26,nm={width:.078,height:.072},rm=.62,im=24,am=.004,om=.001,sm=`"Barlow Condensed", "Arial Narrow", sans-serif`,cm=`"Besley", "Rockwell", Georgia, serif`,lm={toggle:[`M4 5v14l9-7zM15 5h2.6v14H15zM19.4 5H22v14h-2.6z`],rewind:[`M11 18V6l-8.5 6 8.5 6zm.5-6 8.5 6V6l-8.5 6z`],sound:[`M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z`],full:[`M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z`],power:[`M13 3h-2v10h2V3zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12a7 7 0 1 1-11.41-5.41L6.17 5.17A9 9 0 1 0 21 12a8.94 8.94 0 0 0-3.17-6.83z`]},um=[{id:`toggle`,from_left:0},{id:`rewind`,from_left:1},{id:`sound`,from_right:2},{id:`full`,from_right:1},{id:`power`,from_right:0}],dm=(e,t)=>{let n=U(e*up,t*up);return n.scale(up,up),n},fm=e=>at(e,{is_smooth:!0}),pm=()=>{let{half:e,back:t,front:n,bend:r,bend_steps:i,thick:a}=ip,o=(e,t)=>Array.from({length:i+1},(a,o)=>{let s=t-o/i*(Math.PI/2);return[e+Math.cos(s)*r,n-r+Math.sin(s)*r]}),c=[[-e,t],...o(r-e,Math.PI),...o(e-r,Math.PI/2),[e,t]],l=c.slice(1).map(([e,t],n)=>new s(e-c[n][0],t-c[n][1]).normalize()),u=c.map((e,t)=>{let[n,r]=[l[Math.max(0,t-1)],l[Math.min(l.length-1,t)]],i=n.clone().add(r).normalize();return{faces:[[1,0,0],[0,i.y,-i.x],[-1,0,0],[0,-i.y,i.x]],out:a/i.dot(n)}}),d=_f(gf(c.map(([e,t],n)=>u[n].faces.map(([r,i,o])=>[r*a,e+i*u[n].out,t+o*u[n].out]))),1,1,0,0),f=u.slice(1).flatMap(({faces:e},t)=>[...u[t].faces,...e]);return d.setAttribute(`normal`,new R(f.flat(),3)),d},mm=({width:e,height:t,y:n,density:r},i)=>{let[a,o]=[Math.round(e*r),Math.round(t*r)],s=dm(a,o),c=ot(s,i),l=t=>(t+e/2)*r,u=e=>(n+t/2-e)*r;return{...c,ctx:s,atX:l,atY:u,w:a,h:o}},hm=()=>{let{ctx:e,random:t,ramp:n,line:r,shape:i,stains:a,drips:o,atX:s,atY:c,w:l,h:u}=mm(tp,14),d=s(-md.width/2),f=s(md.width/2),p=c(md.y+md.height/2),m=c(md.y-md.height/2);n(0,0,l,u,[[0,`#5a5e69`],[.12,`#4f535e`],[.85,`#454954`],[1,`#3a3e48`]]),a(0,0,l,u,60,[`#666a74`,`#363a44`,`#58585c`],[20,90],.16,.5),o(0,m,l,u-m,16,`#3c3a3a`,.16);for(let e=0;e<26;e++){let[e,n,i]=[t()*l,t()>.5?t()*p:m+t()*(u-m),t()*3.14];r([[e,n],[e+Math.cos(i)*12,n+Math.sin(i)*5]],.8,t()>.4?`#8d8a86`:`#3a3a3e`,.35)}for(let[e,t,n,i]of[[1.5,`#a9a59d`,.75,3],[5,`#8a8782`,.4,3],[9,`#47474c`,.28,4]]){let a=dp.outer[0]*tp.density+e*.4;r([[e,u-e],[e,a+e],[a+e,e],[l-a-e,e],[l-e,a+e]],i,t,n)}r([[2,u-2],[l-2,u-2]],5,`#29292d`,.85),r([[l-2,24],[l-2,u]],4,`#35353a`,.7);for(let[e,t]of[[2,1],[l-2,-1]])r([[e,u-15],[e+t*2,u-5],[e+t*9,u-2]],1.8,`#b5afa2`,.55);for(let[e,t,n]of[[l*.12,2,34],[l*.36,3,12],[l*.62,2,22],[l*.88,3,15]])r([[e,t],[e+n*.4,t+1.2],[e+n,t]],1.6,`#a9a59d`,.42);let h=dp.opening[0]*tp.density,g=hf(md.width,md.height,md.y,0,dp.opening,pf).map(([e,t])=>[s(e),c(t)]);for(let e=5;e>0;e--)r([...g,g[0]],e*4,`#141418`,.1);i(g,`#202126`),r([[d+h+2,m-1],[f-h-2,m-1]],3,`#8b8984`,.65),r([[d+h+2,p+1],[f-h-2,p+1]],3,`#17171a`,.9),a(d,m-34,f-d,30,18,[`#8a8378`,`#0c0c0e`],[14,46],.13,.25),e.textBaseline=`middle`,e.textAlign=`center`,e.font=`700 15px ${sm}`,e.letterSpacing=`1px`,e.fillStyle=`#d4d1c8`,e.fillText(`Trinitron`,s(-1.38),c(3.06)),e.font=`600 22px ${cm}`,e.letterSpacing=`0px`;let _=e.measureText(`SONY`).width,v=(t,n)=>{e.save(),e.translate(s(0),c(.645)+n),e.scale(90/_,1),e.fillStyle=t,e.fillText(`SONY`,0,0),e.restore()};return v(`rgba(12, 12, 14, 0.85)`,2.5),v(`#d9d6cd`,0),e.canvas},gm=({first:e,button:t,plate:n})=>{let r=e-t/2;return[r,_p-(r-n)]},_m=(e,{from_left:t,from_right:n})=>n===void 0?e.first+t*e.pitch:gm(e)[1]-e.button/2-n*e.pitch,eh=e=>{let[t,n]=gm(e);return[t+nm.width/2,n-nm.width/2]},th=(e,t)=>{let[n,r]=gm(e),i=Math.min(e.key_pitch,(r-n-e.key)/Math.max(1,t.length-1));return t.map(({button:t,digit:r},a)=>({id:t,digit:r,x:n+e.key/2+a*i,pitch:i}))},nh=(e,t,n)=>{let{ctx:r,ramp:i,soft:a,line:o,stains:s,atX:c,atY:l,w:u,h:d}=mm(np,21),f=e=>e*np.density;i(0,0,u,d,[[0,`#2f323b`],[.16,`#484c57`],[.9,`#3f434d`],[1,`#2b2e36`]]),s(0,0,u,d,40,[`#6f6b66`,`#35353a`],[16,60],.16,.5);let p=(e,t,n,a)=>{let[s,u,d,p]=[c(e),l(.505),f(t-e),f(.442)];r.fillStyle=`#121215`,r.fillRect(s-3,u-3,d+6,p+6),i(s,u,d,p,[[0,n],[1,a]]),o([[s,u+p+3],[s+d,u+p+3]],1.6,`#8b8883`,.6),o([[s+d+3,u],[s+d+3,u+p]],1.4,`#7a7772`,.45)};e.plate>-1.5&&p(-1.55,e.plate-.03,`#191b21`,`#24272e`),p(e.plate,_p,`#31343c`,`#3b3f49`);for(let t=l(.49);t<l(.08);t+=6)for(let n=c(-1.535);n<c(e.plate-.045);n+=6)r.fillStyle=`#0b0b0d`,r.fillRect(n,t,4,4),r.fillStyle=`rgba(150, 146, 138, 0.22)`,r.fillRect(n,t+4,4,1);a(c(-1.2),l(.36),f(.3),f(.12),`#8a857a`,.18),s(c(e.plate),l(.5),f(_p-e.plate),f(.44),24,[`#6a665f`,`#2c2c30`],[14,50],.18,.5),r.fillStyle=`#101013`;for(let[i,a,{y:o,height:s},u]of[[t,e.button,rp,.013],[n,e.key,fp,.009]])for(let{x:e}of i)r.fillRect(c(e-a/2-u),l(o+s/2+u),f(a+u*2),f(s+u*2));let[m,h]=eh(e);return r.fillStyle=`#08080a`,r.fillRect(c(m-nm.width/2),l(pp)-4,f(h-m+nm.width),8),o([[c(m-nm.width/2),l(pp)+5],[c(h+nm.width/2),l(pp)+5]],1.2,`#8b8883`,.6),{map:fm(r.canvas)}},rh=(e,t,n,r,i)=>{e.font=`700 ${fp.font*r}px ${sm}`,e.textAlign=`center`,e.fillStyle=i,e.fillText(t,n,40+e.measureText(t).actualBoundingBoxAscent/2)},ih=(e,t,n)=>{let r=80/n,i=Math.round(t*r),a=dm(i,80);return a.fillStyle=`#000000`,a.fillRect(0,0,i,80),rh(a,e,i/2,r,`#dedbd0`),a.canvas},ah=(e,t,n=rp.height,r=``)=>{let i=80/n,a=Math.round(t*i),o=dm(a,80),{ramp:s,line:c,stains:l}=ot(o,e.length+Number(r));if(s(0,0,a,80,[[0,`#c2baa0`],[.5,`#aca48b`],[1,`#918970`]]),l(0,0,a,80,12,[`#d2cab0`,`#7c745e`],[10,34],.2,.6),c([[3,77],[3,3],[a-3,3]],6,`#e6dfc8`,.75),c([[a-3,5],[a-3,77],[4,77]],6,`#5d5746`,.7),r&&rh(o,r,a/2,i,`#23211c`),lm[e]){o.translate(a/2-29,11),o.scale(2.4,2.4),o.fillStyle=`#23211c`;for(let t of lm[e])o.fill(new Path2D(t),`evenodd`)}return o.canvas},oh=()=>{let e=dm(384,384),{random:t,ramp:n,soft:r,line:i,stains:a,disc:o}=ot(e,31);n(0,0,384,384,[[0,`#8f8d86`],[.7,`#a5a299`],[1,`#b3afa4`]]),a(0,0,384,384,70,[`#bdb9ac`,`#7f7c74`,`#94897a`],[18,80],.2,.7);for(let e=0;e<34;e++){let[e,n,r]=[t()*384,t()*384,t()*3.14];i([[e,n],[e+Math.cos(r)*16,n+Math.sin(r)*16]],.9,t()>.5?`#d2cec2`:`#6b6860`,.35)}for(let e of[2,382])i([[e,0],[e,384]],5,`#dcd8cc`,.6);i([[0,380],[384,380]],7,`#5b5953`,.7),i([[0,372],[384,372]],3,`#d6d2c6`,.55);for(let e of[22,362])for(let t of[40,338])r(e,t+2,11,11,`#3d3b36`,.6),o(e,t,5,`#6e6c66`),i([[e-3,t-3],[e+3,t+3]],1.6,`#33322e`);return fm(e.canvas)},sh=()=>{let{ctx:e,ramp:t,soft:n,line:r,stains:i,disc:a,ring:o,fill:s,text:c,atX:l,atY:u,w:d,h:f}=mm(sp,47),p=e=>e*sp.density;t(0,0,d,f,[[0,`#6d6c68`],[.6,`#7b7974`],[1,`#6a6863`]]),i(0,0,d,f,50,[`#8b8880`,`#55534e`,`#7d7466`],[20,90],.2,.6),r([[3,f-3],[3,3],[d-3,3]],4,`#a3a098`,.6),r([[d-3,3],[d-3,f-3],[3,f-3]],4,`#3b3a37`,.7);for(let[e,t]of[[-1.3,-.1],[.1,1.3]])for(let n=2.86;n>2.1;n-=.082)s(l(e),u(n),p(t-e),p(.036),`#0b0b0c`),s(l(e),u(n)+p(.036),p(t-e),2,`#a19e95`);let m=(e,t,n,r,i)=>{s(l(e)-2,u(t)-2,p(n)+4,p(r)+4,`#2a2927`),s(l(e),u(t),p(n),p(r),i)};m(-1.3,1.9,1.16,.62,`#b9b6ac`),c(`SONY`,l(-.72),u(1.79),26,`#1b1b1d`,cm,600),c(`TRINITRON COLOR VIDEO MONITOR`,l(-.72),u(1.66),13,`#1b1b1d`,sm),c(`MODEL NO. PVM-2030`,l(-.72),u(1.56),16,`#1b1b1d`,sm),c(`AC 120V  60Hz  145W`,l(-.72),u(1.46),13,`#1b1b1d`,sm),c(`SERIAL NO. 2000982`,l(-.72),u(1.36),13,`#1b1b1d`,sm),m(.14,1.9,1.16,.62,`#a9872a`),c(`CAUTION`,l(.72),u(1.77),26,`#17150f`,sm),c(`RISK OF ELECTRIC SHOCK`,l(.72),u(1.6),15,`#17150f`,sm),c(`DO NOT OPEN`,l(.72),u(1.48),15,`#17150f`,sm),m(-1.3,1.1,2.6,.66,`#1a1b1f`);for(let[e,t]of[[`VIDEO`,0],[`AUDIO L`,1],[`AUDIO R`,2]]){c(e,l(-cp.first+t*cp.pitch),u(1),11,`#d4d1c8`,sm);for(let e of[cp.y,cp.y-.24])a(l(-cp.first+t*cp.pitch),u(e),p(.072),`#4b4d55`)}c(`LINE A`,l(-1.17),u(cp.y),11,`#d4d1c8`,sm),c(`LINE B`,l(-1.17),u(cp.y-.24),11,`#d4d1c8`,sm),c(`RGB`,l(.14),u(1),11,`#d4d1c8`,sm);for(let e=0;e<4;e++)o(l(-.1+e*.16),u(cp.y),p(.045),5,`#a5a299`);s(l(-.14),u(.66),p(.6),p(.12),`#08080a`);for(let e=0;e<12;e++)s(l(-.11+e*.045),u(.62),4,p(.045),`#b89b52`);c(`AC IN`,l(1.02),u(1),11,`#d4d1c8`,sm),s(l(.86),u(.92),p(.32),p(.24),`#060607`);for(let e of[-1.42,0,1.42])for(let t of[2.95,.36])n(l(e),u(t)+2,13,13,`#25241f`,.6),a(l(e),u(t),6,`#a7a49b`),r([[l(e)-4,u(t)],[l(e)+4,u(t)]],1.8,`#2f2e2a`);return e.canvas},ch=(e,t)=>new dt(new ut(e.map(e=>new g(...e))),26,t,5),lh=({is_down:e,is_sunk:t,is_enabled:n})=>e?1:t?ap:n?0:op,uh=({glow:e,screen_picture:t,channels:n,is_narrow:r})=>{let i=r?gp:hp,a=um.map(e=>({...e,x:_m(i,e)})),o=th(i,n),s=new V,c=[],l=e=>{let t=fm(null);return t.version=0,c.push(()=>{t.image=e(),t.needsUpdate=!0}),t},u=l(hm),d=(t,n={},r={gloss:.4,rough:.2})=>e.light(new al({map:t,roughness:.75,flatShading:!0,...n}),r),f=d(u,{flatShading:!1}),p=e.createFrame(),m=d(oh(),{roughness:.62,flatShading:!1}),h=d(null,{color:2302759,roughness:.5},{gloss:.8,rough:.2}),g=d(null,{color:4605773,roughness:.5,flatShading:!1},{gloss:3,rough:.3,spill:14,wrap:.7}),_=(e,t,n=s)=>{let r=new z(e,t);return r.castShadow=r.receiveShadow=!0,n.add(r),r},v=e=>hf(tp.width,tp.height,tp.y,e,dp.outer),b=hf(md.width,md.height,md.y,0,dp.opening,pf),x=(e,t)=>_(_f(gf(e),tp.width,tp.height,0,tp.y),t);x([v(-.46),v(0),b],f),x([b,hf(pd.width-.02,pd.height-.02,pd.y,pd.z-.002,dp.screen,pf)],p).receiveShadow=!1;let S=(e=>new y({uniforms:{uPicture:e,uLines:{value:288},uRoom:{value:1}},vertexShader:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,fragmentShader:`
varying vec2 vUv;
uniform sampler2D uPicture;
uniform float uLines;
uniform float uRoom;
const vec2 HALF = vec2(0.6667, 0.5);
const float ROUND = 0.03;
const float BEND = 0.055;
const float SHADE_WIDTH = 0.17;
const float SHADE = 0.36;
void main() {
vec2 at = vUv - 0.5;
vec2 place = at * HALF * 2.0;
vec2 beyond = abs(place) - HALF + ROUND;
float inside = ROUND - length(max(beyond, 0.0)) - min(max(beyond.x, beyond.y), 0.0);
vec2 way = max(beyond.x, beyond.y) < 0.0 ? step(beyond.yx, beyond) : normalize(max(beyond, 0.0) + 1e-5);
float bend = pow(clamp(1.0 - inside / BEND, 0.0, 1.0), 2.5);
vec2 pull = sign(place) * way * bend;
vec2 uv = 0.5 + at * 0.976 + pull * 0.012 / (HALF * 2.0);
vec2 corner = abs(at) - (vec2(0.5) - vec2(0.012, 0.016));
float edge = length(max(corner / vec2(0.012, 0.016), 0.0));
float glass = smoothstep(1.0, 0.86, edge);
vec3 color = texture2D(uPicture, uv).rgb;
color.r = mix(color.r, texture2D(uPicture, uv + pull * 0.0016).r, 0.8);
color.b = mix(color.b, texture2D(uPicture, uv - pull * 0.0016).b, 0.8);
float row = uv.y * uLines;
float fine = smoothstep(0.42, 0.2, fwidth(row));
float bright = dot(color, vec3(0.3, 0.6, 0.1));
color *= 1.0 - fine * mix(0.24, 0.1, bright) * (0.5 + 0.5 * cos(row * 6.28318));
color *= 1.0 + fine * 0.07;
vec2 gap = max(HALF - abs(place), 1e-4);
float near = min(gap.x, gap.y);
float far = max(gap.x, gap.y);
float depth = min(near / pow(1.0 + pow(near / far, 2.6), 1.0 / 2.6), max(inside, 0.0));
float shade = 1.0 - smoothstep(0.0, SHADE_WIDTH, depth);
color *= 1.0 - SHADE * shade * shade;
vec3 room = vec3(0.012, 0.014, 0.015);
gl_FragColor = vec4((color + room * uRoom) * glass, 1.0);
}
`}))(t),C=new z(new tt(pd.width,pd.height),S);C.position.set(0,pd.y,pd.z),s.add(C),_(ep(np.width,np.height,.5),d(null,nh(i,a,o),{gloss:0,rough:.2})).position.set(0,np.y,np.z-.25);let w=(e,t)=>hf(3.4-e*2,3.18-e*2,1.665,t,dp.outer),T=gf([w(1.55,-3.84),w(0,-3.84),w(0,-.44)]),E=[[tp,-.46],[np,np.z-.5]].map(([{width:e,height:t,y:n},r])=>gf([hf(3.34,t-.12,n,r,dp.outer),hf(e,t,n,r,n===tp.y?dp.outer:[0,0])]));for(let e of[T,...E]){let{position:t}=e.attributes,n=Array.from({length:t.count},(e,n)=>[t.getX(n)/3.41+.5,(-.44-t.getZ(n))/3.42]);e.setAttribute(`uv`,new R(n.flat(),2)),_(e,m)}let D=_(ep(sp.width,sp.height,.05),d(l(sh),{roughness:.7},{gloss:0,rough:.2})),O={gloss:0,rough:.2},k=d(null,{color:0xb0ada4,roughness:.4,flatShading:!1},O),j=(e,t,[n,r,i],a,o=8)=>{let s=_(new ee(e.front,e.back,t,o),a);s.rotation.x=-Math.PI/2,s.position.set(n,r,i-t/2)};D.rotation.y=Math.PI,D.position.set(0,sp.y,sp.z),lp.forEach((e,t)=>{let n=cp.first-t*cp.pitch,r=sp.z-.02,i=d(null,{color:e,roughness:.55,flatShading:!1},O);j({front:.05,back:.05},.05,[n,cp.y-.24,r],k),j({front:.05,back:.05},.07,[n,cp.y,r],k),j({front:.046,back:.06},.2,[n,cp.y,r-.06],i),j({front:.026,back:.044},.12,[n,cp.y,r-.26],i),_(ch([[n,cp.y,r-.34],[n,cp.y-.05,r-.6],[n-.04,.3,r-.95],[n-.02*t,.03,r-1.35],[n-.2+t*.05,.03,-6.4],[n-.1-t*.1,.03,-8],[n-.5,.03,-10]],.026),i)}),_(ep(.24,.17,.2),h).position.set(-1.02,.8,sp.z-.1),_(ch([[-1.02,.8,sp.z-.18],[-1.02,.74,sp.z-.5],[-1,.24,sp.z-.8],[-.9,.04,sp.z-1.3],[-.6,.04,-7],[-.8,.04,-10]],.036),h);for(let e of[-1,1]){for(let t of[-.5,-3.4])_(new ee(.13,.12,.08,7),h).position.set(e*1.45,.04,t);let t=e*1.625;_(pm(),g).position.set(t,ip.y,0)}let M={},te=new tt(.03,.022),ne=[...a.map(e=>({...e,width:i.button,height:rp.height,y:rp.y})),...o.map(e=>({...e,width:i.key,height:fp.height,y:fp.y}))];for(let{id:e,x:t,y:n,width:r,height:i,digit:a}of ne){let{depth:o}=rp,s=d(l(()=>ah(e,r,i,a)),a?{emissiveMap:l(()=>ih(a,r,i)),emissive:0xffffff,emissiveIntensity:0}:{},{gloss:.2,rough:.2}),c=_(ep(r,i,o),s),u=new z(te,new A({color:1709842,toneMapped:!1}));u.position.set(r/2-.036,i/2-.034,o/2+.002),c.add(u),c.position.set(t,n,np.z+.03),M[e]={cap:c,led:u,lamp:e===`power`?0xa6ff2e:0xff8a1c,material:s,rest:c.position.z,press:ap,is_down:!1,is_sunk:!0,is_lit:e===`power`,is_enabled:!1}}let[re,N]=eh(i),P=_(ep(nm.width,nm.height,rp.depth),d(l(()=>ah(`slider`,nm.width,nm.height)),{},{gloss:.2,rough:.2})),F={rest:np.z+.03,press:op,is_enabled:!1,share:0};P.position.set(re,pp,F.rest-F.press*rp.travel);let I=[P,...Object.values(M).map(({cap:e})=>e)],L=I.map(({position:e})=>e.clone()),ie=(e,{room:t,near:n})=>{for(let t of Object.values(M)){let n=lh(t);t.press+=(n-t.press)*(1-Math.exp(-e*im)),Math.abs(n-t.press)<om&&(t.press=n),t.cap.position.z=t.rest-t.press*rp.travel,t.led.material.color.set(t.is_lit?t.lamp:2762012),t.material.color.setScalar((t.is_enabled?1:em)*ht(1,rm,t.press))}for(let{id:e}of o)M[e].material.emissiveIntensity=M[e].is_enabled?tm*(1-t):0;let r=F.is_enabled?0:op;return F.press+=(r-F.press)*(1-Math.exp(-e*im)),Math.abs(r-F.press)<om&&(F.press=r),P.position.x=ht(re,N,F.share),P.position.z=F.rest-F.press*rp.travel,P.material.color.setScalar((F.is_enabled?1:em)*ht(1,rm,F.press)),S.uniforms.uRoom.value=p.uniforms.uRoom.value=t,p.uniforms.uNear.value=n,!I.every(({position:e},t)=>e.distanceTo(L[t])<am)&&(I.forEach(({position:e},t)=>L[t].copy(e)),!0)},ae=()=>{for(let e of c.splice(0))e();e.setFramePaint(p,u)},oe=()=>[F.press,F.share,...Object.values(M).flatMap(({press:e,is_lit:t,is_enabled:n})=>[e,t,n])],se=(e,t,n,r)=>({x:e,y:(n+r)/2,z:np.z+.09,width:t,height:r-n});return{group:s,buttons:M,thumb:F,spots:Object.fromEntries([...a.map(({id:e,x:t})=>[e,se(t,i.pitch-.005,mp.floor,mp.slot)]),...o.map(({id:e,x:t,pitch:n})=>[e,se(t,n,mp.keys,np.y+np.height/2)]),[`seek`,se((re+N)/2,N-re,mp.slot,mp.keys)]]),paintLabels:ae,readLook:oe,update:ie}},dh=27,fh=new g(0,3.5,10.6),ph=new g(0,1.3,0),mh=[[-1.76,-.02,.1],[1.76,3.3,.02],[1.71,3.27,-3.8]],hh=.82,gh=1.05,_h=1.7,eg=.8,tg=16,ng=.015,rg=.01,ig=new g(0,1.65,-1.5),ag=[-.14,.5],og=14,sg=4.2,cg=.32,lg=.7,ug=6e-4,dg=1e-4,fg=.35,pg=new g(0,1,0),mg=new g(1,0,0),hg=({picture:e,channels:t,is_narrow:n})=>{let r=new _e,i=new en(dh,1,.5,400),a=uf(e.soft_texture),s=uh({glow:a,screen_picture:e.screen,channels:t,is_narrow:n}),c=a.createMirror({gloss:.3,rough:.2,spill:.5}),u=new z(new tt(400,400),c.material),d=new tn(0xc4c8d4,3811872,1),f=new ft(0xffdcb4,1,0,.42,.9,2),p=new ft(0xb9c0cf,1,0,.7,1,2);r.background=new B(0),r.onBeforeRender=e=>c.update(e,i),u.rotation.x=-Math.PI/2,f.position.set(-5.2,8.4,7.5),f.target.position.set(0,1.4,-.4),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.near=4,f.shadow.camera.far=24,f.shadow.bias=-6e-4,f.shadow.normalBias=.02,f.shadow.radius=5,f.shadow.autoUpdate=!1,f.shadow.needsUpdate=!0,p.position.set(3.4,7.5,-5.4),p.target.position.set(0,1,-2),r.add(s.group,u,d,f,f.target,p,p.target);let m={eye:fh,turn:new o,shift:0,zoom:1},h={eye:new g(0,pd.y,0),turn:new o,shift:0,zoom:1},_={width:1,height:1},v=1,y=0,b=0,x=1,S=``,C=!1,w=!1,T={yaw:0,pitch:0,yaw_goal:0,pitch_goal:0},E=new o,D=new o,O=e=>{let t=gt(e/tg);return m.zoom*ht(eg,1,1-(1-t)**2.4)},k=e=>{let t=v**(1-e),n=ht(m.shift,0,e)*t;i.position.lerpVectors(m.eye,h.eye,e),i.quaternion.slerpQuaternions(m.turn,h.turn,e),i.zoom=t,i.setViewOffset(_.width,_.height,0,-n*_.height/2,_.width,_.height),i.updateMatrixWorld()},A=()=>{let e=1-mt(0,1,y),[t,n]=[T.yaw*e,T.pitch*e];(t||n)&&(E.setFromAxisAngle(pg,t).multiply(D.setFromAxisAngle(mg,-n)),i.position.sub(ig).multiplyScalar(1+cg*Math.sin(t)**2+lg*Math.max(n,0)*Math.abs(Math.sin(t/2))).applyQuaternion(E).add(ig),i.quaternion.premultiply(E),i.updateMatrixWorld())},j=()=>{k(mt(0,1,y)),A()},M=()=>{T.yaw=Math.atan2(Math.sin(T.yaw),Math.cos(T.yaw)),T.yaw_goal=T.pitch_goal=0},ee=e=>{!(C=e)&&!w&&M()},te=e=>{(w=e)?Object.assign(T,{yaw_goal:T.yaw,pitch_goal:T.pitch}):C||M()},ne=()=>[T.yaw_goal,T.pitch_goal],re=([e,t])=>{w=!0,T.yaw=T.yaw_goal=e,T.pitch=T.pitch_goal=gt(t,...ag),j()},N=(e,t)=>{T.yaw_goal+=e,T.pitch_goal=gt(T.pitch_goal+t,...ag)},P=()=>T.yaw!==T.yaw_goal||T.pitch!==T.pitch_goal,F=()=>Math.cos(T.yaw)>fg,I=e=>{if(!P())return;let t=1-Math.exp(-e*(C||w?og:sg));T.yaw+=(T.yaw_goal-T.yaw)*t,T.pitch+=(T.pitch_goal-T.pitch)*t,Math.hypot(T.yaw_goal-T.yaw,T.pitch_goal-T.pitch)<ug&&Object.assign(T,{yaw:T.yaw_goal,pitch:T.pitch_goal}),j()},L=e=>{v=e,j()},ie=(e,t)=>{let n=Math.tan(l.degToRad(dh/2));Object.assign(_,{width:e,height:t}),S=``,i.clearViewOffset(),i.aspect=e/t,i.position.copy(fh),i.lookAt(ph),i.zoom=1,i.updateProjectionMatrix(),i.updateMatrixWorld(),m.turn.copy(i.quaternion),h.eye.z=pd.z+Math.max(pd.height,pd.width/i.aspect)/2/n*gh;let r=mh.map(([e,t,n])=>new g(e,t,n).project(i)),a=r.map(({y:e})=>e),[o,s]=[Math.min(...a),Math.max(...a)],c=Math.max(...r.map(({x:e})=>Math.abs(e)));m.shift=(o+s)/2,m.zoom=Math.min((e<600?.985:.955)/c,hh/((s-o)/2)),j()},R=(e,t,n)=>{let r=[-.5,.5].flatMap(t=>[-.5,.5].map(n=>new g(e.x+t*e.width,e.y+n*e.height,e.z).project(i))),[a,o]=[r.map(({x:e})=>e),r.map(({y:e})=>e)],[s,c,l,u]=[Math.min(...a),Math.max(...a),Math.min(...o),Math.max(...o)];return{left:(s+1)/2*t,top:(1-u)/2*n,width:(c-s)/2*t,height:(u-l)/2*n}};return{hold:ee,lock:te,readTurn:ne,setTurn:re,drag:N,isTurning:P,isFacing:F,stepTurn:I,scene:r,camera:i,monitor:s,resize:ie,setZoom:L,zoomAt:O,setNear:e=>{b=+!!e},move:e=>{if(y===b)return!1;let t=e/_h;return y=b?Math.min(1,y+t):Math.max(0,y-t),j(),!0},measureScreen:()=>{k(b);let e=b?1:O(tg)/v,{width:t}=R({...pd,x:0},_.width,_.height);return j(),t*e},locate:R,update:(e,t)=>{let n=t.is_playing?ht(ng,rg,y):1;x+=(n-x)*Math.min(1,e*1.6),Math.abs(n-x)<dg&&(x=n),d.intensity=1.15*x,f.intensity=430*x,p.intensity=240*x,s.update(e,{...t,room:x,near:mt(0,1,y)})&&(f.shadow.needsUpdate=!0);let r=[x,y,v,T.yaw,T.pitch,...s.readLook()].join(),i=r!==S;return S=r,i}}},X=e=>document.getElementById(e),gg=X(`room`),_g=X(`view`),e_=X(`status`),t_=X(`vo-line`),n_=X(`seek`),r_=[`toggle`,`rewind`,`sound`,`full`,`power`],i_=[...r_,...cl.map(({button:e})=>e)],a_={prepare:async()=>{},stop:()=>{},update:()=>!1,setMuted:()=>{},phraseSeconds:()=>0},o_=.6,s_=44,c_=16,l_=24,u_=1100,d_=600,f_=500,p_=700,m_=33,h_=90,g_=`PLEASE STAND BY`,__=`Couldn't start the show. Reload the page.`,e1=1.6,t1=.05,n1=80,r1=24,i1=10,a1=`tv_turn`,o1=5,s1=.1,c1=1500,l1=.999,u1=900,d1=1500,f1=15,p1=[`20px "VT323"`,`800 80px "Big Shoulders Display"`,`600 40px "Barlow Condensed"`,`700 40px "Barlow Condensed"`,`500 40px "Barlow Condensed"`,`italic 500 40px "Barlow Condensed"`,`600 80px "Besley"`],m1=(e=0)=>new Promise(t=>setTimeout(t,e)),h1=()=>Promise.race([new Promise(e=>requestAnimationFrame(()=>setTimeout(e))),m1(120)]),g1=async()=>{let e=performance.now()+d1;for(;document.fonts.size===0&&performance.now()<e;)await m1(f1);return Promise.all(p1.map(e=>document.fonts.load(e)))},_1=(()=>{try{return new il({canvas:_g,antialias:!0})}catch(e){throw e_.textContent=__,e_.classList.remove(`unseen`),e}})();_1.debug.checkShaderErrors=!1,_1.shadowMap.enabled=!0,_1.shadowMap.type=1;var e0=Promise.race([g1(),m1(d1)]).catch(()=>{});await m1();var t0=fd(_1),Z=hg({picture:t0,is_narrow:Math.min(innerWidth,innerHeight*1.2)<620,channels:cl}),{buttons:n0,spots:r0,thumb:i0}=Z.monitor,Q=ul(),a0=cl.map(e=>({...e,is_started:!1,is_wanted:!1,is_ready:!1,is_failed:!1,share:0,parts:{film:0,shots:0,music:0,voice:0}})),$=null,o0=null,s0=!1,c0=!0,l0=null,u0=null,d0=!1,f0=performance.now(),p0=0,m0=!1,h0=0,g0=`choose`,_0=null,ev=null,tv=!1,nv=!1,rv=null,iv=0,av=!1;for(let{button:e,digit:t,title:n}of cl){let r=document.createElement(`button`);Object.assign(r,{id:e,type:`button`,tabIndex:-1,disabled:!0}),r.setAttribute(`aria-label`,`Channel ${t}: ${n}`),r.setAttribute(`aria-pressed`,!1),X(`controls`).append(r)}var ov=()=>{let{clientWidth:e,clientHeight:t}=_g;for(let n of r_){let r=Z.locate(r0[n],e,t),i=Math.max(r.height,s_);Object.assign(X(n).style,{left:`${r.left}px`,top:`${Math.min(r.top,t-i)}px`,width:`${r.width}px`,height:`${i}px`})}let n=Z.locate(r0.seek,e,t),r=Math.max(n.height,l_);Object.assign(n_.style,{left:`${n.left-c_/2}px`,top:`${n.top-(r-n.height)/2}px`,width:`${n.width+c_}px`,height:`${r}px`});let i=Z.locate(r0.toggle,e,t);document.body.classList.toggle(`is-away`,!m0&&!Z.isFacing()),document.body.classList.toggle(`is-panel-away`,i.top+i.height>t);for(let{button:n}of cl){let r=Z.locate(r0[n],e,t),i=Math.max(r.height,s_);Object.assign(X(n).style,{left:`${r.left}px`,top:`${r.top+r.height-i}px`,width:`${r.width}px`,height:`${i}px`})}},sv=()=>{let e=Z.measureScreen();t0.resize(e*_1.getPixelRatio(),e),u0=null},cv=()=>{let{clientWidth:e,clientHeight:t}=gg;_1.setPixelRatio(Math.min(window.devicePixelRatio,2)),_1.setSize(e,t,!1),Z.resize(e,t),sv(),p0=0};n.isTurning=Z.isTurning;var lv=()=>{_1.setRenderTarget(null),_1.render(Z.scene,Z.camera)},uv=()=>{h0=performance.now()},dv=()=>$?$.is_failed?`failure`:$.is_wanted&&!$.is_ready?`tuning`:`ready`:`choose`,fv={choose:()=>`Select a channel`,ready:()=>`${$.title}. Press Play`,tuning:()=>`Tuning ${$.title}`,failure:()=>__},pv=e=>{let t=dv(),n=e?`show`:`${t} ${$?.id}`;e||t0.setScreen(t,{share:$?.share,message:__}),n!==g0&&(g0=n,e_.textContent=e?``:fv[t]())},mv=()=>{try{av?localStorage.setItem(a1,JSON.stringify(Z.readTurn())):localStorage.removeItem(a1)}catch{}},hv=()=>{try{let e=JSON.parse(localStorage.getItem(a1));return e?.length===2&&e.every(Number.isFinite)?e:null}catch{return null}},gv=()=>{rv&&(rv=null,Z.hold(!1),mv())},_v=e=>{m0!==e&&((m0=e)&&gv(),Z.setNear(m0),document.body.classList.toggle(`is-close`,m0),m0&&sv())},ey=()=>{_v(!m0),m0?document.documentElement.requestFullscreen?.()?.catch(()=>{}):document.fullscreenElement&&document.exitFullscreen()};navigator.audioSession&&(navigator.audioSession.type=`playback`);var ty=()=>{for(let{is_ready:e,narrator:t,synth:n}of a0)e&&(t.stop(),n.stop())},ny=()=>{ev=null,t0.tube.setRewind(!1)},ry=e=>{ty(),Q.state.is_playing&&Q.toggle(),ev={from:Q.state.time,elapsed:0,is_play_due:e},t0.tube.setRewind(!0)},iy=()=>{$.is_wanted=!1,Q.toggle(),t0.tube.startTape(),$.synth.rollTape()},ay=e=>{ev.elapsed+=e;let t=gt(ev.elapsed/e1);if(Q.seek(ev.from*(1-t*t*(3-2*t))),t<1)return;let{is_play_due:n}=ev;ny(),n&&iy()},oy=()=>{if(c0&&$&&!$.is_failed){if(N(),!$.is_ready)return p2($);if(ev)ev.is_play_due=!ev.is_play_due;else{if(Q.state.is_playing)return Q.toggle();if(Q.state.time/$.seconds_per_beat>=$.total_beats-t1)return ry(!0);iy()}}},sy=()=>{!c0||!$||ev||Q.state.time<=0||(N(),ry(Q.state.is_playing))},cy=()=>{nv=Q.state.is_playing||!!ev?.is_play_due,tv=!0,N(),ty(),ny(),Q.state.is_playing&&Q.toggle()},ly=()=>{tv=!1,nv&&c0&&$?.is_ready&&!Q.state.is_playing&&Q.toggle()},uy=()=>{let e=c0&&!!$?.is_ready,t=e?$.total_beats*$.seconds_per_beat:1,n=e?Math.min(Q.state.time,t):0;i0.is_enabled=e,i0.share=n/t,n_.disabled=!e,tv||(n_.max=t,n_.value=n)},dy=(e,t)=>{n0[e].is_enabled=t,X(e).disabled=!t},fy=()=>{ty(),ny(),Q.state.is_playing&&Q.toggle(),Q.seek(0),$&&($.is_wanted=!1),u0=l0=null},py=e=>{let t=e===$;if(!(!c0&&(hy(),t))){fy(),$=t?null:e,dy(`toggle`,!!$&&!$.is_failed),setTimeout(lt,p_),t0.tube.jump(),$&&(t0.setChannel($),$.load().catch(()=>{})),document.title=$?.name??g_;for(let e of a0){let t=e===$;Object.assign(n0[e.button],{is_lit:t,is_sunk:t}),X(e.button).setAttribute(`aria-pressed`,t)}}},my=()=>{s0=!s0;for(let{is_ready:e,narrator:t,synth:n}of a0)e&&(n.setMuted(s0),t.setMuted(s0));n0.sound.is_lit=!s0,X(`sound`).setAttribute(`aria-pressed`,!s0)},hy=()=>{!(c0=!c0)&&Q.state.is_playing&&Q.toggle(),!c0&&$&&($.is_wanted=!1),ev&&Q.seek(0),ny(),t0.tube.setPower(c0),n0.power.is_lit=c0,X(`power`).setAttribute(`aria-pressed`,c0)},gy={toggle:oy,rewind:sy,sound:my,full:ey,power:hy,...Object.fromEntries(a0.map(e=>[e.button,()=>py(e)]))},_y=e=>{let t=n0[e];uv(),(!t.is_down||t.release)&&(clearTimeout(t.release),Object.assign(t,{release:0,is_down:!0,pressed_at:performance.now()}))},e2=e=>{let t=n0[e];t.is_down&&!t.release&&(t.release=setTimeout(()=>{uv(),t.is_down=!1,t.release=0},Math.max(0,h_-(performance.now()-t.pressed_at))))},t2=null,n2=({clientX:e,clientY:t})=>{let{left:n,right:r,top:i,bottom:a}=X(t2.id).getBoundingClientRect();return e>=n&&e<=r&&t>=i&&t<=a},r2=()=>{t2&&=(e2(t2.id),null)};for(let e of i_){let t=X(e);t.addEventListener(`click`,t=>t.detail===0&&gy[e]()),t.addEventListener(`pointerdown`,t=>{t.button!==0||t2||(t2={id:e,pointer:t.pointerId},_y(e))}),t.addEventListener(`keydown`,t=>[`Space`,`Enter`].includes(t.code)&&!t.repeat&&_y(e)),t.addEventListener(`keyup`,()=>e2(e)),t.addEventListener(`blur`,()=>e2(e))}n_.addEventListener(`input`,()=>{tv||cy(),(e=>$?.is_ready&&Q.seek(e))(Number(n_.value))}),n_.addEventListener(`change`,()=>{ly(),n_.blur()});for(let e of[`touchend`,`click`])X(`toggle`).addEventListener(e,N);window.addEventListener(`pointermove`,e=>{t2?.pointer===e.pointerId&&(n2(e)?_y(t2.id):e2(t2.id))}),window.addEventListener(`pointerup`,e=>{if(t2?.pointer!==e.pointerId||e.button!==0)return;let{id:t}=t2,n=n2(e)&&!X(t).disabled;r2(),n&&gy[t]()}),window.addEventListener(`pointercancel`,e=>t2?.pointer===e.pointerId&&r2()),window.addEventListener(`blur`,r2);for(let e of document.querySelectorAll(`button`))e.addEventListener(`mousedown`,e=>e.preventDefault());gg.addEventListener(`pointerdown`,e=>{e.button!==0||m0||rv||e.target.closest(`button, input`)||(gg.setPointerCapture(e.pointerId),rv={pointer:e.pointerId,x:e.clientX,y:e.clientY},Z.hold(!0))}),gg.addEventListener(`pointermove`,e=>{if(rv?.pointer!==e.pointerId)return;let t=Math.PI*1.5/Math.min(innerWidth,u1);Z.drag((rv.x-e.clientX)*t,(e.clientY-rv.y)*t*.5),Object.assign(rv,{x:e.clientX,y:e.clientY})});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])gg.addEventListener(e,e=>rv?.pointer===e.pointerId&&gv());var i2=e=>{av=e,X(`lock`).setAttribute(`aria-pressed`,av)};X(`lock`).addEventListener(`click`,()=>{i2(!av),Z.lock(av),mv()}),X(`leave`).addEventListener(`click`,ey),document.addEventListener(`fullscreenchange`,()=>!document.fullscreenElement&&_v(!1)),document.addEventListener(`visibilitychange`,()=>document.hidden&&ty());var a2={Space:`toggle`,KeyF:`full`},o2=/^(?:Digit|Numpad)([1-9])$/;window.addEventListener(`keydown`,e=>{e.code===`Escape`&&m0&&!document.fullscreenElement&&_v(!1);let t=e.code.match(o2)?.[1],n=a2[e.code]??cl.find(e=>e.digit===t)?.button;!n||X(n).disabled||e.repeat||e.metaKey||e.ctrlKey||e.target.tagName===`BUTTON`||(e.preventDefault(),_y(n),gy[n]())}),window.addEventListener(`keyup`,()=>i_.forEach(e2)),new ResizeObserver(()=>{d0=!0}).observe(gg),cv(),Z.setZoom(Z.zoomAt(0));var s2=hv();s2&&(i2(!0),Z.setTurn(s2)),ov();var c2={film:.45,shots:.3,music:.18,voice:.07},l2=(e,t)=>{let n=Object.entries(c2).reduce((t,[n,r])=>t+e.parts[n]*r,0);e.share=n>l1?1:Math.min(n,e.share+Math.max((n-e.share)*(1-Math.exp(-t*o1)),t*s1))},u2=async e=>{for(;!e.is_wanted;)await new Promise(t=>e.resume=t)},d2=async(e,t,n)=>{e.parts[t]=n,await u2(e);let r=Z.isTurning();Math.min(ct(),performance.now()-iv)<(r?i1:r1)||(await(r?h1():m1()),iv=performance.now())},f2=async e=>{let{bpm:t,total_beats:n,createFilm:r,createSynth:i,createNarrator:a}=await e.load(),{parts:o}=e,s=60/t,c=i(),l=a?.()??a_,u=e=>t=>{o[e]=t};o0??=pe();let d=Promise.all([c.prepare({crew:o0,seconds_per_beat:s,total_beats:n,onStep:u(`music`)}),l.prepare({crew:o0,onStep:u(`voice`)})]).then(()=>Object.assign(o,{music:1,voice:1}));d.catch(()=>{});let f=await r({renderer:_1,target:t0.target,title:t0.titleSheet(e.style),readSpectrum:c.spectrum,onStep:t=>d2(e,`film`,t*.92)});await d2(e,`film`,1),await f.warmUp(s,t=>d2(e,`shots`,t)),o.shots=1,await d;let p=performance.now()+c1;for(;e.is_wanted&&e.share<1&&performance.now()<p;)await h1();c.setMuted(s0),l.setMuted(s0),Object.assign(e,{film:f,synth:c,narrator:l,total_beats:n,seconds_per_beat:s,is_ready:!0}),a0.every(({is_started:e,is_ready:t})=>e===t)&&o0.dismiss(),e.is_wanted&&(N(),iy())},p2=e=>{e.is_wanted=!e.is_wanted,e.resume?.(),e.is_started||(e.is_started=!0,f2(e).catch(t=>{e.is_failed=!0,console.error(t)}))},m2=({shot:e,p:t,line:n})=>{if(n!==void 0)return n;let r=e.voLines?.find(([e,n])=>t>=e&&t<=n);if(!r)return null;let[i,,a]=r;return{text:a,elapsed:(t-i)*e.beats*$.seconds_per_beat}},h2=e=>{e!==_0&&(_0=e,t_.textContent=e??``)},g2=(e,t)=>{let{film:n,synth:r,narrator:i,total_beats:a,seconds_per_beat:o}=$,s=Q.state.is_playing?r.position():null;Q.tick(e),ev&&ay(e),s!==null&&Q.follow(s);let c=Math.max(0,Q.state.time),l=c/o,{is_playing:u}=Q.state,d=u0!==null&&!u0.is_moving&&u0.beat===l&&u0.is_powered===c0;l0&&(d||t0.tube.isDark())||(l0=n.render(l,o));let f=m2(l0);if(!d){h2(c0&&!ev?(e=>e&&e.elapsed<$.narrator.phraseSeconds(e.text)+o_?e.text:null)(f):null);let n=t0.show({is_on:!0,frame:l0,line:_0,delta:e,now:t/1e3,time:c});t0.finish(),u0={beat:l,is_powered:c0,is_moving:n||!!ev}}return i.update(u,f?.text,f?.elapsed),r.update(u,l,o,l0.flare,l0.mix),l0.is_after_end&&u&&Q.toggle(),!d},_2=e=>{requestAnimationFrame(_2);let t=Z.zoomAt((e-e4)/1e3),n=!!$?.is_ready&&(Q.state.is_playing||Q.state.time>0),r=!n&&dv()===`tuning`;if(!(n||d0||t!==p0||Z.isTurning()||t0.tube.isMoving()||e-h0<f_)&&e-f0<(r?n1:m_))return;d0&&(d0=!1,cv());let i=Math.min(.1,Math.max(0,e-f0)/1e3);f0=e,r&&l2($,i),pv(n);let a=n?g2(i,e):(u0=null,h2(null),!t0.tube.isDark()&&(_1.setRenderTarget(t0.target),_1.clear(),t0.show({is_on:!1,frame:null,line:null,delta:i,now:e/1e3}),t0.finish(),!0)),{is_playing:o,time:s}=Q.state,c=c0&&!n&&dv()===`ready`;n0.toggle.is_lit=o||r||!!ev?.is_play_due||c&&e%u_<d_,n0.rewind.is_lit=!!ev,dy(`toggle`,!!$&&!$.is_failed),dy(`rewind`,s>0),uy();let l=Z.move(i);t!==p0&&Z.setZoom(t),(t!==p0||l)&&ov(),Z.isTurning()&&(Z.stepTurn(i),ov()),p0=t;let u=Z.update(i,{is_playing:o,light:n?l0.mix.light:1});(a||u)&&lv()};document.title=g_,e_.textContent=fv.choose();for(let e of i_)n0[e].is_sunk=!1;for(let e of[`sound`,`full`,`power`,...cl.map(({button:e})=>e)])dy(e,!0);n0.sound.is_lit=!0,t0.warmUp(),lv(),await e0,Z.monitor.paintLabels();var e4=performance.now(),t4=async()=>{let{prepareShared:e}=await p(async()=>{let{prepareShared:e}=await import(`./shared-BlMFyFHJ.js`);return{prepareShared:e}},[],import.meta.url);await e(_1),await he()};requestAnimationFrame(e=>{f0=e,_2(e),document.body.classList.remove(`is-loading`),t4().catch(()=>{})});