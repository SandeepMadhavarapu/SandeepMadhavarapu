const {chromium}=require('playwright'),fs=require('node:fs'),{execFileSync}=require('node:child_process');
(async()=>{
 fs.mkdirSync('output',{recursive:true});
 const browser=await chromium.launch({channel:'chrome'});
 try {
 for(const [id,url,pattern] of [
 ['urithi','https://urithi-ke.vercel.app/',/urithi/i],
 ['radar','https://triagent-radar.vercel.app/',/triagent/i],
 ['claims','https://claimguard-hackathon.vercel.app/evaluation.html',/claimguard|evaluation/i],
 ['silence','http://127.0.0.1:8765/',/silence|flood/i]]){
 const p=await browser.newPage({viewport:{width:1152,height:760},reducedMotion:'reduce'});
 try {
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:25000});
 await p.waitForTimeout(3500);
 console.log(id,await p.title());
 if(!pattern.test(await p.title())||await p.locator('body').innerText().then(t=>t.length<100))throw Error('No public preview');
 const h=await p.evaluate(()=>Math.min(1400,document.documentElement.scrollHeight-innerHeight));
 for(let i=0;i<18;i++){
 await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),Math.round(h*(1-Math.cos(Math.PI*i/17))/2));
 await p.waitForTimeout(150);
 await p.screenshot({path:'frame'+String(i).padStart(2,'0')+'.png'});
 }
 execFileSync('ffmpeg',['-loglevel','error','-framerate','5','-i','frame%02d.png','-vf','scale=720:-2:flags=lanczos,split[x][y];[x]palettegen[p];[y][p]paletteuse=dither=bayer','-final_delay','200','output/'+id+'.gif']);
 } catch(e){console.error(id,e.message)}finally{await p.close()}
 }
 }finally{await browser.close()}
})();