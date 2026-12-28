import {fixtures,runFixture,benchmark} from './engine.mjs';

const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const link=(label,href)=>{const a=el('a',label);a.href=href;return a};
const option=(label,value)=>{const o=el('option',label);o.value=value;return o};
const views=['command','universe','recruiter','xray','history','benchmark'];
function route(){
  const name=views.includes(location.hash.slice(1))?location.hash.slice(1):'command';
  document.body.dataset.view=name;
  for(const v of views)$(v).hidden=v!==name;
  document.querySelectorAll('[data-view]').forEach(a=>{
    if(a.dataset.view===name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange',route);route();
window.addEventListener('popstate',route);
document.addEventListener('click',event=>{
  const a=event.target.closest('a[href^="#"]'), name=a?.getAttribute('href')?.slice(1);
  if(!views.includes(name)||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  if(location.hash!=='#'+name)window.history.pushState(null,'','#'+name);
  route();requestAnimationFrame(position);
  if(matchMedia('(max-width: 760px)').matches){
    $(name).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  }
});

fixtures.forEach((f,i)=>$('fixture').append(option(f.name,i)));
function clearRun(){
  $('fixture-desc').textContent=fixtures[Number($('fixture').value)].description;
  $('trace').replaceChildren();$('checks').replaceChildren();
  $('verdict').textContent='Awaiting run';delete $('verdict').dataset.status;
  $('summary').textContent='Run a scenario to inspect each check.';
}
$('fixture').onchange=clearRun;
$('reset').onclick=()=>{$('fixture').value='0';clearRun()};
function execute(animate=true){
  const i=Number($('fixture').value), start=performance.now(), result=runFixture(i);
  const instrument=document.querySelector('.instrument');
  instrument.classList.remove('is-running');
  if(animate!==false)requestAnimationFrame(()=>instrument.classList.add('is-running'));
  $('trace').replaceChildren(...['Loaded synthetic fixture','Executed checkClaim()',result.checks.length+' checks evaluated',
    'Completed in '+(performance.now()-start).toFixed(2)+' ms'].map(s=>el('li',s)));
  $('verdict').textContent=result.verdict.toUpperCase();$('verdict').dataset.status=result.verdict;
  $('summary').textContent=result.summary;
  $('checks').replaceChildren(...result.checks.map((c,i)=>{
    const row=el('div',undefined,'check'), body=el('div',c.title);
    row.style.setProperty('--i',String(i));
    const inspect=link('Inspect code →','#xray');
    inspect.className='inspect';
    inspect.onclick=()=>{
      const target=c.id==='service-period'?1:c.id==='billable-period'?2:c.id==='claim-total'?3:c.id.includes('preauth')?4:0;
      $('check-select').value=String(target);showCode();
    };
    body.append(el('small',c.detail),inspect);row.append(el('b',c.status,c.status),body);return row;
  }));
}
document.querySelector('.pipeline-flow').addEventListener('animationend',()=>{
  document.querySelector('.instrument').classList.remove('is-running');
});
$('run').onclick=execute;clearRun();

const checks=[
  ['Identifier formats','formatCheck("member-id"'],
  ['Service dates','id: "service-period"'],
  ['Billing window','id: "billable-period"'],
  ['Claim total','id: "claim-total"'],
  ['Payer reference','const scanHold'],
  ['Final verdict','verdict: failed']
];
checks.forEach(([name],i)=>$('check-select').append(option(name,i)));
let source='';
function showCode(){
  const [name,needle]=checks[Number($('check-select').value)];
  const lines=source.split('\n'), at=lines.findIndex(l=>l.includes(needle));
  $('source-note').textContent=at<0?'Source location unavailable.':name+' · line '+(at+1)+' in claim-check.mjs';
  const box=$('source-code');box.replaceChildren();
  lines.forEach((line,i)=>{
    const span=el('span',undefined,'line'+(at>=0&&i>=at-1&&i<=at+3?' hit':''));
    span.append(el('span',String(i+1),'num'),document.createTextNode(line||' '));box.append(span);
  });
  const hit=box.querySelector('.hit');box.scrollTop=hit?Math.max(0,hit.offsetTop-box.offsetTop-40):0;
  $('source-link').href='https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/evidence-review/claim-check.mjs'+(at>=0?'#L'+(at+1):'');
}
$('check-select').onchange=showCode;

let history=[];
function showRevision(){
  if(!history.length)return;
  const i=Number($('revision').value), c=history[i], f=c.files[0];
  $('commit-title').textContent=c.message;
  $('commit-meta').textContent=c.sha.slice(0,7)+' · '+c.date.slice(0,10)+(f?' · +'+f.additions+' / −'+f.deletions:'');
  $('commit-link').href=c.url;
  $('diff').textContent=f?.patch||'GitHub did not provide a patch for this file. Open the commit to inspect it.';
  $('older').disabled=i===history.length-1;$('newer').disabled=i===0;
}
$('revision').oninput=showRevision;
$('older').onclick=()=>{$('revision').value=Number($('revision').value)+1;showRevision()};
$('newer').onclick=()=>{$('revision').value=Number($('revision').value)-1;showRevision()};

function runBench(){
  const rows=benchmark(Number($('rounds').value)), box=$('bench-results');box.replaceChildren();
  for(const r of rows){
    const block=el('div',undefined,'card');block.append(el('h3',r.name),el('p',r.correct+' / '+r.total+' expected verdicts · '+r.unsafe+' unsafe ready · '+r.deferred+' pending'));
    const bar=el('div',undefined,'bar'), fill=el('span');fill.style.width=(100*r.correct/r.total)+'%';bar.append(fill);block.append(bar,el('p',r.ms.toFixed(2)+' ms total in this browser','muted'));box.append(block);
  }
}
$('bench-run').onclick=runBench;

let catalog=[],selected=0,angle=0,nodes=[],edges=[];
function position(){
  const size=$('orbit').clientWidth, radius=Math.min(145,size*.39), count=nodes.length;
  const points=[];
  nodes.forEach((n,i)=>{
    const y=1-2*(i+.5)/count, r=Math.sqrt(1-y*y), theta=i*Math.PI*(3-Math.sqrt(5))+angle;
    const x=r*Math.cos(theta), z=r*Math.sin(theta);
    points.push([x*radius,y*radius,z*radius]);
    n.style.setProperty('--x',x*radius+'px');n.style.setProperty('--y',y*radius+'px');
    n.style.setProperty('--z',z*radius+'px');n.style.zIndex=String(Math.round((z+1)*50)+1);
    n.setAttribute('aria-pressed',String(i===selected));
  });
  for(const {line,a,b} of edges){
    const [x,y,z]=points[a], [xx,yy,zz]=points[b];
    const dx=xx-x,dy=yy-y,dz=zz-z;
    line.style.width=Math.hypot(dx,dy,dz)+'px';
    line.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) rotateY('+(-Math.atan2(dz,dx))+'rad) rotateZ('+Math.atan2(dy,Math.hypot(dx,dz))+'rad)';
    line.classList.toggle('active',a===selected||b===selected);
  }
}
function selectProject(i){
  selected=i;$('project').value=String(i);position();
  const p=catalog[i], d=$('project-detail');
  d.replaceChildren(el('p',p[2],'eyebrow'),el('h3',p[1]),el('p',p[3]),el('p',p[4]),el('p',p[5]),el('p','Limits · '+p[6],'muted'),
    link('Source repository ↗','https://github.com/SandeepMadhavarapu/'+p[0]));
}
$('project').onchange=()=>selectProject(Number($('project').value));
$('left').onclick=()=>{angle-=Math.PI/6;position()};
$('right').onclick=()=>{angle+=Math.PI/6;position()};
$('center').onclick=()=>{angle=0;position()};
window.addEventListener('resize',position);
window.addEventListener('hashchange',()=>requestAnimationFrame(position));

const tracks={
  'Software engineering':['Urithi','PathWise','ClaimGuard'],
  'Applied ML':['SILENCE','ClaimGuard','Angstrom Lab'],
  'Backend':['Urithi','ClaimGuard','PathWise']
};
function role(name){
  Array.from($('roles').children).forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===name)));
  $('role-cards').replaceChildren(...tracks[name].map(title=>{
    const p=catalog.find(item=>item[1]===title),card=el('article',undefined,'card');
    card.append(el('p',p[2],'eyebrow'),el('h3',p[1]),el('p',p[5]),el('p','Limits · '+p[6],'muted'),
      link('Inspect source ↗','https://github.com/SandeepMadhavarapu/'+p[0]));
    return card;
  }));
}
function fail(message){$('load-error').hidden=false;$('load-error').textContent=message}
async function load(){
  const get=async path=>{const r=await fetch(path);if(!r.ok)throw Error(path);return r};
  const [p,h,s]=await Promise.all([get('../projects.json'),get('history.json'),get('claim-check.mjs')]);
  catalog=await p.json();history=(await h.json()).commits;source=await s.text();showCode();
  $('revision').max=Math.max(0,history.length-1);showRevision();
  nodes=catalog.map((p,i)=>{
    const n=el('button',String(i+1),'node');n.title=p[1];n.setAttribute('aria-label',p[1]);n.onclick=()=>selectProject(i);
    $('orbit').append(n);$('project').append(option(p[1],i));return n;
  });
  const unit=nodes.map((_,i)=>{
    const y=1-2*(i+.5)/nodes.length,r=Math.sqrt(1-y*y),t=i*Math.PI*(3-Math.sqrt(5));
    return [r*Math.cos(t),y,r*Math.sin(t)];
  });
  const pairs=new Set();
  unit.forEach((p,i)=>{
    const near=unit.map((q,j)=>({j,d:Math.hypot(...p.map((v,k)=>v-q[k]))}))
      .filter(x=>x.j!==i).sort((a,b)=>a.d-b.d).slice(0,3);
    for(const {j} of near){
      const a=Math.min(i,j),b=Math.max(i,j),key=a+':'+b;
      if(pairs.has(key))continue;
      pairs.add(key);const line=el('span',undefined,'edge');line.setAttribute('aria-hidden','true');
      $('orbit').prepend(line);edges.push({line,a,b});
    }
  });
  selectProject(0);
  for(const name of Object.keys(tracks)){const b=el('button',name);b.onclick=()=>role(name);$('roles').append(b)}
  role('Software engineering');
}
execute(false);
load().catch(()=>fail('Some workspace evidence could not be loaded. Refresh to retry.'));
