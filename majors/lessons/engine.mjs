export function check(condition,message){
 if(!condition) throw Error(message);
}
export function clean(s,max=40){
 const v=String(s??'').trim();
 check(v.length>0 && v.length<=max,'Use 1 to '+max+' characters.');
 return v;
}
export function day(s){
 const t=Date.parse(s+'T00:00:00Z');
 check(Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s,'Select a valid day.');
 return t/86400000;
}
export const dateAt=n=>new Date(n*86400000).toISOString().slice(0,10);
export function add(rows,{topic,lesson,question,a,b,c,answer}){
 const options=[a,b,c].map(s=>clean(s,100));
 check(new Set(options.map(s=>s.toLowerCase())).size===3,'Use three different choices.');
 question=clean(question,200);
 check(!rows.some(r=>r.question.toLowerCase()===question.toLowerCase()),'Question already exists.');
 check(['0','1','2'].includes(String(answer)),'Choose a correct answer.');
 return [...rows,{id:rows.length+1,topic:clean(topic),lesson:clean(lesson,400),question,options,answer:+answer,history:[]}];
}
export function grade(rows,id,choice){
 const q=rows.find(r=>r.id===id);
 check(q&&Number.isInteger(choice)&&choice>=0&&choice<3,'Choose a valid option.');
 const attempt={choice,correct:q.answer===choice,at:new Date().toISOString()};
 return rows.map(r=>r===q?{...q,history:[...q.history,attempt]}:r);
}
export function summary(rows){
 const all=rows.flatMap(r=>r.history);
 return {attempts:all.length,mastered:rows.filter(r=>r.history.at(-1)?.correct).length,accuracy:all.length?Math.round(100*all.filter(a=>a.correct).length/all.length):0};
}
export function deck(rows,topic,missed){
 return rows.filter(r=>(!topic||r.topic===topic)&&(!missed||r.history.at(-1)?.correct===false));
}
