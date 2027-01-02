import test from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('penalty changes the top pick',()=>{
 assert.equal(analyse({...sample,c:0}).list[0].id,'T2');
 assert.equal(analyse(sample).list[0].id,'T3');
});
test('all alternatives are distinct and exclude seed',()=>{
 const ids=analyse({...sample,b:8}).list.map(t=>t.id);
 assert.equal(new Set(ids).size,8);assert.ok(!ids.includes('T1'));
});
test('missing seed or excessive length',()=>{
 assert.throws(()=>analyse({...sample,a:'bad'}));
 assert.throws(()=>analyse({...sample,b:9}));
});
test('reject malformed rows and duplicate keys',()=>{
 assert.throws(()=>analyse({...sample,data:'invalid'}));
 assert.throws(()=>analyse({...sample,data:sample.data+'\n'+sample.data.split('\n')[0]}));
});
