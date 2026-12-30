import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sample,analyse} from './engine.mjs';
test('sample alert metrics and separate failure histories',()=>{
 const r=analyse(sample);
 assert.deepEqual(r.scores,{tp:3,fp:1,fn:0,tn:7});
 assert.equal(r.events[7].count,3);assert.equal(r.events[8].count,0);
});
test('chronology and window boundaries',()=>{
 const data=['11','10','00'].map(t=>'2026-10-01T10:'+t+'Z,u,d,z,failure').join('\n');
 const r=analyse({data,threshold:2,minutes:10});assert.deepEqual(r.events.map(e=>e.count),[1,2,2]);
 assert.equal(r.scores.tp,0);
});
test('labels do not influence alert rules',()=>{
 assert.deepEqual(analyse(sample).alerts.map(e=>e.key),analyse({...sample,data:sample.data.replaceAll('review','normal')}).alerts.map(e=>e.key));
});
test('reject bad date and duplicate',()=>{
 assert.throws(()=>analyse({...sample,data:sample.data.replace('10-01','02-31')}));
 assert.throws(()=>analyse({...sample,data:sample.data+'\n'+sample.data}));
});
