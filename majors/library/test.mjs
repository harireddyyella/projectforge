import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed,transact} from './engine.mjs';
const date='2026-12-25',initial=seed(date);
const run=(s,kind,member='S02',id='B01')=>transact(s,{kind,id,member},date);
test('year rollover and only one renewal',()=>{
 const s=run(initial,'issue');assert.equal(s.loans.at(-1).due,'2027-01-08');
 assert.throws(()=>run(s,'issue'));assert.throws(()=>run(run(s,'renew'),'renew'));
 assert.equal(initial.loans.length,1);
});
test('holds preserve queue order after return',()=>{
 const a=run(run(run(initial,'issue'),'hold','A'),'hold','B');
 assert.throws(()=>run(a,'renew'));const b=run(a,'return');
 assert.throws(()=>run(b,'issue','B'));assert.deepEqual(run(b,'issue','A').books[0].queue,['B']);
 assert.equal(run(run(b,'cancel','A'),'issue','B').loans.at(-1).member,'B');
});
test('overdue loan cannot renew',()=>assert.throws(()=>run(initial,'renew','S01','B02')));
test('active loan limit',()=>{
 const s=run(run(initial,'issue','S01'),'issue','S01','B03');
 assert.throws(()=>run(s,'issue','S01','B04'));
});
