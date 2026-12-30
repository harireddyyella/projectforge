import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse,ranges,sample} from './engine.mjs';
const input={data:'One two, THREE four five.',sources:'A\none two three four\n---\nB\ntwo three four',width:3};
test('overlapping sources count each word once',()=>{
 const r=analyse(input);
 assert.equal(r.combined.size,4);assert.equal(r.matches[0].similarity,2/3);
 assert.equal(ranges(r,r.combined)[0].text,'One two, THREE four');
});
test('exclude repeated language',()=>assert.equal(analyse({...input,exclude:'one two three four'}).combined.size,0));
test('Telugu word boundaries',()=>{
 const s='మన తెలుగు భాష చాలా అందమైనది';
 assert.equal(analyse({data:s,sources:'A\n'+s,width:3}).combined.size,5);
});
test('empty or malformed input rejected',()=>{
 for(const o of [{sources:'A'},{width:1},{data:'short'}])assert.throws(()=>analyse({...sample,...o}));
});
test('nonconsecutive passages remain distinct',()=>{
 const r=analyse({...input,data:'one two three gap one two three'});
 assert.equal(ranges(r,r.combined).length,2);
});
