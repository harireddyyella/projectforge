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
export const sample={a:'T1',b:4,c:35,data:`T1,Coral,Noon,Pop,110,70,82
T2,Lime,Noon,Pop,112,70,80
T3,Open Air,Drift,Pop,114,65,78
T4,Cobalt,Arc,Jazz,90,33,55
T5,Trail,Reed,Folk,109,66,70
T6,Shore,Drift,Pop,122,75,86
T7,Shimmer,Aster,Pop,95,50,62
T8,Neon,Arc,Rock,144,92,75
T9,Hilltop,June,Folk,90,42,70`};
export function analyse({a,b,c,data}){
 const rows=parse(data,7,2,200).map(([id,title,artist,genre,bpm,e,m])=>({id,title,artist,genre,bpm:num(bpm,40,240),e:pct(e),m:pct(m)}));
 const seed=rows.find(t=>t.id===String(a).trim());
 check(seed,'Seed ID is missing from your library.');
 const limit=num(b,1,rows.length-1,true),penalty=pct(c);
 const pool=rows.filter(t=>t!==seed);
 for(const t of pool){
  t.genreMatch=t.genre.toLowerCase()===seed.genre.toLowerCase();
  t.delta=Math.abs(t.bpm-seed.bpm);
  t.sim=(t.genreMatch?40:0)+60-0.1*t.delta-0.2*(Math.abs(t.e-seed.e)+Math.abs(t.m-seed.m));
 }
 const used=new Set([seed.artist.toLowerCase()]),list=[];
 while(list.length<limit){
  const score=t=>t.sim-(used.has(t.artist.toLowerCase())?penalty:0);
  const best=pool.reduce((x,y)=>score(y)>score(x)?y:x);
  list.push({...best,rank:score(best)});
  used.add(best.artist.toLowerCase());
  pool.splice(pool.indexOf(best),1);
 }
 return {list,title:'Playlist for '+seed.title,stats:[['Tracks',list.length],['Artists',new Set(list.map(t=>t.artist.toLowerCase())).size],['Mean match',round(mean(list.map(t=>t.sim)))+'%']],
 note:'Rank is the match percentage minus the repeat artist penalty. Negative ranks are possible.',
 tables:[['Play order',['ID','Title','Artist','Match %','Rank'],list.map(t=>[t.id,t.title,t.artist,round(t.sim),round(t.rank)])],['Why these tracks?',['ID','Genre','BPM gap','Energy gap','Mood gap'],list.map(t=>[t.id,t.genreMatch?'Same':'Different',t.delta,Math.abs(t.e-seed.e),Math.abs(t.m-seed.m)])]]};
}
