const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),{execFileSync:run}=require('child_process')
const cards=require('./projects.json'),dir='reel/'
fs.mkdirSync(dir,{recursive:true})
const cv=createCanvas(960,540),ctx=cv.getContext('2d'),pi=Math.PI,cos=Math.cos,sin=Math.sin
const ink='#f2f5fb',muted='#a6bad1',colors=['#79caff','#84e7cc','#ebbb83','#b6b6ff','#ff9d71','#95e1cd','#a6bcff','#ffce76','#d0a7ed','#a9e4ff']
function line(points,c,w=2){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fill()}
function txt(s,x,y,z,c=ink,b=500,max=860){ctx.font=b+' '+z+'px "DejaVu Sans"';ctx.fillStyle=c;ctx.fillText(s,x,y,max)}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
const captions=['76 of 209 floods had no nearby report.','Synthetic set B  /  20 correct, 5 wrong, 7 missed among 32 targets.','A disputed case goes to review. No funds move.','Missing evidence keeps a decision open.','A six-frequency experiment on a simulated rod.','CPU batch  /  143 ms transform vs 4.1 s trial quantization.','Illustrative bracket. No forecast or live score.','48 candidate configurations in the worker test.','Two views connect a clinician and a reader.','Open a listing to verify the original deadline.']
const ids=['silence','claims','urithi','path','heat','aac','cup','helios','mediz','radar']
async function main(){
 for(let k=0;k<10;k++){
 const [repo,name,area,question,,,,,,evidence,steps]=cards[k],col=colors[k],id=ids[k]
 let poster
 const src='showcase/'+id+'.webp'
 if(fs.existsSync(src))poster=await loadImage(src)
 const parts=steps.split(' / ')
 const frames=[]
 for(let f=0;f<96;f++){
 const t=f/96,u=t*2*pi
 rect(0,0,960,540,'#080e17')
 for(let j=0;j<100;j++)dot(500+((j*61)%430),50+(j*47)%330,1,'#263a50')
 txt('SM   /   FIELD NOTES     '+String(k+1).padStart(2,'0'),42,51,16,col,700)
 txt(name,40,124,47,ink,700,466)
 let words=question.split(' '),s='',y=177
 ctx.font='500 23px "DejaVu Sans"'
 for(let w of words){if(ctx.measureText(s+w).width>415){txt(s,42,y,23);s='';y+=32}s+=w+' '}txt(s,42,y,23)
 parts.forEach((v,i)=>{let hot=Math.floor(t*3)===i;dot(51,288+i*39,hot?6:3,hot?col:muted);txt(v,71,295+i*39,19,hot?ink:muted)})
 ctx.save();ctx.translate(704,226)
 if(k===0){for(let j=0;j<209;j++){let x=j%19*19-171,y=Math.floor(j/19)*27-135;dot(x,y,((j*53)%209<76)?5+sin(u+j):3,((j*53)%209<76)?col:'#354a5c')}txt('209 EVENTS  /  76 UNMATCHED',-167,183,16,col)}
 if(k===1){rect(-136,-136,272,277,'#213349');for(let j=0;j<9;j++){rect(-112,-110+j*27,160+(j*47)%66,7,'#98a9bb');if(j===2||j===6)rect(-112,-117+j*27,144,22,col)}line([[-153,125*sin(u)],[153,125*sin(u)]],ink);txt('MASKED SLOTS',-82,178,17,col)}
 if([2,3,8,9].includes(k)){let count=[0,0,6,11,0,0,0,0,2,8][k];for(let j=0;j<count;j++){let a=j*2*pi/count+.15*sin(u),x=148*cos(a),y=148*sin(a),v=(j/count+t*2)%1;line([[0,0],[x,y]],'#415773');dot(x,y,13,col);dot(x*v,y*v,4,ink)}dot(0,0,67,'#23354b');txt(({2:'REVIEW',3:'UNKNOWN',8:'GUIDE',9:'SOURCE'})[k],-49,6,17,col,700,98)}
 if(k===4){for(let j=0;j<350;j++)rect(j-175,-107,2,36,'hsl('+(28+172*(1-Math.exp(-j/170)*(.5+.5*sin(u-j/55))))+',78%,60%)');for(let v of [0,1])line(Array.from({length:350},(_,j)=>[j-175,54+(v?35:63)*sin(j/26+u-v)]),v?col:ink,3);txt('PHASE LAG   /   SCHEMATIC',-149,165,17,col)}
 if(k===5){for(let j=0;j<44;j++){let h=9+96*Math.pow(.5+.5*cos(j*.48-u),4)*(.6+.4*cos(.23*j+u));rect(-174+j*8,118-h,5,h,col)}line(Array.from({length:350},(_,j)=>[j-175,-65+39*sin(j/12+u)*cos(j/35-u)]),ink);txt('SIGNAL   /   SPECTRUM',-124,164,17,col)}
 if(k===6){for(let j=0;j<3;j++)for(let p=0;p<8/(2**j);p++){let x=-164+j*102,y=(p+.5)*40*2**j-160,b=y+(p%2?-1:1)*20*2**j;line([[x,y],[x+55,y],[x+55,b],[x+102,b]],col,2);dot(x,y,6,ink);dot(x+55*((t*3)%1),y,3,ink)}dot(142,0,14,col)}
 if(k===7){for(let j=0;j<48;j++){let a=j*pi/24;line([[103*cos(a),103*sin(a)],[146*cos(a),146*sin(a)]],j<=48*t?col:'#384656',5)}txt('48',-47,19,64,ink,700);txt('CANDIDATES',-56,48,15,col)}
 ctx.restore()
 if(poster&&t>.55){ctx.globalAlpha=Math.min(1,(t-.55)*10,(1-t)*12);rect(480,31,465,393,'#080e17');ctx.drawImage(poster,482,72,459,310);ctx.globalAlpha=1}
 txt(captions[k],42,463,21,ink,500,874);txt('ILLUSTRATION   /   '+area.toUpperCase(),42,505,15,muted)
 rect(0,535,960,5,'#1f3246');rect(0,535,960*t,5,col)
 if(f===28)fs.writeFileSync(dir+id+'.webp',cv.toBuffer('image/webp',90))
 frames.push(cv.toBuffer('image/png'))
 }
 run('ffmpeg',['-loglevel','error','-y','-framerate','12','-f','image2pipe','-i','pipe:0','-pix_fmt','yuv420p','-vcodec','libx264','-preset','veryfast','-crf','21','-movflags','+faststart',dir+id+'.mp4'],{input:Buffer.concat(frames)})
 console.log('Rendered',id)
 }
 fs.writeFileSync(dir+'film.txt',ids.map(id=>"file '"+id+".mp4'").join('\n'))
 run('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',dir+'film.txt','-c','copy','-movflags','+faststart',dir+'field-notes.mp4'])
 fs.unlinkSync(dir+'film.txt')
 let seconds=+run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',dir+'field-notes.mp4'])
 if(Math.abs(seconds-80)>.5)throw Error('Film timing '+seconds)
}
main().catch(e=>{console.error(e);process.exitCode=1})