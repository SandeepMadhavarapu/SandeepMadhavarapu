// Only public repositories in the curated list. Never execute fetched content.
const fs=require('node:fs')
const owner='SandeepMadhavarapu'
const repos=["SILENCE","ClaimGuard-Hackathon","urithi","PathWise","angstrom-lab","AAC"]
const headers={'User-Agent':'public-project-index',...(process.env.GH_TOKEN?{Authorization:'Bearer '+process.env.GH_TOKEN}:{})}
async function main(){
 const rows=[]
 for(const repo of repos){
   const response=await fetch('https://api.github.com/repos/'+owner+'/'+repo+'/commits?per_page=40',{headers})
   if(!response.ok)throw Error(repo+' '+response.status)
   for(const item of await response.json()){
     const msg=item.commit.message.split('\n')[0]
     if(item.author?.type==='Bot'||/connect live demo|bot\]|refresh|walkthrough|dashboard|generated|update readme|connect the engineering|verify the project from|^docs|^chore/i.test(msg))continue
     if(!/fix|test|add |model|implement|improve|refactor|release|measure|support|correct|build|calibrat/i.test(msg))continue
     const clean=msg.replace(/[^A-Za-z0-9 .,()+/–-]/g,' ').replace(/ +/g,' ').slice(0,94)
     if(rows.some(row=>row[2]===clean))continue
     rows.push([item.commit.committer.date,repo,clean,item.sha])
     break
   }
 }
 try{
   const res=await fetch('https://api.github.com/repos/anudeep-bonagiri/hollow-twin/pulls?state=closed&per_page=100',{headers})
   if(res.ok){
     const merged=(await res.json()).filter(p=>p.user?.login===owner&&p.merged_at&&Number.isInteger(p.number)).sort((a,b)=>b.merged_at.localeCompare(a.merged_at))
     if(merged.length)rows.push([merged[0].merged_at,'Hollow Twin','Merged contribution',merged[0].number])
   }
 }catch(e){console.warn('External activity unavailable',e.message)}
 if(!rows.length)throw Error('No qualifying changes')
 const body=rows.sort((a,b)=>b[0].localeCompare(a[0])).slice(0,4).map(([date,repo,title,sha])=>repo==='Hollow Twin'?'- '+date.slice(0,10)+' · [Hollow Twin #'+sha+'](https://github.com/anudeep-bonagiri/hollow-twin/pull/'+sha+') — '+title:'- '+date.slice(0,10)+' · ['+repo+'](https://github.com/'+owner+'/'+repo+'/commit/'+sha+') — '+title).join('\n')
 const old=fs.readFileSync('README.md','utf8')
 const next=old.replace(/<!-- recent:start -->[\s\S]*?<!-- recent:end -->/,'<!-- recent:start -->\n'+body+'\n<!-- recent:end -->')
 fs.writeFileSync('README.md',next)
}
main().catch(e=>{console.warn('Keeping the previous activity selection',e.message);process.exitCode=1})
