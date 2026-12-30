import {test} from 'node:test';
import assert from 'node:assert/strict';
import {trace,analyse,sample} from './engine.mjs';
test('sort all ternary sequences up to length five',()=>{
 for(let n=2;n<=5;n++)for(let i=0;i<3**n;i++){
  const values=i.toString(3).padStart(n,'0').split('').map(x=>Number(x)+1);
  for(const name of ['Heap','Merge','Insertion']){
   const r=trace(values,name);
   assert.deepEqual(r.sorted.map(x=>x.v),values.slice().sort((a,b)=>a-b));
   if(name!=='Heap')assert.ok(r.stable);
   assert.deepEqual(r.frames[0].a.map(x=>x.v),values);
  }
 }
});
test('descending insertion counts',()=>{
 const r=trace([4,3,2,1],'Insertion');assert.equal(r.comparisons,6);assert.equal(r.writes,12);
});
test('binary search results',()=>{
 for(const target of [1,4,27,99]){
  const r=analyse({...sample,target});
  if(target===99)assert.equal(r.found,-1);else assert.equal(r.active.sorted[r.found].v,target);
  assert.ok(r.probes<=4);
 }
});
test('bad input',()=>{
 for(const data of ['3,,5','x','0,2','2,1.5',Array(41).fill('1').join(',')])assert.throws(()=>analyse({...sample,data}));
});
