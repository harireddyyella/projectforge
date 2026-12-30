import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('estimate and decomposition',()=>{
 const r=analyse(sample);assert.ok(r.mae<r.baseline);assert.ok(Math.abs(r.estimate-r.parts.reduce((a,b)=>a+b,r.base))<1e-7);
});
test('test labels do not fit the model',()=>{
 const r=analyse({...sample,data:sample.data.replace('14,32','14,332')});
 assert.equal(r.estimate,analyse(sample).estimate);assert.ok(r.mae>50);
});
test('constant features and price',()=>{
 const data=sample.data.split('\n').map(s=>[...s.split(',').slice(0,2),2,5,40].join(',')).join('\n');
 assert.equal(analyse({...sample,data}).estimate,40);
});
test('reject duplicate observations and flag extrapolation',()=>{
 assert.throws(()=>analyse({...sample,data:sample.data+'\ntest,600,1,20,24'}));
 assert.ok(analyse({...sample,area:4000}).outside);
});
