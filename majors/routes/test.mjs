import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('detour and segment risk',()=>{
 const r=analyse(sample);assert.equal(r.normal.time,7);assert.equal(r.current.time,10);
 assert.equal(r.risks[0].alternative.time,11);
});
test('isolated stop and reverse travel',()=>{
 assert.equal(analyse({...sample,closed:'R1,R3'}).current.time,null);
 assert.equal(analyse({...sample,from:'Library',to:'Hostel'}).current.time,10);
});
test('parallel roads and bridge',()=>{
 const r=analyse({...sample,closed:'',data:'A,Hostel,Library,12\nB,Library,Hostel,4'});
 assert.equal(r.current.time,4);assert.equal(r.risks[0].alternative.time,12);
 assert.equal(analyse({...sample,to:'Auditorium'}).risks.at(-1).alternative.time,null);
});
test('invalid maps',()=>{
 for(const o of [{closed:'bad'},{data:sample.data+'\nR1,A,B,1'},{from:'Library'}])assert.throws(()=>analyse({...sample,...o}));
});
