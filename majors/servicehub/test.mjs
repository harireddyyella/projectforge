import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const v=a.defaults(a.example),s=a.initial();
const first=a.change(s,1,v,a.primary);
const second=a.change(first,1,a.isCase?v:[],'Complete',0);
test('workflow preserves earlier state',()=>{
 assert.equal(second.items[0].events.at(-1).status,'Completed');
 assert.equal(s.items[0].events.length,0);assert.equal(second.audit.length,2);
});
test('workflow constraints',()=>{assert.throws(()=>a.change(first,1,v,'Book'));
 const next=a.change(first,1,[],'Cancel',0);assert.equal(a.change(next,1,v,'Book').items[0].events.length,2);
 assert.equal(a.change(second,1,['4'],'Rate',0).items[0].events[0].rating,4);});
test('invalid input',()=>{
 assert.throws(()=>a.post(s,['']));
 assert.throws(()=>a.change(s,99,v,a.primary));
});