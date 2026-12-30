import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {sample,analyse} from './engine.mjs';
function check(query,data=sample.data){
 const r=analyse({query,data}),db=new DatabaseSync(':memory:');
 try{
  db.exec(r.script);
  const actual=db.prepare(r.sql).all().map(row=>r.columns.map(c=>row[c]));
  assert.deepEqual(r.result,actual);
 }finally{db.close()}
 return r;
}
test('compare grouped preview with SQLite',()=>{
 assert.deepEqual(check(sample.query).result,[['CSE',91],['ECE',86],['EEE',82]]);
 for(const q of ['count rows per year','mean marks by year','sum marks','maximum marks by branch','minimum year','how many rows where year is 5'])check(q);
});
test('ranked, empty and compound queries',()=>{
 for(const q of ['top 3 by marks','bottom 1 by year','list name and branch where marks at least 85 and year below 4','average marks where year is 5','show all where branch equals EEE'])check(q);
});
test('quotes, Unicode and numeric-like IDs',()=>{
 const data="id,name,score\\n001,O'Brien,8\\n002,వాణి,9".replaceAll('\\n','\n');
 assert.equal(check("show id where name is O'Brien",data).result[0][0],'001');
 check('count by name',data);
});
test('invalid inputs are explicit',()=>{
 for(const query of ['delete rows','mean branch','show unknown','count where marks above many','top 0 by year'])assert.throws(()=>analyse({...sample,query}));
 for(const data of ['a,A\n1,2','a,b\n1','invalid'])assert.throws(()=>analyse({...sample,data}));
});
