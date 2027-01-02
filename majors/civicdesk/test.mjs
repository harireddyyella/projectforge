import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const v=a.defaults(a.example),s=a.initial();
const first=a.change(s,1,v,a.primary);
const second=a.change(first,1,a.isCase?v:[],'Resolve',0);
test('workflow preserves earlier state',()=>{
 assert.equal(second.items[0].events.at(-1).status,'Resolved');
 assert.equal(s.items[0].events.length,0);assert.equal(second.audit.length,2);
});
test('workflow constraints',()=>{const reopened=a.change(second,1,['Reporter','Still broken'],'Reopen',1);
 assert.equal(reopened.items[0].events.length,3);assert.equal(reopened.items[0].events[0].detail,v[1]);});
test('invalid input',()=>{
 assert.throws(()=>a.post(s,['']));
 assert.throws(()=>a.change(s,99,v,a.primary));
});