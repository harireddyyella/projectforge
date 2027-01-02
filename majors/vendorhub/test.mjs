import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from './engine.mjs';
const v=a.defaults(a.example),s=a.initial();
const first=a.change(s,1,v,a.primary);
const second=a.change(first,1,a.isCase?v:[],'Checkout',0);
test('workflow preserves earlier state',()=>{
 assert.equal(second.items[0].events.at(-1).status,'Paid in simulation');
 assert.equal(s.items[0].events.length,0);assert.equal(second.audit.length,2);
});
test('workflow constraints',()=>{const both=a.change(first,2,v,'Add to cart');
 assert.ok(a.change(both,1,[],'Checkout',0).receipts[0].includes('Total ₹140'));
 const excess=a.change(first,1,['Demo','20'],'Add to cart');
 assert.throws(()=>a.change(excess,1,[],'Checkout',0));assert.equal(excess.serial,0);});
test('invalid input',()=>{
 assert.throws(()=>a.post(s,['']));
 assert.throws(()=>a.change(s,99,v,a.primary));
});