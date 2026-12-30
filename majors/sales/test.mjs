import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sample,analyse,predict} from './engine.mjs';
test('trend extrapolates linear sequences',()=>assert.equal(predict([1,2,3,4],'Trend',2,2),6));
test('intermittent sales and zero histories',()=>{
 assert.equal(predict([0,0,0],'Croston SBA',2),0);
 assert.equal(predict([0,4,0,0],'Croston SBA',2),1.8);
});
test('total matches product contributions',()=>{
 const r=analyse(sample);assert.ok(Math.abs(r.items.reduce((s,x)=>s+x.revenue,0)-r.revenue)<1e-6);
});
test('test weeks do not affect model selection',()=>{
 const data=sample.data.split('\n').map(s=>s.split(',').slice(0,-4).concat([999,0,1,999]).join(',')).join('\n');
 assert.deepEqual(analyse(sample).items.map(r=>r.best.method),analyse({...sample,data}).items.map(r=>r.best.method));
});
test('reject different history lengths',()=>assert.throws(()=>analyse({...sample,data:sample.data+',1'})));
