import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sample,analyse} from './engine.mjs';
test('no rated titles and enforce language',()=>{
 const r=analyse({...sample,language:'telugu'});assert.equal(r.top.length,4);
 assert.ok(r.ranked.every(m=>!m.rating&&m.lang==='Telugu'&&Math.abs(m.score)<=1.000001));
});
test('preference directions',()=>{
 const r=analyse({...sample,data:'a,X,space,5\nb,X,sport,1\nc,X,space,\nd,X,sport,'});
 assert.equal(r.top[0].title,'c');assert.ok(r.top[1].score<0);
});
test('invalid and duplicate titles rejected',()=>{
 for(const row of ['a,X,space,6','Eega,X,space,'])assert.throws(()=>analyse({...sample,data:sample.data+'\n'+row}));
});
