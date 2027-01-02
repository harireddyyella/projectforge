import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const rows=a.add([],{mentor:'M',skills:'Java,SQL',capacity:1});
const req=a.update(rows,1,'S','Learn','Request');
const accepted=a.update(req,1,null,null,'Accept',0);
test('unique case insensitive topics',()=>assert.equal(a.match(rows,'SQL,sql,python')[0].score,50));
test('avoid duplicate active requests',()=>assert.throws(()=>a.update(req,1,'s','Help','Request')));
test('enforce capacity',()=>{
 const next=a.update(accepted,1,'T','Help','Request');
 assert.throws(()=>a.update(next,1,null,null,'Accept',1));
});
test('free seat on completion',()=>assert.equal(a.seats(a.update(accepted,1,null,null,'Complete',0)[0]),1));
