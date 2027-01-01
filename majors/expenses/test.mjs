
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed,summary,update,amount,previous} from './engine.mjs';
const s=seed('2027-01-01'),a={kind:'entry',category:'Travel',value:'37.95',date:'2027-01-03',memo:'Bus'};
test('paise precision and month boundaries',()=>{
 assert.equal(amount('37.95'),3795);assert.equal(previous('2027-01'),'2026-12');
 assert.equal(summary(update(s,a),'2027-01').net,506705);
});
test('void and restore with stale change rejection',()=>{
 const action={kind:'toggle',id:3,expected:false},t=update(s,action);
 assert.equal(summary(t,'2027-01').spent,480000);assert.throws(()=>update(t,action));
 assert.equal(summary(update(t,{...action,expected:true}),'2027-01').spent,489500);
});
test('carry limits without overwriting current choices',()=>{
 const t=update(update(s,{kind:'budget',month:'2027-02',category:'Food',value:3000}),{kind:'copy',month:'2027-02'});
 assert.equal(t.limits['2027-02'].Food,300000);assert.equal(summary(t,'2027-02').breakdown[0].prior,480000);
});
test('invalid input rejected',()=>{
 for(const o of [{value:0},{value:'1.123'},{date:'2027-02-29'}])assert.throws(()=>update(s,{...a,...o}));
});