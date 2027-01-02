import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const v=a.defaults(a.example),s=a.initial();
const first=a.change(s,1,v,a.primary);
const second=a.change(first,1,a.isCase?v:[],'Shortlist',0);
test('workflow preserves earlier state',()=>{
 assert.equal(second.items[0].events.at(-1).status,'Shortlisted');
 assert.equal(s.items[0].events.length,0);assert.equal(second.audit.length,2);
});
test('workflow constraints',()=>{assert.throws(()=>a.change(first,1,v,'Apply'));
 const offered=a.change(second,1,[],'Offer',0);
 assert.equal(a.summary(a.change(offered,1,[],'Accept',0).items[0]),'1 places available');});
test('invalid input',()=>{
 assert.throws(()=>a.post(s,['']));
 assert.throws(()=>a.change(s,99,v,a.primary));
});