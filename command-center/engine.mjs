import {checkClaim, DEMO_CLAIM} from './claim-check.mjs';

export const fixtures = [
  {name:'Valid claim', description:'All fields match and the payer reference is confirmed.', changes:{}, confirmed:'DEMO-PA-240817', expected:'ready'},
  {name:'Unconfirmed reference', description:'The reference exists but has not been checked against the scan.', changes:{}, confirmed:null, expected:'pending'},
  {name:'Conflicting references', description:'The supporting scan contains two different payer references.', changes:{}, confirmed:null, scan:'CONFLICT', expected:'hold'},
  {name:'Incorrect total', description:'The claim total differs from the sum of its items.', changes:{total:'15000'}, confirmed:'DEMO-PA-240817', expected:'hold'},
  {name:'Wrong identifier type', description:'A facility identifier was entered as a payer reference.', changes:{preauthReference:'FID-21-100001-1'}, confirmed:'DEMO-PA-240817', expected:'hold'},
  {name:'Service outside billing period', description:'The service ends after the billable period.', changes:{serviceEnd:'2026-11-08'}, confirmed:'DEMO-PA-240817', expected:'hold'},
  {name:'Missing member ID', description:'A required identifier is absent.', changes:{memberId:''}, confirmed:'DEMO-PA-240817', expected:'hold'}
];

export function runFixture(index) {
  const f=fixtures[index];
  if(!f) throw new RangeError('Unknown fixture');
  const claim={...DEMO_CLAIM,...f.changes};
  return checkClaim(claim,f.confirmed,f.scan ?? null);
}

// Deliberately limited baseline for comparison, not the project's previous implementation.
function referenceOnly(claim) {
  return claim.requiresPreauth && !claim.preauthReference ? 'hold' : 'ready';
}

export function benchmark(repetitions) {
  if(!Number.isInteger(repetitions) || repetitions<1 || repetitions>1000) throw new RangeError('Invalid repetitions');
  const rows=[];
  for(const [name,fn] of [
    ['Reference-only baseline',i=>referenceOnly({...DEMO_CLAIM,...fixtures[i].changes})],
    ['ClaimGuard validator',i=>runFixture(i).verdict]
  ]) {
    const start=performance.now();
    let correct=0, unsafe=0, deferred=0;
    for(let n=0;n<repetitions;n++) for(let i=0;i<fixtures.length;i++) {
      const verdict=fn(i), expected=fixtures[i].expected;
      if(verdict===expected) correct++;
      if(verdict==='ready' && expected!=='ready') unsafe++;
      if(verdict==='pending') deferred++;
    }
    rows.push({name,correct,unsafe,deferred,total:repetitions*fixtures.length,ms:performance.now()-start});
  }
  return rows;
}
