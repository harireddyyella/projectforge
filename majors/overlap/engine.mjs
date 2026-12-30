export const sample={
 data:'Our lab stores recent readings in a circular buffer. A circular buffer reuses memory when the write position reaches the end. We also found that a moving average reduces short spikes in the signal.',
 sources:'Memory notes\nA circular buffer reuses memory when the write position reaches the end. It can overwrite the oldest sample.\n---\nSignal notes\nIn our experiment a moving average reduces short spikes in the signal but delays sudden transitions.\n---\nLab rules\nEach student must submit a separate report with measurements.',
 width:5,exclude:''
};
function words(s){
 return Array.from(s.matchAll(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu),m=>({word:m[0].normalize('NFC').toLowerCase(),start:m.index,end:m.index+m[0].length}));
}
function shingles(tokens,k){
 return tokens.slice(k-1).map((_,i)=>tokens.slice(i,i+k).map(t=>t.word).join(' '));
}
export function analyse({data,sources,width,exclude=''}){
 const k=Number(width);
 if(!Number.isInteger(k)||k<3||k>15)throw Error('Choose a phrase length from 3 to 15.');
 if(data.length>25000||sources.length>80000||exclude.length>5000)throw Error('Use up to 25,000 draft, 80,000 reference and 5,000 exclusion characters.');
 const tokens=words(data);
 if(tokens.length<k)throw Error('Draft must contain at least '+k+' words.');
 const ignore=new Set(exclude.split(/\r?\n/).flatMap(line=>shingles(words(line),k)));
 const seq=shingles(tokens,k),unique=new Set(seq.filter(s=>!ignore.has(s)));
 const combined=new Set(),titles=new Set();
 const blocks=sources.trim().split(/\r?\n---[ \t]*\r?\n/);
 if(blocks.length>12)throw Error('Use up to 12 references.');
 const matches=blocks.map(block=>{
  const [title,...lines]=block.trim().split(/\r?\n/),text=lines.join('\n');
  if(!title||title.length>90||titles.has(title))throw Error('Give every source a unique title up to 90 characters.');
  titles.add(title);
  const ref=words(text);
  if(ref.length<k)throw Error('Add at least '+k+' words below each source title.');
  const index=new Map();
  shingles(ref,k).forEach((s,i)=>{if(!ignore.has(s)&&!index.has(s))index.set(s,i)});
  const shared=new Set(),hits=new Set(),examples=[];
  seq.forEach((s,i)=>{
   if(!index.has(s))return;
   if(!shared.has(s)&&examples.length<5){
    const j=index.get(s);
    examples.push([i+1,j+1,text.slice(ref[j].start,ref[j+k-1].end)]);
   }
   shared.add(s);
   for(let t=i;t<i+k;t++){hits.add(t);combined.add(t)}
  });
  return {title,text,examples,hits,common:shared.size,similarity:shared.size/(unique.size+index.size-shared.size||1)};
 }).sort((a,b)=>b.hits.size-a.hits.size||b.similarity-a.similarity);
 return {matches,combined,tokens,data,k};
}
export function ranges({tokens,data},hits){
 const spans=[];
 for(let i=0;i<tokens.length;i++){
  if(!hits.has(i))continue;
  const first=i;
  while(hits.has(i+1))i++;
  const start=tokens[first].start,end=tokens[i].end;
  spans.push({start,end,first:first+1,last:i+1,text:data.slice(start,end)});
 }
 return spans;
}
