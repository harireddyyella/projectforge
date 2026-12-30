import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed,plan,update} from './engine.mjs';
const s=seed();
test('minimum cost and least excess on ties',()=>{
 assert.equal(plan(s.items[0]).cost,172);
 assert.equal(plan({...s.items[0],target:1000,x:67}).qty,500);
});
test('compare against brute force on small targets',()=>{
 for(let target=1;target<=35;target++){
 const r=plan({...s.items[0],stock:0,target,a:3,x:6,b:8,y:14});
 for(let i=0;i<13;i++)for(let j=0;j<6;j++)if(3*i+8*j>=target)assert.ok(r.cost<=6*i+14*j);
 }
});
test('budget failure is atomic',()=>{
 const t={...s,budget:1};assert.throws(()=>update(t,{kind:'buy',rev:0,ids:[0,1]}));assert.equal(t.items[0].stock,500);
});
test('purchase updates and rejects stale revision',()=>{
 const t=update(s,{kind:'buy',rev:0,ids:[0,0]});
 assert.equal(t.items[0].stock,3000);assert.equal(t.budget,278);assert.throws(()=>update(t,{kind:'buy',rev:0,ids:[1]}));
});
