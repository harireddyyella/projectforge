import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parse,initial,fit,sampleAt} from './engine.mjs';
test('multiple instructions preserve quoted text',()=>{
 const x=parse('trim 1 to 4, cinematic, portrait, add text "Hello, world", mute',initial(8),8);
 assert.deepEqual([x.start,x.end,x.look,x.aspect,x.title,x.mute],[1,4,'Cinematic','tall','Hello, world',true]);
});
test('invalid command leaves input intact',()=>{
 const s=initial(6);
 for(const c of ['last 9 seconds','trim 2 to 2','warm, unknown'])assert.throws(()=>parse(c,s,6));
 assert.equal(s.look,'Original');
});
test('center cropping and bounded frame times',()=>{
 const box=fit(1920,1080,'square');assert.equal(box.x,420);assert.equal(box.width,1080);
 assert.equal(sampleAt({start:1,end:7},0,6),1.5);
 assert.equal(parse('last 2 seconds',initial(8),8).start,6);
});
import {plan} from './generate.mjs';
test('animated prompt planning',()=>{
 const p=plan('Slow rainy city at night with zoom');
 assert.equal(p.kind,'city');assert.ok(p.rain&&p.night&&p.zoom&&p.speed<1);
 assert.equal(plan('సంక్రాంతి పండుగ').kind,'village');
 assert.equal(plan('unknown concept'),null);
 assert.throws(()=>plan('   '));
});
