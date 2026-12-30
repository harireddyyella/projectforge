import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed,schedule} from './engine.mjs';
const date='2027-01-01',s=seed(date);
const book=(resident,hour=9,machine='A',expected='Waiting',state=s)=>schedule(state,{kind:'reserve',date,hour,machine,resident,expected},[date]);
const cancel=(state,ticket,resident)=>schedule(state,{kind:'cancel',ticket,resident},[date]);
test('first person in queue gets a released slot',()=>{
 const t=cancel(book('R103'),1,'R101');
 assert.equal(t.records[1].status,'Booked');assert.equal(t.records[2].status,'Waiting');
 assert.equal(s.records[0].status,'Booked');
});
test('cancelling a waitlist entry leaves booking intact',()=>{
 const t=cancel(s,2,'R102');assert.equal(t.records[0].status,'Booked');assert.throws(()=>cancel(t,2,'R102'));
});
test('reject collisions, stale requests and false owner',()=>{
 assert.throws(()=>book('R101',9,'B','Booked'));assert.throws(()=>book('Z',9,'A','Booked'));assert.throws(()=>cancel(s,1,'x'));
});
test('enforce daily cap and date window',()=>{
 const t=book('R101',10,'B','Booked');assert.throws(()=>book('R101',11,'A','Booked',t));
 assert.throws(()=>schedule(t,{kind:'cancel',resident:'R101',ticket:1},[]));
});
