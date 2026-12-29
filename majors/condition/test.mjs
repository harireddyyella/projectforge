import {test} from 'node:test';
import assert from 'node:assert/strict';
import {train,sample} from './engine.mjs';
test('motor classification and error matrix',()=>{
 const r=train(sample);
 assert.equal(r.result.label,'Imbalance');assert.equal(r.accuracy,5/6);assert.equal(r.baseline,2/6);
 assert.deepEqual(r.matrix,[[2,0,0],[1,1,0],[0,0,2]]);
 assert.equal(train({...sample,query:'32,60,6'}).outside[0],'Vibration');
});
test('machine separation and neighbour bounds',()=>{
 assert.throws(()=>train({...sample,data:sample.data.replace('M4,test','M1,test')}),/leakage/);
 assert.throws(()=>train({...sample,k:20}),/neighbours/);
 assert.throws(()=>train({...sample,query:'bad'}));
});
