import test from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('nearest three and leave-one-out',()=>{
 const r=analyse(sample);
 assert.equal(r.prediction,79);
 assert.equal(r.tables[1][2].length,10);
 assert.ok(r.error<r.base);
});
test('a held-out score cannot predict itself',()=>{
 const before=analyse(sample),after=analyse({...sample,data:sample.data.replace('82,86','82,0')});
 assert.equal(before.tables[1][2][0][2],after.tables[1][2][0][2]);
});
test('reject invalid scores and k',()=>{
 assert.throws(()=>analyse({...sample,a:101}));
 assert.throws(()=>analyse({...sample,d:10}));
});
test('reject malformed rows and duplicate keys',()=>{
 assert.throws(()=>analyse({...sample,data:'invalid'}));
 assert.throws(()=>analyse({...sample,data:sample.data+'\n'+sample.data.split('\n')[0]}));
});
