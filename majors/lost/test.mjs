import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed,update,candidates} from './engine.mjs';
const d='2026-12-30',s=seed(d),pair={kind:'Returned',a:1,b:2};
test('return and reopen both records',()=>{
 const t=update(s,pair,d);assert.equal(candidates(t).length,0);assert.throws(()=>update(t,pair,d));
 assert.equal(candidates(update(t,{kind:'undo',index:0},d)).length,1);
});
test('dismissal keeps reports open',()=>{
 const t=update(s,{...pair,kind:'Rejected'},d);
 assert.equal(candidates(t).length,0);assert.equal(t.reports[0].link,undefined);
});
test('date validation and chronology',()=>{
 const a={kind:'add',type:'Found',item:'Pencil case',place:'Lab',date:'2026-12-29'};
 assert.equal(candidates(update(s,a,d)).length,1);
 assert.throws(()=>update(s,{...a,date:'2026-02-30'},d));
});
test('Telugu item search',()=>{
 let t=s;for(const type of ['Found','Lost'])t=update(t,{kind:'add',type,item:'నీలం బాటిల్',place:'Hall',date:d},d);
 assert.equal(candidates(t)[0].score,100);
});
