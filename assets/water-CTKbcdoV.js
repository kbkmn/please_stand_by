import{F,L as ae,T,a as O,d as i,f as a,g as o,o as s,p as c,r as l,u,v as d,z}from"./kit-B-sajwDk.js";import{d as p,l as m,n as h,r as g,u as v}from"./brushes-CfAUiXvN.js";import{_,d as ee,i as y,m as b,r as x,t as e}from"./dither-DIlEElk9.js";import{r as te,t as ne}from"./CatmullRomCurve3-C-FPsQCH.js";import{S as re,rt}from"./garden-CmYqoiSM.js";import{a as t,i as C,r as w,t as E}from"./maths-B51DntDm.js";var oe=class extends i{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],l=[],u=1/t,d=new T,p=new F,m=new T,h=new T,g=new T,v=0,_=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:v=e[t+1].x-e[t].x,_=e[t+1].y-e[t].y,m.x=+_,m.y=-v,m.z=_*0,g.copy(m),m.normalize(),s.push(m.x,m.y,m.z);break;case e.length-1:s.push(g.x,g.y,g.z);break;default:v=e[t+1].x-e[t].x,_=e[t+1].y-e[t].y,m.x=+_,m.y=-v,m.z=_*0,h.copy(m),m.x+=g.x,m.y+=g.y,m.z+=g.z,m.normalize(),s.push(m.x,m.y,m.z),g.copy(h)}for(let i=0;i<=t;i++){let c=n+i*u*r,z=Math.sin(c),m=Math.cos(c);for(let n=0;n<=e.length-1;n++){d.x=e[n].x*z,d.y=e[n].y,d.z=e[n].x*m,a.push(d.x,d.y,d.z),p.x=i/t,p.y=n/(e.length-1),o.push(p.x,p.y);let r=s[3*n+0]*z,c=s[3*n+1],u=s[3*n+0]*m;l.push(r,c,u)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new c(a,3)),this.setAttribute(`uv`,new c(o,2)),this.setAttribute(`normal`,new c(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},n=class extends i{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],l=[],u=[],d=e,z=(t-e)/r,p=new T,m=new F;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;p.x=d*Math.cos(r),p.y=d*Math.sin(r),s.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}d+=z}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new c(s,3)),this.setAttribute(`normal`,new c(l,3)),this.setAttribute(`uv`,new c(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},D=class extends i{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),l=0,u=[],d=new T,z=new T,p=[],m=[],h=[],g=[];for(let c=0;c<=n;c++){let p=[],v=c/n,_=0;c===0&&a===0?_=.5/t:c===n&&s===Math.PI&&(_=-.5/t);for(let n=0;n<=t;n++){let s=n/t;d.x=-e*Math.cos(r+s*i)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(r+s*i)*Math.sin(a+v*o),m.push(d.x,d.y,d.z),z.copy(d).normalize(),h.push(z.x,z.y,z.z),g.push(s+_,1-v),p.push(l++)}u.push(p)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=u[e][r+1],i=u[e][r],o=u[e+1][r],c=u[e+1][r+1];(e!==0||a>0)&&p.push(t,i,c),(e!==n-1||s<Math.PI)&&p.push(i,o,c)}this.setIndex(p),this.setAttribute(`position`,new c(m,3)),this.setAttribute(`normal`,new c(h,3)),this.setAttribute(`uv`,new c(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function r(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),o={},s={},c=e[0].morphTargetsRelative,l=new i,u=0;for(let i=0;i<e.length;++i){let d=e[i],z=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+i+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+i+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.attributes[e]),z++}if(z!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+i+`. Make sure all geometries have the same number of attributes.`),null;if(c!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+i+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!a.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+i+`.  .morphAttributes must be consistent throughout all geometries.`),null;s[e]===void 0&&(s[e]=[]),s[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+i+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,e,i),u+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}l.setIndex(n)}for(let e in o){let t=k(o[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;l.setAttribute(e,t)}for(let e in s){let t=s[e][0].length;if(t===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<s[e].length;++r)t.push(s[e][r][n]);let r=k(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;l.morphAttributes[e].push(r)}}return l}function k(e){let t,n,r,i=-1,o=0;for(let a=0;a<e.length;++a){let s=e[a];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=s.count*n}let s=new t(o),c=new a(s,n,r),l=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=l/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);c.setComponent(t+e,i,n)}}else s.set(r.array,l);l+=r.count*n}return i!==void 0&&(c.gpuType=i),c}var se=`
varying vec3 v_normal;
varying vec3 v_eye;
varying float v_along;
varying float v_end;
void main() {
vec4 spot = modelViewMatrix * vec4(position, 1.0);
v_normal = normalize(normalMatrix * normal);
v_eye = -normalize(spot.xyz);
v_along = uv.y;
v_end = dot(normalize(v_eye), normalize((modelViewMatrix * vec4(0.0, 0.0, -1.0, 0.0)).xyz));
gl_Position = projectionMatrix * spot;
}
`,ce=`
uniform vec3 core;
uniform vec3 edge;
uniform float beat;
varying vec3 v_normal;
varying vec3 v_eye;
varying float v_along;
varying float v_end;
${e}
void main() {
float end = smoothstep(0.75, 0.98, v_end);
float facing = abs(dot(normalize(v_normal), normalize(v_eye)));
float side_cover = smoothstep(0.04, 0.42, facing) * smoothstep(1.0, 0.62, v_along);
float end_cover = smoothstep(0.0, 0.3, v_along);
float shocks = 0.5 + 0.5 * cos(v_along * 26.0 - beat);
float side_heat = facing * (1.2 - v_along) + shocks * 0.2 * (1.0 - v_along);
float cover = mix(side_cover, end_cover, end);
float heat = mix(side_heat, 0.2 + v_along * 1.2, end);
if (cover < 0.9 && dithered(cover, 0.0) <= 0.0) discard;
gl_FragColor = vec4(mix(edge, core, smoothstep(0.5, 0.92, heat)), 1.0);
#include <colorspace_fragment>
}
`,le=`
varying vec2 v_at;
void main() {
vec4 centre = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
centre.xyz -= normalize(centre.xyz) * 0.2;
centre.xy += position.xy * length(modelViewMatrix[0].xyz);
v_at = uv * 2.0 - 1.0;
gl_Position = projectionMatrix * centre;
}
`,ue=`
uniform vec3 core;
uniform vec3 edge;
uniform float seed;
varying vec2 v_at;
${e}
float hash(float value) {
return fract(sin(value * 91.7 + seed * 37.3) * 4375.5);
}
void main() {
float turn = (atan(v_at.y, v_at.x) / 6.2831853 + 0.5) * 8.0 + hash(9.0) * 0.99;
float slot = mod(floor(turn), 8.0);
float spike = pow(1.0 - abs(fract(turn) - 0.5) * 2.0, 1.6);
float reach = 0.42 + spike * mix(0.12, 0.58, hash(slot));
float cover = smoothstep(1.0, 0.45, length(v_at) / reach);
if (cover < 0.9 && dithered(cover, 0.0) <= 0.0) discard;
gl_FragColor = vec4(mix(edge, core, smoothstep(0.55, 0.95, cover)), 1.0);
#include <colorspace_fragment>
}
`,A=(e,t,n,r)=>{let i=new O({side:2,uniforms:{dot_size:x,...r},vertexShader:t,fragmentShader:n}),a=new u(e,i);return a.onBeforeRender=e=>{y(e),i.uniformsNeedUpdate=!0},{mesh:a,uniforms:r}},j=({radius:e,core:t,edge:n})=>{let{mesh:r,uniforms:i}=A(new b(e*2,e*2),le,ue,{core:{value:new d(t)},edge:{value:new d(n)},seed:{value:0}});return{mesh:r,setFlash:(e,t)=>{r.visible=e,i.seed.value=t}}},M=({radius:e,length:t,core:n,edge:r,sides:i=10})=>{let a=new oe([[.78,0],[1,.12],[.86,.4],[.5,.75],[.04,1]].map(([n,r])=>new F(n*e,r*t)),i),o=a.attributes.position;for(let e=0;e<o.count;e++)a.attributes.uv.setY(e,o.getY(e)/t);a.rotateX(-Math.PI/2);let{mesh:s,uniforms:c}=A(a,se,ce,{core:{value:new d(n)},edge:{value:new d(r)},beat:{value:0}});return{mesh:s,setFlame:(e,t,n)=>{s.visible=e>.02,s.scale.set(.7+.3*e,.7+.3*e,t),c.beat.value=n}}},N=`
varying vec3 v_normal;
varying vec3 v_eye;
void main() {
vec4 spot = modelViewMatrix * vec4(position, 1.0);
v_normal = normalMatrix * normal;
v_eye = -spot.xyz;
gl_Position = projectionMatrix * spot;
}
`,P=`
uniform vec3 sky;
uniform vec3 ground;
varying vec3 v_normal;
varying vec3 v_eye;
${e}
void main() {
vec3 eye = normalize(v_eye);
vec3 normal = normalize(v_normal);
vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), eye));
vec2 at = vec2(dot(normal, side), dot(normal, cross(eye, side)));
float far = length(at);
float turn = atan(at.y, at.x);
float rim = smoothstep(0.78, 1.0, far);
float streak = step(abs(far - 0.7), 0.055 * smoothstep(0.75, 0.0, abs(turn - 2.25)));
float glint = step(abs(far - 0.56), 0.02 * smoothstep(0.4, 0.0, abs(turn - 2.1)));
float cover = max(rim * rim, max(streak, glint));
if (cover < 0.95 && dithered(cover, 0.0) <= 0.0) discard;
gl_FragColor = vec4(mix(mix(ground, sky, smoothstep(-0.5, 0.35, at.y)), vec3(1.0), max(streak, glint)), 1.0);
#include <colorspace_fragment>
}
`,S=e=>{let t=new O({uniforms:{dot_size:x,sky:{value:new d(0xc4def0)},ground:{value:new d(0xa89880)}},vertexShader:N,fragmentShader:P}),n=new u(e,t);return n.onBeforeRender=e=>{y(e),t.uniformsNeedUpdate=!0},n},I={music:1,light:1,rotor:.4,jet:0,boom:0},L=(e,t)=>(C(e,t*17.3+5)-.5)*2,R=e=>{let t=Math.sin(e*12.9898+4.137)*43758.5453;return t-Math.floor(t)},f=new T(0,1,0),B=(e,t,n,r=0,i=0)=>{let a=t.clone().sub(e),o=a.length(),s=new T().crossVectors(a,f).normalize(),c=new T().crossVectors(s,a).normalize(),l=Math.tan(ae.degToRad(n/2))*1.55*o;return t.clone().addScaledVector(s,-r*l).addScaledVector(c,-i*l*.75)},V=(e,t,n)=>.5-Math.cos(Math.PI*E((n-e)/(t-e)))/2,H=(e,t,n)=>{let r=E((n-e)/(t-e));return r**3*(r*(r*6-15)+10)},U=e=>new ne(e.map(([e,t,n])=>new T(e,t,n)),!1,`centripetal`),de={shadow:360,shadow_map:4096,focus:[0,0,0]},et=()=>({position:[],normal:[],uv:[],color:[]}),tt=(e,t,n,r)=>{let[i,a,o]=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],[s,c,l]=[r[0]-t[0],r[1]-t[1],r[2]-t[2]];e.push(a*l-o*c,o*s-i*l,i*c-a*s)},W=(e,t)=>{let[n,r,i]=[e[t],e[t+1],e[t+2]],a=1/(Math.sqrt(n*n+r*r+i*i)||1);e[t]=n*a,e[t+1]=r*a,e[t+2]=i*a},nt=[[[0,2,3],[0,3,1]],[[0,2,1],[1,2,3]]],ie=(e,t,{isFlat:n=()=>!1,is_ring:r=!0,normal:i=null}={})=>{let a=t[0].length,o=t.flat(),s=new Float64Array(o.length*3),c=[],l=[];for(let e=0;e<t.length-1;e++)for(let t=0;t<a-1;t++){let r=e*a+t,i=[r,r+1,r+a,r+a+1];for(let r of nt[(e+t)%2]){let[t,a,u]=r.map(e=>i[e]),d=c.length;tt(c,o[t].p,o[a].p,o[u].p);for(let e of[t,a,u])for(let t=0;t<3;t++)s[e*3+t]+=c[d+t];l.push(t,a,u),n(e)&&W(c,d)}}for(let e=0;e<t.length;e++)for(let t=0;r&&t<3;t++){let[n,r]=[e*a*3+t,(e*a+a-1)*3+t];s[n]+=s[r],s[r]=s[n]}for(let e=0;e<s.length;e+=3)W(s,e);l.forEach((t,r)=>{let{p:l,uv:u,tone:d}=o[t],z=Math.floor(r/3),[p,m]=n(Math.floor(z/(2*(a-1))))?[c,z*3]:[s,t*3];e.position.push(l[0],l[1],l[2]),i?e.normal.push(i.x,i.y,i.z):e.normal.push(p[m],p[m+1],p[m+2]),e.uv.push(u[0],u[1]),e.color.push(d[0],d[1],d[2])})},it=(e,t)=>{let n=new i;for(let[t,r]of[[`position`,3],[`normal`,3],[`uv`,2],[`color`,3]])n.setAttribute(t,new c(e[t],r));let r=new u(n,t);return r.castShadow=r.receiveShadow=!0,r},G=e=>{let[t,n,r,a]=[[],[],[],[]],o=e[0].length;e.flat().forEach(({spot:e,share:i,tone:a})=>{t.push(...e),n.push(...i),r.push(...Array.isArray(a)?a:[a,a,a])});for(let t=0;t<e.length-1;t++)for(let e=0;e<o-1;e++){let n=t*o+e;a.push(n,n+o,n+1,n+1,n+o,n+o+1)}let s=new i;return s.setAttribute(`position`,new c(t,3)),s.setAttribute(`uv`,new c(n,2)),s.setAttribute(`color`,new c(r,3)),s.setIndex(a),s.computeVertexNormals(),s},K=(e,t,n)=>Array.from({length:n+1},(r,i)=>w(e,t,i/n)),at=(e,t,{tile:n,height:r=()=>0,tone:i=()=>1})=>G(t.map(t=>e.map(e=>({spot:[e,r(e,t),t],share:[e/n,t/n],tone:i(e,t)})))),ot=({center:[e,t],angles:[n,r],reach:[i,a],columns:o,rows:s,tile:c,height:l,tone:u})=>G(K(a,i,s).map(s=>K(n,r,o).map(n=>{let r=(s-i)/(a-i),o=l(n,r);return{spot:[e+Math.sin(n)*s,o,t-Math.cos(n)*s],share:[n*i/c,(s-i+o)/c],tone:u(n,r,o)}}))),st=e=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,re),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float heat_time;
uniform float heat_power;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.y += heat_power * (sin(position.x * 0.11 + position.z * 0.07 + heat_time * 4.6) * 0.6 + sin(position.x * 0.23 - heat_time * 7.4) * 0.4) * 0.9 * smoothstep(0.5, 6.0, position.y);`)},e.customProgramCacheKey=()=>`shimmer`,e),q=2048,J=1024,ct=[1776,0,176,320],Y={...Object.fromEntries(Array.from({length:8},(e,t)=>[`plank_${t}`,[0,t*44,512,44]])),logs:[512,0,512,256],roof:[1024,0,512,320],stone:[1536,0,256,320],lit:[1792,0,128,128],dim:[1920,0,128,128],door:[1792,128,96,176],log_end:[1888,128,96,96],timber:[512,256,512,48],post:[0,352,256,96],metal:[1984,128,64,64],dark:[1984,192,64,64],rope:[1888,224,128,24],lamp:[1888,248,48,48],canoe:[512,304,512,96],boat:[256,352,256,96],wood_in:[256,448,256,64],firewood:[1024,320,256,128],blanket:[1280,320,128,128],needles:[0,512,512,160],bark:[1408,320,128,192],core:[1536,320,64,64],trees:[0,704,2048,320]},X=(e,t,n,r,i,a)=>{for(let o=0;o<a;o++){let[a,s,c]=[e.random()*t,e.random()*n,20+e.random()*90];e.line([[a,s],[a+c*.5,s+(e.random()-.5)*3],[a+c,s]],.8+e.random()*1.2,o%3?r:i,.55)}},lt=e=>{for(let t=0;t<8;t++)e.clip(...Y[`plank_${t}`],(n,r)=>{e.ramp(0,0,n,r,[[0,`#c8b698`],[.12,[`#a8987e`,`#b09c7c`,`#9a8d78`,`#b4a288`][t%4]],[.86,[`#9c8c74`,`#a28e70`,`#8e826e`,`#a6947a`][t%4]],[1,`#5c5048`]]),X(e,n,r,`#74665a`,`#d0c0a4`,30);for(let t of[58,450])for(let n of[13,30])e.disc(t,n,3,`#4a4240`),e.disc(t-.8,n-.8,1.2,`#b8aca0`),e.soft(t+3,n+4,9,5,`#6e4a36`,.4);if(t%3==0){let t=130+e.random()*240;e.ring(t,r/2,6,3,`#5e4c40`),e.disc(t,r/2,3,`#483a34`)}t%2&&e.shape([[0,r*.4],[36+t*6,r*.46],[0,r*.52]],`#42383a`),e.stains(0,0,n,r,3,[`#7c8460`,`#665c54`],[10,36],.4)})},ut=(e,t)=>{e.clip(...Y.logs,(t,n)=>{for(let n=0;n<8;n++){let r=n*32;e.ramp(0,r,t,32,[[0,`#6c4830`],[.2,`#b8845a`],[.45,`#96643f`],[.84,`#5c3a28`],[.9,`#d0bc98`],[1,`#a08c70`]]);for(let n=0;n<12;n++){let i=e.random()*t;e.line([[i,r+5+e.random()*18],[i+30+e.random()*60,r+5+e.random()*18]],1.4,n%2?`#4c3022`:`#d0a070`,.5)}}e.stains(0,0,t,n,8,[`#4a3026`],[16,60],.25)}),e.clip(...Y.roof,(t,n)=>{e.fill(0,0,t,n,`#4c4440`);for(let r=0;r<n;r+=20)for(let n=-e.random()*16;n<t;){let t=10+e.random()*14,i=[`#7a6a5c`,`#6c5e54`,`#86766a`,`#5e544e`,`#74705c`][Math.floor(e.random()*5)];e.fill(n,r+e.random()*3,t-1.5,19,i),e.fill(n,r,t-1.5,2.5,`rgba(24,18,28,0.55)`),e.fill(n,r+15,t-1.5,2,`rgba(236,214,184,0.25)`),n+=t}e.stains(0,n*.5,t,n*.5,16,[`#66743e`,`#52603a`],[10,34],.55)}),e.clip(...Y.stone,(t,n)=>{e.fill(0,0,t,n,`#4c4648`);for(let r=0;r<n;r+=26)for(let n=-e.random()*24;n<t;){let t=24+e.random()*26;e.ramp(n,r,t-4,22,[[0,[`#b0a89c`,`#a09a94`,`#a8957e`][Math.floor(e.random()*3)]],[1,`#6c6664`]]),n+=t}e.ramp(0,0,t,40,[[0,`rgba(20,16,20,0.8)`],[1,`rgba(20,16,20,0)`]])});for(let t of[`lit`,`dim`])e.clip(...Y[t],(n,r)=>{if(e.fill(0,0,n,r,`#5a3c28`),e.ramp(12,12,n-24,r-24,t===`lit`?[[0,`#f0a850`],[.6,`#ffd68c`],[1,`#c87838`]]:[[0,`#6a8494`],[.5,`#2e3c48`],[1,`#1c242e`]]),t===`lit`)for(let t of[0,1])e.shape([[t?n-12:12,12],[t?n-40:40,12],[t?n-24:24,r-12],[t?n-12:12,r-12]],`#b84c34`);e.fill(n/2-3,12,6,r-24,`#6a4830`),e.fill(12,r/2-3,n-24,6,`#6a4830`),e.fill(0,0,n,4,`#8c6444`)});t.clip(...Y.lit,(e,n)=>{t.ramp(12,12,e-24,n-24,[[0,`#a06020`],[.6,`#d89444`],[1,`#80441c`]]),t.fill(e/2-3,12,6,n-24,`#1a1008`),t.fill(12,n/2-3,e-24,6,`#1a1008`)}),e.clip(...Y.door,(t,n)=>{e.ramp(0,0,t,n,[[0,`#4e6a58`],[1,`#2c4038`]]);for(let r=0;r<t;r+=19)e.fill(r,0,2,n,`#1e2c28`);for(let r of[24,n-40])e.fill(4,r,t-8,14,`#5e7c68`);e.disc(t-16,n*.52,5,`#d0a858`)}),e.clip(...Y.log_end,(t,n)=>{e.fill(0,0,t,n,`#5c3e2a`);for(let[r,i]of[[42,`#c89c6c`],[32,`#b08454`],[22,`#cca474`],[12,`#a87c50`],[5,`#805838`]])e.disc(t/2,n/2,r,i);for(let r=0;r<5;r++)e.line([[t/2,n/2],[t/2+Math.cos(r*1.3)*38,n/2+Math.sin(r*1.3)*38]],1.6,`#6e4a30`,.7)}),e.clip(...Y.firewood,(t,n)=>{e.fill(0,0,t,n,`#2c2022`);for(let t=0;t<6;t++)for(let n=0;n<12;n++){let[r,i]=[n*22+t%2*11,t*21+11];e.disc(r,i,10.5,`#5c4030`),e.disc(r,i,8.5,[`#c89c6c`,`#b88c60`,`#d4ac7c`][Math.floor(e.random()*3)]),e.disc(r,i,3,`#946844`)}})},dt=(e,t)=>{e.clip(...Y.timber,(t,n)=>{e.ramp(0,0,t,n,[[0,`#a08c74`],[.3,`#7c6a58`],[1,`#46393a`]]),X(e,t,n,`#54463e`,`#b4a088`,26)}),e.clip(...Y.post,(t,n)=>{e.ramp(0,0,t,n,[[0,`#a49680`],[.5,`#847666`],[.68,`#4c4a40`],[1,`#2c3430`]]);for(let r=0;r<t;r+=7)e.line([[r,0],[r+4,n]],1.4,e.random()<.5?`#5e5248`:`#b8a88c`,.5);e.stains(0,n*.55,t,n*.3,9,[`#5c7044`],[8,26],.6)}),e.clip(...Y.bark,(t,n)=>{e.fill(0,0,t,n,`#6a4c3a`);for(let r=0;r<90;r++){let[i,a]=[e.random()*t,e.random()*n];e.line([[i,a],[i+(e.random()-.5)*6,a+10+e.random()*24]],2+e.random()*3,r%2?`#3c2a26`:`#94705a`,.8)}}),e.clip(...Y.canoe,(t,n)=>{e.ramp(0,0,t,n,[[0,`#e0c48c`],[.08,`#4c7a5e`],[.3,`#3e6a52`],[1,`#1e3a34`]]),e.fill(0,12,t,5,`#e8d8b0`),e.stains(0,n*.6,t,n*.4,9,[`#8a7c60`],[14,50],.35)}),e.clip(...Y.boat,(t,n)=>{e.ramp(0,0,t,n,[[0,`#d8c8a4`],[.1,`#b24c38`],[.34,`#a04030`],[.38,`#e0d4b8`],[.7,`#c0b49c`],[1,`#6a6a5c`]]);for(let n of[36,56,76])e.fill(0,n,t,2,`#74685c`)}),e.clip(...Y.wood_in,(t,n)=>{e.ramp(0,0,t,n,[[0,`#a88458`],[1,`#5c4230`]]);for(let r=0;r<n;r+=15)e.fill(0,r,t,2,`#46322a`)}),e.clip(...Y.blanket,(t,n)=>{e.fill(0,0,t,n,`#a43c30`);for(let r=6;r<n;r+=32)e.fill(0,r,t,7,`#e6d2a4`),e.fill(0,r+11,t,7,`#2e4a5c`)}),e.clip(...Y.rope,(t,n)=>{e.fill(0,0,t,n,`#b89c6c`);for(let r=-n;r<t;r+=9)e.line([[r,n],[r+n*.6,0]],3,`#7c6444`)}),e.clip(...Y.metal,(t,n)=>e.ramp(0,0,t,n,[[0,`#b8b8ba`],[.5,`#6a6a72`],[1,`#44444e`]])),e.clip(...Y.dark,(t,n)=>e.fill(0,0,t,n,`#241e22`)),e.clip(...Y.core,(t,n)=>e.ramp(0,0,t,n,[[0,`#2c4a3a`],[1,`#182c28`]])),e.clip(...Y.lamp,(t,n)=>e.fill(0,0,t,n,`#ffdc98`)),t.clip(...Y.lamp,(e,n)=>t.fill(0,0,e,n,`#e0a04c`))},en=()=>{let e=h(g(q,J),401),t=h(g(q,J),402);return e.fill(0,0,q,J,`#6c5c4c`),t.fill(0,0,q,J,`#060606`),lt(e),ut(e,t),dt(e,t),((e,t,n)=>e.clip(...Y[t],(t,r)=>{e.ctx.clearRect(0,0,t,r),e.fill(0,0,t,r*.34,n[0]);for(let i=0;i<3;i++)for(let a=0;a<30;a++){let o=(a+i/3)/30*t,s=r*(.62+i*.02+e.random()*.36),c=(e.random()-.5)*16;for(let t=0;t<13;t++){let r=t/12,[a,l,u]=[o+c*r,r*s,13*(1-r)+3];for(let t of[-1,1])e.line([[a,l],[a+t*u,l+9]],4.2-r*1.6,n[Math.min(3,i+ +(e.random()<.3))])}}}))(e,`needles`,[`#23423e`,`#31564a`,`#426a54`,`#648462`]),(e=>e.clip(...Y.trees,(t,n)=>{e.ctx.clearRect(0,0,t,n);for(let r=0;r<3;r++){let i=[[`#48685e`,`#54766a`],[`#38584c`,`#4a6e58`],[`#284438`,`#3e6248`]][r];for(let a=0;a<74;a++){let o=(a+e.random()*.9)/74*t,s=n*(.86-r*.17)*(.62+e.random()*.38),c=s*.17;for(let r of o<50?[0,t]:o>t-50?[0,-t]:[0])for(let t=0;t<15;t++){let a=t/14,[l,u]=[n-s+a*s,2+c*a*(t%2?1:.66)];e.shape([[o+r-u,l+s*.075],[o+r,l-s*.05],[o+r+u,l+s*.075]],i[t%2]),e.shape([[o+r-u,l+s*.07],[o+r-u*.2,l-s*.03],[o+r-u*.3,l+s*.06]],`rgba(196,200,140,0.35)`)}}}e.fill(0,n*.86,t,n*.14,`#3a564c`),e.ctx.globalCompositeOperation=`source-atop`,e.ramp(0,n*.42,t,n*.58,[[0,`rgba(186,204,208,0)`],[.55,`rgba(186,204,208,0.34)`],[.9,`rgba(204,218,220,0.82)`],[1,`rgba(204,218,220,0.9)`]]);for(let r=0;r<46;r++)e.soft(e.random()*t,n*(.78+e.random()*.16),60+e.random()*110,12+e.random()*22,`#ccdadc`,.4);e.ctx.globalCompositeOperation=`source-over`}))(e),[p(e.ctx.canvas),v(t.ctx.canvas,ct)]},tn=()=>{let[e,t]=en();return m(new l({map:e,emissiveMap:t,emissive:0xffffff,emissiveIntensity:1,vertexColors:!0,side:2,alphaTest:.5}))},Z=t(()=>{let e=h(g(512,512),411),{random:t}=e;e.fill(0,0,512,512,`#7c7c4a`),e.stains(-40,-40,592,592,50,[`#8e7a4c`,`#5e6e40`,`#9a8a56`],[20,70],.5);for(let n=0;n<2600;n++){let[r,i]=[t()*512,t()*512];e.line([[r,i],[r+(t()-.5)*5,i-4-t()*8]],1.6,[`#4e6038`,`#a49c5c`,`#6e7c42`,`#8c6e48`][n%4],.8)}return p(e.ctx.canvas,{is_tiled:!0,is_kept:!0})}),nn=t(()=>{let e=h(g(512,512),412),{random:t}=e;e.fill(0,0,512,512,`#9a948e`),e.stains(-40,-40,592,592,60,[`#837c80`,`#b4aa9c`,`#747078`],[20,80],.5);for(let n=0;n<90;n++){let[r,i]=[t()*512,t()*512],a=[[r,i]];for(let e=0;e<5;e++)a.push([r+=(t()-.4)*22,i+=10+t()*22]);e.line(a,3+t()*5,n%3?`#76727a`:`#b8b0a6`,.35)}return p(e.ctx.canvas,{is_tiled:!0,is_kept:!0})}),Q=(e,t,n,r)=>Array.from({length:n+1},(i,a)=>{let o=a%n/n*Math.PI*2,s=t*(1+r[a%n]);return[Math.cos(o)*s,e,Math.sin(o)*s]}),rn=(e,t,{tall:n,wide:r,tiers:i,island:a=`needles`,bare:o=.16,sides:s=9,trunk_sides:c=7,drape:l=1})=>{let u=Array(s).fill(0);e.rod([0,-.4,0],[0,n*.9,0],[n*.024,.03],c,{island:`bark`}),e.grid([Q(n*.9,.03,s,u),Q(n*o,r*.2,s,u)],{island:`core`,inside:[0,n*.4,0]});for(let c=0;c<i;c++){let d=c/(i-1),z=w(r,r*.13,d**.85)*(.9+t()*.2),p=w(n*(o+.17),n*1.01,d),m=w(n*.2,n*.13,d)*l,h=Array.from({length:s},()=>(t()-.5)*.34),g=t();e.grid([Q(p,z*.06,s,u),Q(p-m*.42,z*.62,s,h),Q(p-m,z,s,h)],{island:a,group:`tier${c}`,crease:-1,inside:[0,p-m*2,0],tone:w(.8,1.12,d),uv:(e,t,n)=>[t*.5+g*.5,n]})}},$=new d(2906732),an=({hemi:e,sun:t})=>{let n=new ee,r=new Map,i={light_way:{value:new T(...t[2]).normalize()},light_sun:{value:new d(t[0]).multiplyScalar(t[1]/Math.PI)},light_sky:{value:new d(e[0]).multiplyScalar(e[2]*1.45/Math.PI)},light_ground:{value:new d(e[1]).multiplyScalar(e[2]*1.45/Math.PI)},deep:{value:$}};n.scale.y=-1;let a=({map:e,emissiveMap:t})=>{if(r.has(e))return r.get(e);let n=new O({uniforms:{...s.clone(te.fog),...i,map:{value:e},glow:{value:t&&t!==e?t:null},glow_power:{value:t&&t!==e?1:0},glow_place:{value:t?new _(...t.repeat,...t.offset):new _}},vertexColors:!0,side:2,fog:!0,vertexShader:`
varying vec2 v_uv;
varying vec3 v_tone;
varying vec3 v_way;
varying float v_rise;
varying float v_far;
#include <fog_pars_vertex>
void main() {
vec4 spot = vec4(position, 1.0);
vec3 way = normal;
v_uv = uv;
v_tone = color;
#ifdef USE_INSTANCING
spot = instanceMatrix * spot;
way = mat3(instanceMatrix) * way;
#endif
#ifdef USE_INSTANCING_COLOR
v_tone *= instanceColor;
#endif
vec4 world = modelMatrix * spot;
vec4 mvPosition = viewMatrix * world;
v_way = normalize(mat3(modelMatrix) * way) * vec3(1.0, -1.0, 1.0);
v_rise = -world.y;
v_far = -mvPosition.z;
gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}
`,fragmentShader:`
uniform sampler2D map;
uniform sampler2D glow;
uniform float glow_power;
uniform vec4 glow_place;
uniform vec3 light_way;
uniform vec3 light_sun;
uniform vec3 light_sky;
uniform vec3 light_ground;
uniform vec3 deep;
varying vec2 v_uv;
varying vec3 v_tone;
varying vec3 v_way;
varying float v_rise;
varying float v_far;
#include <fog_pars_fragment>
void main() {
vec4 texel = texture2D(map, v_uv);
if (texel.a < 0.5 || v_rise < 0.0) discard;
vec3 way = normalize(v_way);
vec3 light = mix(light_ground, light_sky, way.y * 0.5 + 0.5) + light_sun * max(0.0, dot(way, light_way));
vec3 tone = texel.rgb * v_tone * light;
if (glow_power > 0.0) tone += texture2D(glow, v_uv * glow_place.xy + glow_place.zw).rgb;
gl_FragColor = vec4(tone, 1.0);
#include <fog_fragment>
float calm = 0.37 + 0.12 * (1.0 - smoothstep(30.0, 90.0, v_far)) + 0.17 * smoothstep(0.25, 0.7, gl_FragColor.g);
gl_FragColor.rgb = mix(gl_FragColor.rgb, deep, calm);
#include <colorspace_fragment>
}
`});return r.set(e,n),n};return{group:n,add:e=>{let t=a(e.material),r=e.isInstancedMesh?new rt(e.geometry,t,e.count):new u(e.geometry,t);e.isInstancedMesh&&(r.instanceMatrix=e.instanceMatrix,r.instanceColor=e.instanceColor,r.frustumCulled=!1),r.position.copy(e.position),r.rotation.copy(e.rotation),n.add(r)}}},on=(e,t)=>{let n=new D(880,24,40,0,Math.PI*2,Math.PI/2,Math.PI/2),r=n.attributes.position,i=[[0,new d(t)],...e.filter(([e])=>e>.02).map(([e,t])=>[e,new d(t)])],a=[],s=new d;for(let e=0;e<r.count;e++){let t=E(-r.getY(e)/880),n=Math.max(1,i.findIndex(([e])=>e>=t)),[[o,c],[l,u]]=[i[n-1],i[n]];s.copy(c).lerp(u,E((t-o)/(l-o))).lerp($,.26+t*.84),a.push(s.r,s.g,s.b)}n.setAttribute(`color`,new c(a,3));let l=new u(n,new o({vertexColors:!0,side:1,fog:!1}));return l.frustumCulled=!1,l},sn=([e,t])=>{let n={time:{value:0},anchor:{value:new F(e,t)}},r=new O({uniforms:n,transparent:!0,depthWrite:!1,blending:5,blendSrc:208,blendDst:202,vertexShader:`
varying vec2 v_spot;
void main() {
vec4 world = modelMatrix * vec4(position, 1.0);
v_spot = world.xz;
gl_Position = projectionMatrix * viewMatrix * world;
}
`,fragmentShader:`
uniform float time;
uniform vec2 anchor;
varying vec2 v_spot;
float grain(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float wave(float x, float row) {
float cell = floor(x);
float share = fract(x);
share = share * share * (3.0 - 2.0 * share);
return mix(grain(vec2(cell, row)), grain(vec2(cell + 1.0, row)), share);
}
float dash(float bands, float angle, float shift, float cover) {
float row = floor(bands);
float drift = time * (0.22 + 0.2 * grain(vec2(row, 7.0))) * (grain(vec2(row, 3.0)) > 0.5 ? 1.0 : -1.0);
float body = wave(angle * 15.0 + drift + shift, row) * 0.74 + wave(angle * 47.0 - drift + shift, row + 50.0) * 0.26;
float high = smoothstep(1.0 - cover, 1.35 - cover, body) * (0.35 + 0.45 * grain(vec2(row, 11.0)));
return step(abs(fract(bands) - 0.5) * 2.0, high);
}
void main() {
vec2 way = v_spot - anchor;
float ahead = max(dot(way, vec2(-0.7071)), 0.5);
float drop = 2.2 / ahead;
float angle = dot(way, vec2(0.7071, -0.7071)) / ahead;
float bands = log(0.006 + 0.05 * drop) * 27.0;
float near = smoothstep(0.012, 0.2, drop);
float dark = dash(bands * 1.5, angle, 0.0, 0.46);
float light = dash(bands * 1.25 + 0.4, angle, 40.0, 0.36);
if (dark + light < 0.5) discard;
gl_FragColor = vec4(mix(vec3(0.5), light > 0.5 ? vec3(0.58, 0.575, 0.565) : vec3(0.4, 0.415, 0.43), near), 1.0);
}
`});return{mesh:new u(new b(1500,1500).rotateX(-Math.PI/2),r),update:e=>{n.time.value=e}}};export{r as A,H as C,S as D,V as E,n as M,M as O,U as S,L as T,it as _,Y as a,de as b,nn as c,ot as d,at as f,et as g,G as h,rn as i,D as j,j as k,tn as l,K as m,on as n,J as o,st as p,sn as r,q as s,an as t,Z as u,ie as v,R as w,B as x,I as y};