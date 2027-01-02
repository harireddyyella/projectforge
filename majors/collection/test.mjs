import test from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('two stops then return to depot',()=>{
 const r=analyse({...sample,data:'A,3,4,100,100\nB,6,8,100,120'});
 assert.equal(r.trips,1);assert.equal(r.km,20);assert.equal(r.direct,30);assert.equal(r.total,220);
});
test('unload between trips and skip oversized loads',()=>{
 const r=analyse({...sample,b:100,data:'A,3,4,100,100\nB,6,8,100,90\nC,1,1,100,101'});
 assert.equal(r.trips,2);assert.equal(r.total,190);assert.equal(r.tables[1][2][0][0],'C');
});
test('no eligible bins',()=>{
 assert.equal(analyse({...sample,a:100}).trips,0);
 assert.throws(()=>analyse({...sample,b:0}));
});
test('reject malformed rows and duplicate keys',()=>{
 assert.throws(()=>analyse({...sample,data:'invalid'}));
 assert.throws(()=>analyse({...sample,data:sample.data+'\n'+sample.data.split('\n')[0]}));
});
