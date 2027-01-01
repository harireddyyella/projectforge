
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed,assess,update} from './engine.mjs';
const today='2027-01-01',s=seed(n=>n<0?'2026-12-30':today);
test('inclusive deadline, marks and wildcard rules',()=>{
 assert.deepEqual(assess(s.awards[1],{branch:'IT',year:2,marks:65},today),[]);
 assert.equal(assess(s.awards[2],s.profile,today).length,2);
 assert.ok(assess(s.awards[3],s.profile,today).includes('Deadline passed'));
});
test('submission gate, tracking and reopening',()=>{
 const a={kind:'submit',id:1,value:true};
 assert.throws(()=>update(s,a,today));
 let t=s;for(const doc of s.awards[0].docs)t=update(t,{kind:'doc',id:1,doc,value:true},today);
 t=update(t,a,today);assert.ok(t.awards[0].saved);assert.ok(t.awards[0].submitted);
 assert.equal(update(t,{...a,value:false},today).awards[0].submitted,false);
});
test('custom listing and duplicate rejection',()=>{
 const a={kind:'add',name:'New',amount:1000,branch:'Any',year:0,marks:60,due:today,docs:'ID,Letter'};
 const t=update(s,a,today);assert.equal(t.awards[4].docs.length,2);
 assert.throws(()=>update(t,a,today));assert.throws(()=>update(s,{...a,due:'2027-02-29'},today));
});