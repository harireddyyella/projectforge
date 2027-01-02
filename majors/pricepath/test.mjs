import assert from 'node:assert/strict';
import test from 'node:test';
import {sample,analyse} from './engine.mjs';
test('model behaviour',()=>{assert.equal(analyse({a:3,b:2,data:'1,2\n2,4\n3,6\n4,8\n5,10'}).stats[0][1],12);
 assert.throws(()=>analyse({...sample,a:80}));});
test('unseen last price cannot change prior forecasts',()=>{
 const data=sample.data.split('\n');
 data[data.length-1]=data.at(-1).replace(/,[^,]+$/,',777');
 const key=r=>r.tables[0][2].map(row=>row[2]);
 assert.deepEqual(key(analyse(sample)),key(analyse({...sample,data:data.join('\n')})));
});
test('reject missing data or duplicate rows',()=>{
 assert.throws(()=>analyse({...sample,data:'bad'}));
 assert.throws(()=>analyse({...sample,data:sample.data+'\n'+sample.data.split('\n')[0]}));
});