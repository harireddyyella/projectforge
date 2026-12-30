import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sample,analyse} from './engine.mjs';
test('critical path and serial duration',()=>{
 const r=analyse(sample);assert.equal(r.critical,19);assert.equal(r.baseline[0],27);assert.equal(r.baseline[5],19);
});
test('failure isolation and propagation',()=>{
 const rows=analyse({...sample,failure:'compile'}).rows;
 assert.equal(rows.find(r=>r.id==='docs').status,'Passed');
 assert.equal(rows.filter(r=>r.status==='Blocked').length,3);
});
test('cycles and absent jobs',()=>{
 for(const data of ['a,2,b\nb,3,a','a,2,z'])assert.throws(()=>analyse({...sample,data}));
});
test('no double booking',()=>{
 for(const mode of ['critical','listed']){
 const {rows}=analyse({...sample,mode});
 for(const a of rows)for(const b of rows)if(a!==b&&a.runner===b.runner)assert.ok(a.end<=b.start||b.end<=a.start);
 }
});
