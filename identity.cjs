const fs=require('fs'),sharp=require('sharp'),run=require('child_process').execFileSync
const root='field/',write=(f,s)=>fs.writeFileSync(root+f,s)
fs.mkdirSync(root,{recursive:true})
const names=['SILENCE','ClaimGuard','Urithi','PathWise'],repos=['SILENCE','ClaimGuard-Hackathon','urithi','PathWise']
const routes=[['FloodNet + 311','Match by storm','Rank inspections'],['Local OCR','Masked layout','Validate or defer'],['Six answers','Balance rules','Visit checklist'],['Dated rules','11 engines','Cited result']]
const owner='SandeepMadhavarapu',day=new Date().toISOString().slice(0,10)
async function api(n,p=''){let r=await fetch('https://api.github.com/repos/'+owner+'/'+n+p,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN}});if(!r.ok)throw Error(n+p+' '+r.status);return r.json()}
const line=(d,c='#ddb287',w=1,o=.45)=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'" d="'+d+'"/>'
const dot=(x,y,r=4,c='#f7d9b9')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const text=(x,y,t,z=23,c='#f7f4ec')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="DejaVu Sans" font-size="'+z+'">'+t+'</text>'
const mark='<g transform="translate(40 38) scale(.74)" fill="url(#steel)"><path d="M97 0H32C-9 0 -9 49 30 49H65C81 49 81 64 65 64H12L0 81H64C107 81 107 32 66 32H31C15 32 15 17 31 17H97Z"/><path d="M90 0H110L141 36L172 0H190V81H171V29L141 64L109 29V81H90Z"/></g>'
const svg=(h,s,t=0)=>'<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="'+h+'"><defs><linearGradient id="steel" x1="0%" y1="0%" x2="100%" y2="30%"><stop stop-color="#757e8a"/><stop offset="'+(.12+.36*t)+'" stop-color="white"/><stop offset=".52" stop-color="#939da8"/><stop offset="'+(.62+.28*t)+'" stop-color="white"/><stop offset="1" stop-color="#87919d"/></linearGradient></defs><rect width="1040" height="'+h+'" rx="22" fill="#141715"/>'+s+'</svg>'
async function animate(id,h,draw,num=32){
 let frames=[]
 for(let j=0;j<num;j++){let f='/tmp/'+id+j+'.png';let raw=svg(h,draw(j/num),.5-.5*Math.cos(j/num*Math.PI*2));if(!j)write(id+'.svg',raw);await sharp(Buffer.from(raw)).png().toFile(f);frames.push(f)}
 run('convert',['-delay','9','-loop','0',...frames,'-colors','96','-layers','Optimize',root+id+'.gif'])
}
;(async()=>{
let rows=[],stats=[]
for(let n of repos){
 let info=await api(n),langs=await api(n,'/languages'),pages=[],since=new Date(Date.now()-28*86400000).toISOString()
 for(let i=1;i<=10;i++){let part=await api(n,'/commits?per_page=100&page='+i+'&since='+since);pages.push(...part);if(part.length<100)break;if(i===10)throw Error('history truncated')}
 let top=Object.keys(langs).sort((a,b)=>langs[b]-langs[a])[0]||'Unknown'
 let start=info.created_at.slice(0,10),days=new Set(pages.map(p=>p.commit.committer.date.slice(0,10))).size
 stats.push({n,top,start,days,count:pages.length,langs})
 rows.push('| '+start+' | ['+n+']('+info.html_url+') | '+top+' | '+pages.length+' | '+days+' |')
}
write('timeline.md','# Repository timeline\n\nCreation dates are GitHub repository dates. Commits include all contributors on each default branch over the last 28 days through '+day+' UTC. Language is ranked by bytes.\n\n| Created | Project | Largest language | Commits | Active UTC dates |\n|---|---|---|---:|---:|\n'+rows.sort().join('\n')+'\n')
write('inputs.json',JSON.stringify(stats,null,2))
await animate('identity',188,t=>{
 let s=mark+text(40,148,'ENGINEERING',18,'#eab482')+text(225,84,'Sandeep Madhavarapu',47)+text(227,132,'Software engineering   /   Applied ML',24,'#d2d2c9')
 for(let j=0;j<26;j++){let a=j*.11+t*6.283;s+=line('M790 '+(50+j*3)+' Q895 '+(94+120*Math.sin(a))+' 1060 '+(144-j*4),'#efb57f',1.4,.54)}
 return s})
for(let i=0;i<4;i++)await animate('system'+i,245,t=>{
 let s=mark+text(226,85,names[i],49)+text(842,75,'SYSTEM  0'+(i+1),21,'#d7c5b4')+line('M45 151H992')
 for(let k=0;k<3;k++){s+=dot(46+333*k,151,7)+text(39+k*333,207,routes[i][k],25)}
 for(let k=0;k<10;k++)s+=dot(46+948*((t-k/170+1)%1),151,4-k*.35,'#f9e4cc')
 return s})
await animate('signal',390,t=>{
 let s='',tau=Math.PI*2
 for(let i=0;i<4;i++){
 let {top,days,count,langs}=stats[i],x=i%2?781:33,y=i<2?86:271,a=i%2?761:273,b=i%2?600:440
 s+=text(x,y,names[i],29)+text(x,y+34,top+' / '+count+' commits',17,'#c7c9be')
 for(let j=-2;j<=2;j++){let d='M'+a+' '+(y+j*6)+' Q'+a+' 195 '+b+' '+(195+15*j);s+=line(d,'#cca57c',1,.33)}
 let q=(t*(1+Math.min(2,Math.floor(days/7)))+i*.25)%1
 if(count)s+=dot(a+(b-a)*q*q,195+(y-195)*(1-q)**2,4)
 for(let j=0;j<9;j++){
 let path='',r=26+i*31+j*3.2,f=3+Object.keys(langs).length%7
 for(let k=0;k<=200;k++){let v=tau*k/200,l=r+(6+days*.4)*Math.cos(v*f+count*.14+j*.09)+5*Math.sin(v*3+tau*t+i)
 path+=(k?'L':'M')+(520+l*Math.cos(v)).toFixed(1)+' '+(195+l*Math.sin(v)).toFixed(1)}
 s+=line(path,['#f7f4ec','#aac7ba','#da905d','#e6d1b7'][i],1.2,.8)}
 }return s},40)
console.log('Rendered four systems and fingerprint')
})().catch(e=>{console.error(e);process.exitCode=1})
