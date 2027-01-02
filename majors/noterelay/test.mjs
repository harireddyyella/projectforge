import test from 'node:test';
import assert from 'node:assert/strict';
import {signal,app,validate,packet} from './engine.mjs';
test('reject malformed or cross-app signals',()=>{
 assert.throws(()=>signal('oops','offer'));
 assert.throws(()=>signal(JSON.stringify({app:app+'X',type:'offer',sdp:'v=0'}),'offer'));
});
test('bound transport size',()=>assert.throws(()=>packet({body:'x'.repeat(50000)})));
test('validate payload',()=>{assert.throws(()=>validate({title:'',body:'Hello'}));assert.equal(validate({title:'A',body:'B'}).title,'A');});
