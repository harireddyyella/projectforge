import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const pass='fictional example 2027';
test('round trip and wrong password',async()=>{
 const raw=await a.seal({label:'practice'},pass);
 assert.deepEqual(await a.open(raw,pass),{label:'practice'});
 await assert.rejects(a.open(raw,pass+'x'));
});
test('reject missing passphrase',async()=>await assert.rejects(a.seal({},'')));
test('record format',()=>{
 const bytes=new Uint8Array([0,255,12]);assert.deepEqual(a.unpack(a.pack('a.bin',bytes)).data,bytes);assert.throws(()=>a.pack('../a',bytes));
});
