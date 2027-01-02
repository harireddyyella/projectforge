import {requests} from './roadmap.mjs?v=27';
import {subjects,bank,byId,correct,shuffle,progress} from './bank.mjs';
import {draw} from './art.mjs';
const $=id=>document.getElementById(id);
const app=$('app'),key='pf.practice.v1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const topics=[
  ['&lt;/&gt;','#e9e8ff','#5045ce','Algorithms, data structures and Python'],
  ['∑','#e1f6f4','#07867b','Calculus, vectors and probability'],
  ['ϟ','#fff1dd','#bc6700','Circuits, digital logic and signals'],
  ['▤','#e1eeff','#2462c1','SQL, transactions and scheduling'],
  ['⚙','#fce7ed','#b83d69','Thermodynamics, forces and motion'],
  ['△','#e2f4e7','#267851','Surveying, structures and materials'],
  ['✧','#f4e7ff','#8a45b5','Model evaluation and statistics'],
  ['%','#ffebde','#b34d27','Quantitative and logical reasoning']
];
let state={answers:{},saved:[],session:null,history:[]};
const warning=()=>$('warning').textContent='Browser storage unavailable. Your practice progress may be lost when you leave.';
try{const data=JSON.parse(localStorage.getItem(key));if(data?.answers&&Array.isArray(data.saved)&&Array.isArray(data.history))state=data}catch{warning()}
function persist(){
  try{localStorage.setItem(key,JSON.stringify(state))}catch{warning()}
  $('saved').textContent=state.saved.length;
}
const questions=s=>bank.filter(q=>q.subject===s);
const track=(n,m)=>'<div class="track"><i style="width:'+n/m*100+'%"></i></div>';
const back='<a class="back" href="#practice">← Practice</a>';
function resume(){
  const s=state.session;
  if(!s)return '';
  return '<div class="row resume"><div><strong>'+esc(s.name)+'</strong> · Question '+(s.index+1)+' of '+s.ids.length+'</div><a class="btn" href="#session">Resume →</a></div>';
}
function practice(){
  return '<section class="hero"><div class="copy"><div class="eyebrow">Full-stack project</div><h1>Campus Help Desk</h1><p>Build a campus ticketing app with Python and SQLite. Report an issue, assign it to a team and track it through resolution.</p><div class="actions"><a class="btn light" href="lab/web/">Launch app <span>↗</span></a><a class="btn ghost" href="#lab">Build guide →</a></div></div><canvas aria-hidden="true"></canvas></section>'+
    resume()+'<div class="section row"><div><h2>Practice by subject</h2><p>Choose a topic for eight questions with instant feedback.</p></div><button data-start="mixed">Mixed practice ↗</button></div><div class="grid">'+
    subjects.map((s,i)=>{
      const [icon,bg,fg,desc]=topics[i],items=questions(s),p=progress(state,items);
      return '<button class="card" data-start="'+i+'" style="--fg:'+fg+';--bg:'+bg+'"><span class="row"><span class="tile" aria-hidden="true">'+icon+'</span><span class="arrow">↗</span></span><h3>'+esc(s)+'</h3><p class="desc">'+desc+'</p><div class="row"><small>'+p.mastered+' / '+items.length+' correct</small><small>'+(p.attempted?'Practise again':'Start practice')+'</small></div>'+track(p.mastered,items.length)+'</button>';
    }).join('')+'</div>';
}
function projectLab(){
  let steps=0;
  try{for(const t of JSON.parse(localStorage.getItem('pf.desk.1')||'[]'))steps=Math.max(steps,Math.min(4,t.events.length))}catch{}
  return '<section class="page">'+back+'<h1>Build a campus help desk</h1><p>Work through a real support workflow, then run the application on your computer and extend its API.</p>'+
    '<div class="actions"><a class="btn primary" href="lab/web/">Launch app ↗</a><a class="btn" href="campus-help-desk.zip" download>Download project ZIP ↓</a><a class="btn" href="https://github.com/harireddyyella/projectforge/tree/main/lab">View source ↗</a></div>'+
    '<div class="panel"><div class="row"><h3>Hands-on assignment</h3><strong>'+steps+' / 4 complete</strong></div>'+track(steps,4)+
    '<p>Use one fictional ticket in the browser demo. You play both the student and support team.</p><ol>'+
    ['Report a faulty projector in classroom C-204.','Assign the ticket to a support team.','Describe the repair and resolve the ticket.','Reopen the ticket with a reason and check the activity history.'].map((v,i)=>'<li>'+(steps>i?'✓ ':'')+v+'</li>').join('')+
    '</ol><p>Next, filter open tickets and export the CSV. The browser demo saves data on this device. Your local server uses a separate database.</p></div>'+
    '<div class="panel"><h2>Run the full stack</h2><p>Unzip the project. Open a terminal in the folder containing server.py. Use Python 3.9 or newer. No packages or API keys are required.</p><pre>python3 server.py</pre><p>Open <a href="http://127.0.0.1:8080">http://127.0.0.1:8080</a> while the server runs. On Windows, use <code>py server.py</code>. Stop the server with Ctrl+C.</p><h3>Trace a ticket</h3><p>In your browser’s Network panel, watch the POST to /api/tickets. Follow the request into server.py, then inspect the two tables defined in schema.sql. Refreshing the page reads the tickets back from SQLite.</p><h3>Test the application</h3><pre>python3 -m unittest -v</pre><p>Try to assign the same ticket from two tabs. Only the first update should succeed. Refresh the other tab to get its new version.</p></div>'+
    '<div class="panel"><h2>Extend the project</h2><p>Add a “Transport” category. Edit the categories in web/model.mjs and server.py, add an API test, then restart the server. Confirm the new category can be submitted and filtered after refresh.</p><h3>Viva practice</h3>'+
    '<details><summary>Why use two tables?</summary><p>One ticket can have many events. A foreign key links each event to its ticket without repeating the issue details.</p></details><details><summary>Why save the event and status in one transaction?</summary><p>They must succeed together. A rollback prevents a status change without its matching history entry.</p></details><details><summary>What would a campus deployment require?</summary><p>The local practice server shares one workspace. A campus rollout needs authenticated users, role checks, privacy controls and secure hosting.</p></details></div></section>';
}
function stats(){
  const {attempted,mastered,missed}=progress(state);
  return '<section class="page">'+back+'<h1>Your progress</h1><p>Each question counts once, using your latest checked answer.</p><div class="grid">'+
  [[attempted,'Attempted'],[mastered,'Correct'],[missed.length,'To review']].map(([n,v])=>'<div class="panel"><div class="stat">'+n+'</div><small>'+v+'</small></div>').join('')+'</div>'+
  resume()+'<div class="panel"><div class="row"><h3>Subject breakdown</h3>'+(missed.length?'<button class="primary" data-start="mistakes">Retry missed ('+missed.length+')</button>':'')+'</div>'+
  subjects.map((s,i)=>{const items=questions(s),p=progress(state,items);return '<div class="row line"><div>'+esc(s)+track(p.mastered,items.length)+'</div><small>'+p.mastered+' / '+items.length+' correct</small><button data-start="'+i+'">Practise</button></div>'}).join('')+'</div>'+
  '<div class="panel"><h3>Recent sessions</h3>'+(state.history.slice(0,10).map(s=>'<div class="row line"><div>'+esc(s.name)+'<br><small>'+new Date(s.date).toLocaleString()+'</small></div><b>'+s.score+' / '+s.total+'</b></div>').join('')||'<p>Finish a session to see your scores here.</p>')+'</div></section>';
}
function saved(){
  return '<section class="page">'+back+'<h1>Saved questions</h1>'+(state.saved.length?
    '<div class="actions"><button class="primary" data-start="saved">Practise saved questions</button></div><div class="panel">'+state.saved.map(id=>{const q=byId.get(id);return '<div class="line row"><div><small>'+esc(q.subject)+'</small><p>'+esc(q.prompt)+'</p></div><button data-remove="'+id+'">Remove</button></div>'}).join('')+'</div>':
    '<div class="panel empty"><p>Use Save during practice to collect questions here.</p><a class="btn" href="#practice">Choose a subject</a></div>')+'</section>';
}
function start(kind){
  const begin=()=>{
    let list,name;
    if(kind==='mixed'){name='Mixed practice';list=subjects.map(s=>shuffle(questions(s))[0])}
    else if(kind==='mistakes'){name='Missed questions';list=progress(state).missed}
    else if(kind==='saved'){name='Saved questions';list=state.saved.map(id=>byId.get(id))}
    else{name=subjects[Number(kind)];list=questions(name)}
    if(!list.length)return;
    const ids=shuffle(list).map(q=>q.id);
    state.session={name,ids,index:0,responses:{},choices:ids.map(id=>shuffle(byId.get(id).options||[]))};
    persist();go('session');
  };
  if(!state.session)return begin();
  const d=$('confirm');d.returnValue='';
  d.onclose=()=>{if(d.returnValue==='yes')begin()};d.showModal();
}
function question(){
  const s=state.session;
  if(!s)return result();
  const id=s.ids[s.index],q=byId.get(id),value=s.responses[id],checked=value!==undefined;
  const ok=correct(q,value),last=s.index===s.ids.length-1;
  const input=q.options?s.choices[s.index].map(v=>'<label class="option '+(checked?(v===q.answer?'good':v===value?'bad':''):'')+'"><input type="radio" name="answer" required value="'+esc(v)+'" '+(v===value?'checked ':'')+(checked?'disabled':'')+'>'+esc(v)+'</label>').join(''):
    '<input class="numeric" aria-label="Numerical answer" placeholder="Enter a number" name="answer" required type="text" inputmode="decimal" maxlength="32" value="'+esc(value??'')+'" '+(checked?'disabled':'')+'>';
  return '<section class="question"><div class="row"><a class="back" href="#practice">← Save & exit</a><small>'+esc(s.name)+'</small></div><div class="panel"><div class="row"><strong>Question '+(s.index+1)+' of '+s.ids.length+'</strong><button id="bookmark" aria-pressed="'+state.saved.includes(id)+'">'+(state.saved.includes(id)?'✓ Saved':'Save')+'</button></div>'+
  track(s.index+(checked?1:0),s.ids.length)+'<h2>'+esc(q.prompt)+'</h2><form id="answer">'+input+
  (checked?'<div role="status" class="feedback '+(ok?'good':'bad')+'"><b>'+(ok?'Correct':'Correct answer · '+esc(q.answer))+'</b><p>'+esc(q.explanation)+'</p></div>':'')+
  '<div class="actions"><button class="primary">'+(checked?(last?'Finish session':'Next question →'):'Check answer')+'</button></div></form></div></section>';
}
function result(){
  const s=state.history[0];
  if(!s)return '<div class="panel empty">'+back+'</div>';
  const misses=Object.keys(s.responses).filter(id=>!correct(byId.get(id),s.responses[id]));
  return '<section class="page">'+back+'<h1>Session complete</h1><div class="panel"><div class="stat">'+s.score+' / '+s.total+' correct</div><p>'+esc(s.name)+'</p><div class="actions">'+(misses.length?'<button class="primary" data-start="mistakes">Retry missed questions</button>':'')+'<a class="btn" href="#progress">View progress →</a></div></div><div class="panel"><h3>Answer review</h3>'+Object.entries(s.responses).map(([id,v])=>{
    const q=byId.get(id);
    return '<details><summary>'+(correct(q,v)?'✓ ':'✕ ')+esc(q.prompt)+'</summary><p>Your answer · '+esc(v)+'<br>Correct answer · '+esc(q.answer)+'</p><p>'+esc(q.explanation)+'</p></details>';
  }).join('')+'</div></section>';
}
app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if('start' in b.dataset)start(b.dataset.start);
  if('remove' in b.dataset){state.saved=state.saved.filter(x=>x!==b.dataset.remove);persist();render()}
  if(b.id==='bookmark'){
    const s=state.session,id=s.ids[s.index],has=state.saved.includes(id);
    state.saved=has?state.saved.filter(x=>x!==id):[...state.saved,id];
    b.textContent=has?'Save':'✓ Saved';b.setAttribute('aria-pressed',String(!has));persist();
  }
});
app.addEventListener('submit',e=>{
  e.preventDefault();
  const s=state.session,id=s.ids[s.index],q=byId.get(id);
  if(s.responses[id]===undefined){
    const value=new FormData(e.target).get('answer')?.trim();
    if(!q.options&&!/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(value)){
      const n=e.target.elements.answer;n.setCustomValidity('Enter a number, for example 0.5');n.reportValidity();n.oninput=()=>n.setCustomValidity('');return;
    }
    s.responses[id]=state.answers[id]=value;
  }else if(++s.index===s.ids.length){
    state.history.unshift({name:s.name,date:Date.now(),total:s.ids.length,responses:s.responses,
      score:s.ids.filter(k=>correct(byId.get(k),s.responses[k])).length});
    state.history=state.history.slice(0,10);state.session=null;
  }
  persist();render();$('answer')?.querySelector('button')?.focus({preventScroll:true});
});
function go(name){if(location.hash==='#'+name)render();else location.hash=name}
let projects=[];
try{
  const response=await fetch('./majors/catalog.json?v=27');
  if(!response.ok)throw Error();
  projects=await response.json();
}catch{$('warning').textContent='Project catalog unavailable. Reload when connected.'}
let observer;
function render(){
  const page=location.hash.slice(1)||'majors';
  const views={majors,roadmap,collection,practice,progress:stats,saved,session:question,lab:projectLab};
  observer?.disconnect();
  app.innerHTML=Object.hasOwn(views,page)?views[page]():practice();
  $('saved').textContent=state.saved.length;
  for(const a of document.querySelectorAll('nav a'))a.classList.toggle('active',a.hash==='#'+(page==='session'?'practice':page));
  const canvas=app.querySelector('canvas');
  if(canvas){observer=new ResizeObserver(()=>draw(canvas));observer.observe(canvas)}
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
window.addEventListener('pageshow',e=>{if(e.persisted)render()});
render();

function majors(){
  return '<div class="section" style="margin-top:0"><h1>Final-year projects</h1><p>'+projects.length+' live applications · Run a project, download the source and try the assignment.</p><div class="actions"><a class="btn primary" href="projectforge-live.zip?v=27" download>All live source ZIP ↓</a><a class="btn" href="#roadmap">100 project requests →</a><a class="btn" href="#collection">AI references →</a></div></div><div class="major-grid">'+projects.map(([slug,name,domain,description,model],i)=>
    '<article class="panel"><div class="cover c'+(i%5)+'"><span>'+domain+'</span><strong>'+name+'</strong><span>'+model+'</span></div><p>'+description+'</p><div class="actions"><a class="btn primary" href="majors/'+slug+'/">Launch app ↗</a><a class="btn" href="majors/'+slug+'.zip" download>Source ZIP ↓</a></div></article>').join('')+'</div><div class="section"><h2>Student resources</h2><p>FieldLens and ReviewLab download pretrained models on first use. Use Wi-Fi and a modern browser. Saved work stays on this device.</p></div><div class="actions"><a class="btn" href="#lab">Campus Help Desk lab →</a><a class="btn" href="#practice">Subject practice →</a><a class="btn" href="https://github.com/harireddyyella/projectforge/tree/main/majors">Project documentation ↗</a></div>';
}

function collection(){
  const sources=[
  [
    "TraceLens",
    "Missing-person search",
    "Compare a fictional missing-person report with a submitted sighting.",
    "Start with Home.py and mobile_app.py. Use synthetic faces and record how often an unrelated photo produces a match.",
    "gaganmanku96/Finding-missing-person-using-AI",
    "Check reuse terms"
  ],
  [
    "CareQuery",
    "Healthcare chatbot",
    "Explore how a chatbot handles common health questions using keyword rules.",
    "Read chatbot_py.py and gui.py. Test five fictional FAQs, paraphrase them and count how often the answer changes. Educational use only.",
    "amberkakkar01/Health-Care-Chatbot",
    "MIT"
  ],
  [
    "VoxBridge",
    "Real-time voice translation",
    "Follow a spoken sentence from microphone input to translated audio.",
    "Review requirements.txt and main.py in the desktop project. Use your own speech and compare the delay for short and long sentences.",
    "SamirPaulb/real-time-voice-translator",
    "GPL-2.0"
  ],
  [
    "NewsLens",
    "Fake news classification",
    "Study how a text classifier assigns labels to news articles.",
    "Inspect fake_news_code_d.ipynb. Check for repeated headlines across training and test sets. The author reports that some code is private.",
    "Vatshayan/Fake-News-Detection-Project",
    "Check reuse terms"
  ],
  [
    "RosterCam",
    "Face recognition attendance",
    "Explore how a camera match becomes an attendance entry.",
    "Trace AttendanceProject.py with simulated students. Test duplicate check-ins and unknown faces before evaluating errors.",
    "Vatshayan/Face-recognition-Attendance-System-Project",
    "Check reuse terms"
  ],
  [
    "SymptomLab",
    "Disease prediction",
    "Study how machine learning maps symptom patterns to disease labels.",
    "Review Project_code1.ipynb. Use fictional cases to compare per-class recall with overall accuracy. For coursework only. Never use predictions for diagnosis.",
    "Vatshayan/Final-Year-Disease-Prediction-Project",
    "Check reuse terms"
  ]
];
  return `<div class="section" style="margin-top:0"><h1>AI collection</h1>
    <p>Six external GitHub projects for independent study. Each has a ProjectForge display name and links to its original author. Setup and code availability vary.</p>
    <a class="btn" href="#majors">← Live applications</a></div>
    <div class="major-grid references">${sources.map(([title,topic,desc,task,repo,terms],i)=>
    `<article class="panel">
      <div class="cover c${i%5}"><span>${topic}</span><strong>${title}</strong><span>GitHub · @${repo.split('/')[0]}</span></div>
      <p>${desc}</p>
      <details><summary>Student exercise</summary><p>${task}</p></details>
      <div class="actions">${title==='NewsLens'?'<a class="btn primary" href="majors/news/">Run independent lab ↗</a>':''}<a class="btn primary" aria-label="Open ${title} on GitHub" href="https://github.com/${repo}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a><small>${terms}</small></div>
    </article>`).join('')}</div>`;
}

function roadmap(){
 const names=new Map(projects.map(([slug,title])=>[slug,title]));
 const groups=['AI and machine learning','Full-stack and web','Mobile applications','Security, blockchain and cloud','IoT and data science'];
 const total=requests.filter(([,slug])=>names.has(slug)).length;
 return '<div class="section"><a href="#majors">← Live applications</a><h1>100 project requests</h1><p>'+total+' live from this list · The full archive also includes projects outside the list.</p><div class="actions"><a class="btn primary" href="projectforge-live.zip?v=27" download>All '+projects.length+' live projects · ZIP ↓</a><label><input type="checkbox" id="onlyLive"> Live only</label></div></div>'+
 groups.map((g,i)=>'<section class="projectGroup panel"><h2>'+g+'</h2>'+requests.slice(i*20,i*20+20).map(([title,slug,note],j)=>{
 const live=names.has(slug);
 return '<div class="request" data-live="'+live+'"><strong>'+(20*i+j+1)+'. '+esc(title)+'</strong>'+(live&&note?'<small>'+esc(note)+'</small>':'')+(live?'<div class="actions"><a class="btn primary" href="majors/'+slug+'/">Open '+esc(names.get(slug))+'</a><a class="btn" href="majors/'+slug+'.zip" download>Source ZIP ↓</a></div>':'<small>'+esc(note||'Pending')+'</small>')+'</div>';
 }).join('')+'</section>').join('');
}
app.addEventListener('change',e=>{
 if(e.target.id!=='onlyLive')return;
 for(const item of app.querySelectorAll('.request'))item.hidden=e.target.checked&&item.dataset.live!=='true';
 for(const group of app.querySelectorAll('.projectGroup'))group.hidden=!group.querySelector('.request:not([hidden])');
});
