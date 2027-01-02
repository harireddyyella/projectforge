import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const q={topic:'DBMS',lesson:'Keys',question:'Identify',a:'one',b:'two',c:'three',answer:'0'};
const rows=a.add([],q),miss=a.grade(rows,1,2);
test('empty accuracy',()=>assert.equal(a.summary(rows).accuracy,0));
test('missed filter',()=>assert.equal(a.deck(miss,'DBMS',true).length,1));
test('preserve history on retry',()=>assert.deepEqual(a.summary(a.grade(miss,1,0)),{attempts:2,mastered:1,accuracy:50}));
test('reject invalid options',()=>{
 assert.throws(()=>a.grade(rows,1,4));
 assert.throws(()=>a.add([],{...q,b:'ONE'}));
});
