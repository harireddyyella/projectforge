import {test} from 'node:test';
import assert from 'node:assert/strict';
import {solve} from './engine.mjs';
const input={days:2,periods:2,rooms:'Small,20,1\nBig,30,none',classes:'DBMS,A,C,25,1\nOS,A,D,20,any\nAI,B,C,20,any'};
test('rooms, capacities, blocked periods and collision constraints',()=>{
 const {plan}=solve(input);
 assert.equal(plan.length,3);
 for(const key of ['room','teacher','group'])assert.equal(new Set(plan.map(r=>r.slot+':'+r[key])).size,3);
 assert.equal(plan[0].room,'Big');assert.equal(plan[0].slot,1);
 assert.ok(plan.every(r=>r.spare>=0&&!(r.room==='Small'&&r.slot===1)));
});
test('clashes are reported and invalid slots rejected',()=>{
 assert.throws(()=>solve({...input,classes:input.classes.replace('20,any','20,1')}),/No feasible/);
 assert.throws(()=>solve({...input,classes:'AI,A,B,32,any'}),/no suitable/);
 assert.throws(()=>solve({...input,classes:'AI,A,B,20,5'}),/whole number/);
});
test('backtracking succeeds after a bad greedy choice',()=>{
 const result=solve({days:1,periods:2,rooms:'A,50,none\nB,50,none',classes:'P,T1,G1,20,any\nQ,T2,G2,20,any\nR,T1,G3,20,any\nS,T3,G3,20,any'});
 assert.equal(result.baseline,false);assert.equal(result.plan.length,4);
});
