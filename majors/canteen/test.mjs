import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed,inventory,update} from './engine.mjs';
const date='2026-12-31',s=seed(date),order={date,kind:'place',code:'A',qty:[0,2,0,0,1],slot:'12:00'};
test('atomic order and cancellation',()=>{
 const t=update(s,order);assert.equal(t.orders[1].sum,135);
 assert.deepEqual(inventory(update(t,{date,id:2,kind:'Cancelled'})),inventory(s));
 assert.throws(()=>update(s,{...order,qty:[11,0,0,0,0]}));
});
test('pickup limits per window',()=>{
 let t=s;for(let i=0;i<3;i++)t=update(t,order);
 assert.throws(()=>update(t,order));assert.equal(update(t,{...order,slot:'12:20'}).orders.length,5);
});
test('service day archives and restocks',()=>{
 let t=s;assert.throws(()=>update(t,{date,kind:'next'}));
 for(const kind of ['Cooking','Ready','Collected','next'])t=update(t,{kind,id:1,date});
 assert.equal(t.date,'2027-01-01');assert.equal(t.past.length,1);assert.equal(inventory(t).available[0],12);
});
test('reject stale ticket actions and invalid quantities',()=>{
 assert.throws(()=>update(s,{date,id:1,kind:'Ready'}));
 assert.throws(()=>update(s,{...order,qty:[0,-1,0,0,0]}));
});
