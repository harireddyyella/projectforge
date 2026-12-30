import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sample,analyse} from './engine.mjs';
test('skill evidence and revision isolation',()=>{
 const [a,b]=analyse({...sample,draft:sample.data+'\nAWS Kubernetes Jenkins'});
 assert.equal(a.score,analyse(sample)[0].score);assert.equal(a.missing.length,3);
 assert.ok(b.score>a.score);assert.ok(b.score<=100);
});
test('whole tokens and special languages',()=>{
 const [r]=analyse({...sample,skills:'Java, C++, C#',data:'I use JavaScript and C++ for projects'});
 assert.deepEqual(r.missing,['java','c#']);
});
test('reject empty documents',()=>assert.throws(()=>analyse({...sample,data:'invalid'})));
