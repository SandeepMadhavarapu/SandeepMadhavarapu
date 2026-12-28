import test from 'node:test';
import assert from 'node:assert/strict';
import {fixtures,runFixture,benchmark} from './engine.mjs';

test('synthetic scenarios exercise ready, pending and hold decisions',()=>{
  for(const [i,f] of fixtures.entries()){
    const result=runFixture(i);
    assert.equal(result.verdict,f.expected,f.name);
    assert.ok(result.checks.length>=8,f.name);
  }
  assert.throws(()=>runFixture(-1),RangeError);
});

test('benchmark counts unsafe approvals and pending decisions separately',()=>{
  const [baseline,guard]=benchmark(10);
  assert.equal(guard.correct,70);
  assert.equal(guard.unsafe,0);
  assert.equal(guard.deferred,10);
  assert.ok(baseline.unsafe>0);
  assert.throws(()=>benchmark(1001),RangeError);
});
