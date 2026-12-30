import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('separates sample tones',()=>{
 const {peaks}=analyse(sample);
 assert.equal(peaks[0].hz,32);assert.equal(peaks[1].hz,180);
 assert.ok(Math.abs(peaks[0].filtered-1)<0.05);
 assert.ok(peaks[1].filtered<0.01);
});
test('flat input preserved at both boundaries and padded FFT',()=>{
 const r=analyse({...sample,data:Array(71).fill(3).join(',')});
 assert.ok(r.y.every(v=>Math.abs(v-3)<1e-10));assert.equal(r.before.length,65);assert.equal(r.peaks.length,0);
});
test('reject Nyquist and missing samples',()=>{
 assert.throws(()=>analyse({...sample,cutoff:512}));
 assert.throws(()=>analyse({...sample,data:sample.data+',,3'}));
});
