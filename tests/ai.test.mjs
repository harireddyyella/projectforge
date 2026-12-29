import {test} from 'node:test';
import assert from 'node:assert/strict';
import {classify,summarize} from '../majors/ai.mjs';
test('low margin triggers review',()=>{
  assert.equal(classify([{label:'bee',score:.46},{label:'fly',score:.54}]).uncertain,true);
  assert.equal(classify([{label:'bee',score:.85},{label:'fly',score:.15}]).uncertain,false);
});
test('invalid predictions fail closed',()=>{
  assert.throws(()=>summarize([{label:'unknown',score:1}]));
  assert.throws(()=>summarize([{label:'POSITIVE',score:NaN}]));
});
test('unlabelled reviews excluded from evaluation',()=>{
  const s=summarize([{label:'POSITIVE',truth:'NEGATIVE',score:.6},{label:'NEGATIVE',truth:'NEGATIVE',score:.95},{label:'POSITIVE',truth:'',score:.9}]);
  assert.deepEqual(s,{positive:2,negative:1,low:1,tp:0,fp:1,fn:0,tn:1,n:2,accuracy:.5});
});
