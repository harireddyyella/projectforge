import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const p=a.profile('S','cse',7);
const date='2027-01-02';
const rows=a.add([],{role:'Cloud',branches:'CSE,IT',min:7,deadline:date});
const sent=a.update(rows,1,p,date,'Apply');
test('inclusive cutoff and deadline',()=>assert.equal(a.current(sent[0],p).status,'Applied'));
test('late and wrong branch',()=>assert.equal(a.reasons(rows[0],{...p,branch:'EEE'},'2027-01-03').length,2));
test('duplicate and low grades',()=>{
 assert.throws(()=>a.update(sent,1,p,date,'Apply'));
 assert.throws(()=>a.update(rows,1,{...p,gpa:6},date,'Apply'));
});
test('shortlist required for offer',()=>{
 assert.throws(()=>a.update(sent,1,p,date,'Offer'));
 const next=a.update(sent,1,p,date,'Shortlist');
 assert.equal(a.current(a.update(next,1,p,date,'Offer')[0],p).status,'Offered');
});
