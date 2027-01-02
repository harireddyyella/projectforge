import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const state=a.register({rooms:[],rows:[]},'a1');
const ticket={room:'A1',priority:'Low',issue:'Light'};
const open=a.report(state,ticket);
test('unique rooms',()=>assert.throws(()=>a.register(state,' A1 ')));
test('reject unknown room',()=>assert.throws(()=>a.report(state,{...ticket,room:'X'})));
test('requires owner',()=>assert.throws(()=>a.advance(open,1,' ')));
test('workflow including reopening',()=>{
 const assigned=a.advance(open,1,'Team');
 const resolved=a.advance(assigned,1);
 assert.equal(resolved.rows[0].status,'Resolved');
 const next=a.advance(resolved,1);
 assert.equal(next.rows[0].history.length,4);
 assert.equal(next.rows[0].status,'Open');
 assert.equal(open.rows[0].history.length,1);
});
