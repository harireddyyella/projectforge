import test from 'node:test';
import assert from 'node:assert/strict';
import {bank,subjects,progress,correct,shuffle,byId} from '../practice/bank.mjs';
import {change} from '../lab/web/model.mjs';
test('Unique questions and subject coverage',()=>{
  assert.equal(bank.length,64);
  assert.equal(byId.size,bank.length);
  assert.equal(new Set(bank.map(q=>q.prompt)).size,64);
  for(const subject of subjects) assert.equal(bank.filter(q=>q.subject===subject).length,8);
});
for(const q of bank)test('Question '+q.id,()=>{
  assert.ok(q.explanation.length>12);
  assert.ok(correct(q,q.answer));
  assert.ok(!correct(q,''));
  assert.ok(!correct(q,'incorrect'));
  if(q.options){
    assert.equal(new Set(q.options).size,4);
    assert.equal(shuffle(q.options).filter(v=>correct(q,v)).length,1);
  }else assert.ok(Number.isFinite(Number(q.answer)));
});
test('Missed questions clear when answered correctly',()=>{
  const s={answers:{'0-0':'wrong'}};
  assert.equal(progress(s).missed.length,1);
  s.answers['0-0']=bank[0].answer;
  assert.deepEqual(progress(s),{attempted:1,mastered:1,missed:[]});
});
const issue={action:'create',title:'Projector',details:'Room C',category:'Classroom',priority:'Normal'};
test('Ticket lifecycle and stale update',()=>{
  let rows=change([],issue);
  const a={id:1,version:1,action:'assign',team:'Facilities'};
  rows=change(rows,a);
  assert.throws(()=>change(rows,a));
  rows=change(rows,{action:'resolve',id:1,version:2,note:'Done'});
  assert.equal(rows[0].status,'Resolved');
  rows=change(rows,{action:'reopen',id:1,version:3,note:'Check again'});
  assert.equal(rows[0].status,'Open');
  assert.equal(rows[0].events.length,4);
  assert.equal(rows[0].team,'');
});
test('Invalid tickets and skipped stages are rejected',()=>{
  assert.throws(()=>change([],{...issue,title:' '}));
  assert.throws(()=>change([],{...issue,priority:'urgent'}));
  assert.throws(()=>change(change([],issue),{id:1,version:1,action:'resolve',note:'Done'}));
});
