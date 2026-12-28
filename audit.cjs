const fs=require('fs'),assert=require('node:assert'),{chromium}=require('playwright')
const profile='https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/',owner='SandeepMadhavarapu'
const demos=[['silence',profile+'replay/',/storm/i],['claims','https://claimguard-hackathon.vercel.app/evaluation.html',/claim|evaluation/i],['urithi','https://urithi-ke.vercel.app/',/urithi/i],['radar','https://triagent-radar.vercel.app/',/radar/i],['PathWise','https://path-wise-amber.vercel.app/',/pathwise|student/i]]
const catalog=JSON.parse(fs.readFileSync('projects.json','utf8'))
for(const [repo,pattern] of [['angstrom-lab',/angstrom|ångström|diffusivity/i],['worldcup-oracle',/world ?cup|calibration/i],['impiricus',/mediz|impiricus|clinical/i]]){
 const row=catalog.find(r=>r[0]===repo)
 assert(row&&row[8].startsWith('https://'))
 demos.push([repo,row[8],pattern])
}
demos.push(['lab',profile+'lab/',/Break my project/i])
const problems=[]
async function check(name,test){
 try{const verified=await test();console.log(verified===false?'CHECK UNVERIFIED':'CHECK OK',name)}catch(e){console.error('CHECK FAIL',name,e.message.slice(0,140));problems.push(name)}
}
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
for(let [id,url,pattern] of demos)await check(id,async()=>{
 const p=await browser.newPage({reducedMotion:'reduce'})
 try{
 let r=await p.goto(url,{waitUntil:'domcontentloaded',timeout:25000})
 assert(r.ok(),String(r.status()))
 await p.waitForFunction(()=>document.body.innerText.trim().length>160,null,{timeout:12000})
 assert(pattern.test(await p.title()+' '+await p.locator('body').innerText()))
 if(id==='lab'){
   await p.waitForSelector('#tabs button',{timeout:10000})
   assert.equal(await p.locator('#tabs button').count(),6)
   assert(await p.locator('#action').isEnabled())
 }
 if(id==='silence')await p.waitForFunction(()=>document.querySelectorAll('#storm option').length>1,null,{timeout:8000})
 }finally{await p.close()}
})
}finally{await browser.close()}
const report=await fetch(profile+'previews.json',{signal:AbortSignal.timeout(12000)}).then(r=>r.ok?r.json():{})
for(let [id] of demos.slice(0,4))await check(id+' freshness',async()=>{
 let age=Date.now()-Date.parse(report[id])
 assert(age>=0&&age<48*3600000,'No successful screenshot within 48 hours')
 let r=await fetch(profile+'assets/'+id+'.webp')
 assert(r.ok&&(await r.arrayBuffer()).byteLength>5000)
 assert(fs.statSync('showcase/'+id+'.webp').size>5000)
})
const profileReadme=fs.readFileSync('README.md','utf8')
const selected=profileReadme.split('## Selected work\n')[1]?.split('## More work\n')[0]
const archive=profileReadme.split('## More work\n')[1]?.split('## Engineering notes\n')[0]
assert(selected && !selected.includes('<table>'),'Keep featured projects stacked on mobile')
assert.equal((selected.match(/^### /gm)||[]).length,8)
assert.equal((selected.match(/\(field\/[^)]+\.(?:gif|webp)\)/g)||[]).length,8)
assert.equal((archive?.match(/<td width="50%"/g)||[]).length,11)
console.log('README verified eight stacked features and eleven compact cards')
const urls=new Set()
for(let f of ['README.md','RESUME.md','FIELD.md','field/metrics.md','showcase/journal.md','field/timeline.md']){
 if(!fs.existsSync(f)){problems.push(f);continue}
 const md=fs.readFileSync(f,'utf8')
 for(const tag of ['details','picture']){
   if(md.split('<'+tag+'>').length!==md.split('</'+tag+'>').length)problems.push(f+' '+tag)
 }
 for(let m of md.matchAll(/\]\(([^)\s]+)\)|src(?:set)?="([^"]+)"/g)){
 let a=m[1]||m[2]
 if(a.startsWith('https://'))urls.add(a.split('#')[0])
 else if(!a.startsWith('#')&&!fs.existsSync(require('path').resolve(require('path').dirname(f),a.split('#')[0])))problems.push(a)
 }
}
for(let url of urls){
 let u=new URL(url)
 if(!['github.com','raw.githubusercontent.com','sandeepmadhavarapu.github.io','youtu.be','www.linkedin.com'].includes(u.hostname))continue
 await check(url,async()=>{
 let r=await fetch(url,{signal:AbortSignal.timeout(10000)})
 await r.body?.cancel()
 if([401,403,429,999].includes(r.status)){console.log('::warning::Cannot verify '+u.hostname+' HTTP '+r.status);return false}
 assert(r.ok,'HTTP '+r.status)
 })
}
if(problems.length)throw Error('Inspect '+problems.join(', '))
})().catch(e=>{console.error(e);process.exitCode=1})
