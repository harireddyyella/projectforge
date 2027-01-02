import assert from 'node:assert/strict';
import test from 'node:test';
import {sample,analyse} from './engine.mjs';
test('sample output and boundaries',()=>{
 const result=analyse(sample);
 assert.equal(result.stats[1][1],3);assert.equal(result.tables[0][2][0][2],'Within limits');assert.throws(()=>analyse({...sample,a:9}));
});
test('reading order does not affect summary',()=>{
 const data=sample.data.split('\n').reverse().join('\n');
 assert.deepEqual(analyse({...sample,data}).stats,analyse(sample).stats);
});
test('reject malformed logs and duplicate times',()=>{
 assert.throws(()=>analyse({...sample,data:'bad'}));
 assert.throws(()=>analyse({...sample,data:sample.data+'\n'+sample.data.split('\n')[0]}));
});