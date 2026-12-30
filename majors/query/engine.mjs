export const sample={query:'Average marks by branch where year is 4',data:`name,branch,year,marks
Meena,CSE,4,88
Nikhil,ECE,4,82
Divya,CSE,4,94
Arun,EEE,3,76
Priya,ECE,4,90
Kiran,EEE,4,79
Asha,CSE,3,92
Vijay,EEE,4,85`};
const ident=s=>'"'+s+'"';
const literal=x=>typeof x==='number'?String(x):"'"+x.replaceAll("'","''")+"'";
const numeric=x=>/^-?(?:0|[1-9]\d{0,8})(?:\.\d{1,6})?$/.test(x);
const bytes=new TextEncoder();
function compare(a,b){
 if(typeof a==='number')return a-b;
 if(a===b)return 0;
 const x=bytes.encode(a),y=bytes.encode(b);
 for(let i=0;i<Math.min(x.length,y.length);i++)if(x[i]!==y[i])return x[i]-y[i];
 return x.length-y.length;
}
export function analyse({data,query}){
 if(data.length>100000||query.length>300||data.includes('\0'))throw Error('Limit data to 100,000 characters and questions to 300.');
 const [keys,...rows]=data.trim().split(/\r?\n/).map(r=>r.split(',').map(x=>x.trim()));
 const names=keys.map(k=>k.toLowerCase());
 if(names.length>15||new Set(names).size!==names.length||names.some(k=>!(/^[a-z][a-z0-9_]{0,26}$/.test(k))||k==='pf_result'))throw Error('Use up to 15 unique simple column names starting with a letter. The name pf_result is reserved.');
 if(!rows.length||rows.length>1000||rows.some(r=>r.length!==names.length||r.includes('')))throw Error('Include one header and 1–1000 complete rows without missing cells.');
 const types=names.map((_,i)=>rows.every(r=>numeric(r[i]))?'REAL':'TEXT');
 const records=rows.map(r=>r.map((x,i)=>types[i]==='REAL'?Number(x):x));
 function column(s){
  const i=names.indexOf(s.toLowerCase());
  if(i===-1)throw Error('Unknown column '+s+'. Choose '+names.join(', ')+'.');
  return i;
 }
 const [head,...tail]=query.trim().replace(/\?$/,'').split(/\s+where\s+/i);
 if(tail.length>1)throw Error('Use a single where followed by conditions joined with and.');
 const filters=tail.length?tail[0].split(/\s+and\s+/i).map(part=>{
  const match=part.match(/^(\w+)\s+(at least|at most|above|below|over|under|is|equals|>=|<=|>|<|=)\s+(.+)$/i);
  if(!match)throw Error('Try where marks above 80 and branch is CSE.');
  const i=column(match[1]),op=({'at least':'>=','at most':'<=',above:'>',over:'>',below:'<',under:'<',is:'=',equals:'='})[match[2].toLowerCase()]||match[2];
  let val=match[3].trim();
  if(types[i]==='REAL'){
   if(!numeric(val))throw Error('Expected a number for '+names[i]+'.');
   val=Number(val);
  }else if(op!=='=')throw Error('Use is or equals with text.');
  return {i,op,val};
 }):[];
 const subset=records.filter(r=>filters.every(({i,op,val})=>{
  const x=r[i];return op==='='?x===val:op==='>'?x>val:op==='<'?x<val:op==='>='?x>=val:x<=val;
 }));
 const where=filters.length?'\nWHERE '+filters.map(f=>ident(names[f.i])+' '+f.op+' '+literal(f.val)).join(' AND '):'';
 let sql,columns,result,explain;
 const agg=head.match(/^(count(?: rows)?|how many(?: rows)?|(?:average|mean|sum|total|maximum|minimum|max|min) (?:of )?\w+)(?: (?:by|per|for each) (\w+))?$/i);
 const top=head.match(/^(top|bottom) (\d+) (?:rows )?by (\w+)$/i);
 const show=head.match(/^(?:show|list|display) (.+)$/i);
 if(agg){
  const parts=agg[1].toLowerCase().split(' ');
  const fn=({average:'AVG',mean:'AVG',sum:'SUM',total:'SUM',maximum:'MAX',minimum:'MIN',max:'MAX',min:'MIN',count:'COUNT',how:'COUNT'})[parts[0]];
  const i=fn==='COUNT'?null:column(parts.at(-1));
  if(i!==null&&types[i]!=='REAL')throw Error('Use a numeric field for '+fn+'.');
  const g=agg[2]?column(agg[2]):null;
  const groups=new Map();
  if(g===null)groups.set(null,subset);
  else for(const r of subset){if(!groups.has(r[g]))groups.set(r[g],[]);groups.get(r[g]).push(r)}
  columns=g===null?['pf_result']:[names[g],'pf_result'];
  result=[...groups].sort(([a],[b])=>compare(a,b)).map(([key,items])=>{
   const nums=items.map(r=>r[i]);
   const sum=nums.reduce((s,n)=>s+n,0);
   const value=fn==='COUNT'?items.length:!items.length?null:fn==='AVG'?sum/items.length:fn==='SUM'?sum:fn==='MAX'?Math.max(...nums):Math.min(...nums);
   return g===null?[value]:[key,value];
  });
  const group=g===null?'':ident(names[g]);
  sql='SELECT '+(group?group+', ':'')+fn+'('+(i===null?'*':ident(names[i]))+') AS pf_result\nFROM records'+where+(group?'\nGROUP BY '+group+'\nORDER BY '+group:'');
  explain=fn+' over matching rows'+(group?' grouped by '+names[g]:'');
 }else if(top||show){
  const selection=top||/^(all|all rows|rows)$/i.test(show[1])?names.map((_,i)=>i):show[1].split(/\s*,\s*|\s+and\s+/i).map(column);
  if(new Set(selection).size!==selection.length)throw Error('List each requested field once.');
  columns=selection.map(i=>names[i]);sql='SELECT '+columns.map(ident).join(', ')+'\nFROM records'+where;
  let sorted=subset.slice();explain='Show '+columns.join(', ');
  if(top){
   const i=column(top[3]),limit=Number(top[2]),desc=top[1].toLowerCase()==='top';
   if(limit<1||limit>1000)throw Error('Select 1–1000 results.');
   sorted.sort((a,b)=>compare(a[i],b[i])*(desc?-1:1));
   sorted=sorted.slice(0,limit);
   sql+='\nORDER BY '+ident(names[i])+(desc?' DESC':' ASC')+', _rowid_ ASC\nLIMIT '+limit;
   explain='Sort by '+names[i]+(desc?' descending':' ascending')+' and keep up to '+limit;
  }else sql+='\nORDER BY _rowid_';
  result=sorted.map(r=>selection.map(i=>r[i]));
 }else throw Error('Try Show name and marks, Count by branch, or Top 3 by marks.');
 const schema='CREATE TEMP TABLE records ('+names.map((k,i)=>ident(k)+' '+types[i]).join(', ')+');';
 const script=schema+'\nINSERT INTO records VALUES\n'+records.map(r=>'('+r.map(literal).join(', ')+')').join(',\n')+';\n';
 return {sql:sql+';',script,schema,columns,result,explain,matched:subset.length,total:records.length};
}
