import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const v=a.defaults(a.example),s=a.initial();
const first=a.change(s,1,v,a.primary);
const second=a.change(first,1,a.isCase?v:[],'Collect',0);
test('workflow preserves earlier state',()=>{
 assert.equal(second.items[0].events.at(-1).status,'Collected');
 assert.equal(s.items[0].events.length,0);assert.equal(second.audit.length,2);
});
test('workflow constraints',()=>{assert.throws(()=>a.change(first,1,['Next','9'],'Reserve'));
 assert.equal(a.summary(a.change(first,1,[],'Cancel',0).items[0]),'12 portions available');});
test('invalid input',()=>{
 assert.throws(()=>a.post(s,['']));
 assert.throws(()=>a.change(s,99,v,a.primary));
});