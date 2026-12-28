// One unbroken flight: through the S, along Kusi's month of sand, out onto Vela's sea,
// then on through the five places in places.js.
// Everything here is drawn live, so it stays sharp on any screen. Plain WebGL2, no libraries.
import { GLYPHS } from './glyphs.js'
import { createPlaces } from './places.js'

const TAU = Math.PI * 2, RAD = Math.PI / 180, WORD = 'SANDEEP', CAP = 1350
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const mix = (a, b, t) => a + (b - a) * t
function random(seed) { return () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }

// ---- Kusi: the month as a ridge. Five units a day, falling where the bills fall (numbers from the app's demo).
const DAY = 5, X0 = -30, dayX = d => X0 + d * DAY
const BILLS = [[2, 4, 'Rent', '2 Jan  −18,000'], [5, .95, 'Wi-Fi', '5 Jan  −2,999'], [8, .95, 'Chama', '8 Jan  −3,000'], [10, 3.3, 'School fees', '10 Jan  −14,500']]
function crest(x) {
  const d = (x - X0) / DAY
  let h = 14.6 - clamp(d, -4, 15) * .32
  for (const [day, drop] of BILLS) h -= drop * smooth(day - .02, day + .34, d)
  return h + Math.sin(d * TAU) * .09 + Math.sin(d * 2.3) * .06
}
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s) }
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g)
  return mix(mix(hash(i, j), hash(i + 1, j), f), mix(hash(i, j + 1), hash(i + 1, j + 1), f), g)
}
function ground(x, z) {
  const top = crest(x + Math.abs(z) * .16), w = z > 0 ? 7.5 : 6, near = 1 / (1 + Math.pow(Math.abs(z) / w, 1.7))
  const dunes = .9 + noise(x * .07 + 9, z * .07) * 2.6 + noise(x * .19, z * .16 + 4) * .9
  const h = mix(dunes, top, near) + (noise(x * .5, z * .5) - .5) * .35 * (1 - near)
  const shore = smooth(43, 64, x + (noise(z * .06, 3) - .5) * 16 + Math.abs(z) * .05)
  return mix(h, -2.5, shore)
}

const HEAD = `#version 300 es
precision highp float;
uniform mat4 vp; uniform vec3 eye; uniform float time, night; uniform vec2 res;
const vec3 MOON=vec3(.8895,.2615,.3745);
float hash(vec2 q){ q=fract(q*vec2(123.34,456.21)); q+=dot(q,q+45.32); return fract(q.x*q.y); }
float lattice(ivec2 q){ uint n=uint(q.x)*374761393u+uint(q.y)*668265263u; n=(n^(n>>13))*1274126177u; return float((n^(n>>16))&0xffffffu)/16777215.; } // whole numbers, so no seams
float noise(vec2 q){ vec2 k=floor(q),f=q-k; ivec2 i=ivec2(k); f=f*f*(3.-2.*f);
  return mix(mix(lattice(i),lattice(i+ivec2(1,0)),f.x),mix(lattice(i+ivec2(0,1)),lattice(i+ivec2(1,1)),f.x),f.y); }
vec3 sky(vec3 d){ float y=max(d.y,0.), k=clamp(night+max(d.x,0.)*.35*(1.-night)-.08,0.,1.);
  vec3 warm=vec3(.022,.006,.006)+vec3(.27,.050,.012)*exp(-y*6.)+vec3(.55,.17,.035)*exp(-y*26.)*.42;
  vec3 cold=mix(vec3(.12,.085,.27),vec3(.012,.026,.095),smoothstep(0.,.3,y))*mix(1.,.45,smoothstep(.2,1.,y));
  float m=max(dot(d,MOON),0.); cold+=vec3(.30,.36,.75)*(pow(m,14.)*.22+pow(m,90.)*.3);
  return mix(warm,cold,k); }
// Height of the sea, and its slope
vec3 wave(vec2 p){ vec3 h=vec3(0); vec2 d; float a,f,s;
  d=vec2(.95,.31); f=.34; a=.17; s=f*dot(d,p)-time*.9; h+=vec3(a*sin(s),a*f*d*cos(s));
  d=vec2(.55,-.83); f=.61; a=.085; s=f*dot(d,p)-time*1.25; h+=vec3(a*sin(s),a*f*d*cos(s));
  d=vec2(-.35,.94); f=1.13; a=.045; s=f*dot(d,p)-time*1.6; h+=vec3(a*sin(s),a*f*d*cos(s));
  d=vec2(.8,.6); f=2.1; a=.022; s=f*dot(d,p)-time*2.3; h+=vec3(a*sin(s),a*f*d*cos(s)); return h; }
`
const FULL = `#version 300 es
void main(){ vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(v*2.-1.,0,1); }`

const SKY = HEAD + `uniform vec3 right,up,ahead; uniform vec2 lens; out vec4 o;
void main(){ vec2 q=gl_FragCoord.xy/res*2.-1.; vec3 d=normalize(ahead+right*q.x*lens.x+up*q.y*lens.y); vec3 c=sky(d);
  float k=clamp(night+max(d.x,0.)*.3,0.,1.);
  vec3 s=d*170.; vec3 id=floor(s); float h=hash(id.xy+id.z*17.3); vec3 f=fract(s)-.5;
  float tw=.6+.4*sin(time*1.7+h*900.); c+=vec3(.8,.87,1.)*step(.9965,h)*smoothstep(.34,.0,length(f))*tw*smoothstep(.02,.2,d.y)*(.25+.75*k);
  float m=acos(clamp(dot(d,MOON),-1.,1.)); float disc=smoothstep(.062,.0595,m);
  c=mix(c,vec3(.90,.92,.97)-.13*noise(d.yz*60.)*vec3(1,1,.8),disc*smoothstep(.35,.8,night));
  o=vec4(c,1); }`

// ---- Sand
const SAND_V = HEAD + `layout(location=0) in vec3 at; layout(location=1) in vec4 nc; out vec3 w; out vec3 n; out float c;
void main(){ w=at; n=nc.xyz; c=nc.w; gl_Position=vp*vec4(at,1); }`
const SAND_F = HEAD + `in vec3 w; in vec3 n; in float c; out vec4 o;
void main(){ vec3 v=w-eye; float dist=length(v); v/=dist; vec3 N=normalize(n);
  float rip=sin(w.x*3.2+w.z*1.1+noise(w.xz*.7)*5.)*.5+.5; N=normalize(N+vec3((rip-.5)*.22,0,0)*smoothstep(60.,8.,dist));
  float L=clamp(dot(N,normalize(vec3(.75,.42,.35)))*.6+.4,0.,1.), rim=pow(1.-clamp(dot(N,-v),0.,1.),3.);
  vec3 col=mix(vec3(.035,.010,.008),vec3(.30,.068,.018),L*L)+vec3(.5,.13,.03)*rim*.55;
  float g=hash(floor(w.xz*26.)+floor(w.y*26.)); col+=vec3(1.,.36,.10)*step(.93,g)*.35*smoothstep(26.,5.,dist);
  col+=vec3(1.,.42,.09)*exp(-c*1.9)*.55+vec3(.95,.17,.03)*exp(-c*.20)*.30+vec3(.55,.085,.015)*pow(noise(w.xz*vec2(.10,.16)+3.),2.)*.55;            // light coming off the line
  col=mix(col,col*vec3(.30,.36,.72)+vec3(.0,.004,.018),smoothstep(34.,60.,w.x)*.85*night);
  float fog=1.-exp(-dist*dist*.00016); o=vec4(mix(col,sky(normalize(vec3(v.x,.015,v.z)))*.8,fog),1); }`

// ---- Grains: on the slope, on the line, in the air. Later they lift off and land on the sea as moonlight.
const GRAIN_V = HEAD + `layout(location=0) in vec4 at; layout(location=1) in vec4 rnd; layout(location=2) in vec2 land; uniform float blow, dpr; out vec4 col;
void main(){ vec3 p=at.xyz; float kind=at.w, soft=0.;
  float live=fract(rnd.x+time*(.018+rnd.y*.03));
  if(kind>1.5){ p.x+=live*16.-8.; p.y+=sin(time*.5+rnd.z*40.)*.7; p.z+=sin(time*.31+rnd.w*31.)*1.3; soft=sin(live*3.1416); }
  else if(rnd.z<.12){ float q=live; p.x+=q*q*7.; p.y+=q*(.4+rnd.w*1.6); p.z+=sin(q*5.+rnd.w*20.)*.5*q; soft=1.-q; } else soft=1.;
  float t=0.; if(rnd.w<.62){ float s=clamp((p.x+34.)/88.,0.,1.)*.45+rnd.y*.22; t=clamp((blow-s)/.42,0.,1.); }
  float e=t*t*(3.-2.*t), arc=sin(t*3.1416);
  vec3 q=mix(p,vec3(land.x,.06,land.y),e); float sw=noise(at.xz*.12+blow*2.)*6.28+rnd.x*3.;
  q+=vec3(cos(sw)*2.,2.2+rnd.z*7.+sin(sw)*1.6,sin(sw*1.3)*4.)*arc; if(t>.98) q.y=wave(q.xz).x+.05;
  gl_Position=vp*vec4(q,1); float d=max(gl_Position.w,.05);
  float size=(kind>.5&&kind<1.5?.052:.058)*(.45+rnd.y*rnd.y*1.3)*res.y/d; if(kind>1.5) size*=1.5;
  float big=max(size,1.15*dpr*.72); gl_PointSize=min(big,46.*dpr);
  float a=min(1.,size*size/(big*big))*soft; a*=smoothstep(.15,1.8,d)/(1.+max(0.,size-7.*dpr)*.22/dpr);
  vec3 ember=mix(vec3(1.,.17,.045),vec3(1.,.50,.16),rnd.z*rnd.z)*1.15, gold=vec3(1.,.72,.34);
  vec3 c=kind>.5&&kind<1.5?gold*1.05:ember; c=mix(c,gold,arc*.55*rnd.z);
  float glint=.12+1.5*pow(max(0.,sin(time*(1.+rnd.y*2.)+rnd.x*60.)),14.); vec3 dl=normalize(q-eye);
  c=mix(c,vec3(.72,.80,1.)*glint*(.25+2.2*pow(max(dot(normalize(vec2(dl.x,dl.z)),normalize(MOON.xz)),0.),40.)),smoothstep(.8,1.,t));
  float haze=exp(-d*d*.00022); col=vec4(c*(kind>.5&&kind<1.5?.85:.8),a*haze*(kind>1.5?.5:1.)); }`
const GRAIN_F = `#version 300 es
precision mediump float; in vec4 col; out vec4 o; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.) discard; o=vec4(col.rgb*col.a*(1.-r*r*.7),0); }`

// ---- Sea
const SEA_V = HEAD + `layout(location=0) in vec2 ring; out vec3 w; void main(){ vec2 p=eye.xz+ring; float r=length(ring); vec3 h=wave(p);
  w=vec3(p.x,h.x*smoothstep(160.,20.,r),p.y); gl_Position=vp*vec4(w,1); }`
const SEA_F = HEAD + `uniform sampler2D mirror; in vec3 w; out vec4 o;
void main(){ vec3 v=w-eye; float r=length(v); v/=r; vec2 g=wave(w.xz).yz*1.25; float det=smoothstep(110.,6.,r);
  vec2 q=w.xz*1.7+vec2(time*.35,-time*.22), q2=mat2(.8,.6,-.6,.8)*w.xz*4.1-vec2(time*.5,time*.3); float e=.07;
  float a=noise(q),b=noise(q2); g+=(vec2(noise(q+vec2(e,0)),noise(q+vec2(0,e)))-a)/e*.13*mix(.35,1.,det);
  g+=(vec2(noise(q2+vec2(e,0)),noise(q2+vec2(0,e)))-b)/e*.055*det;
  vec3 N=normalize(vec3(-g.x,1.,-g.y)); float F=.03+.97*pow(1.-max(dot(N,-v),0.),5.);
  vec3 R=reflect(v,N); R.y=abs(R.y); vec3 S=sky(normalize(R));
  vec2 uv=gl_FragCoord.xy/res; vec4 m=texture(mirror,clamp(uv+vec2(N.x,N.z*1.6)*.085*smoothstep(0.,16.,r)/(1.+r*.012),.002,.998));
  S=mix(S,m.rgb/max(m.a,.01)*.8,min(m.a,1.)*.8);
  vec3 deep=mix(vec3(.05,.013,.010),vec3(.010,.022,.075),clamp(night*1.1,0.,1.));
  vec3 c=mix(deep,S,clamp(F*1.15+m.a*.22,0.,1.));
  float spec=pow(max(dot(normalize(R),MOON),0.),220.)*1.7+pow(max(dot(normalize(R),MOON),0.),36.)*.10; c+=vec3(.86,.91,1.)*spec*night;
  float fog=1.-exp(-r*r*.000045); o=vec4(mix(c,sky(normalize(vec3(v.x,.012,v.z))),fog),1); }`

// ---- Boats. The coral one is the charge worth looking at.
const BOAT_V = HEAD + `layout(location=0) in vec3 at; layout(location=1) in vec3 no; layout(location=2) in vec3 uvk; layout(location=3) in vec4 put; layout(location=4) in vec2 how;
uniform float flip; out vec3 w,n,k; out float hot;
void main(){ float s=how.x, c=cos(put.z), d=sin(put.z), ph=put.w; vec3 h=wave(put.xy);
  float roll=sin(time*.7+ph)*.035+h.z*.35+.05, pitch=sin(time*.55+ph*2.)*.02+h.y*.3; vec3 p=at*s; p.z+=(uvk.z>.5?sin(time*1.3+ph+uvk.y*3.)*.04*uvk.x*s:0.);
  p.yz=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*p.yz; p.xy=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch))*p.xy;
  vec3 q=vec3(c*p.x-d*p.z,p.y+h.x-.12*s,d*p.x+c*p.z); w=q+vec3(put.x,0,put.y); n=vec3(c*no.x-d*no.z,no.y,d*no.x+c*no.z); k=uvk; hot=how.y; if(flip>.5){ w.y=-w.y; n.y=-n.y; } gl_Position=vp*vec4(w,1); }`
const BOAT_F = HEAD + `uniform float flip; in vec3 w,n,k; in float hot; out vec4 o;
void main(){ if(flip>.5&&w.y>.15) discard; vec3 v=normalize(w-eye), N=normalize(n), real=N; if(dot(N,v)>0.) N=-N; if(flip>.5) N.y=-N.y;
  float key=dot(N,normalize(vec3(-.62,.42,.66))), back=max(dot(-N,MOON),0.); vec3 base=k.z>.5?mix(vec3(.93,.95,1.),vec3(1.,.30,.17),hot):vec3(.95,.965,1.);
  float lit=smoothstep(-.55,1.,key); vec3 c=base*mix(vec3(.20,.21,.34),vec3(.66,.675,.72),lit);
  if(hot>.5&&k.z>.5) c=mix(vec3(.36,.06,.07),vec3(.90,.22,.125),lit);
  if(k.z>.5){ c+=base*back*vec3(.10,.11,.16); float y=k.y*7.+k.x*.55, l=abs(fract(y)-.5), aa=fwidth(y)*1.1; c*=1.-.24*(1.-smoothstep(.022,.022+aa,l))*smoothstep(.5,.12,aa);
    c*=1.-.22*smoothstep(.05,.0,k.x); }
  else c*=.62+.38*smoothstep(-.3,.75,w.y);
  float r=length(w-eye), fog=1.-exp(-r*r*.00006); c=mix(c,sky(normalize(vec3(v.x,.02,v.z))),fog); o=vec4(c,1); }`

// ---- Words standing in the world
const TAG_V = HEAD + `layout(location=0) in vec2 at; uniform vec3 pos; uniform vec2 size; uniform vec3 side; uniform vec4 cell; out vec2 uv; void main(){ uv=cell.xy+vec2(at.x,1.-at.y)*cell.zw; gl_Position=vp*vec4(pos+side*(at.x*size.x)+vec3(0,at.y*size.y,0),1); }`
const TAG_F = `#version 300 es
precision mediump float; uniform sampler2D words; uniform float a; in vec2 uv; out vec4 o; void main(){ o=texture(words,uv)*a; }`

// ---- After the picture: glow, speed, edges
const DOWN = `#version 300 es
precision mediump float; uniform sampler2D t; uniform vec2 px; uniform float cut; out vec4 o; void main(){ vec2 uv=gl_FragCoord.xy*px; vec3 c=vec3(0);
  for(int i=0;i<4;i++){ vec2 d=vec2(i&1,i>>1)-.5; c+=texture(t,uv+d*px*1.0).rgb; } c*=.25; float l=max(c.r,max(c.g,c.b)); o=vec4(c*smoothstep(cut,cut+.5,l),1); }`
const BLUR = `#version 300 es
precision mediump float; uniform sampler2D t; uniform vec2 px,dir; out vec4 o; void main(){ vec2 uv=gl_FragCoord.xy*px; vec3 c=texture(t,uv).rgb*.227;
  c+=(texture(t,uv+dir*1.385).rgb+texture(t,uv-dir*1.385).rgb)*.316; c+=(texture(t,uv+dir*3.231).rgb+texture(t,uv-dir*3.231).rgb)*.0703; o=vec4(c,1); }`
const LOOK = `#version 300 es
precision highp float; uniform sampler2D t,g1,g2; uniform vec2 res; uniform float speed,time,glow,alpha; out vec4 o;
void main(){ vec2 uv=gl_FragCoord.xy/res, q=uv-.5; vec3 c=texture(t,uv).rgb; float e=smoothstep(.12,.62,length(q));
  if(speed*e>.004){ float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)*.5; for(int i=1;i<6;i++) c+=texture(t,uv-q*(float(i)-j)*.022*speed*e).rgb; c/=6.; }
  c+=(texture(g1,uv).rgb*.55+texture(g2,uv).rgb*.75)*glow; c*=1.-.32*smoothstep(.35,.85,length(q)); c=c/(1.+max(vec3(0),c-.75)*.55);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.016; o=vec4(c,1)*alpha; }`

// ---- The wall the name is cut out of
const CUT_V = `#version 300 es
layout(location=0) in vec3 at; layout(location=1) in vec3 no; uniform mat4 vp; out vec3 w,n; void main(){ w=at; n=no; gl_Position=vp*vec4(at,1); }`
const CUT_F = `#version 300 es
precision highp float; uniform vec3 glow; uniform float deep,rough; in vec3 w,n;
float hash(vec2 q){ q=fract(q*vec2(123.34,456.21)); q+=dot(q,q+45.32); return fract(q.x*q.y); }
float noise(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); } out vec4 o;
void main(){ float t=clamp(-w.z/deep,0.,1.); vec2 N=normalize(n.xy); float L=.86+.14*N.y+.04*N.x; vec3 paper=vec3(.985,.98,.975)*L;
  float s=n.z*9., run=noise(vec2(s,w.z*.55))*noise(vec2(s*3.1+7.,w.z*.8+3.)); vec3 c=mix(paper*.93,glow*(.28+.75*L),smoothstep(-.75,.7,t)*.97);
  c=mix(c,c*(.55+run*2.1),smoothstep(.25,.8,t)*rough); c+=glow*vec3(1.,1.5,2.)*step(.984,hash(floor(vec2(s*17.,w.z*3.5))))*smoothstep(.2,.9,t)*rough*.8; o=vec4(c,1); }`
const PANE_V = `#version 300 es
layout(location=0) in vec2 at; uniform mat4 vp; uniform vec4 box; uniform float z; uniform vec4 cell; out vec2 uv; void main(){ uv=cell.xy+at*cell.zw; gl_Position=vp*vec4(mix(box.xy,box.zw,at),z,1); }`
const PANE_F = `#version 300 es
precision mediump float; uniform sampler2D t; uniform float a; in vec2 uv; out vec4 o; void main(){ o=vec4(texture(t,uv).rgb,1)*a; }`

const LIGHT = [[.95, .30, .07], [.13, .19, .58], [.42, .27, .15], [.85, .62, .28], [.05, .40, .46], [.30, .25, .27], [.36, .22, .36]]
const STAND = 10, WALL = 2.6 // how far away you start, and how thick the wall gets as you dive
let DEEP = WALL

export function createWorld(gl, { light = false, floods } = {}) {
  const program = (v, f) => {
    const g = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
      gl.attachShader(g, s)
    }
    gl.linkProgram(g); if (!gl.getProgramParameter(g, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(g))
    const at = new Map(); return { g, u: n => { if (!at.has(n)) at.set(n, gl.getUniformLocation(g, n)); return at.get(n) } }
  }
  const P = { sky: program(FULL, SKY), sand: program(SAND_V, SAND_F), grain: program(GRAIN_V, GRAIN_F), sea: program(SEA_V, SEA_F), boat: program(BOAT_V, BOAT_F), tag: program(TAG_V, TAG_F), down: program(FULL, DOWN), blur: program(FULL, BLUR), look: program(FULL, LOOK), cut: program(CUT_V, CUT_F), pane: program(PANE_V, PANE_F) }
  const buffer = (data, type = gl.ARRAY_BUFFER, use = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(type, b); gl.bufferData(type, data, use); return b }
  const array = parts => { // [buffer, [[location,size,offset],...], stride, divisor]
    const a = gl.createVertexArray(); gl.bindVertexArray(a)
    for (const [b, list, stride, step] of parts) { gl.bindBuffer(gl.ARRAY_BUFFER, b); for (const [l, n, o] of list) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, stride * 4, o * 4); gl.vertexAttribDivisor(l, step || 0) } }
    return a
  }
  const none = gl.createVertexArray(), rand = random(7)
  const grid = (w, h, off = 0) => { const out = []; for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = off + j * w + i, b = a + w; out.push(a, a + 1, b, b, a + 1, b + 1) } return out }

  // Sand
  const nx = light ? 260 : 420, nz = light ? 90 : 150, sand = new Float32Array(nx * nz * 7)
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = -78 + i / (nx - 1) * 146, s = j / (nz - 1) * 2 - 1, z = Math.sign(s) * (Math.abs(s) * 9 + Math.pow(Math.abs(s), 4) * 80), e = .12
    const y = ground(x, z), dx = (ground(x + e, z) - ground(x - e, z)) / (2 * e), dz = (ground(x, z + e) - ground(x, z - e)) / (2 * e), l = Math.hypot(dx, 1, dz)
    sand.set([x, y, z, -dx / l, 1 / l, -dz / l, Math.hypot(z, 0) + smooth(48, 60, x) * 9], k); k += 7
  }
  const sandIndex = new Uint32Array(grid(nx, nz)), sandVao = array([[buffer(sand), [[0, 3, 0], [1, 4, 3]], 7]]); buffer(sandIndex, gl.ELEMENT_ARRAY_BUFFER)

  // Grains
  const count = light ? 90000 : 260000, grains = new Float32Array(count * 10)
  for (let i = 0; i < count; i++) {
    const r = rand(), kind = r < .16 ? 1 : r < .93 ? 0 : 2; let x, y, z
    if (kind === 1) { x = -58 + rand() * 106; z = (rand() + rand() + rand() - 1.5) * .22; y = ground(x, z) + (rand() - .3) * .16 }
    else if (kind === 0) { const f = rand(); x = -62 + rand() * 114; z = (f < .72 ? 1 : -1) * Math.pow(rand(), 1.7) * 38; y = ground(x, z) + rand() * .07 }
    else { x = -50 + rand() * 120; z = (rand() - .4) * 50; y = Math.max(.5, ground(x, z)) + Math.pow(rand(), 2) * 13 }
    grains.set([x, y, z, kind, rand(), rand(), rand(), rand(), 58 + Math.pow(rand(), .8) * 150, (rand() + rand() - 1) * 85], i * 10)
  }
  const grainVao = array([[buffer(grains), [[0, 4, 0], [1, 4, 4], [2, 2, 8]], 10]])

  // Sea: rings around the camera, tight near you and wide far away
  const seg = light ? 120 : 220, rings = light ? 70 : 120, sea = new Float32Array(seg * rings * 2)
  for (let j = 0, k = 0; j < rings; j++) for (let i = 0; i < seg; i++) { const a = i / (seg - 1) * TAU, r = j ? .5 * Math.pow(900, (j - 1) / (rings - 2)) : 0; sea[k++] = Math.cos(a) * r; sea[k++] = Math.sin(a) * r }
  const seaIndex = new Uint32Array(grid(seg, rings)), seaVao = array([[buffer(sea), [[0, 2, 0]], 2]]); buffer(seaIndex, gl.ELEMENT_ARRAY_BUFFER)

  // Boats
  const verts = [], faces = []
  function patch(w, h, f, kind) {
    const off = verts.length / 9; faces.push(...grid(w, h, off))
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const u = i / (w - 1), v = j / (h - 1), e = .002, p = f(u, v), a = f(Math.min(1, u + e), v), b = f(Math.max(0, u - e), v), c = f(u, Math.min(1, v + e)), d = f(u, Math.max(0, v - e))
      const x = a.map((q, i) => q - b[i]), y = c.map((q, i) => q - d[i]); let n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; const l = Math.hypot(...n) || 1
      verts.push(...p, ...n.map(q => q / l), u, v, kind)
    }
  }
  const sail = (side, foot, wide, tall, belly) => (u, v) => { const q = v * .985, w = wide * Math.pow(1 - Math.pow(q, 1.75), .82) + .03; return [side * (.09 + u * w), foot + q * tall + (1 - v) * u * -.12, Math.sin(Math.PI * Math.pow(u, .8)) * belly * (1 - v * .55) + u * .25] }
  patch(16, 26, sail(1, 1.75, 3.5, 7.6, .62), 1); patch(12, 22, sail(-1, 1.75, 2.0, 5.3, .42), 1)
  const hull = (u, v) => { const s = u * 2 - 1, r = Math.pow(1 - Math.pow(Math.abs(s), 2.6), .6), a = v * Math.PI, deep = .25 + .75 * Math.sin(a); return [s * (4.15 - deep * .95 * .9), 1.15 + s * s * .22 - Math.sin(a) * 1.35, -Math.cos(a) * r * 1.05] }
  patch(28, 14, hull, 0); patch(28, 3, (u, v) => { const s = u * 2 - 1, r = Math.pow(1 - Math.pow(Math.abs(s), 2.6), .6); return [s * 3.93, 1.13 + s * s * .22, (1 - v * 2) * r * 1.03] }, 0)
  const fleet = [[131, 3.2, 1.25, 0, 1.12, 1], [102, -10, 1.9, 1, 1.05, 0], [116, 16, 1.3, 2, .95, 0], [128, -9.5, 1.75, 3, .85, 0], [150, -7, 1.35, 4, 1.3, 0], [88, 11, 1.15, 5, .95, 0], [80, -8, 2.0, 6, .85, 0], [152, 15.5, 1.7, 7, 1.15, 0]]
  for (let tries = 0; fleet.length < (light ? 30 : 54) && tries < 4000; tries++) { const x = 82 + rand() * 150, z = (rand() - .5) * 150, clear = Math.abs(z) > 8 || x > 150; if (clear && fleet.every(b => Math.hypot(b[0] - x, b[1] - z) > 10)) fleet.push([x, z, 1.05 + rand() * 1.05, rand() * TAU, .75 + rand() * .55, 0]) }
  const boatVao = array([[buffer(new Float32Array(verts)), [[0, 3, 0], [1, 3, 3], [2, 3, 6]], 9], [buffer(new Float32Array(fleet.flat())), [[3, 4, 0], [4, 2, 4]], 6, 1]]); buffer(new Uint32Array(faces), gl.ELEMENT_ARRAY_BUFFER)

  // Words
  const unit = array([[buffer(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])), [[0, 2, 0]], 2]])
  const words = gl.createTexture(), tags = BILLS.map(([day, drop, a, b]) => ({ a, b, x: dayX(day + .16), y: crest(dayX(day + .16)), z: 0, up: 2.7, size: 1 }))
  tags.push({ a: 'Payday', b: '15 Jan  KSh 11,788 left', x: dayX(14.2), y: crest(dayX(14.2)), z: 0, up: 2.2, size: 1.1 })
  for (const [i, a, b] of [[0, 'Shopping', '€89.90 is coming'], [2, 'Creative', '€35.99'], [4, 'Office', '€10.00']]) { const [x, z, , , s] = fleet[i]; tags.push({ a, b, x, y: 9.5 * s, z, up: .45, size: 1.15, sea: true }) }
  const places = createPlaces(gl, { program, buffer, array, unit, none, rand, light }, floods), early = tags.length; tags.push(...places.tags)
  function write() {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1024; c.height = 2048; g.textBaseline = 'alphabetic'
    tags.forEach((t, i) => { const x = i % 2 * 512, y = (i >> 1) * 170; g.fillStyle = '#fff'; g.font = `700 ${t.set ? 50 : 62}px Schibsted,Arial,sans-serif`; g.fillText(t.a, x + 14, y + 66); g.fillStyle = t.set ? (t.warn ? '#ffc061' : '#a9f5cf') : t.sea ? '#cfdcff' : '#ffc79a'; g.font = '600 43px Schibsted,Arial,sans-serif'; g.fillText(t.b, x + 14, y + 124) })
    g.fillStyle = '#fff'; g.fillRect(1000, 2024, 24, 24)
    gl.bindTexture(gl.TEXTURE_2D, words); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  }
  write(); document.fonts?.load('700 40px Schibsted').then(() => { write(); places.write() }).catch(() => {})

  // Targets
  let W = 0, H = 0, dpr = 1, quality = 1, rt = null
  const samples = Math.min(4, gl.getParameter(gl.MAX_SAMPLES))
  function target(w, h, depth) {
    const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h)
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let d
    if (depth) { d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d) }
    return { t, f, w, h, free() { gl.deleteTexture(t); gl.deleteFramebuffer(f); if (d) gl.deleteRenderbuffer(d) } }
  }
  function multi(w, h) {
    const f = gl.createFramebuffer(), c = gl.createRenderbuffer(), d = gl.createRenderbuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f)
    gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.RGBA8, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c)
    gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH24_STENCIL8, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, d)
    return { f, w, h, free() { gl.deleteFramebuffer(f); gl.deleteRenderbuffer(c); gl.deleteRenderbuffer(d) } }
  }
  function build() {
    if (rt) for (const k in rt) rt[k].free()
    const w = Math.round(W * quality), h = Math.round(H * quality)
    rt = { world: multi(w, h), flat: target(w, h), mirror: target(w >> 1, h >> 1, true), a1: target(w >> 2, h >> 2), a2: target(w >> 2, h >> 2), b1: target(w >> 4, h >> 4), b2: target(w >> 4, h >> 4), wall: multi(W, H), out: target(W, H), shut: target(W, H) }
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error('No render target')
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  }

  // ---- The camera
  let tall = false, half = 25 * RAD
  const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[i * 4 + j] += b[i * 4 + k] * a[k * 4 + j]; return o }
  function lens(c, near, far) {
    const { x, y, z, yaw, pitch, roll } = c, sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch), f = [sy * cp, sp, -cy * cp]
    let r = [cy, 0, sy], u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]]
    const cr = Math.cos(roll), sr = Math.sin(roll), r2 = r.map((q, i) => q * cr + u[i] * sr), u2 = u.map((q, i) => q * cr - r[i] * sr); r = r2; u = u2
    const e = [x, y, z], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], ty = Math.tan(half), tx = ty * W / H
    const view = new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, e), -dot(u, e), dot(f, e), 1])
    const proj = new Float32Array([1 / tx, 0, 0, 0, 0, 1 / ty, 0, 0, 0, 0, -(far + near) / (far - near), -1, 0, 0, -2 * far * near / (far - near), 0])
    return { vp: mul(proj, view), e, r, u, f, tx, ty }
  }
  // Smooth through every key without overshooting, so the camera never leaves the letter's stroke
  function curve(keys, col, g) {
    const n = keys.length; if (g <= keys[0][0]) return keys[0][col]; if (g >= keys[n - 1][0]) return keys[n - 1][col]
    let i = 0; while (keys[i + 1][0] < g) i++
    const S = k => (keys[k + 1][col] - keys[k][col]) / (keys[k + 1][0] - keys[k][0])
    const m = k => { if (k === 0) return S(0); if (k === n - 1) return S(n - 2); const a = S(k - 1), b = S(k); if (a * b <= 0) return 0; const w1 = 2 * (keys[k + 1][0] - keys[k][0]) + keys[k][0] - keys[k - 1][0], w2 = keys[k + 1][0] - keys[k][0] + 2 * (keys[k][0] - keys[k - 1][0]); return (w1 + w2) / (w1 / a + w2 / b) }
    const h = keys[i + 1][0] - keys[i][0], t = (g - keys[i][0]) / h, t2 = t * t, t3 = t2 * t
    return (2 * t3 - 3 * t2 + 1) * keys[i][col] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * keys[i + 1][col] + (t3 - t2) * h * m(i + 1)
  }
  const D = d => d * RAD
  let home = [0, 0, 0]
  function keys(door) { // g, x, y, z, yaw, pitch
    const k = tall ? { x: -14, y: 11, z: 34 } : { x: -2, y: 10.2, z: 29 }, wall = 45
    home = [k.x - door[0], k.y + .6 - door[1], wall]
    const [hx, hy] = home, dx = hx + door[0], dy = hy + door[1]
    return [
      [0, hx, hy, wall + STAND, 0, 0], [.46, dx, dy, wall + 1.6, 0, 0], [.62, dx, dy, wall - WALL - .4, 0, 0],
      [1, k.x, k.y, k.z, D(tall ? 0 : 3), D(tall ? -17 : -9)], [1.3, k.x + 3, k.y - .3, k.z - 2.5, D(tall ? 6 : 9), D(tall ? -16 : -8.5)],
      [1.62, 9, 8.6, 13, D(46), D(-9)], [1.95, 27, 4.6, 5.2, D(80), D(-3)], [2.25, 56, 3.1, 2.6, D(88), D(-.5)],
      [2.62, 88, 2.6, 1.2, D(90), D(2.5)], [3, tall ? 100 : 106, 2.7, -1.5, D(tall ? 96 : 83), D(tall ? -9 : 3)], [3.3, tall ? 103 : 109, 2.75, -2.2, D(tall ? 97.5 : 84), D(tall ? -9 : 3.4)], [3.72, 132, 3.9, -3.5, D(82), D(6)], [4.1, 147.4, 4.8, -4.7, D(77), D(3)], [4.3, 149, 4.8, -5.05, D(77), 0], // into a white sail
    ]
  }
  // Where one place becomes the next, always while one thing fills the screen
  const DOORS = [[4.02, 4.28], [7.86, 8.16], [9.95, 10.22], [12.0, 12.27]], BACK = [0, 11, 1.6, 1.4, 6, 2, 1.5]
  let roads = places.paths(false)
  const place = g => { let n = 0; while (n < 4 && g > DOORS[n][1]) n++; return n }
  let look = [0, 0], aim = [0, 0], lastG = 0, speed = 0
  function camera(g, door, now, n = 0) {
    const near = Math.min(...DOORS.map(d => Math.abs(g - (d[0] + d[1]) / 2))), sway = (n ? places.scenes[n].sway : 1) * smooth(.1, .6, near), k = n ? roads[n] : keys(door), at = q => [1, 2, 3, 4, 5].map(c => curve(k, c, q)), [x, y, z, yaw, pitch] = at(g), turn = (curve(k, 4, g + .04) - curve(k, 4, g - .04)) / .08
    const outside = 1 - smooth(.25, .5, g), life = 1 - outside * .6
    return { x: x + (look[0] * mix(.25, 1.15, outside) + Math.sin(now * .31) * .10 * life) * sway, y: y + (-look[1] * mix(.18, .7, outside) + Math.sin(now * .43 + 1) * .08 * life) * sway, z, yaw: yaw + look[0] * mix(.035, -.11, outside) * sway, pitch: pitch - look[1] * mix(.025, -.068, outside) * sway, roll: clamp(turn * -.05, -.12, .12) }
  }

  const use = (p, l, now, night) => { gl.useProgram(p.g); gl.uniformMatrix4fv(p.u('vp'), false, l.vp); gl.uniform3fv(p.u('eye'), l.e); gl.uniform1f(p.u('time'), now % 900); gl.uniform1f(p.u('night'), night) }
  const put = (n, t, p, name) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u(name), n) }
  function pass(p, to, set) { gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, to.w, to.h); gl.useProgram(p.g); set(); gl.drawArrays(gl.TRIANGLES, 0, 3) }

  // Draw the world from a camera into rt.flat, with its glow in a1 and b1
  function draw(cam, g, now, n = 0) {
    glow = n ? places.scenes[n].glow || 1 : 1
    if (n) {
      const { world } = rt, sc = places.scenes[n], l = lens(cam, sc.near, sc.far)
      gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE)
      gl.bindFramebuffer(gl.FRAMEBUFFER, world.f); gl.viewport(0, 0, world.w, world.h); gl.clear(gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT)
      places.draw(n, l, g, now, world.w, world.h, story, storm)
      gl.enable(gl.BLEND); gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); use(P.tag, l, now, 0); put(0, words, P.tag, 'words'); gl.bindVertexArray(unit)
      const a = Math.cos(cam.yaw), b = Math.sin(cam.yaw); gl.uniform3f(P.tag.u('side'), a, 0, b)
      tags.forEach((t, i) => {
        const o = t.set === n ? smooth(t.from, t.from + .14, g) * (1 - smooth(t.to - .2, t.to, g)) : 0; if (o < .01) return
        const box = (x, y, w, h, c) => { gl.uniform3f(P.tag.u('pos'), x, y, t.z); gl.uniform2f(P.tag.u('size'), w, h); gl.uniform4f(P.tag.u('cell'), ...c); gl.uniform1f(P.tag.u('a'), o); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) }
        const [x, y] = tall ? t.tall : [t.x, t.y]; box(x, y, t.w, t.w * 170 / 512, [i % 2 * .5, (i >> 1) * 170 / 2048, .5, 170 / 2048])
      })
      return finish()
    }
    const { world, mirror } = rt, l = lens(cam, .12, 700), night = smooth(12, 74, cam.x), wet = cam.x > -10, boats = cam.x > 18
    gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE)
    const fleetDraw = (flip, w, h) => { use(P.boat, l, now, night); gl.uniform2f(P.boat.u('res'), w, h); gl.uniform1f(P.boat.u('flip'), flip); gl.bindVertexArray(boatVao); gl.drawElementsInstanced(gl.TRIANGLES, faces.length, gl.UNSIGNED_INT, 0, fleet.length) }
    gl.bindFramebuffer(gl.FRAMEBUFFER, mirror.f); gl.viewport(0, 0, mirror.w, mirror.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (boats) fleetDraw(1, mirror.w, mirror.h)
    gl.bindFramebuffer(gl.FRAMEBUFFER, world.f); gl.viewport(0, 0, world.w, world.h); gl.clear(gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT)
    const size = p => gl.uniform2f(p.u('res'), world.w, world.h)
    if (boats) fleetDraw(0, world.w, world.h)
    if (cam.x < 80) { use(P.sand, l, now, night); size(P.sand); gl.bindVertexArray(sandVao); gl.drawElements(gl.TRIANGLES, sandIndex.length, gl.UNSIGNED_INT, 0) }
    if (wet) { use(P.sea, l, now, night); size(P.sea); put(0, mirror.t, P.sea, 'mirror'); gl.bindVertexArray(seaVao); gl.drawElements(gl.TRIANGLES, seaIndex.length, gl.UNSIGNED_INT, 0) }
    // Sky last, only where nothing else is
    use(P.sky, l, now, night); size(P.sky); gl.uniform3fv(P.sky.u('right'), l.r); gl.uniform3fv(P.sky.u('up'), l.u); gl.uniform3fv(P.sky.u('ahead'), l.f); gl.uniform2f(P.sky.u('lens'), l.tx, l.ty)
    gl.bindVertexArray(none); gl.depthMask(false); gl.depthRange(1, 1); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthRange(0, 1)
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE)
    use(P.grain, l, now, night); size(P.grain); gl.uniform1f(P.grain.u('blow'), smooth(1.3, 2.75, g) * 1.1); gl.uniform1f(P.grain.u('dpr'), dpr * quality); gl.bindVertexArray(grainVao); gl.drawArrays(gl.POINTS, 0, count)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); use(P.tag, l, now, night); put(0, words, P.tag, 'words'); gl.bindVertexArray(unit); gl.uniform3f(P.tag.u('side'), Math.cos(cam.yaw), 0, Math.sin(cam.yaw))
    tags.slice(0, early).forEach((t, i) => {
      const d = Math.hypot(t.x - cam.x, t.z - cam.z), a = (t.sea ? smooth(2.45, 2.85, g) * smooth(75, 40, d) : smooth(.7 + i * .05, .85 + i * .05, g)) * smooth(6, 13, d); if (a < .01) return
      const s = t.size * clamp(d / 24, .62, 1.25) * (tall ? 1.15 : 1), box = (x, y, w, h, c, o) => { gl.uniform3f(P.tag.u('pos'), x, y, t.z - (t.sea && tall ? 2.4 : 0)); gl.uniform2f(P.tag.u('size'), w, h); gl.uniform4f(P.tag.u('cell'), ...c); gl.uniform1f(P.tag.u('a'), o); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) }
      const dot = [1006 / 1024, 2030 / 2048, .004, .002], thin = .0016 * d
      if (!t.sea) { box(t.x, t.y + .1, thin, t.up + 1.4 * s, dot, a * .8); box(t.x - thin * 2, t.y - thin * 2, thin * 5, thin * 5, dot, a) }
      box(t.x + (t.sea ? .5 : .12), t.y + t.up, 5.4 * s, 1.79 * s, [i % 2 * .5, (i >> 1) * 170 / 2048, .5, 170 / 2048], a)
    })
    finish()
  }
  // Smooth the edges and gather the glow
  function finish() {
    const { world, flat, a1, a2, b1, b2 } = rt
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.depthMask(true)
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, world.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, flat.f); gl.blitFramebuffer(0, 0, world.w, world.h, 0, 0, flat.w, flat.h, gl.COLOR_BUFFER_BIT, gl.NEAREST)
    gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_STENCIL_ATTACHMENT]); gl.bindVertexArray(none)
    const down = (from, to, cut) => pass(P.down, to, () => { put(0, from, P.down, 't'); gl.uniform2f(P.down.u('px'), 1 / to.w, 1 / to.h); gl.uniform1f(P.down.u('cut'), cut) })
    const blur = (a, b, n) => { for (let i = 0; i < n; i++) for (const [s, t, x, y] of [[a, b, 1, 0], [b, a, 0, 1]]) pass(P.blur, t, () => { put(0, s.t, P.blur, 't'); gl.uniform2f(P.blur.u('px'), 1 / t.w, 1 / t.h); gl.uniform2f(P.blur.u('dir'), x / t.w, y / t.h) }) }
    down(flat.t, a1, .55); blur(a1, a2, 1); down(a1.t, b1, -.6); blur(b1, b2, 2)
  }
  function grade(alpha, now) {
    gl.useProgram(P.look.g); put(0, rt.flat.t, P.look, 't'); put(1, rt.a1.t, P.look, 'g1'); put(2, rt.b1.t, P.look, 'g2'); gl.uniform2f(P.look.u('res'), W, H)
    gl.uniform1f(P.look.u('speed'), speed); gl.uniform1f(P.look.u('time'), now % 60); gl.uniform1f(P.look.u('glow'), glow); gl.uniform1f(P.look.u('alpha'), alpha); gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  // ---- The name
  const k = () => 2 * STAND * Math.tan(half) / H
  const at = (q, x, y) => [(q.x + x * q.sx - W / 2) * k(), (H / 2 - q.y + y * q.sy) * k()]
  function outline(q, ch, w) {
    const { o, w: m } = GLYPHS[ch], i = w < 1 ? 0 : 1, f = clamp(w - i), a = m[i], b = m[i + 1], v = n => a[n] + (b[n] - a[n]) * f, loops = []; let n = 1, now, cur
    for (const op of o) {
      if (op === 'M') { now = [cur = [v(n), v(n + 1)]]; loops.push(now); n += 2 } else if (op === 'L') { now.push(cur = [v(n), v(n + 1)]); n += 2 }
      else if (op === 'Q') { const c = [v(n), v(n + 1)], e = [v(n + 2), v(n + 3)]; for (let s = 1; s <= 7; s++) { const t = s / 7, u = 1 - t; now.push([u * u * cur[0] + 2 * u * t * c[0] + t * t * e[0], u * u * cur[1] + 2 * u * t * c[1] + t * t * e[1]]) } cur = e; n += 4 }
    }
    return loops.map(l => { const p = l.map(([x, y]) => at(q, x, y)); return p.filter((a, i) => { const b = p[(i + 1) % p.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-4 }) })
  }
  const cutBuffer = gl.createBuffer(), cutVao = gl.createVertexArray(); gl.bindVertexArray(cutVao); gl.bindBuffer(gl.ARRAY_BUFFER, cutBuffer)
  for (const [l, n, o] of [[0, 3, 0], [1, 3, 3]]) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 24, o * 4) } gl.bindVertexArray(null)
  function carve(placed, wide) {
    const out = [], parts = []
    placed.forEach((q, i) => {
      const loops = outline(q, WORD[i], wide[i]), face = out.length / 6
      for (const p of loops) for (let j = 1; j < p.length - 1; j++) for (const a of [p[0], p[j], p[j + 1]]) out.push(a[0], a[1], 0, 0, 0, 0)
      const side = out.length / 6; let run = 0
      for (const p of loops) {
        const n = p.map((a, j) => { const b = p[(j + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
        p.forEach((a, j) => {
          const b = p[(j + 1) % p.length], m = n[j], blend = o => m[0] * o[0] + m[1] * o[1] > .8 ? [m[0] + o[0], m[1] + o[1]] : m, na = blend(n[(j + p.length - 1) % p.length]), nb = blend(n[(j + 1) % p.length])
          for (const [v, z, o] of [[a, 0, na], [b, 0, nb], [a, -DEEP, na], [a, -DEEP, na], [b, 0, nb], [b, -DEEP, nb]]) out.push(v[0], v[1], z, ...o, v === a ? run : run + Math.hypot(b[0] - a[0], b[1] - a[1]))
          run += Math.hypot(b[0] - a[0], b[1] - a[1])
        })
      }
      parts.push([face, side - face, side, out.length / 6 - side])
    })
    gl.bindBuffer(gl.ARRAY_BUFFER, cutBuffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.DYNAMIC_DRAW); return parts
  }

  let story = null, storm = 0, glow = 1
  // What you see at one moment of the flight, straight to the screen
  function scene(g, now, door, alpha, n) { draw(camera(g, door, now, n), g, now, n); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); if (alpha < 1) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA) } else gl.disable(gl.BLEND); grade(alpha, now); gl.disable(gl.BLEND) }
  const api = {
    // The film playing behind the rainy window, and which storm the flood map has reached
    feed(film, cur) { story = film; storm = cur },
    get quality() { return quality }, set quality(q) { if (q !== quality) { quality = q; if (W) build() } },
    size(w, h, ratio) { W = w; H = h; dpr = ratio; tall = h > w * 1.05; half = (tall ? 33 : 25) * RAD; roads = places.paths(tall); build() },
    point(x, y) { aim = [x, y] },
    tick(g, dt) { const e = 1 - Math.pow(.93, dt / 16.7); look = look.map((v, i) => v + (aim[i] - v) * e); const s = Math.abs(g - lastG) / Math.max(dt, 1) * 1000; lastG = g; speed += (clamp(s * 1.15 - .12, 0, 1.6) - speed) * (1 - Math.pow(.88, dt / 16.7)) },
    door: (placed, i, spot) => at(placed[i], spot[0] * placed[i].w, spot[1] * CAP),
    // Draw everything once while the page loads, so nothing has to be prepared mid-flight.
    warm(set) { for (const [letter, p] of [[0, .2], [1, .2], [2, .2]]) api.name({ ...set, letter, p }); for (const g of [2.7, 4.8, 7, 9, 11, 13]) api.view(g, 0, set.doors[0]); gl.finish() },
    // The flight at g. A jump to somewhere far away dissolves from one moving view to another.
    view(g, now, door, far) {
      if (far) { const t = smooth(.25, .75, far.t); if (t < 1) scene(far.from, now, door, 1, place(far.from)); if (t > 0) scene(far.to, now, door, t, place(far.to)); return }
      const i = DOORS.findIndex(d => g > d[0] && g < d[1]); if (i < 0) return scene(g, now, door, 1, place(g))
      scene(g, now, door, 1, i); scene(g, now, door, smooth(...DOORS[i], g), i + 1)
    },
    // The name, cut out of a thick white wall, with a world behind the letter you fly into.
    name({ placed, wide, letter, p, now, doors, atlas, g = letter * 2 + 1.15 }) {
      DEEP = mix(.42, WALL, smooth(.02, .4, p)); const first = doors[0], cam = camera(p, first, now), o = home, c = { ...cam, x: cam.x - o[0], y: cam.y - o[1], z: cam.z - o[2] }
      if (letter) { // every other letter is entered the same way, sideways from where the S is
        const j = smooth(0, 1, clamp(p / .46)), s = doors[letter]; c.x += (s[0] - first[0]) * j; c.y += (s[1] - first[1]) * j; if (p > .62) { c.x = s[0]; c.y = s[1]; c.yaw = c.pitch = c.roll = 0; c.z = Math.min(c.z, -WALL - .5) }
      }
      const inside = c.z < .13, gone = c.z < -DEEP - .15; 
      const tip = tall ? -17 * RAD * (1 - smooth(0, .5, p)) : 0
      const kusi = () => draw({ ...cam, x: c.x + o[0], y: c.y + o[1], z: c.z + o[2], pitch: c.pitch + tip }, letter ? 0 : p, now)
      const theirs = () => { const n = place(g), r = camera(g, first, now, n), t = (1 - smooth(0, 1, p)) * BACK[letter], q = Math.cos(r.pitch); draw({ ...r, x: r.x - Math.sin(r.yaw) * q * t, y: r.y - Math.sin(r.pitch) * t, z: r.z + Math.cos(r.yaw) * q * t, roll: 0 }, g, now, n) }
      // Kusi's world is only worth drawing while some of the S is on screen
      const e = at(placed[0], placed[0].w, 0), S = !letter || !inside && e[0] - c.x > -c.z * Math.tan(half) * W / H * 1.06 && e[1] - c.y < c.z * Math.tan(half) * 1.06 + 9
      if (S) kusi(); else theirs()
      const { wall } = rt, to = gone ? null : wall.f, l = lens(c, .1, 60)
      gl.bindFramebuffer(gl.FRAMEBUFFER, to); gl.viewport(0, 0, W, H); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST)
      const full = alpha => { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); grade(alpha, now); gl.disable(gl.BLEND) }
      if (gone) { full(1); return }
      gl.clearColor(1, 1, 1, 1); gl.clearStencil(inside ? 1 << letter : 0); gl.stencilMask(255); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); gl.enable(gl.STENCIL_TEST)
      const parts = carve(placed, wide); gl.useProgram(P.cut.g); gl.uniformMatrix4fv(P.cut.u('vp'), false, l.vp); gl.uniform1f(P.cut.u('deep'), DEEP); gl.uniform1f(P.cut.u('rough'), smooth(.12, .4, p)); gl.bindVertexArray(cutVao)
      const seen = i => inside ? i === letter : true
      if (!inside) { gl.colorMask(false, false, false, false); gl.stencilFunc(gl.ALWAYS, 0, 255); gl.stencilOp(gl.INVERT, gl.INVERT, gl.INVERT); parts.forEach((q, i) => { gl.stencilMask(1 << i); gl.drawArrays(gl.TRIANGLES, q[0], q[1]) }); gl.colorMask(true, true, true, true) }
      gl.stencilMask(0); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP)
      const only = i => gl.stencilFunc(gl.EQUAL, 1 << i, 1 << i)
      if (!inside && S) { only(0); full(1); if (letter && p > .04) { theirs(); gl.bindFramebuffer(gl.FRAMEBUFFER, wall.f); gl.viewport(0, 0, W, H); gl.disable(gl.DEPTH_TEST); gl.enable(gl.STENCIL_TEST) } }
      placed.forEach((q, i) => {
        if (!seen(i)) return; only(i)
        if (!i) { if (inside) full(1); return }
        const a = at(q, 0, 0), b = at(q, q.w, CAP), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2; let hw = (b[0] - a[0]) / 2 * 1.42, hh = (b[1] - a[1]) / 2 * 1.42; if (hw / hh > 8 / 9) hh = hw * 9 / 8; else hw = hh * 8 / 9
        gl.useProgram(P.pane.g); gl.uniformMatrix4fv(P.pane.u('vp'), false, l.vp); gl.uniform4f(P.pane.u('box'), cx - hw, cy - hh, cx + hw, cy + hh); gl.uniform1f(P.pane.u('z'), -DEEP); gl.uniform4f(P.pane.u('cell'), (i % 4) / 4 + .001, (i >> 2) / 2 + .002, .248, .496); gl.uniform1f(P.pane.u('a'), 1); put(0, atlas, P.pane, 't'); gl.bindVertexArray(unit); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        if (i === letter && p > .04) full(smooth(.04, .34, p))
      })
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.useProgram(P.cut.g); gl.bindVertexArray(cutVao)
      parts.forEach((q, i) => { if (seen(i)) { only(i); gl.uniform3fv(P.cut.u('glow'), LIGHT[i]); gl.drawArrays(gl.TRIANGLES, q[2], q[3]) } })
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.STENCIL_TEST); gl.stencilMask(255)
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, wall.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, rt.shut.f); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST)
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, rt.shut.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    },
  }
  return api
}
