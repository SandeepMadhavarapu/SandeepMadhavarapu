const fs=require('fs')
const u='SandeepMadhavarapu'
const sources=[
 ['SILENCE','docs/robustness.md',/primary\) \| 59 \| (\d+) \| (\d+%) .*?\| 19 \| [\d.]+ \| [\d.]+ \| ([\d.]+) \| ([\d.]+)/,m=>m[1]+' silent floods ('+m[2]+'). Recall@10 '+m[3]+' with radar and history, '+m[4]+' with 311 added.'],
 ['ClaimGuard-Hackathon','README.md',/300 documents[^\n]*?([0-9]+) \/ ([0-9]+)[^\n]*?\| \*\*(\d+)\*\* \| \*\*(\d+) \/ (\d+)/,m=>m[1]+'/'+m[2]+' correct on 300-document set, '+m[3]+' wrong, '+m[4]+'/'+m[5]+' mandatory holds suggested.'],
 ['urithi','README.md',/(\d+) unit tests, \*\*(\d+%) line and branch coverage/,m=>m[1]+' unit tests. '+m[2]+' line and branch coverage of the rules engine.'],
 ['PathWise','README.md',/(\d+) assertions, (\d+) failures/,m=>m[1]+' assertions, '+m[2]+' failures in the verification table.']
]
;(async()=>{
let lines=['# Engineering reports','','Sources checked '+new Date().toISOString().slice(0,10)+' UTC. Numbers come from published reports. The Actions links show separate build and test runs.','','| Project | Reported result | Source |','|---|---|---|'],missing=[]
for(let [n,path,re,fmt] of sources){
 let api='https://api.github.com/repos/'+u+'/'+n,web='https://github.com/'+u+'/'+n
 let res=await fetch(api+'/commits/HEAD',{headers:{Authorization:'Bearer '+process.env.GH_TOKEN}})
 if(!res.ok)throw Error(n+res.status)
 let {sha}=await res.json()
 let file=await fetch('https://raw.githubusercontent.com/'+u+'/'+n+'/'+sha+'/'+path)
 let m=(await file.text()).match(re)
 if(!m)missing.push(n)
 lines.push('| ['+n+']('+web+'/actions) | '+(m?fmt(m):'Report format needs review')+' | [Evidence]('+web+'/blob/'+sha+'/'+path+') |')
}
fs.writeFileSync('field/metrics.md',lines.join('\n')+'\n')
if(missing.length)throw Error('Review sources '+missing)
})()
