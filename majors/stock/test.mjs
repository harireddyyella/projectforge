import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('orders arrive before demand and outstanding units count',()=>{
 const {base}=analyse({...sample,initial:0,point:0,lot:5,lead:2,data:Array(20).fill(2).join(',')});
 assert.deepEqual(base.rows[0],[1,0,2,0,2,0,5,5,71]);assert.equal(base.rows[1][6],0);assert.equal(base.rows[2][1],5);
});
test('future demand cannot select policy',()=>{
 const a=analyse(sample),b=analyse({...sample,data:sample.data.split(',').slice(0,-10).concat(Array(10).fill(500)).join(',')});
 assert.deepEqual(a.options,b.options);assert.notEqual(a.chosen.total,b.chosen.total);
});
test('ledger conserves units and costs',()=>{
 const {chosen}=analyse(sample);
 assert.equal(chosen.total,chosen.rows.reduce((s,r)=>s+r[8],0));
 let x=sample.initial;for(const r of chosen.rows){x+=r[1]-r[3];assert.equal(x,r[5]);assert.equal(r[2],r[3]+r[4])}
});
test('invalid split or readings rejected',()=>{
 for(const v of [{days:30},{lead:0},{data:sample.data+',,3'}])assert.throws(()=>analyse({...sample,...v}));
});
