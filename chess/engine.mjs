// A small chess engine. It plays by the same rules as the visitor: no hints, no take-backs, no bent rules.
// Alpha-beta search with a transposition table, quiescence and tapered piece-square tables (PeSTO values).
// Squares are 0x88: rank 8 is row 0, so a8 = 0 and h1 = 119. White pieces are 1 to 6, Black 9 to 14 (P N B R Q K).
const P=1,N=2,B=3,R=4,Q=5,K=6,OFF=0x88
const JUMP={2:[-33,-31,-18,-14,14,18,31,33],3:[-17,-15,15,17],4:[-16,-1,1,16],5:[-17,-16,-15,-1,1,15,16,17],6:[-17,-16,-15,-1,1,15,16,17]}
const VM=[0,82,337,365,477,1025,0],VE=[0,94,281,297,512,936,0],PH=[0,0,1,1,2,4,0]
const T={
1:['0 0 0 0 0 0 0 0 98 134 61 95 68 126 34 -11 -6 7 26 31 65 56 25 -20 -14 13 6 21 23 12 17 -23 -27 -2 -5 12 17 6 10 -25 -26 -4 -4 -10 3 3 33 -12 -35 -1 -20 -23 -15 24 38 -22 0 0 0 0 0 0 0 0','0 0 0 0 0 0 0 0 178 173 158 134 147 132 165 187 94 100 85 67 56 53 82 84 32 24 13 5 -2 4 17 17 13 9 -3 -7 -7 -8 3 -1 4 7 -6 1 0 -5 -1 -8 13 8 8 10 13 0 2 -7 0 0 0 0 0 0 0 0'],
2:['-167 -89 -34 -49 61 -97 -15 -107 -73 -41 72 36 23 62 7 -17 -47 60 37 65 84 129 73 44 -9 17 19 53 37 69 18 22 -13 4 16 13 28 19 21 -8 -23 -9 12 10 19 17 25 -16 -29 -53 -12 -3 -1 18 -14 -19 -105 -21 -58 -33 -17 -28 -19 -23','-58 -38 -13 -28 -31 -27 -63 -99 -25 -8 -25 -2 -9 -25 -24 -52 -24 -20 10 9 -1 -9 -19 -41 -17 3 22 22 22 11 8 -18 -18 -6 16 25 16 17 4 -18 -23 -3 -1 15 10 -3 -20 -22 -42 -20 -10 -5 -2 -20 -23 -44 -29 -51 -23 -15 -22 -18 -50 -64'],
3:['-29 4 -82 -37 -25 -42 7 -8 -26 16 -18 -13 30 59 18 -47 -16 37 43 40 35 50 37 -2 -4 5 19 50 37 37 7 -2 -6 13 13 26 34 12 10 4 0 15 15 15 14 27 18 10 4 15 16 0 7 21 33 1 -33 -3 -14 -21 -13 -12 -39 -21','-14 -21 -11 -8 -7 -9 -17 -24 -8 -4 7 -12 -3 -13 -4 -14 2 -8 0 -1 -2 6 0 4 -3 9 12 9 14 10 3 2 -6 3 13 19 7 10 -3 -9 -12 -3 8 10 13 3 -7 -15 -14 -18 -7 -1 4 -9 -15 -27 -23 -9 -23 -5 -9 -16 -5 -17'],
4:['32 42 32 51 63 9 31 43 27 32 58 62 80 67 26 44 -5 19 26 36 17 45 61 16 -24 -11 7 26 24 35 -8 -20 -36 -26 -12 -1 9 -7 6 -23 -45 -25 -16 -17 3 0 -5 -33 -44 -16 -20 -9 -1 11 -6 -71 -19 -13 1 17 16 7 -37 -26','13 10 18 15 12 12 8 5 11 13 13 11 -3 3 8 3 7 7 7 5 4 -3 -5 -3 4 3 13 1 2 1 -1 2 3 5 8 4 -5 -6 -8 -11 -4 0 -5 -1 -7 -12 -8 -16 -6 -6 0 2 -9 -9 -11 -3 -9 2 3 -1 -5 -13 4 -20'],
5:['-28 0 29 12 59 44 43 45 -24 -39 -5 1 -16 57 28 54 -13 -17 7 8 29 56 47 57 -27 -27 -16 -16 -1 17 -2 1 -9 -26 -9 -10 -2 -4 3 -3 -14 2 -11 -2 -5 2 14 5 -35 -8 11 2 8 15 -3 1 -1 -18 -9 10 -15 -25 -31 -50','-9 22 22 27 27 19 10 20 -17 20 32 41 58 25 30 0 -20 6 9 49 47 35 19 9 3 22 24 45 57 40 57 36 -18 28 19 47 31 34 39 23 -16 -27 15 6 9 17 10 5 -22 -23 -30 -16 -16 -23 -36 -32 -33 -28 -22 -43 -5 -32 -20 -41'],
6:['-65 23 16 -15 -56 -34 2 13 29 -1 -20 -7 -8 -4 -38 -29 -9 24 2 -16 -20 6 22 -22 -17 -20 -12 -27 -30 -25 -14 -36 -49 -1 -27 -39 -46 -44 -33 -51 -14 -14 -22 -46 -44 -30 -15 -27 1 7 -8 -64 -43 -16 9 8 -15 36 12 -54 8 -28 24 14','-74 -35 -18 -18 -11 15 4 -17 -12 17 14 17 17 38 23 11 10 17 23 15 20 45 44 13 -8 22 24 27 26 33 26 3 -18 -4 21 24 27 23 9 -11 -19 -3 11 21 23 16 7 -9 -27 -11 4 13 14 4 -5 -17 -53 -34 -21 -11 -28 -14 -24 -43']}
const MG=[],EG=[];for(let p=0;p<15;p++){MG[p]=new Int16Array(128);EG[p]=new Int16Array(128)}
for(const t in T){const a=T[t].map(s=>s.split(' ').map(Number));for(let r=0;r<8;r++)for(let f=0;f<8;f++){const s=r*16+f,i=r*8+f,m=(7-r)*8+f;MG[t][s]=VM[t]+a[0][i];EG[t][s]=VE[t]+a[1][i];MG[+t+8][s]=-VM[t]-a[0][m];EG[+t+8][s]=-VE[t]-a[1][m]}}
let seed=20261230;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0}
const ZL=[],ZH=[];for(let p=0;p<15;p++){ZL[p]=Int32Array.from({length:128},rnd);ZH[p]=Int32Array.from({length:128},rnd)}
const CL=Int32Array.from({length:16},rnd),CH=Int32Array.from({length:16},rnd),EL=Int32Array.from({length:128},rnd),EH=Int32Array.from({length:128},rnd),SL=rnd(),SH=rnd()
const CR=new Uint8Array(128).fill(15);CR[112]=13;CR[119]=14;CR[116]=12;CR[0]=7;CR[7]=11;CR[4]=3
const MATE=30000,SZ=1<<19,tKL=new Int32Array(SZ),tKH=new Int32Array(SZ),tM=new Int32Array(SZ),tS=new Int16Array(SZ),tD=new Int8Array(SZ),tF=new Uint8Array(SZ)
export const at=s=>'abcdefgh'[s&7]+(8-(s>>4)),sq=a=>(8-a[1])*16+a.charCodeAt(0)-97
const from=m=>m&127,to=m=>m>>7&127,pro=m=>m>>14&7
export const uci=m=>at(from(m))+at(to(m))+(pro(m)?' nbrq'[pro(m)-1]:'')

export class Game{
 constructor(fen='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'){const[b,s,c,e,h]=fen.split(' ');this.b=new Uint8Array(128);this.side=s==='w'?0:8;this.cr=0;for(const x of c)this.cr|={K:1,Q:2,k:4,q:8}[x]||0;this.ep=e&&e!=='-'?sq(e):-1;this.half=+h||0;this.st=[];this.mg=this.eg=this.ph=this.lo=this.hi=0;this.k=[0,0]
  b.split('/').forEach((row,r)=>{let f=0;for(const x of row){if(+x){f+=+x;continue}const t=' pnbrqk'.indexOf(x.toLowerCase());this.add(t+(x===x.toLowerCase()?8:0),r*16+f);f++}});this.lo^=CL[this.cr];this.hi^=CH[this.cr];if(this.side){this.lo^=SL;this.hi^=SH}if(this.ep>=0){this.lo^=EL[this.ep];this.hi^=EH[this.ep]}}
 add(p,s){this.b[s]=p;this.mg+=MG[p][s];this.eg+=EG[p][s];this.ph+=PH[p&7];this.lo^=ZL[p][s];this.hi^=ZH[p][s];if((p&7)===K)this.k[p>>3]=s}
 del(s){const p=this.b[s];this.b[s]=0;this.mg-=MG[p][s];this.eg-=EG[p][s];this.ph-=PH[p&7];this.lo^=ZL[p][s];this.hi^=ZH[p][s];return p}
 hit(s,by){const b=this.b,d=by?-16:16;let q=s+d-1;if(!(q&OFF)&&b[q]===P+by)return true;q=s+d+1;if(!(q&OFF)&&b[q]===P+by)return true
  for(const j of JUMP[2]){q=s+j;if(!(q&OFF)&&b[q]===N+by)return true}for(const j of JUMP[6]){q=s+j;if(!(q&OFF)&&b[q]===K+by)return true}
  for(let i=0;i<8;i++){const j=JUMP[5][i],dg=i===0||i===2||i===5||i===7;for(q=s+j;!(q&OFF);q+=j){const p=b[q];if(p){if((p&8)===by&&p){const t=p&7;if(t===Q||t===(dg?B:R))return true}break}}}return false}
 check(){return this.hit(this.k[this.side>>3],this.side^8)}
 gen(cap){const b=this.b,me=this.side,o=[],d=me?16:-16,home=me?1:6,last=me?7:0,pawn=(s,t)=>{if(t>>4===last)for(const x of[Q,N,R,B])o.push(s|t<<7|x<<14);else o.push(s|t<<7)}
  for(let s=0;s<120;s++){if(s&OFF){s+=7;continue}const p=b[s];if(!p||(p&8)!==me)continue;const t=p&7
   if(t===P){let q=s+d;if(!b[q]){if(!cap||q>>4===last)pawn(s,q);if(!cap&&s>>4===home&&!b[q+d])o.push(s|q+d<<7)}for(const c of[-1,1]){q=s+d+c;if(q&OFF)continue;if(b[q]?(b[q]&8)!==me:q===this.ep)pawn(s,q)}continue}
   const J=JUMP[t],sl=t>N&&t<K;for(let i=0;i<J.length;i++)for(let q=s+J[i];!(q&OFF);q+=J[i]){const x=b[q];if(x){if((x&8)!==me)o.push(s|q<<7);break}if(!cap)o.push(s|q<<7);if(!sl)break}}
  if(!cap){const r=me?0:112,c=this.cr>>(me?2:0),op=me^8;if(c&3&&!this.hit(r+4,op)){if(c&1&&!b[r+5]&&!b[r+6]&&!this.hit(r+5,op))o.push(r+4|r+6<<7);if(c&2&&!b[r+3]&&!b[r+2]&&!b[r+1]&&!this.hit(r+3,op))o.push(r+4|r+2<<7)}}return o}
 make(m){const s=from(m),t=to(m),b=this.b,me=this.side,p=b[s];let cs=t,c=b[t];if((p&7)===P&&t===this.ep&&!c){cs=t+(me?-16:16);c=b[cs]}
  this.st.push(m,c,cs,this.cr,this.ep,this.half,this.lo,this.hi,this.mg,this.eg,this.ph);if(this.ep>=0){this.lo^=EL[this.ep];this.hi^=EH[this.ep]}this.lo^=CL[this.cr];this.hi^=CH[this.cr]
  if(c)this.del(cs);this.del(s);this.add(pro(m)?pro(m)+me:p,t);if((p&7)===K&&Math.abs(s-t)===2){const r=t>s?t+1:t-2,q=t>s?t-1:t+1;this.del(r);this.add(R+me,q)}
  this.cr&=CR[s]&CR[t];this.ep=(p&7)===P&&Math.abs(s-t)===32?(s+t)/2:-1;this.half=c||(p&7)===P?0:this.half+1;if(this.ep>=0){this.lo^=EL[this.ep];this.hi^=EH[this.ep]}this.lo^=CL[this.cr]^SL;this.hi^=CH[this.cr]^SH;this.side^=8
  if(this.hit(this.k[me>>3],me^8)){this.undo();return false}return true}
 undo(){const u=this.st,n=u.length-11,m=u[n],c=u[n+1],cs=u[n+2],s=from(m),t=to(m),b=this.b;this.side^=8;const me=this.side;let p=b[t];b[t]=0;if(pro(m))p=P+me;b[s]=p;if((p&7)===K){this.k[me>>3]=s;if(Math.abs(s-t)===2){const r=t>s?t+1:t-2,q=t>s?t-1:t+1;b[r]=R+me;b[q]=0}}if(c)b[cs]=c
  this.cr=u[n+3];this.ep=u[n+4];this.half=u[n+5];this.lo=u[n+6];this.hi=u[n+7];this.mg=u[n+8];this.eg=u[n+9];this.ph=u[n+10];u.length=n}
 pass(){this.st.push(0,0,0,this.cr,this.ep,this.half,this.lo,this.hi,this.mg,this.eg,this.ph);if(this.ep>=0){this.lo^=EL[this.ep];this.hi^=EH[this.ep]}this.ep=-1;this.half=0;this.lo^=SL;this.hi^=SH;this.side^=8}
 unpass(){const u=this.st,n=u.length-11;this.side^=8;this.ep=u[n+4];this.half=u[n+5];this.lo=u[n+6];this.hi=u[n+7];u.length=n}
 legal(){return this.gen().filter(m=>this.make(m)?(this.undo(),true):false)}
 times(){let n=1;const u=this.st;for(let i=u.length-22,k=2;i>=0&&k<=this.half;i-=22,k+=2)if(u[i+6]===this.lo&&u[i+7]===this.hi)n++;return n}
 bare(){let a=0,x='';for(let s=0;s<120;s++){if(s&OFF){s+=7;continue}const t=this.b[s]&7;if(!t||t===K)continue;if(t===P||t===R||t===Q)return false;a++;x+=t+((s>>4)+s&1)+' '}return a<2||(a===2&&/^3(\d) 3\1 $/.test(x))}
 over(){if(!this.legal().length)return this.check()?'mate':'stalemate';if(this.bare())return'material';if(this.half>=100)return'fifty';if(this.times()>=3)return'repeat';return''}
 find(u){return this.legal().find(m=>uci(m)===u)}
 san(m){const s=from(m),t=to(m),p=this.b[s]&7,x=this.b[t]||(p===P&&t===this.ep);let o;if(p===K&&Math.abs(s-t)===2)o=t>s?'O-O':'O-O-O';else{o=p===P?(x?at(s)[0]:''):' PNBRQK'[p];if(p!==P){const r=this.legal().filter(n=>n!==m&&to(n)===t&&(this.b[from(n)]&7)===p);if(r.length)o+=r.every(n=>(from(n)&7)!==(s&7))?at(s)[0]:r.every(n=>from(n)>>4!==s>>4)?at(s)[1]:at(s)}o+=(x?'x':'')+at(t)+(pro(m)?'='+' PNBRQ'[pro(m)]:'')}this.make(m);if(this.check())o+=this.legal().length?'+':'#';this.undo();return o}
 // White's view: material and placement, pawn shape, open rooks, bishop pair, king cover, and driving a bare king to the corner
 score(){const b=this.b,ph=Math.min(24,this.ph),f=[new Uint8Array(10),new Uint8Array(10)],wr=[],bB=[0,0];let mg=this.mg,eg=this.eg;const pw=[[],[]]
  for(let s=0;s<120;s++){if(s&OFF){s+=7;continue}const p=b[s];if(!p)continue;const t=p&7,c=p>>3;if(t===P){f[c][(s&7)+1]++;pw[c].push(s)}else if(t===R)wr.push(s);else if(t===B)bB[c]++
   else if(t===N)continue;if(t===B||t===R||t===Q){let n=0;const J=JUMP[t];for(let i=0;i<J.length;i++)for(let q=s+J[i];!(q&OFF);q+=J[i]){n++;if(b[q])break}const v=(n-(t===Q?12:6))*(t===Q?1:t===R?2:4);if(c){mg-=v;eg-=v}else{mg+=v;eg+=v}}}
  for(let c=0;c<2;c++){const g=c?-1:1;if(bB[c]>1){mg+=22*g;eg+=38*g}for(const s of pw[c]){const F=(s&7)+1,r=c?s>>4:7-(s>>4);if(f[c][F]>1){mg-=7*g;eg-=14*g}if(!f[c][F-1]&&!f[c][F+1]){mg-=12*g;eg-=12*g}let free=true;for(const e of pw[1-c])if(Math.abs((e&7)+1-F)<2&&(c?e>s+7&&e>>4>s>>4:e>>4<s>>4)){free=false;break}if(free){mg+=[0,2,4,10,24,46,80,0][r]*g;eg+=[0,10,16,34,62,108,170,0][r]*g}}
   const k=this.k[c],d=c?16:-16;for(const j of[-1,0,1]){const q=k+d+j;if(!(q&OFF)&&b[q]===P+c*8)mg+=11*g;if(!f[c][(k&7)+1+j]&&(k&7)+j>=0&&(k&7)+j<8)mg-=14*g}}
  for(const s of wr){const c=b[s]>>3,g=c?-1:1,F=(s&7)+1;if(!f[c][F]){mg+=(f[1-c][F]?12:26)*g;eg+=8*g}}
  if(ph<9&&Math.abs(eg)>350){const w=eg>0?0:1,l=this.k[1-w],k=this.k[w],cd=x=>Math.max(3-(x&7),(x&7)-4)+Math.max(3-(x>>4),(x>>4)-4);const v=12*cd(l)+5*(14-Math.abs((l&7)-(k&7))-Math.abs((l>>4)-(k>>4)));eg+=w?-v:v}
  return(mg*ph+eg*(24-ph))/24|0}
}
export function perft(g,d){if(!d)return 1;let n=0;for(const m of g.gen())if(g.make(m)){n+=perft(g,d-1);g.undo()}return n}

const kill=new Int32Array(256),hist=new Int32Array(16*128);let stop=0,nodes=0,out=false,G,root=0
const VAL=[0,100,320,330,500,900,2000]
function order(ms,tt,ply){const b=G.b,n=ms.length,v=new Int32Array(n);for(let i=0;i<n;i++){const m=ms[i],x=b[to(m)],p=b[from(m)];v[i]=m===tt?1e9:x?1e7+VAL[x&7]*16-VAL[p&7]:pro(m)===Q?9e6:m===kill[ply*2]?8e6:m===kill[ply*2+1]?7e6:hist[p<<7|to(m)]}return v}
const next=(ms,v,i)=>{let k=i;for(let j=i+1;j<ms.length;j++)if(v[j]>v[k])k=j;const m=ms[k],x=v[k];ms[k]=ms[i];v[k]=v[i];ms[i]=m;v[i]=x;return m}
const time=()=>{if(!(++nodes&2047)&&performance.now()>stop)out=true;return out}
function quiet(a,z,ply){if(time())return 0;const ck=ply<60&&G.check();let best=-MATE+ply;if(!ck){best=G.side?-G.score():G.score();if(best>=z)return best;if(best>a)a=best}else if(ply>=60)return 0
 const ms=G.gen(!ck),v=order(ms,0,ply);for(let i=0;i<ms.length;i++){const m=next(ms,v,i);if(!ck&&best+VAL[G.b[to(m)]&7]+(pro(m)?800:0)+220<a)continue;if(!G.make(m))continue;const s=-quiet(-z,-a,ply+1);G.undo();if(out)return 0;if(s>best){best=s;if(s>a){a=s;if(s>=z)break}}}return best}
function search(d,a,z,ply,nul){if(time())return 0;if(ply&&(G.half>=100||G.times()>1||G.ph<3&&G.bare()))return G.side===root?-18:18
 const ck=G.check();if(ck)d++;if(d<=0||ply>90)return quiet(a,z,ply);const i0=(G.lo^G.hi>>>7)&SZ-1,pv=z-a>1;let tt=0
 if(tKL[i0]===G.lo&&tKH[i0]===G.hi){tt=tM[i0];if(ply&&!pv&&tD[i0]>=d){let s=tS[i0];if(s>MATE-300)s-=ply;else if(s<300-MATE)s+=ply;const f=tF[i0];if(f===1||f===2&&s>=z||f===3&&s<=a)return s}}
 let ev=0;if(!ck&&!pv){ev=G.side?-G.score():G.score();if(d<4&&ev-110*d>=z&&z<MATE-300)return ev;if(nul&&d>2&&ev>=z&&G.ph>4){G.pass();const s=-search(d-3-(d>6?1:0),-z,-z+1,ply+1,false);G.unpass();if(out)return 0;if(s>=z)return s>MATE-300?z:s}}
 const ms=G.gen(),v=order(ms,tt,ply);let best=-MATE*2,bm=0,n=0,f=3;for(let i=0;i<ms.length;i++){const m=next(ms,v,i),cap=G.b[to(m)]||pro(m),key=G.b[from(m)]<<7|to(m);if(!ck&&!pv&&d<4&&n>0&&!cap&&ev+130*d<a&&v[i]<7e6)continue;if(!G.make(m))continue;n++;let s
  if(n===1)s=-search(d-1,-z,-a,ply+1,true);else{let r=d>2&&n>3&&!cap&&!ck?1+(n>10?1:0)+(d>6&&n>6?1:0):0;s=-search(d-1-r,-a-1,-a,ply+1,true);if(s>a&&r)s=-search(d-1,-a-1,-a,ply+1,true);if(s>a&&s<z)s=-search(d-1,-z,-a,ply+1,true)}G.undo();if(out)return 0
  if(s>best){best=s;bm=m;if(s>a){a=s;f=1;if(s>=z){f=2;if(!cap){if(kill[ply*2]!==m){kill[ply*2+1]=kill[ply*2];kill[ply*2]=m}hist[key]+=d*d;if(hist[key]>6e6)for(let j=0;j<hist.length;j++)hist[j]>>=1}break}}}}
 if(!n)return ck?-MATE+ply:0
 tKL[i0]=G.lo;tKH[i0]=G.hi;tM[i0]=bm;tD[i0]=d;tF[i0]=f;tS[i0]=best>MATE-300?best+ply:best<300-MATE?best-ply:best;return best}
// Sound replies for the first few moves, so games do not all begin alike
const BOOK={'':'e2e4 d2d4 g1f3 c2c4','e2e4':'c7c5 e7e5 e7e6 c7c6','d2d4':'g8f6 d7d5','c2c4':'e7e5 g8f6','g1f3':'d7d5 g8f6','e2e4 e7e5 g1f3':'b8c6','e2e4 e7e5 g1f3 b8c6 f1b5':'a7a6 g8f6','e2e4 e7e5 g1f3 b8c6 f1c4':'f8c5 g8f6','e2e4 e7e5 g1f3 b8c6 d2d4':'e5d4','e2e4 e7e5 f1c4':'g8f6','e2e4 e7e5 b1c3':'g8f6','e2e4 e7e5 d1h5':'b8c6','e2e4 e7e5 f2f4':'e5f4','e2e4 c7c5 g1f3':'d7d6 b8c6 e7e6','e2e4 c7c5 g1f3 d7d6 d2d4':'c5d4','e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4':'g8f6','e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3':'a7a6 g7g6','e2e4 e7e6 d2d4':'d7d5','e2e4 c7c6 d2d4':'d7d5','d2d4 d7d5 c2c4':'e7e6 c7c6','d2d4 d7d5 g1f3':'g8f6','d2d4 g8f6 c2c4':'e7e6 g7g6','d2d4 g8f6 g1f3':'d7d5 e7e6','d2d4 g8f6 c2c4 e7e6 b1c3':'f8b4 d7d5','d2d4 g8f6 c2c4 e7e6 g1f3':'d7d5 b7b6'}
export function think(moves,ms=1000,max=40){G=new Game();for(const u of moves)G.make(G.find(u));const l=G.legal();if(!l.length)return null;const bk=BOOK[moves.join(' ')];if(bk){const o=bk.split(' ');return{move:o[Math.random()*o.length|0],depth:0,score:0}}
 root=G.side;out=false;nodes=0;kill.fill(0);hist.fill(0);const t0=performance.now();stop=t0+ms;let best=l[0],sc=0,dep=0;for(let d=1;d<=max;d++){const s=search(d,-MATE*2,MATE*2,0,false);const i=(G.lo^G.hi>>>7)&SZ-1;if(out)break;if(tKL[i]===G.lo&&tKH[i]===G.hi&&l.includes(tM[i]))best=tM[i];sc=s;dep=d;if(Math.abs(s)>MATE-300&&MATE-Math.abs(s)<=d||l.length===1)break;if(performance.now()-t0>ms*.55)break}
 return{move:uci(best),depth:dep,score:sc,nodes,ms:performance.now()-t0}}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.onmessage=e=>postMessage(think(e.data.moves,e.data.ms))
