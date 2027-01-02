function check(ok,message){
 if(!ok) throw Error(message);
}
function num(value,min,max,whole=false){
 const n=Number(value);
 check(String(value??'').trim() && Number.isFinite(n) && n>=min && n<=max && (!whole||Number.isInteger(n)),
   'Expected '+(whole?'a whole number':'a number')+' from '+min+' to '+max+'.');
 return n;
}
function parse(data,width,min,max){
 const seen=new Set(),lines=data.trim().split(/\r?\n/);
 check(lines.length>=min&&lines.length<=max,'Use '+min+' to '+max+' rows.');
 return lines.map((line,i)=>{
  const parts=line.split(',').map(s=>s.trim());
  check(parts.length===width && parts.every(x=>x&&x.length<=60)&&!seen.has(parts[0]),'Check row '+(i+1)+' for missing fields, long values or a repeated ID.');
  seen.add(parts[0]);
  return parts;
 });
}
const pct=x=>num(x,0,100);
const round=x=>Math.round(x*100)/100;
const mean=a=>a.reduce((s,n)=>s+n,0)/a.length;
export const sample={a:65,b:240,c:0,d:0,data:`Gate,1,2,85,120
Block A,2,2,90,130
Library,4,1,50,90
Hostel,5,5,95,150
Canteen,4,6,80,100
Lab,1,3,70,80
Hall,6,3,99,260`};
export function analyse({a,b,c,d,data}){
 const coord=x=>num(x,-1000,1000);
 const depot={x:coord(c),y:coord(d)};
 const threshold=pct(a),capacity=num(b,1,100000);
 const bins=parse(data,5,1,100).map(([id,x,y,f,w])=>({id,x:coord(x),y:coord(y),fill:pct(f),kg:pct(f)*num(w,1,100000)/100}));
 const dist=(u,v)=>Math.hypot(u.x-v.x,u.y-v.y);
 const waiting=[],pool=[];
 for(const t of bins){
  if(!t.kg||t.fill<threshold||t.kg>capacity)waiting.push([t.id,t.fill,round(t.kg),!t.kg?'Empty':t.fill<threshold?'Below threshold':'Larger truck needed']);
  else pool.push(t);
 }
 const direct=pool.reduce((s,t)=>s+2*dist(t,depot),0);
 let trips=0,total=0,km=0;
 const stops=[];
 while(pool.length){
  trips++;
  let pos=depot,load=0;
  while(true){
   const next=pool.filter(t=>t.kg+load<=capacity+1e-9).sort((u,v)=>dist(pos,u)-dist(pos,v))[0];
   const leg=dist(pos,next||depot);
   km+=leg;
   if(!next){stops.push([trips,'Unload at depot',round(leg),0,round(load)]);break}
   load+=next.kg;total+=next.kg;
   stops.push([trips,next.id,round(leg),round(next.kg),round(load)]);
   pool.splice(pool.indexOf(next),1);pos=next;
  }
 }
 return {trips,total,km,direct,title:'Pickup plan · '+capacity+' kg capacity',stats:[['Trips',trips],['Collected',round(total)+' kg'],['Route',round(km)+' km']],
 note:'Separate trips for the same bins would cover '+round(direct)+' km. Estimated saving: '+round(direct-km)+' km.',
 tables:[['Stop sequence',['Trip','Stop','Leg km','Pickup kg','Load kg'],stops],['Skipped bins',['Bin','Fill %','Load kg','Reason'],waiting]]};
}
