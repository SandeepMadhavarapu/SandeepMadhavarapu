// The five places after the sea: a lamp-lit table, a window in the rain, New York from above,
// a city underground, and a desk at night. All geometry is made here, and the floods are the study's own data.
const TAU = Math.PI * 2, RAD = Math.PI / 180
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }

const NOISE = `
float hash(vec2 q){ q=fract(q*vec2(123.34,456.21)); q+=dot(q,q+45.32); return fract(q.x*q.y); }
uniform sampler2D grit; // smooth noise, looked up rather than worked out
float noise(vec2 q){ vec2 k=floor(q),f=q-k; return textureLod(grit,(k+f*f*(3.-2.*f)+.5)/256.,0.).r; }
float fbm(vec2 q){ return noise(q)*.55+noise(q*2.1+7.)*.28+noise(q*4.3+3.)*.17; }
`
const TOP = `#version 300 es
precision highp float; uniform mat4 vp; uniform vec3 eye,fog; uniform float time,dense; uniform vec2 res;` + NOISE + `
vec3 mist(vec3 c,float d){ return mix(fog,c,exp(-d*d*dense)); }
`
const FULL = `#version 300 es
void main(){ vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(v*2.-1.,0,1); }`

// Anything solid. The fourth colour number says what it is made of.
const LIT_V = TOP + `layout(location=0) in vec3 at; layout(location=1) in vec3 no; layout(location=2) in vec4 tint; out vec3 w,n; out vec4 c;
void main(){ w=at; n=no; c=tint; gl_Position=vp*vec4(at,1); }`
const LIT_F = TOP + `uniform vec3 lamp,lampC,lamp2,lamp2C,amb; uniform float grow,ghost; in vec3 w,n; in vec4 c; out vec4 o;
void main(){ vec3 v=w-eye; float d=length(v); v/=d; vec3 N=normalize(n); if(dot(N,v)>0.) N=-N; int k=int(c.a+.5); vec3 base=c.rgb; float gloss=.0, rough=24.;
  if(k==5){ if(c.r>grow) discard; float dash=.55+.45*sin(c.r*60.-time*5.); o=vec4(mix(vec3(.55,1.,.78),vec3(1.,.72,.30),c.g)*dash*1.1*(1.-ghost),1); return; }
  if(k==1){ o=vec4(mist(base,d),1); return; }
  if(k==2){ vec2 q=vec2(w.x*.55,w.z*3.2); float g=fbm(q+vec2(fbm(q*.5)*2.2,0.)), f=fbm(vec2(w.x*2.,w.z*34.)), seam=smoothstep(.0,.025,abs(fract(w.z*.42+.13)-.5)); base*=(.45+.9*g)*(.72+.5*f)*mix(.35,1.,seam); gloss=.55*(.4+f); rough=38.; }
  if(k==4){ float an=atan(w.z,w.x), g=noise(w.xz*.45+w.y*.6), h=noise(vec2(an*13.,w.y*1.3))*.65+noise(vec2(an*41.,w.y*4.1))*.35; float band=.75+.25*sin(w.y*2.6+h*5.); base*=(.35+1.1*h)*band*(.6+.7*g);
    float a=an*9., cr=abs(noise(vec2(a*1.6,w.y*.55))-.5)+abs(h-.5)*.35; float vein=smoothstep(.055,.0,cr)*smoothstep(.45,.7,noise(vec2(a*.6,w.y*.21+4.)));
    N=normalize(N+vec3(h-.5,g-.5,.5-h)*.9); vec3 l=lamp-w; float s=dot(l,l); vec3 L=l/sqrt(s); vec3 q=base*(amb+lampC*max(dot(N,L)*.6+.4,0.)/(1.+s*.004)); q+=vec3(1.,.30,.06)*vein*(1.1+.5*sin(time*1.4+w.y)); o=vec4(mist(q,d),1); return; }
  if(k==6){ float s=hash(floor(w.xz*7.)), s2=hash(floor(w.xz*7.)+9.); vec2 q=abs(fract(w.xz*7.)-.5); base=mix(base*.75,base*1.25,noise(w.xz*.8)); base+=vec3(1.,.80,.48)*step(.80,s)*s2*smoothstep(.20,.0,max(q.x,q.y))*.55*smoothstep(34.,8.,d); vec2 st=abs(fract(w.xz*vec2(1.1,.7)+.5)-.5); base+=vec3(.10,.30,.33)*smoothstep(.03,.0,min(st.x,st.y))*.35; if(N.y<.5) base=vec3(.05,.26,.29); o=vec4(mist(base*(.35+.65*max(N.y,.25))+vec3(.02,.10,.115)*pow(1.-abs(dot(N,v)),3.),d),1); return; }
  vec3 col=base*amb; for(int i=0;i<2;i++){ vec3 l=(i==0?lamp:lamp2)-w, C=i==0?lampC:lamp2C; float s=dot(l,l); vec3 L=l/sqrt(s), H=normalize(L-v); float f=1./(1.+s*.030);
    float wrap=k==3?.55:.12; col+=base*C*f*max((dot(N,L)+wrap)/(1.+wrap),0.); col+=C*f*pow(max(dot(N,H),0.),rough)*(k==3?.55:k==0?.12:gloss)*.8; }
  if(k==3){ float e=pow(1.-abs(dot(N,v)),2.); col+=base*lampC*.10*(1.+e*2.); }
  if(k==7){ float e=pow(1.-abs(dot(N,v)),2.6); o=vec4((base*e*.55+pow(max(dot(N,normalize(normalize(lamp-w)-v)),0.),60.)*lampC*.35)*ghost,1); return; }
  if(k==8){ float e=pow(abs(dot(N,v)),1.6); o=vec4(base*e*(.55+.45*noise(vec2(atan(w.z,w.x)*9.,w.y*.1+time*.05)))*exp(-d*.01),1); return; }
  if(k==2){ float sh=1.; for(int i=0;i<5;i++){ vec3 b=i==0?vec3(1.75,.48,-1.5):i==1?vec3(2.75,.48,-.95):i==2?vec3(2.05,.48,-.35):i==3?vec3(4.3,.56,-.7):vec3(-4.4,.95,-2.7); vec2 dir=normalize(b.xz-lamp.xz), q=w.xz-b.xz; float al=dot(q,dir), ac=abs(dot(q,vec2(-dir.y,dir.x))); float len=i==4?0.:2.6; sh*=1.-.72*smoothstep(b.y*1.15,b.y*.55,ac)*smoothstep(-b.y,.0,al)*smoothstep(len,len*.2,al)*(i==4?0.:1.); sh*=1.-.55*smoothstep(b.y*1.7,b.y*.8,length(q)); } col*=sh; }
  o=vec4(mist(col,d),1); }`

// Sheets of paper with something written on them
const PAGE_V = TOP + `layout(location=0) in vec2 at; uniform vec3 pos,side,up; uniform vec2 size; uniform float curl; out vec2 uv; out vec3 w,n;
void main(){ uv=vec2(at.x,1.-at.y); vec2 q=(at-.5)*size; vec3 z=normalize(cross(side,up)); float b=curl*(q.x*q.x*.10+sin(q.y*1.3+time*.6+pos.x)*.05); w=pos+side*q.x+up*q.y+z*b; n=normalize(z-side*curl*q.x*.2); gl_Position=vp*vec4(w,1); }`
const PAGE_F = TOP + `uniform sampler2D art; uniform vec3 lamp,lampC,amb; uniform vec4 cell; uniform float bars,seed,hot,folds; in vec2 uv; in vec3 w,n; out vec4 o;
void main(){ vec3 v=w-eye; float d=length(v); v/=d; vec3 N=normalize(n); float face=dot(N,v)>0.?-1.:1.; N*=face; vec3 p=face<0.?vec3(.86,.83,.77):texture(art,cell.xy+uv*cell.zw).rgb;
  if(folds>.5){ vec2 f=uv-.5; N=normalize(N+vec3(sign(f.x),0,-sign(f.y))*.10); p*=1.-.16*smoothstep(.012,.0,min(abs(f.x),abs(f.y))); }
  if(face>0.&&bars>0.){ float r=floor(uv.y*22.), y=fract(uv.y*22.), h=hash(vec2(r,seed)); if(h>.52&&r>6.&&r<20.){ float a=.12+hash(vec2(r,seed+2.))*.3, b=a+.2+hash(vec2(r,seed+5.))*.42, t=clamp(bars*1.7-r*.034,0.,1.); if(uv.x>a&&uv.x<mix(a,b,t)&&y>.12&&y<.86) p=vec3(.030,.026,.05); } }
  if(hot>0.){ vec2 q=abs(uv-vec2(.5,.243))-vec2(.40,.052); float e=max(q.x,q.y); p=mix(p,vec3(.36,1.,.74),hot*(smoothstep(.0,-.004,e)*.38+smoothstep(.007,.0,abs(e))*.8)); }
  vec3 l=lamp-w; float s=dot(l,l); vec3 L=l/sqrt(s); float k=max(dot(N,L)*.75+.25,0.)/(1.+s*.05); k=max(k,.12*max(dot(-N,L),0.)); vec3 c=p*(amb+lampC*k); o=vec4(mist(c,d),1); }`

// The window: rain on the glass, a story behind it
const PANE_V = TOP + `layout(location=0) in vec2 at; uniform vec4 box; uniform float z; out vec2 uv; out vec3 w; void main(){ uv=at; w=vec3(mix(box.xy,box.zw,at),z); gl_Position=vp*vec4(w,1); }`
const GLASS_F = TOP + `uniform sampler2D film; uniform float wake; in vec2 uv; in vec3 w; out vec4 o;
vec3 drops(vec2 q,float t,float s){ q*=s; q.y+=t*.0; vec2 a=vec2(1.,.55); vec2 g=q*a; float col=floor(g.x); g.y+=hash(vec2(col,3.))*9.+t*(.05+.09*hash(vec2(col,8.)));
  vec2 id=floor(g), f=fract(g)-.5; float h=hash(id+1.7), life=fract(h*7.+t*.07); vec2 c=vec2(h-.5,hash(id+4.)-.5)*.62; c.x+=sin(uv.y*30.+h*20.)*.04; vec2 e=(f-c)/a; float r=(.10+.16*h)*smoothstep(0.,.15,life)*smoothstep(1.,.75,life), m=smoothstep(r,r*.55,length(e*vec2(1.,.8)));
  float tr=smoothstep(.055,.02,abs(e.x))*step(0.,e.y)*smoothstep(.75,.0,e.y)*step(.62,h); return vec3(e*m*3.2+vec2(e.x,0.)*tr*3.,max(m,tr*.5)); }
void main(){ vec3 a=drops(uv*vec2(1.78,1.),time,9.), b=drops(uv*vec2(1.78,1.)+3.1,time*1.3,17.); vec2 k=a.xy*.055+b.xy*.032; vec2 q=clamp(uv-k,.004,.996); vec3 c=texture(film,q).rgb;
  float m=max(a.z,b.z); c=c*(1.+m*.28)+m*pow(max(0.,.5+k.y*9.),3.)*.22; vec3 dim=mix(vec3(dot(c,vec3(.3,.5,.2)))*vec3(.40,.58,1.),c,.25)*.34; c=mix(dim,c*.74,wake); o=vec4(c,1); }`

// Boxes with lit windows, for both cities
const BOX_V = TOP + `layout(location=0) in vec3 at; layout(location=1) in vec3 no; layout(location=2) in vec3 pos; layout(location=3) in vec4 size; layout(location=4) in vec4 rnd; out vec3 w,n,q; flat out vec4 r; flat out vec3 s;
void main(){ float c=cos(size.w),d=sin(size.w); vec3 p=at*size.xyz; q=p; s=size.xyz; r=rnd; w=pos+vec3(c*p.x-d*p.z,p.y,d*p.x+c*p.z); n=vec3(c*no.x-d*no.z,no.y,d*no.x+c*no.z); gl_Position=vp*vec4(w,1); }`
const BOX_F = TOP + `uniform float style,count; uniform vec3 lamp; in vec3 w,n,q; flat in vec4 r; flat in vec3 s; out vec4 o;
void main(){ float d=length(w-eye); vec3 N=normalize(n); float top=step(.5,N.y); vec2 g=abs(N.y)>.5?q.xz:vec2(abs(q.x*0.+dot(q.xz,vec2(1.)))*1.,q.y);
  if(style<.5){ vec2 k=vec2(g.x*9.,q.y*11.), id=floor(k), f=fract(k); float on=step(.62,hash(id+r.x*91.))*step(.2,f.x)*step(f.x,.8)*step(.25,f.y)*step(f.y,.8)*(1.-top); vec3 c=vec3(.10,.42,.46)*(.42+.40*N.x+.45*N.y)+vec3(.04,.20,.22)*q.y*.4; c+=mix(vec3(1.,.78,.42),vec3(.55,.95,1.),step(.7,r.y))*on*.62*smoothstep(60.,14.,d); o=vec4(mist(c,d),1); return; }
  float cell=.42; vec2 e=vec2(abs(N.x)>abs(N.z)?0.:0.); vec3 a=q; float along=abs(dot(vec2(a.x,a.z),vec2(1.))); vec2 k=vec2(along/cell+.02,a.y/cell), id=floor(k), f=fract(k); float dark=step(1.5,r.w), n12=r.w-2., lit=mix(1.,smoothstep(n12+.0,n12+.35,count),dark);
  float pane=smoothstep(.16,.20,f.x)*smoothstep(.84,.80,f.x)*smoothstep(.20,.24,f.y)*smoothstep(.80,.76,f.y)*(1.-top)*step(a.y,s.y-.12); float on=step(mix(.36,.06,dark),hash(id+floor(r.x*77.)+N.xz*3.));
  vec3 l=lamp-w; vec3 L=normalize(l); vec3 wall=mix(vec3(.62,.42,.28),vec3(.30,.40,.42),r.y)*(.16+.75*max(dot(N,L),0.)+.10*top); vec3 glow=mix(vec3(1.,.66,.26),vec3(1.,.86,.55),hash(id*3.+r.x*9.));
  vec3 c=mix(wall,vec3(.012,.012,.018),pane); c+=glow*pane*on*lit*(.95+.12*sin(time*3.+hash(id)*60.)); c+=vec3(1.,.55,.2)*.05*lit*(1.-top); c+=dark*(1.-lit)*vec3(.35,.02,.02)*(top*.9+.10)*(.6+.4*sin(time*4.+r.x*20.)); o=vec4(mist(c,d),1); }`

// Light standing on the map: how deep each measured flood was
const BEAM_V = TOP + `layout(location=0) in vec3 at; layout(location=2) in vec4 spot; layout(location=3) in vec2 kind; uniform float cur,ring,dim; out float h,a,age; out vec2 q; flat out float yellow;
void main(){ age=cur-spot.w; yellow=kind.x; float pop=clamp(age*2.2,0.,1.); pop=pop*(2.-pop); vec3 p=vec3(spot.x,.42,spot.z); if(ring>.5){ float r=.25+clamp(age,0.,2.6)*1.25; p.xz+=at.xz*r*2.; q=at.xz*2.; h=0.; } else { float len=(.9+sqrt(spot.y)*.85)*pop, wide=mix(.075,.12,yellow); p+=vec3(at.x*wide*2.,at.y*len,at.z*wide*2.); h=at.y; q=vec2(0); } a=dim; gl_Position=age<0.?vec4(9,9,9,1):vp*vec4(p,1); }`
const BEAM_F = TOP + `uniform float ring; in float h,a,age; in vec2 q; flat in float yellow; out vec4 o; void main(){ vec3 c=mix(vec3(.42,.78,.82),vec3(1.,.78,.16),yellow); if(ring>.5){ float r=length(q); o=vec4(c*smoothstep(.10,.0,abs(r-.88))*max(0.,1.-age/2.6)*.9*a,1); return; }
  float f=1.-h; o=vec4(c*(.16+f*f*mix(.75,1.35,yellow)+.5*smoothstep(.08,.0,h))*(1.+1.2*max(0.,1.-age))*a,1); }`
const RAIN_V = TOP + `layout(location=0) in vec4 r; uniform float fade; out float a; void main(){ vec3 box=vec3(26,22,26); vec3 b=r.xyz*box; b.y-=time*(17.+r.w*8.); vec3 p=mod(b-eye,box)-box*.5; p+=eye; float tail=float(gl_VertexID&1); p.y+=tail*(.45+r.w*.5); p.x+=tail*.05; a=(1.-tail)*fade*(.25+.4*r.w)*smoothstep(13.,4.,length(p-eye)); gl_Position=p.y<.1?vec4(9,9,9,1):vp*vec4(p,1); }`
const RAIN_F = `#version 300 es
precision mediump float; in float a; out vec4 o; void main(){ o=vec4(vec3(.62,.82,.92)*a,1); }`
const BAY_F = TOP + `in vec2 uv; in vec3 w; out vec4 o; void main(){ vec3 v=w-eye; float d=length(v); v/=d; vec2 g=vec2(0); for(int i=0;i<2;i++){ vec2 q=w.xz*(i==0?1.3:2.3)+float(i)*4., id=floor(q), f=fract(q)-.5; float h=hash(id+float(i)*7.), t=fract(time*(.55+h*.4)+h*9.), r=length(f-(vec2(h,hash(id+5.))-.5)*.4); g+=normalize(f+.001)*sin((r-t*.45)*46.)*smoothstep(.09,.0,abs(r-t*.45))*(1.-t); }
  g*=smoothstep(40.,8.,d); float line=smoothstep(.06,.0,abs(fract(fbm(w.xz*.055)*9.)-.5)); vec3 N=normalize(vec3(g.x*.35,1.,g.y*.35)); float F=.04+.96*pow(1.-max(dot(N,-v),0.),5.); vec3 c=vec3(.004,.026,.040)+vec3(.02,.10,.115)*line*.30+vec3(.05,.20,.24)*F+vec3(.5,.8,.85)*max(0.,g.x*.5+g.y*.3)*.22; o=vec4(mist(c,d),1); }`

// Outside the clerk's window: a city too far away to focus on
const DUSK_F = TOP + `uniform vec3 right,up,ahead; uniform vec2 lens; uniform float style; out vec4 o;
void main(){ vec2 q=gl_FragCoord.xy/res*2.-1.; vec3 d=normalize(ahead+right*q.x*lens.x+up*q.y*lens.y); if(style<.5){ o=vec4(fog,1); return; }
  vec2 p=vec2(atan(d.x,-d.z),d.y); vec3 c=mix(vec3(.085,.045,.135),vec3(.018,.014,.045),smoothstep(-.05,.55,p.y)); c+=vec3(.26,.10,.16)*exp(-abs(p.y+.02)*9.)*.5;
  for(int l=0;l<3;l++){ float s=l==0?9.:l==1?14.:22.; vec2 g=p*s+float(l)*13.7, id=floor(g), f=fract(g)-.5; float h=hash(id), k=hash(id+3.3); vec2 e=f-(vec2(k,hash(id+8.))-.5)*.5; float r=.16+.17*h, m=smoothstep(r,r-.05,length(e)); float y=(id.y+.5-float(l)*13.7)/s; float band=smoothstep(.22,.02,y)*smoothstep(-.32,-.10,y);
    vec3 col=k<.45?vec3(1.,.62,.26):k<.7?vec3(1.,.80,.52):k<.86?vec3(.62,.50,1.):vec3(1.,.36,.34); c+=col*m*step(.50,h)*band*(.10+.20*k)*(.8+.4*smoothstep(r-.12,r-.03,length(e)))*(.85+.15*sin(time*.8+h*50.)); }
  o=vec4(c,1); }`

export function createPlaces(gl, { program, buffer, array, unit, none, rand, light }, floods) {
  const P = { lit: program(LIT_V, LIT_F), page: program(PAGE_V, PAGE_F), glass: program(PANE_V, GLASS_F), box: program(BOX_V, BOX_F), beam: program(BEAM_V, BEAM_F), rain: program(RAIN_V, RAIN_F), bay: program(TOP + `layout(location=0) in vec2 at; out vec2 uv; out vec3 w; void main(){ uv=at; w=vec3((at.x-.5)*160.,0.,(at.y-.5)*160.); gl_Position=vp*vec4(w,1); }`, BAY_F), dusk: program(FULL, DUSK_F) }

  const grit = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, grit); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, Uint8Array.from({ length: 65536 }, () => rand() * 256))
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR)
  // ---- Shapes
  const maker = () => { const v = []; const api = {
    tri(a, b, c, col, na, nb, nc) { if (!na) { const x = b.map((q, i) => q - a[i]), y = c.map((q, i) => q - a[i]); let n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; const l = Math.hypot(...n) || 1; na = nb = nc = n.map(q => q / l) } v.push(...a, ...na, ...col, ...b, ...nb, ...col, ...c, ...nc, ...col) },
    quad(a, b, c, d, col) { api.tri(a, b, c, col); api.tri(a, c, d, col) },
    box(x, y, z, w, h, d, col) { const X = x + w, Y = y + h, Z = z + d; api.quad([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z], col); api.quad([X, y, z], [x, y, z], [x, Y, z], [X, Y, z], col); api.quad([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z], col); api.quad([x, y, z], [X, y, z], [X, y, Z], [x, y, Z], col); api.quad([X, y, Z], [X, y, z], [X, Y, z], [X, Y, Z], col); api.quad([x, y, z], [x, y, Z], [x, Y, Z], [x, Y, z], col) },
    lathe(cx, cy, cz, prof, col, seg = 40, wob = null) { for (let j = 0; j < prof.length - 1; j++) { const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], l = Math.hypot(r1 - r0, y1 - y0) || 1, nr = (y1 - y0) / l, ny = (r0 - r1) / l; for (let i = 0; i < seg; i++) { const p = (k, r, y) => { const a = k % seg / seg * TAU, q = wob ? wob(a, r, y) : [r, y]; return [[cx + Math.cos(a) * q[0], cy + q[1], cz + Math.sin(a) * q[0]], [Math.cos(a) * nr, ny, Math.sin(a) * nr]] }, [a, na] = p(i, r0, y0), [b, nb] = p(i + 1, r0, y0), [c, nc] = p(i + 1, r1, y1), [d, nd] = p(i, r1, y1); api.tri(a, c, b, col, na, nc, nb); api.tri(a, d, c, col, na, nd, nc) } } },
    done() { return { vao: array([[buffer(new Float32Array(v)), [[0, 3, 0], [1, 3, 3], [2, 4, 6]], 10]]), n: v.length / 10 } } }; return api }

  // ---- The table and the window
  const WIN = { x: 2.2, y: 4.35, z: -8, w: 7.2, h: 4.05 }
  let m = maker()
  m.quad([-13, 0, 5.4], [13, 0, 5.4], [13, 0, -6.2], [-13, 0, -6.2], [.44, .23, .115, 2]); m.quad([-30, -6, -8.03], [30, -6, -8.03], [30, 14, -8.03], [-30, 14, -8.03], [.12, .125, .20, 0])
  { const { x, y, z, w, h } = WIN, L = x - w / 2, R = x + w / 2, B = y - h / 2, T = y + h / 2, c = [.30, .235, .20, 0]; m.box(L - .3, B - .3, z - .1, .3, h + .6, .42, c); m.box(R, B - .3, z - .1, .3, h + .6, .42, c); m.box(L, T, z - .1, w, .3, .42, c); m.box(L - .5, B - .32, z - .1, w + 1, .32, 1.05, c)
    m.box(R - 1.55, B, z + .32, 1.15, .07, .42, [.85, .60, .16, 0]); m.box(R - 1.5, B + .07, z + .34, 1.02, .05, .38, [.9, .88, .82, 0]); m.box(L - 6.2, B - 3.6, z + .05, 5.2, 6.2, .5, [.055, .062, .10, 0]) }
  const bottles = [[1.75, -1.5], [2.75, -.95], [2.05, -.35]]
  for (const [x, z] of bottles) { m.lathe(x, 0, z, [[0, .01], [.45, .01], [.48, .06], [.48, 1.22], [.45, 1.32], [.39, 1.38], [.39, 1.44]], [.80, .27, .05, 3]); m.lathe(x, 0, z, [[.488, .26], [.488, 1.04]], [.93, .91, .87, 0]); m.lathe(x, 0, z, [[.40, 1.42], [.46, 1.44], [.46, 1.80], [.43, 1.85], [0, 1.86]], [.90, .89, .87, 0]) }
  const LAMP = [-4.4, 3.1, -2.7]
  m.lathe(-4.4, 0, -2.7, [[0, .01], [.62, .01], [.66, .08], [.92, .5], [1.0, .95], [.85, 1.4], [.42, 1.72], [.16, 1.85], [.13, 2.35]], [.26, .20, .17, 0], 48); m.lathe(-4.4, 0, -2.7, [[1.62, 2.2], [1.02, 3.95]], [1.0, .70, .36, 1], 48); m.lathe(-4.4, 0, -2.7, [[1.02, 3.95], [0, 3.95]], [.9, .62, .34, 1], 48)
  const arc = (a, b, lift, miss) => { let last; for (let i = 0; i <= 44; i++) { const t = i / 44, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * lift, a[2] + (b[2] - a[2]) * t]; if (last) { const c = [t, miss, 0, 5], h = .014; m.quad([last[0], last[1] - h, last[2]], [p[0], p[1] - h, p[2]], [p[0], p[1] + h, p[2]], [last[0], last[1] + h, last[2]], c); m.quad([last[0], last[1], last[2] - h], [p[0], p[1], p[2] - h], [p[0], p[1], p[2] + h], [last[0], last[1], last[2] + h], c) } last = p } }
  arc([.72, .04, -.35], [1.75, 1.95, -1.5], .75, 0); arc([.80, .04, .15], [2.75, 1.95, -.95], .85, 0); arc([.88, .04, .62], [2.05, 1.95, -.35], .55, 1)
  const room = m.done(); m = maker(); m.lathe(4.3, 0, -.7, [[0, .05], [.46, .05], [.50, .1], [.58, 1.5]], [.62, .70, .80, 7]); m.lathe(4.3, 0, -.7, [[.45, .12], [.54, 1.0], [0, 1.0]], [.55, .62, .70, 7]); const glass = m.done()

  // ---- New York, from the study's coordinates
  const K = 150, geo = ([x, y]) => [(x + 73.93) * .757 * K, -(y - 40.715) * K]
  const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
  const within = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c }
  function clip(p) { // exact fill: slice at every point of the coast, then join the shore on the left to the shore on the right
    const out = [], cuts = [...new Set(p.map(q => q[1]))].sort((a, b) => a - b), edges = p.map((a, i) => [a, p[(i + 1) % p.length]]).filter(([a, b]) => a[1] !== b[1])
    for (let i = 0; i < cuts.length - 1; i++) {
      const y0 = cuts[i], y1 = cuts[i + 1], m = (y0 + y1) / 2, X = ([a, b], y) => a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1])
      const hit = edges.filter(([a, b]) => a[1] > m !== b[1] > m).sort((a, b) => X(a, m) - X(b, m))
      for (let j = 0; j + 1 < hit.length; j += 2) { const a = [X(hit[j], y0), y0], b = [X(hit[j + 1], y0), y0], c = [X(hit[j + 1], y1), y1], d = [X(hit[j], y1), y1]; out.push([a, b, c], [a, c, d]) }
    }
    return out
  }
  const coast = floods.land.map(p => p.slice(0, -1).map(geo)); m = maker(); const TEAL = [.075, .40, .43, 6]
  for (const p of coast) { for (const [a, b, c] of clip(p)) m.tri([a[0], .38, a[1]], [c[0], .38, c[1]], [b[0], .38, b[1]], TEAL, [0, 1, 0], [0, 1, 0], [0, 1, 0]); p.forEach((a, i) => { const b = p[(i + 1) % p.length]; m.quad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], .38, b[1]], [a[0], .38, a[1]], TEAL) }) }
  const land = m.done(), cube = []; { const c = maker(); const V = []; const f = [[[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]]]; for (const [n, s, t] of f) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { const q = [0, 1, 2].map(i => (n[i] + s[i] * a + t[i] * b) / 2); V.push(q[0], q[1] + .5, q[2], ...n) } cube.push(...V) }
  const cubeBuffer = buffer(new Float32Array(cube)), city = list => ({ n: list.length, vao: array([[cubeBuffer, [[0, 3, 0], [1, 3, 3]], 6], [buffer(new Float32Array(list.flat())), [[2, 3, 0], [3, 4, 3], [4, 4, 7]], 11, 1]]) })
  const towers = [], big = coast.map((p, i) => [p, i]).filter(([p]) => p.length > 60), hubs = [[-73.985, 40.755, 3.1], [-74.010, 40.709, 2.6], [-73.985, 40.692, 1.1], [-73.945, 40.748, 1.2]].map(([x, y, h]) => [...geo([x, y]), h])
  for (let i = 0, want = light ? 1500 : 3600; i < want * 40 && towers.length < want; i++) { const x = (rand() - .5) * 46, z = (rand() - .5) * 48; const near = Math.max(...hubs.map(([a, b, h]) => h * Math.exp(-((x - a) ** 2 + (z - b) ** 2) / 5))), keep = .10 + near; if (rand() > keep || !big.some(([p]) => within(p, x, z))) continue; const h = .06 + rand() * .22 + near * Math.pow(rand(), 1.6); towers.push([x, .38, z, .12 + rand() * .17, h, .12 + rand() * .17, .5, rand(), rand(), 0, 0]) }
  for (let i = 0; i < (light ? 260 : 620); i++) { const a = rand() * TAU, r = .35 + Math.pow(rand(), .7) * 5.5, x = 3.4 + Math.cos(a) * r, z = 1.9 + Math.sin(a) * r; if (big.some(([p]) => within(p, x, z))) towers.push([x, .38, z, .14 + rand() * .2, .14 + rand() * .5, .14 + rand() * .2, .5, rand(), rand(), 0, 0]) }
  const skyline = city(towers), spots = floods.floods.map(f => { const [x, z] = geo(f); return [x, f[3], z, f[4], f[2], 0] }), spotBuffer = buffer(new Float32Array(spots.flat())), beams = array([[cubeBuffer, [[0, 3, 0]], 6], [spotBuffer, [[2, 4, 0], [3, 2, 4]], 6, 1]]), flat = buffer(new Float32Array([-.5, 0, -.5, .5, 0, -.5, -.5, 0, .5, .5, 0, .5])), rings = array([[flat, [[0, 3, 0]], 3], [spotBuffer, [[2, 4, 0], [3, 2, 4]], 6, 1]])
  const wet = light ? 1600 : 4200, rain = array([[buffer(Float32Array.from({ length: wet * 4 }, rand)), [[0, 4, 0]], 4, 1]])

  // ---- Under the ground: nine levels around one shaft
  m = maker(); const step = 6, IN = 12, OUT = 24, prof = []; for (let k = 8; k >= 0; k--) { const y = -k * step; prof.push([IN, y - 1.4], [IN - .2, y], [OUT, y], [OUT + 1, y + 4.6]) } prof.push([IN, 4.6], [IN - 2, 7], [4.5, 9], [4, 26])
  const rough = (a, r, y) => { const s = Math.sin(a * 7 + y) * .5 + Math.sin(a * 13 - y * .7) * .35 + Math.sin(a * 29 + y * 2.1) * .2; return [r + s * (r > 20 ? 1.1 : .45), y] }
  const fine = []; prof.forEach((p, i) => { fine.push(p); const q = prof[i + 1]; if (q && Math.abs(q[0] - p[0]) > 8) for (let t = 1; t < 5; t++) fine.push([p[0] + (q[0] - p[0]) * t / 5, p[1] + (q[1] - p[1]) * t / 5]) })
  m.lathe(0, 0, 0, fine, [.34, .165, .095, 4], light ? 72 : 120, rough)
  m.box(3.0, -52, -4.1, .07, 74, .07, [.10, .08, .07, 0]); m.box(4.4, -52, -4.1, .07, 74, .07, [.10, .08, .07, 0]); const cave = m.done()
  m = maker(); m.box(3.05, 0, -4.7, 1.36, 1.7, 1.3, [1.0, .66, .28, 1]); const lift = m.done()
  m = maker(); m.lathe(0, 0, 0, [[3.4, 26], [10.5, -50]], [.17, .10, .055, 8], 48); const shaft = m.done()
  const GOAL = [5, -4 * step + 2.1, -12.6], blocks = [[GOAL[0], -24, -13.6, 2.6, 4.4, 1.9, 0, .3, .2, 0, 0]]; let dark = 0
  for (let k = 0; k < 9; k++) for (let i = 0, n = light ? 26 : 44; i < n; i++) { const a = rand() * TAU, r = 13.6 + Math.pow(rand(), .8) * 8, x = Math.cos(a) * r, z = Math.sin(a) * r; if (k === 4 && Math.hypot(x - 5, z + 13.6) < 2.8) continue; if (blocks.some(b => b[1] === -k * step && Math.hypot(b[0] - x, b[2] - z) < 1.55)) continue; const front = (k === 3 || k === 4) && z < -8 && x > -7 && x < 16 && r < 18.5 && dark < 12; blocks.push([x, -k * step, z, 1.26 + (rand() * 2 | 0) * .42, 1.26 + (rand() * 6 | 0) * .42, 1.26, -a + Math.PI / 2, rand(), rand(), 0, front ? 2 + dark++ : 0]) }
  const under = city(blocks); m = maker(); m.quad([GOAL[0] - .78, GOAL[1] - .55, GOAL[2] + .02], [GOAL[0] + .78, GOAL[1] - .55, GOAL[2] + .02], [GOAL[0] + .78, GOAL[1] + .55, GOAL[2] + .02], [GOAL[0] - .78, GOAL[1] + .55, GOAL[2] + .02], [1.0, .86, .62, 1]); const pane = m.done()

  // ---- The clerk's desk
  m = maker(); m.quad([-20, 0, 9], [20, 0, 9], [20, 0, -5.5], [-20, 0, -5.5], [.20, .115, .135, 2]); { const c = [.045, .036, .065, 0]; m.box(-20, 0, -5.7, 40, .5, .25, c); for (const x of [-6.6, -.2, 6.2]) m.box(x, 0, -5.6, .22, 12, .2, c) }
  m.lathe(5.9, 0, -2.2, [[0, .02], [.42, .02], [.46, 1.15]], [.12, .11, .15, 0]); for (const [x, z, h] of [[5.7, -2.3, 1.9], [6.0, -2.1, 2.15], [6.1, -2.35, 1.75]]) m.lathe(x, 0, z, [[.05, .1], [.05, h]], [.75, .72, .8, 0], 10); for (let i = 0; i < 9; i++) m.box(-6.8 + (i * 37 % 5) * .04, i * .11, -3.4 + (i * 53 % 7) * .03, 2.3, .095, 1.7, [.66, .62, .60, 0]); const desk = m.done()
  const pages = [[1.95, 2.55, .2, 2, 0, 1, 1], [4.6, 2.7, -.3, -14, 0, 2, 1]]; for (let i = 0; i < (light ? 9 : 15); i++) { const a = i * 2.4, r = 3.2 + (i % 5) * 1.1; pages.push([1.6 + Math.cos(a) * r * 1.35, 3.1 + Math.sin(a * 1.7) * 1.9, -3.1 - (i % 6) * .35 + Math.sin(a) * .8, Math.sin(a * 3) * 38, Math.cos(a * 5) * 16, 3 + i % 2, 0]) }

  // ---- Everything written on paper
  const art = gl.createTexture()
  function write() {
    const c = document.createElement('canvas'), g = c.getContext('2d'), W = 768, H = 1024; c.width = W * 2; c.height = H * 2; const font = (w, s) => { g.font = `${w} ${s}px Schibsted,Arial,sans-serif` }, bar = (x, y, w, h = 16, a = .32) => { g.fillStyle = `rgba(40,36,48,${a})`; g.fillRect(x, y, w, h) }
    const sheet = (i, paper) => { g.setTransform(1, 0, 0, 1, i % 2 * W, (i >> 1) * H); g.fillStyle = paper; g.fillRect(0, 0, W, H); g.fillStyle = '#1b1720' }
    sheet(0, '#f3efe4'); font(800, 62); g.fillText('Going home', 60, 122); font(500, 30); g.fillText('Medicines to take. Sample sheet.', 60, 172); bar(60, 206, W - 120, 4, .8)
    ;['Morning', 'Midday', 'Night'].forEach((t, k) => { const y = 270 + k * 205; font(700, 40); g.fillStyle = '#1b1720'; g.fillText(t, 60, y + 34); if (k < 2) { bar(60, y + 66, 420); bar(60, y + 98, 330) } else { g.save(); g.filter = 'blur(7px)'; bar(60, y + 62, 430, 26, .5); bar(60, y + 100, 300, 24, .45); g.restore(); g.filter = 'none' } g.lineWidth = 5; g.strokeStyle = k < 2 ? '#1e8f63' : '#c77a1c'; g.strokeRect(W - 150, y + 20, 78, 78); if (k < 2) { g.beginPath(); g.moveTo(W - 134, y + 60); g.lineTo(W - 116, y + 80); g.lineTo(W - 86, y + 38); g.stroke() } else { font(800, 60); g.fillStyle = '#c77a1c'; g.fillText('?', W - 127, y + 81) } bar(60, y + 150, W - 120, 2, .4) }); bar(60, 900, 360); bar(60, 932, 260)
    ;[['48213', 1], ['48231', 2]].forEach(([n, i]) => { sheet(i, '#f6f1e6'); font(800, 46); g.fillText(i === 1 ? 'Payment advice' : 'Remittance letter', 60, 96); font(500, 26); g.fillText('Sample document', 60, 138); font(600, 27); g.fillText('Payer reference', 90, 232); font(800, 58); g.fillText(n, 420, 270 - 4); for (let r = 7; r < 21; r++) { const y = r / 22 * H + 14; bar(60, y, 130 + r * 37 % 90, 18, .5); bar(240, y, 160 + r * 71 % 270, 18, .28) } })
    sheet(3, '#ece6da'); font(800, 44); g.fillText('Claim form', 60, 96); for (let r = 4; r < 21; r++) { const y = r / 22 * H + 14; bar(60, y, 200 + r * 53 % 420, 18, r % 4 ? .28 : .55) }
    g.setTransform(1, 0, 0, 1, 0, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, art); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }
  write()

  const D = d => d * RAD
  // Where the camera goes in each place: g, x, y, z, yaw, pitch
  const paths = tall => [null,
    [[4.0, .15, .95, .45, 0, D(-86)], [4.3, .1, 1.7, .7, 0, D(-80)], ...(tall ? [[5, .9, 4.6, 6.6, D(2), D(-37)], [5.3, 1.0, 4.5, 6.2, D(2), D(-36)]] : [[5, -.9, 3.5, 5.7, D(7), D(-22)], [5.3, -.75, 3.4, 5.3, D(7), D(-21)]]), [6.25, 1.2, 4.0, .2, D(4), D(-3)],
      ...(tall ? [[7, 1.15, 3.55, -4.7, 0, 0], [7.3, 1.15, 3.6, -5.0, 0, 0]] : [[7, WIN.x - .75, WIN.y - .12, -2.75, D(2), 0], [7.3, WIN.x - .6, WIN.y - .1, -3.0, D(2), 0]]), [7.85, WIN.x, WIN.y, -6.4, 0, 0], [8.2, WIN.x, WIN.y, -7.75, 0, 0]],
    [[7.8, -1, 37, 27, 0, D(-62)], [8.2, -1.5, 31, 27, D(1), D(-58)], ...(tall ? [[9, -1, 17, 27, D(3), D(-43)], [9.3, -.5, 16.4, 25.6, D(4), D(-43)]] : [[9, -7.2, 14.2, 23.5, D(11), D(-34)], [9.3, -6.2, 13.4, 22.2, D(11), D(-34)]]), [9.75, 1.5, 6.4, 9, D(9), D(-44)], [10.2, 3.4, .42, 2.2, D(5), D(-76)]],
    [[9.9, 0, 13, .5, 0, D(-84)], [10.25, 0, 5, 2.5, 0, D(-66)], ...(tall ? [[11, 1.5, -15, 9.5, D(4), D(-30)], [11.3, 1.7, -15.8, 8.8, D(4), D(-28)]] : [[11, -3.2, -14.6, 9.4, D(12), D(-21)], [11.3, -2.7, -15.4, 8.7, D(12), D(-20)]]), [11.85, GOAL[0] - .4, GOAL[1] + .1, -6.5, D(2), 0], [12.25, GOAL[0], GOAL[1], GOAL[2] + .42, 0, 0]],
    [[11.95, 2.0, 1.75, .62, D(9), 0], [12.3, 1.9, 2.0, 1.7, D(8), 0], ...(tall ? [[13, 2.7, 1.9, 7.4, D(2), D(-3)], [13.3, 2.8, 1.95, 7.1, D(2), D(-3)]] : [[13, .35, 2.7, 6.9, D(3), D(-1)], [13.3, .45, 2.7, 6.6, D(3), D(-1)]])]]
  // Words in each place
  const tags = [{ a: 'Matches the sheet', b: 'Bottle checked', x: .95, y: 2.55, z: -1.6, tall: [-.7, 2.8], set: 1, w: 2.1, from: 4.72, to: 5.75 }, { a: 'Matches the sheet', b: 'Bottle checked', x: 3.05, y: 2.0, z: -1.0, tall: [1.15, 2.3], set: 1, w: 2.1, from: 4.8, to: 5.75 }, { a: 'Can’t read this dose', b: 'Asks a person', x: 2.2, y: .02, z: .75, tall: [.95, .05], set: 1, w: 2.1, from: 4.9, to: 5.75, warn: true },
    { a: 'These two disagree', b: 'A clerk decides', x: 2.35, y: 4.22, z: .25, tall: [1.45, 4.3], set: 4, w: 2.5, from: 12.75, to: 99 }]

  const scenes = [null, { near: .05, far: 80, fog: [.010, .011, .022], dense: .0016, sway: .30, glow: .5 }, { near: .06, far: 260, fog: [.012, .060, .085], dense: .00020, sway: 1.1, glow: .7 }, { near: .06, far: 200, fog: [.050, .022, .013], dense: .00030, sway: .9, glow: .7 }, { near: .06, far: 90, fog: [.030, .020, .060], dense: .0009, sway: .32, glow: .6 }]
  function draw(n, l, g, now, w, h, film, cur) {
    const sc = scenes[n], use = p => { gl.useProgram(p.g); gl.uniformMatrix4fv(p.u('vp'), false, l.vp); gl.uniform3fv(p.u('eye'), l.e); gl.uniform3fv(p.u('fog'), sc.fog); gl.uniform1f(p.u('dense'), sc.dense); gl.uniform1f(p.u('time'), now % 900); gl.uniform2f(p.u('res'), w, h); gl.uniform1i(p.u('grit'), 5); return p }
    const mesh = q => { gl.bindVertexArray(q.vao); gl.drawArrays(gl.TRIANGLES, 0, q.n) }, tex = (p, t, name) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u(name), 0) }, v3 = (p, k, v) => gl.uniform3fv(p.u(k), v), f = (p, k, v) => gl.uniform1f(p.u(k), v)
    const back = () => { const p = use(P.dusk); v3(p, 'right', l.r); v3(p, 'up', l.u); v3(p, 'ahead', l.f); gl.uniform2f(p.u('lens'), l.tx, l.ty); f(p, 'style', n === 4 ? 1 : 0); gl.bindVertexArray(none); gl.depthMask(false); gl.depthRange(1, 1); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthRange(0, 1); gl.depthMask(true) }
    const sheet = (p, x, y, z, yaw, tip, roll, sw, sh, cell, o = {}) => { const a = yaw * RAD, b = tip * RAD, r = roll * RAD, s = [Math.cos(a), 0, -Math.sin(a)], F = [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)], u = [F[1] * s[2] - F[2] * s[1], F[2] * s[0] - F[0] * s[2], F[0] * s[1] - F[1] * s[0]], c = Math.cos(r), d = Math.sin(r); v3(p, 'pos', [x, y, z]); v3(p, 'side', s.map((q, i) => q * c + u[i] * d)); v3(p, 'up', u.map((q, i) => q * c - s[i] * d)); gl.uniform2f(p.u('size'), sw, sh); gl.uniform4f(p.u('cell'), cell % 2 * .5, (cell >> 1) * .5, .5, .5); f(p, 'bars', o.bars || 0); f(p, 'seed', o.seed || 0); f(p, 'hot', o.hot || 0); f(p, 'folds', o.folds || 0); f(p, 'curl', o.curl || 0); gl.bindVertexArray(unit); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) }
    gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, grit)
    if (n === 1) {
      const wake = smooth(5.7, 6.9, g), flick = 1 + Math.sin(now * 9) * .012 + Math.sin(now * 23) * .008, lamp = [1.75 * flick, 1.08 * flick, .56 * flick], p = use(P.lit); v3(p, 'lamp', LAMP); v3(p, 'lampC', lamp); v3(p, 'lamp2', [2.5 + (WIN.x - 2.5) * wake, 5.5 + (WIN.y - 5.5) * wake, 7 + (WIN.z - 5.4) * wake]); v3(p, 'lamp2C', [1.25 - wake * .35, 1.02 - wake * .36, .86 - wake * .43]); v3(p, 'amb', [.13, .115, .13]); f(p, 'grow', smooth(4.55, 5.05, g) * 1.02); f(p, 'ghost', smooth(5.5, 5.9, g)); mesh(room)
      const q = use(P.page); tex(q, art, 'art'); v3(q, 'lamp', LAMP); v3(q, 'lampC', lamp.map(v => v * (1.75 + .55 * (1 - smooth(4.1, 4.9, g))))); v3(q, 'amb', [.10, .10, .14].map(v => v + .30 * (1 - smooth(4.05, 4.6, g)))); sheet(q, .1, .02, .25, -14, 90, 0, 2.3, 3.07, 0, { folds: 1 })
      const r = use(P.glass); tex(r, film, 'film'); gl.uniform4f(r.u('box'), WIN.x - WIN.w / 2, WIN.y - WIN.h / 2, WIN.x + WIN.w / 2, WIN.y + WIN.h / 2); f(r, 'z', WIN.z); f(r, 'wake', wake); gl.bindVertexArray(unit); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); back()
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); const s = use(P.lit); f(s, 'ghost', 1); v3(s, 'lamp', LAMP); v3(s, 'lampC', lamp); mesh(glass); gl.depthMask(true)
    } else if (n === 2) {
      const p = use(P.box); f(p, 'style', 0); gl.bindVertexArray(skyline.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, skyline.n); use(P.lit); mesh(land); use(P.bay); gl.bindVertexArray(unit); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); back()
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); const b = use(P.beam); f(b, 'cur', cur); f(b, 'dim', 1 - .9 * smooth(9.35, 9.75, g)); f(b, 'ring', 0); gl.bindVertexArray(beams); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, spots.length); f(b, 'ring', 1); gl.bindVertexArray(rings); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, spots.length)
      const r = use(P.rain); f(r, 'fade', 1); gl.bindVertexArray(rain); gl.drawArraysInstanced(gl.LINES, 0, 2, wet); gl.depthMask(true)
    } else if (n === 3) {
      const loop = now % 11, count = g < 10.7 ? 0 : loop < 2.2 ? 0 : (loop - 2.2) * 2.6, y = -14 - Math.sin(now * .22) * 15, b = use(P.box); f(b, 'style', 1); f(b, 'count', count); v3(b, 'lamp', [0, 8, 4]); gl.bindVertexArray(under.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, under.n)
      const p = use(P.lit); v3(p, 'lamp', [0, 6, 0]); v3(p, 'lampC', [1.5, .98, .62]); v3(p, 'amb', [.34, .20, .14]); const up = l.vp.slice(); for (let i = 0; i < 4; i++) up[12 + i] += l.vp[4 + i] * y; gl.uniformMatrix4fv(p.u('vp'), false, up); mesh(lift); gl.uniformMatrix4fv(p.u('vp'), false, l.vp); mesh(pane); mesh(cave)
      back(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); use(P.lit); mesh(shaft); gl.depthMask(true)
    } else {
      const lamp = [3.4, 5.6, 3.6], p = use(P.lit); v3(p, 'lamp', lamp); v3(p, 'lampC', [1.5, 1.05, .74]); v3(p, 'lamp2', [0, 3, -5]); v3(p, 'lamp2C', [.32, .18, .52]); v3(p, 'amb', [.05, .04, .085]); mesh(desk); const near = 1 - smooth(12.05, 12.6, g), q = use(P.page); tex(q, art, 'art'); v3(q, 'lamp', lamp); v3(q, 'lampC', [1.55, 1.24, .98]); v3(q, 'amb', [.12 + near * .5, .10 + near * .42, .16 + near * .22])
      const read = smooth(12.35, 13.0, g); pages.forEach(([x, y, z, yaw, tip, cell, hot], i) => { const s = hot ? .35 : 1; sheet(q, x + Math.sin(now * .3 + i) * .06 * s, y + Math.sin(now * .43 + i * 2) * .10 * s, z, yaw + Math.sin(now * .37 + i) * 5 * s, tip + Math.cos(now * .29 + i) * 4 * s, hot ? 0 : Math.sin(i * 7) * 12, hot ? 2.35 : 1.7, hot ? 3.13 : 2.27, cell > 3 ? 3 : cell, { bars: clamp(read * 1.25 - (hot ? 0 : i % 5 * .06)), seed: i + 3, hot: hot * smooth(12.7, 12.95, g), curl: hot ? .5 : 1 }) })
      sheet(q, -2.6, .02, 1.2, 18, 90, 0, 1.7, 2.27, 3, { bars: read, seed: 40 }); sheet(q, 5.2, .02, 1.6, -20, 90, 0, 1.7, 2.27, 3, { bars: read, seed: 41 }); back()
    }
    gl.disable(gl.BLEND)
  }
  return { draw, paths, scenes, tags, write }
}
