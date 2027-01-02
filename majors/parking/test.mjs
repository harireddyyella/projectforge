import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const slot={date:'2027-01-02',start:'09:00',end:'10:00',vehicle:'abc',bay:'A1'};
const rows=a.book([],slot);
test('adjacent permitted',()=>assert.equal(a.book(rows,{...slot,start:'10:00',end:'11:00'}).length,2));
test('overlap and duplicate vehicle',()=>{
 assert.throws(()=>a.book(rows,{...slot,vehicle:'other',start:'08:00',end:'11:00'}));
 assert.throws(()=>a.book(rows,{...slot,bay:'B1',vehicle:'A-BC'}));
});
test('cancel frees bay',()=>assert.equal(a.free(a.cancel(rows,1),slot).available.length,6));
test('invalid window',()=>assert.throws(()=>a.free([],{...slot,end:'08:00'})));
