import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sample,analyse} from './engine.mjs';
const run=options=>analyse({...sample,...options});
test('unseen terms abstain',()=>assert.equal(run({query:'quasar nebula'}).probe.score,null));
test('duplicate detection normalizes punctuation and case',()=>assert.throws(()=>run({data:sample.data+'\ntest,reported,SECRET post claims exams CANCELLED!'}),/Duplicate/));
test('only training counts affect predictions',()=>{
 const a=run({}),b=run({data:sample.data+'\ntest,reported,secret secret secret secret'});
 assert.equal(a.probe.score,b.probe.score);
 assert.equal(a.vocab,b.vocab);
});
test('threshold changes coverage',()=>assert.ok(run({threshold:50}).decided>run({threshold:99}).decided));
test('score explained by additive evidence',()=>{
 const {probe,prior}=run({features:'pairs'});
 assert.ok(Math.abs(probe.score-1/(1+Math.exp(-probe.impact.reduce((s,t)=>s+t[1],prior))))<1e-10);
 assert.ok(probe.impact.some(([term])=>term==='secret message'));
});
test('invalid settings and data',()=>{
 for(const o of [{threshold:0},{alpha:0},{query:'!!!'},{data:'random'},{data:'train,reported,One'}])assert.throws(()=>run(o));
});
test('hand calculated likelihood with balanced training',()=>{
 const r=run({data:'train,reported,a\ntrain,reported,a a\ntrain,rumour,b\ntrain,rumour,b b\ntest,reported,a c\ntest,rumour,b c',query:'b'});
 assert.equal(r.probe.score,0.8);assert.equal(r.correct,2);
});
test('handles Telugu tokens and embedded commas',()=>{
 const r=run({data:sample.data+'\ntrain,reported,కాలేజీ పరీక్షల తేదీలు, విడుదల',query:'పరీక్షల తేదీలు'});
 assert.equal(r.probe.known,2);
});
