import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sample,analyse} from './engine.mjs';
test('paise rounding and conservation',()=>{
 const r=analyse({...sample,data:'tea,A,10,A B C'});
 assert.deepEqual(r.rows.map(p=>p.share),[334,333,333]);assert.equal(r.rows.reduce((s,p)=>s+p.net,0),0);
});
test('repayment plan clears balances',()=>{
 const paid=analyse(sample).plan.map(([a,b,x])=>[a,b,x/100].join(',')).join('\n');
 assert.equal(analyse({...sample,paid}).plan.length,0);
});
test('reject duplicate members and invalid precision',()=>{
 for(const data of ['tea,A,3,A A','tea,A,0.001,A B'])assert.throws(()=>analyse({...sample,data}));
});
