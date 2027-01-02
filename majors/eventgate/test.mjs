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
test('capacity and promotion',()=>{
 const waiting=payload(s,s.rows[2]);
 assert.throws(()=>scan(s,waiting));
 const next=cancel(s,s.rows[0].code);
 assert.equal(status(next,scan(next,waiting).rows[1]),'Checked in');
 assert.throws(()=>scan(next,qr));
});