
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('water balance and efficiency',()=>{
 const r=analyse({...sample,rain:0,data:'A,100,20,100,75'});
 assert.equal(r.need,2000);assert.equal(r.rows[0].after,35);
});
test('time and tank constraints',()=>{
 const r=analyse(sample);assert.ok(r.used<=2400);assert.equal(r.rows[0].name,'Nursery');
 assert.equal(analyse({...sample,tank:0}).used,0);
 assert.equal(analyse({...sample,minutes:1}).used,40);
});
test('rain suppression and trigger equality',()=>{
 assert.equal(analyse({...sample,rain:100}).need,0);
 assert.equal(analyse({...sample,data:'A,100,22,100,90'}).need,0);
});
test('invalid data',()=>{
 for(const o of [{start:40},{flow:0},{data:'A,10,15,100,0'},{data:sample.data+'\nnorth,20,12,120,90'}])assert.throws(()=>analyse({...sample,...o}));
});