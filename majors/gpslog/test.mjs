import assert from 'node:assert/strict';
import test from 'node:test';
import {sample,analyse} from './engine.mjs';
test('sample output and boundaries',()=>{
 const result=analyse(sample);
 assert.equal(result.stats[2][1],2);assert.equal(result.stats[1][1],420);assert.throws(()=>analyse({...sample,b:91}));
});
test('reading order does not affect summary',()=>{
 const data=sample.data.split('\n').reverse().join('\n');
 assert.deepEqual(analyse({...sample,data}).stats,analyse(sample).stats);
});
test('reject malformed logs and duplicate times',()=>{
 assert.throws(()=>analyse({...sample,data:'bad'}));
 assert.throws(()=>analyse({...sample,data:sample.data+'\n'+sample.data.split('\n')[0]}));
});
test('equator distance and timing',()=>{
 const r=analyse({a:1,b:0,c:0,data:'0,0,0\n10,0,0.01\n30,0,0'});
 assert.equal(r.stats[0][1],2.22);
 assert.equal(r.stats[1][1],20);
});