import {test} from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
const catalog=JSON.parse(await readFile(new URL('../catalog.json',import.meta.url)));
assert.equal(new Set(catalog.map(x=>x.slug)).size,catalog.length);
for(const p of catalog)test(p.title,async()=>{const {run}=await import('../projects/'+p.slug+'/logic.mjs');const f=JSON.parse(await readFile(new URL('../projects/'+p.slug+'/fixture.json',import.meta.url)));assert.deepEqual(run(f.input),f.expected);if(p.slug!=="password-strength-lab") assert.throws(()=>run(""));});
