export const sample={query:'When does the library open?',min:'1',data:`books,library open hours books reading room లైబ్రరీ,The sample library opens at 8 am on weekdays.
travel,bus route transport pass బస్సు,Collect the bus pass from the transport desk near Gate 2.
exam,exam registration hall ticket పరీక్ష,Open Student Services and select Exam registration.
lab,lab computer open hours access,The practice lab is open from 9 am to 6 pm.
renew,renew library book loan extension,Use My Loans in the library portal to request a renewal.
wifi,wireless wifi campus internet support,Visit the IT desk in Block C for Wi-Fi support.
fees,fees receipt payments scholarship,Select Payments in Student Services to download a receipt.`,checks:`books,library hours
travel,బస్సు
exam,exam ticket
renew,library renewal
wifi,internet access
none,cafeteria menu`};
function words(x){
  return (x.toLowerCase().normalize('NFKC').match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu)||[]).filter(w=>!['the','can','does','to','where','is','i','do','my','when','how','a','for','in'].includes(w));
}
export function analyse({query,min,data,checks}){
  min=Number(min);
  if(!Number.isInteger(min)||min<1||min>10||data.length>100000||checks.length>10000)throw Error('Check minimum matches or input length.');
  const ids=new Set(),df=new Map();
  const docs=data.trim().split(/\r?\n/).map((row,i)=>{
    const [id,keys,...rest]=row.split(','),answer=rest.join(',').trim();
    if(!/^[\w-]{1,30}$/.test(id)||id==='none'||ids.has(id)||!keys?.trim()||!answer||row.length>1000)throw Error('Check FAQ row '+(i+1)+' for missing fields or duplicate ID.');
    ids.add(id);
    const terms=words(keys+' '+answer),freq=new Map();
    if(!terms.length)throw Error('Add searchable words.');
    for(const t of terms)freq.set(t,(freq.get(t)||0)+1);
    for(const t of freq.keys())df.set(t,(df.get(t)||0)+1);
    return {id,answer,freq,n:terms.length};
  });
  if(docs.length>300)throw Error('Use up to 300 FAQs.');
  const avg=docs.reduce((s,d)=>s+d.n,0)/docs.length;
  function rank(q){
    const terms=[...new Set(words(q))];
    if(!terms.length||q.length>250)throw Error('Use a specific question up to 250 characters.');
    return docs.map(({id,answer,freq,n})=>{
      const matched=terms.filter(t=>freq.has(t));
      const score=matched.reduce((s,t)=>{
        const f=freq.get(t);
        return s+Math.log((docs.length+1)/(df.get(t)+0.5))*2.2*f/(f+1.2*(0.25+0.75*n/avg));
      },0);
      return {id,answer,matched,score};
    }).filter(d=>d.matched.length>=min).sort((a,b)=>b.score-a.score);
  }
  const tests=checks.trim().split(/\r?\n/);
  if(tests.length>100)throw Error('Use up to 100 checks.');
  const rows=tests.map(line=>{
    const [expected,...parts]=line.split(','),q=parts.join(',');
    if(!ids.has(expected)&&expected!=='none')throw Error('Check expected FAQ IDs or use none.');
    const hits=rank(q),actual=hits[0]?.id||'none';
    return [q,expected,actual,expected===actual?'Pass':'Miss'];
  });
  return {hits:rank(query),rows,total:docs.length};
}
