const cases=[
['Remove the nearby 311 report','The sensor still records a flood. A missing complaint cannot establish dry streets.','The sensor event and complaint match remain separate observations.','How would a wider radius affect false matches?'],
['Give two fields the same label','Defer to a reviewer. A plausible value in the wrong field can be worse than an empty field.','A unique field can proceed to validation.','How would you measure the cost of abstaining?'],
['Dispute family consent','Route the case to human review. No payment is initiated.','Prepare the prototype visit checklist. No money moves.','What must remain true when two relatives disagree?'],
['Select an unsupported jurisdiction','Stop before recommending a rule. Flag the coverage gap.','Show the applicable dated rule and its source.','What would you store to replay an older decision?'],
['Move the second probe farther away','The thermal wave arrives weaker and later. A distant probe can lose the signal in noise.','Compare the two probe signals at a shorter separation.','How would you separate simulated accuracy from hardware error?'],
['Make the transform instantaneous','Trial quantization still takes 4.1 seconds in the recorded CPU example.','Transform and trial quantization together took about 4.24 seconds.','Which stage deserves optimization first and why?']
]
if(typeof module!=='undefined'){
 const data=require('node:fs').existsSync(__dirname+'/projects.json')?require('./projects.json'):require('../projects.json')
 const i=Number(process.argv[2]||1)-1
 if(!cases[i])throw Error('Select project 1 through 6')
 console.log(data[i][1],cases[i][0],cases[i][1],data[i][5],data[i][6],cases[i][3], 'Illustration only', 'https://github.com/SandeepMadhavarapu/'+data[i][0])
}else{
 const get=id=>document.getElementById(id)
 fetch('projects.json').then(r=>{if(!r.ok)throw Error('Catalog unavailable');return r.json()}).then(data=>{
 let i=0,broken=false
 function draw(){
 get('action').disabled=false
 const [repo,name,area,question,desc,result,limit,tools,,file,flow]=data[i],c=cases[i]
 const root='https://github.com/SandeepMadhavarapu/'+repo
 for(const [id,t] of Object.entries({area,question,desc,result,limit,tools,flow,action:broken?'Reset scenario':c[0],answer:c[broken?1:2],prompt:c[3],state:broken?'Changed input':'Baseline'}))get(id).textContent=t
 for(const [id,path] of Object.entries({code:'',proof:(file==='evaluation/heldout'?'/tree/main/':'/blob/main/')+file,history:'/commits/main/',pack:null}))get(id).href=path===null?repo+'.zip':root+path
 get('answer').className=broken?'warn':''
 get('thermal').hidden=i!==4
 get('ask').open=false
 Array.from(get('tabs').children).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 plot()
 }
 function plot(){
 let d=broken?45:12,w=2*Math.PI/Number(get('period').value),q=Math.sqrt(w/138)
 get('reading').textContent=d+' mm apart · '+get('period').value+' s period · '+(100*Math.exp(-d*q)).toFixed(1)+'% amplitude retained · '+(d*q/w).toFixed(1)+' s delay'
 for(let n=0;n<2;n++)get('wave'+n).setAttribute('d',Array.from({length:401},(_,x)=>(x?'L':'M')+x+' '+(60-48*Math.exp(-n*d*q)*Math.sin(x*Math.PI/100-n*d*q))).join(' '))
 }
 get('period').oninput=plot
 data.slice(0,6).forEach(([repo,name],k)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>{location.hash=repo};get('tabs').append(b)})
 function select(){i=Math.max(0,data.slice(0,6).findIndex(r=>r[0].toLowerCase()===location.hash.slice(1).toLowerCase()));broken=false;get('period').value='60';draw()}
 window.onhashchange=select;select()
 get('action').onclick=()=>{broken=!broken;if(!broken)get('period').value='60';draw()}
 }).catch(()=>get('question').textContent='Unable to load the catalog. Reload to retry.')
}