import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyse,sample} from './engine.mjs';
test('English and Telugu retrieval',()=>{
 assert.equal(analyse(sample).hits[0].id,'books');
 assert.equal(analyse({...sample,query:'బస్సు'}).hits[0].id,'travel');
});
test('abstain when coverage is insufficient',()=>assert.equal(analyse({...sample,min:3}).hits.length,0));
test('reject repeated IDs and broken references',()=>{
 assert.throws(()=>analyse({...sample,data:sample.data+'\nlab,other,test'}));
 assert.throws(()=>analyse({...sample,checks:'missing,bus'}));
});
