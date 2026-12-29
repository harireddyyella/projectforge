import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse} from './engine.mjs';
const meter={rate:8,reduction:10,threshold:30,data:Array.from({length:28},(_,i)=>'2026-02-'+String(i+1).padStart(2,'0')+','+(10+i%7)).join('\n')};
test('weekly forecast, holdout and target',()=>{
 const r=analyse(meter);assert.equal(r.metrics[0].type,'Weekly');assert.equal(r.metrics[0].test,0);
 assert.equal(r.ahead[0].day,'2026-03-01');assert.equal(r.next,91);assert.equal(r.saving,72.8);
 const spike=analyse({...meter,data:meter.data.replace('28,16','28,500')});
 assert.equal(spike.metrics[0].validation,0);assert.ok(spike.metrics[0].test>0);assert.equal(spike.alerts.length,1);
});
test('duplicates and bad readings are rejected',()=>{
 assert.throws(()=>analyse({...meter,data:meter.data.replace('02-02','02-01')}),/duplicate/);
 assert.throws(()=>analyse({...meter,rate:-2}));
 assert.throws(()=>analyse({...meter,data:''}));
});
