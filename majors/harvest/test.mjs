
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse,fit,predict,sample} from './engine.mjs';
test('tree learns rainfall break with minimum leaf size',()=>{
 const t=fit([1,2,3,4].map(n=>({x:[n,2,3],y:n<3?1:4})),4);
 assert.equal(t.split,2.5);assert.equal(predict(t,[2.5,2,3]).value,1);assert.equal(t.right.n,2);
});
test('constant outcomes give a leaf',()=>{
 const t=fit([1,2,3,4,5].map(n=>({x:[n,1,1],y:2})),4);assert.equal(t.left,undefined);
});
test('holdout outcomes cannot affect training',()=>{
 const a=analyse(sample),b=analyse({...sample,data:sample.data.replace('6.1,2.3','6.1,20')});
 assert.deepEqual(a.tree,b.tree);assert.notEqual(a.mae,b.mae);assert.equal(a.checks.length,6);
});
test('range warnings and invalid inputs',()=>{
 assert.deepEqual(analyse({...sample,rain:3000}).outside,['Rainfall']);
 for(const o of [{cut:2018},{soil:20},{data:'invalid'}])assert.throws(()=>analyse({...sample,...o}));
});