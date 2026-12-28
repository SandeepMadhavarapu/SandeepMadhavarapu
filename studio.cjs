const {chromium}=require('playwright'),fs=require('node:fs'),{execFileSync}=require('node:child_process');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const local='http://127.0.0.1:8765/';
 const previews={};
 const sources=[
 ['urithi','https://urithi-ke.vercel.app/',/urithi/i],
 ['radar','https://triagent-radar.vercel.app/',/triagent/i],
 ['claims','https://claimguard-hackathon.vercel.app/evaluation.html',/claimguard|evaluation/i],
 ['silence',local+'replay/',/silence|flood/i]];
 for (const [id,url,re] of sources){
 const p=await browser.newPage({viewport:{width:1280,height:846},deviceScaleFactor:1.5,reducedMotion:'reduce'});
 try{
 const response=await p.goto(url,{waitUntil:'domcontentloaded',timeout:20000});
 await p.waitForTimeout(2000);
 if(!response.ok()||!re.test(await p.title())||(await p.locator('body').innerText()).length<180)throw Error('Unexpected public page');
 await p.screenshot({path:'/tmp/'+id+'.png',animations:'disabled',timeout:10000});
 execFileSync('/tmp/poster-env/bin/python',['-c','from PIL import Image;import sys;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=90)','/tmp/'+id+'.png','public/assets/'+id+'.webp']);
 previews[id]=new Date().toISOString();
 console.log('Poster',id,'1920 px');
 }catch(e){console.log('Poster fallback',id,e.message)}finally{await p.close()}
 }
 fs.writeFileSync('public/previews.json',JSON.stringify(previews));
 const p=await browser.newPage();
 try{
 const res=await p.request.get('https://github.com/users/SandeepMadhavarapu/contributions',{timeout:16000});
 if(!res.ok())throw Error('HTTP '+res.status());
 const data=await p.evaluate(html=>{
 const doc=new DOMParser().parseFromString(html,'text/html');
 const tips=new Map(Array.from(doc.querySelectorAll('tool-tip[for]'),el=>[el.getAttribute('for'),el.textContent.trim()]));
 return Array.from(doc.querySelectorAll('td[data-date][data-level]'),el=>{
 const title=tips.get(el.id)||el.getAttribute('aria-label')||'';
 const match=title.match(/^(No|[0-9,]+) contribution/i);
 return [el.dataset.date,Number(el.dataset.level),match?(match[1]==='No'?0:Number(match[1].replaceAll(',',''))):null]
 }).sort((a,b)=>a[0].localeCompare(b[0]))
 },await res.text());
 if(data.length<30)throw Error('No calendar cells');
 fs.writeFileSync('public/calendar.json',JSON.stringify(data));
 console.log('Calendar days',data.length,'with counts',data.filter(d=>d[2]!==null).length)
 }catch(e){console.log('Calendar fallback',e.message);fs.writeFileSync('public/calendar.json','[]')}
 await p.close();
 const test=await browser.newPage({reducedMotion:'reduce'});
 const errors=[];test.on('pageerror',e=>errors.push(e.message));
 await test.goto(local+'work.html',{waitUntil:'domcontentloaded'});
 if(await test.locator('#landscape').count()){
 await test.waitForTimeout(1200);
 console.log('Studio renderer',await test.locator('canvas').first().getAttribute('data-engine'));
 for(const b of await test.locator('#scenes button').all())await b.click({timeout:5000});
 for(const width of [320,360,390,430,768,820,1024,1280,1440]){
 await test.setViewportSize({width,height:850});
 if(await test.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow at '+width);
 }
 console.log('Studio landscape',await test.locator('#landscape').innerText().then(t=>t.slice(0,70)));
 if(errors.length)throw Error(errors.join('; '));
 }
 }finally{await browser.close()}
})();