import * as api from './engine.mjs';
import {$,esc,stats,download} from '../shared.mjs';
const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
const option=x=>'<option>'+esc(x)+'</option>';
const button=(id,label)=>'<button data-id="'+id+'">'+label+'</button>';
const card=(title,info,actions)=>'<article class="entry"><strong>'+esc(title)+'</strong><p>'+esc(info)+'</p>'+actions+'</article>';
let state;
function run(fn){
 $('error').textContent='';$('notice').textContent='';
 try{fn()}catch(e){$('error').textContent=e.message}
}
function save(next,msg){
 if(localStorage.getItem(key)!==snapshot)throw Error('Records changed in another tab. Reload before continuing.');
 const encoded=JSON.stringify(next);
 localStorage.setItem(key,encoded);
 snapshot=encoded;state=next;render();$('notice').textContent=msg;
}
function submit(id,action){
 $(id).onsubmit=e=>{e.preventDefault();run(()=>action(Object.fromEntries(new FormData($(id)))))};
}
function actions(fn){
 $('records').onclick=e=>{if(e.target.dataset.id)run(()=>fn(+e.target.dataset.id,e.target.textContent))};
}
function initial(){
 let rows=api.add([],{topic:'DevOps',lesson:'Git tracks changes. A commit records a snapshot of staged content.',question:'Which Git command records staged changes?',a:'git commit',b:'git status',c:'git log',answer:0});
 rows=api.add(rows,{topic:'DevOps',lesson:'A Dockerfile describes the build steps used to create a container image.',question:'Which file defines Docker image build steps?',a:'README.md',b:'Dockerfile',c:'index.html',answer:1});
 return api.add(rows,{topic:'DBMS',lesson:'A primary key uniquely identifies each row and cannot contain NULL values.',question:'Which constraint uniquely identifies each row?',a:'CHECK',b:'DEFAULT',c:'PRIMARY KEY',answer:2});
}
let retry=new Set();
function render(){
 const old=$('filter').value;
 $('filter').innerHTML='<option value="">All topics</option>'+[...new Set(state.map(r=>r.topic))].map(option).join('');
 $('filter').value=old;
 const {attempts,accuracy,mastered}=api.summary(state);
 $('metrics').innerHTML=stats([['Mastered',mastered+' / '+state.length],['Attempts',attempts],['Accuracy',accuracy+'%']]);
 $('records').innerHTML=api.deck(state,old,$('only').checked).map(q=>{
  const last=q.history.at(-1);
  const review=last&&!retry.has(q.id);
  const details='<details><summary>Study lesson</summary><p>'+esc(q.lesson)+'</p></details>';
  return card(q.topic+' · Q'+q.id,q.question,review?
   '<strong>'+(last.correct?'Correct':'Try again')+'</strong><p>Your choice · '+esc(q.options[last.choice])+'<br>Answer · '+esc(q.options[q.answer])+'</p><p>'+esc(q.lesson)+'</p>'+button(q.id,'Retry'):
   details+q.options.map((s,i)=>'<button data-id="'+q.id+'" data-choice="'+i+'">'+esc(s)+'</button>').join(''));
 }).join('')||'No questions in this view.';
}
function bind(){
 $('filter').onchange=render;$('only').onchange=render;
 submit('form',v=>{const next=api.add(state,v);$('filter').value='';$('only').checked=false;save(next,'Lesson added.');$('form').reset()});
 $('records').onclick=e=>{
  const {id,choice}=e.target.dataset;
  if(id)run(()=>{
   if(choice===undefined){retry.add(+id);render();return}
   retry.delete(+id);
   const next=api.grade(state,+id,+choice);
   if(next[id-1].history.at(-1).correct)$('only').checked=false;
   save(next,'Answer saved.');
  });
 };
}
function csv(){return [['Topic','Question','Lesson','Answer','Time','Choice','Correct'],...state.flatMap(q=>(q.history.length?q.history:[{}]).map(r=>[q.topic,q.question,q.lesson,q.options[q.answer],r.at||'',q.options[r.choice]||'',r.correct??'']))]}
const key='pf.lessons.v1';
let snapshot;
run(()=>{
 if($('date'))$('date').value=today;
 snapshot=localStorage.getItem(key);
 state=snapshot?JSON.parse(snapshot):initial();
 bind();render();
 $('export').onclick=()=>download('lessons.csv',csv());
});
