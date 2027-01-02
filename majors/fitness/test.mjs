import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const item={date:'2027-01-03',duration:30,distance:1.5,activity:'Jog'};
const rows=a.record([],item);
test('Sunday to Monday',()=>{
 assert.equal(a.week(rows,'2026-12-28').total,30);
 assert.equal(a.week(rows,'2027-01-04').total,0);
});
test('edit replaces record',()=>assert.equal(a.week(a.record(rows,{...item,duration:42},1),item.date).total,42));
test('daily bound',()=>assert.throws(()=>a.record(rows,{...item,duration:1440})));
test('invalid date or goal',()=>{
 assert.throws(()=>a.record([],{...item,date:'2027-02-29'}));
 assert.throws(()=>a.minutes(-5));
});
