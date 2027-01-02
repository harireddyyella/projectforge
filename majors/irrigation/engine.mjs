export const sample={tank:3200,flow:40,start:25,target:35,minutes:60,rain:3,data:`North,100,17,200,85
East,60,21,180,75
West,90,31,210,80
Nursery,45,12,150,90
Greenhouse,40,24,120,95`};
function read(x,min,max,label){
 if(!String(x??'').trim()||!Number.isFinite(+x)||+x<min||+x>max)throw Error('Check '+label+' ('+min+' to '+max+').');
 return +x;
}
export function analyse(input){
 const tank=read(input.tank,0,1e7,'tank volume'),flow=read(input.flow,0.1,5000,'pump rate');
 const start=read(input.start,1,99,'trigger'),target=read(input.target,2,100,'target');
 const minutes=read(input.minutes,0,1440,'time limit'),rain=read(input.rain,0,500,'rain');
 if(start>=target)throw Error('The target must be above the trigger.');
 const seen=new Set();
 const zones=input.data.trim().split(/\r?\n/).map((line,i)=>{
  const [name,a,m,d,e,...extra]=line.split(',').map(s=>s.trim());
  if(extra.length||!name||name.length>36||seen.has(name.toLowerCase())||i>=100)throw Error('Use 1–100 unique zone names with five fields per row.');
  seen.add(name.toLowerCase());
  return {name,area:read(a,1,100000,'area'),moisture:read(m,0,100,'reading'),depth:read(d,10,2000,'depth'),eff:read(e,1,100,'efficiency')/100};
 });
 function schedule(mm){
  const rows=zones.map(z=>{
   const before=Math.min(100,z.moisture+100*mm/z.depth);
   const required=before<start?(target-before)*z.area*z.depth/(100*z.eff):0;
   return {...z,before,required};
  }).sort((a,b)=>a.before-b.before||a.name.localeCompare(b.name));
  let used=0;
  for(const z of rows){
   z.offset=used/flow;
   z.given=Math.max(0,Math.min(z.required,tank-used,minutes*flow-used));
   used+=z.given;z.duration=z.given/flow;
   z.after=z.before+100*z.given*z.eff/(z.area*z.depth);
   z.status=!z.required?'Skip':z.given===0?'Deferred':z.given+1e-7<z.required?'Partial':'Complete';
  }
  return {rows,used,need:rows.reduce((n,z)=>n+z.required,0)};
 }
 const plan=schedule(rain);
 return {...plan,tank,flow,minutes,dry:schedule(0).need};
}