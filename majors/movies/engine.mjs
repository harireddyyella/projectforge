export const sample={limit:4,language:'Any',data:`Godavari,Telugu,romance drama journey,5
Fidaa,Telugu,drama romance family,4
Eega,Telugu,fantasy action thriller,2
Anand,Telugu,drama romance city,
Pelli Choopulu,Telugu,romance comedy food,
Jersey,Telugu,drama sport family,
Agent Sai Srinivasa Athreya,Telugu,mystery comedy thriller,
The Lunchbox,Hindi,romance drama food city,
Dangal,Hindi,sport family drama,
Queen,Hindi,comedy journey drama,
Interstellar,English,space drama family,
Arrival,English,space mystery language,
Paddington,English,comedy family city,
The Martian,English,space survival comedy,`};
export function analyse({data,language,limit}){
 const seen=new Set();limit=Number(limit);language=language.trim().toLowerCase();
 if(!Number.isInteger(limit)||limit<1||limit>50||!language)throw Error('Use 1–50 recommendations and a language or Any.');
 const items=data.trim().split(/\r?\n/).map(row=>{
  const [title,lang,words,rating='',...extra]=row.split(',').map(x=>x.trim());
  if(!title||seen.has(title.toLowerCase())||!lang||!words||extra.length||rating&&!/^[1-5]$/.test(rating)||row.length>350)throw Error('Check for duplicate titles, missing fields or ratings outside 1–5.');
  seen.add(title.toLowerCase());
  return {title,lang,tags:[...new Set(words.toLowerCase().split(/\s+/))],rating:Number(rating)};
 });
 if(items.length>500)throw Error('Use at most 500 films.');
 const rated=items.filter(m=>m.rating),unseen=items.filter(m=>!m.rating&&(language==='any'||m.lang.toLowerCase()===language));
 if(!rated.some(m=>m.rating>=4))throw Error('Give at least one favourite a 4 or 5.');
 const counts=new Map();
 for(const m of items)for(const t of m.tags)counts.set(t,(counts.get(t)||0)+1);
 const vectors=items.map(m=>{
  const weights=m.tags.map(t=>1+Math.log((1+items.length)/(1+counts.get(t))));
  const length=Math.hypot(...weights);
  return new Map(m.tags.map((t,i)=>[t,weights[i]/length]));
 });
 const profile=new Map();
 items.forEach((m,i)=>{if(m.rating)for(const [t,w] of vectors[i])profile.set(t,(profile.get(t)||0)+(m.rating-3)*w)});
 const norm=Math.hypot(...profile.values());
 if(norm<1e-9)throw Error('Conflicting ratings cancel out. Rate another title.');
 const ranked=unseen.map(m=>{
  const vec=vectors[items.indexOf(m)];
  const impact=m.tags.map(t=>[t,(profile.get(t)||0)*vec.get(t)/norm]).sort((a,b)=>b[1]-a[1]);
  return {...m,impact,score:impact.reduce((s,x)=>s+x[1],0)};
 }).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title));
 return {items,rated,ranked,top:ranked.slice(0,limit),profile:[...profile].sort((a,b)=>b[1]-a[1])};
}
