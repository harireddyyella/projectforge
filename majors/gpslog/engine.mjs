function check(ok,message){
 if(!ok) throw Error(message);
}
function num(value,min,max,whole=false){
 const n=Number(value);
 check(String(value??'').trim() && Number.isFinite(n) && n>=min && n<=max && (!whole||Number.isInteger(n)),
   'Expected '+(whole?'a whole number':'a number')+' from '+min+' to '+max+'.');
 return n;
}
const round=n=>Math.round(n*100)/100;
const reading=x=>num(x,0,1e7);
const sum=arr=>arr.reduce((a,b)=>a+b,0);
function rows(data,width,grouped=false){
 const lines=data.trim().split(/\r?\n/),seen=new Set();
 check(lines.length>=2&&lines.length<=1000,'Use 2–1000 readings.');
 return lines.map((line,i)=>{
  const fields=line.split(',').map(x=>x.trim());
  check(fields.length===width&&fields.every(x=>x&&x.length<=48),'Check fields at line '+(i+1));
  fields[0]=num(fields[0],0,1e9,true);
  const id=JSON.stringify([fields[0],grouped?fields[1]:'']);
  check(!seen.has(id),'Duplicate time for a sensor at line '+(i+1));
  seen.add(id);return fields;
 }).sort((x,y)=>x[0]-y[0]);
}
function group(data){
 const map=new Map();
 for(const row of data){
  if(!map.has(row[1]))map.set(row[1],[]);
  map.get(row[1]).push(row);
 }
 return [...map];
}
export const sample={
  "a": 1,
  "b": 17.4,
  "c": 78.5,
  "data": "0,17.4,78.5\n60,17.404,78.503\n180,17.414,78.508\n300,17.423,78.51\n480,17.408,78.505\n600,17.401,78.5"
};
export function analyse({a,b,c,d,data}){
 const radius=num(a,0.001,20000);
 const point=(x,y)=>[num(x,-90,90),num(y,-180,180)];
 const depot=point(b,c),rad=x=>x*Math.PI/180;
 function dist([x,y],[u,v]){
  const h=Math.sin(rad(u-x)/2)**2+Math.cos(rad(x))*Math.cos(rad(u))*Math.sin(rad(v-y)/2)**2;
  return 12742*Math.asin(Math.sqrt(Math.max(0,Math.min(1,h))));
 }
 let previous,time,outside,total=0,seconds=0;
 const trace=rows(data,3).map(([t,x,y])=>{
  const pos=point(x,y),leg=previous?dist(previous,pos):0,dt=previous?t-time:0;
  const away=dist(depot,pos),now=away>radius;
  const event=previous&&now!==outside?(now?'Exit':'Return'):now?'Outside':'Inside';
  total+=leg;if(outside)seconds+=dt;
  previous=pos;time=t;outside=now;
  return [t,...pos,round(leg),dt?round(3600*leg/dt):0,round(away),event];
 });
 return {title:'Radius '+radius+' km',stats:[['Total km',round(total)],['Outside seconds',seconds],['Crossings',trace.filter(r=>['Exit','Return'].includes(r[6])).length]],tables:[['Trail',['Second','Lat','Lon','Leg km','km/h','Depot km','State'],trace]]};
}
