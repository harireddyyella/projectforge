import test from 'node:test';
import assert from 'node:assert/strict';
import {add,create,cancel,payload,scan,status,totals} from './engine.mjs';
const s=add(create('Demo',2,null,0),['A','B','C']),qr=payload(s,s.rows[0]);
test('unique aliases and valid limits',()=>{assert.throws(()=>add(s,['a']));assert.throws(()=>create('X',-1))});
test('duplicate, cross-session and closed scans rejected',()=>{
 assert.throws(()=>scan(scan(s,qr,10),qr,20));
 assert.throws(()=>scan(create('Other',3,s),qr));
 assert.throws(()=>scan({...s,closed:true},qr));
});
test('cannot remove checked entry',()=>assert.throws(()=>cancel(scan(s,qr,1),s.rows[0].code)));
test('late cutoff and cumulative totals',()=>{
 const first=scan(s,qr,120000),second=create('Next',2,s,0);
 const next=scan(second,payload(second,second.rows[0]),120001);
 assert.equal(status(first,first.rows[0]),'On time');
 assert.equal(status(next,next.rows[0]),'Late');
 assert.deepEqual(totals([first,next].map(x=>({...x,closed:true})))[0],{name:'A',present:2,classes:2,late:1});
});