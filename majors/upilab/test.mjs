import assert from 'node:assert/strict';
import test from 'node:test';
import {sample,analyse} from './engine.mjs';
test('model behaviour',()=>{assert.throws(()=>analyse({...sample,b:2}));assert.notEqual(analyse(sample).stats[0][1],analyse({...sample,c:0}).stats[0][1]);});
test('unseen labels cannot change training',()=>{
 const data=sample.data.split('\n');
 data[data.length-1]=data.at(-1).replace(/,[^,]+$/,v=>v===',1'?',0':',1');
 const key=r=>[r.stats[0],r.tables[0]];
 assert.deepEqual(key(analyse(sample)),key(analyse({...sample,data:data.join('\n')})));
});
test('reject missing data or duplicate rows',()=>{
 assert.throws(()=>analyse({...sample,data:'bad'}));
 assert.throws(()=>analyse({...sample,data:sample.data+'\n'+sample.data.split('\n')[0]}));
});