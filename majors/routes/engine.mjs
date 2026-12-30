export const sample={from:'Hostel',to:'Library',closed:'R2',data:`R1,Hostel,Canteen,4
R2,Canteen,Library,3
R3,Hostel,Stadium,5
R4,Stadium,Library,6
R5,Canteen,Workshop,2
R6,Workshop,Library,4
R7,Workshop,Stadium,3
R8,Library,Auditorium,2`};
export function analyse({from,to,closed='',data}){
 const graph=new Map(),ids=new Set(),edges=[];
 from=from.trim();to=to.trim();
 for(const line of data.trim().split(/\r?\n/)){
  const [id,u,v,m,...extra]=line.split(',').map(t=>t.trim()),cost=Number(m);
  if(extra.length||!id||! /^[a-zA-Z0-9_-]{1,16}$/.test(id)||ids.has(id)||!u||!v||u===v||Math.max(u.length,v.length)>32||!Number.isInteger(cost)||cost<1||cost>1440)throw Error('Check road '+line.slice(0,50)+'. Use unique IDs, different stops and positive whole minutes.');
  ids.add(id);edges.push({id,u,v,cost});
  for(const [a,b] of [[u,v],[v,u]]){
   if(!graph.has(a))graph.set(a,[]);
   graph.get(a).push({id,target:b,cost});
  }
 }
 if(edges.length>200||graph.size>80)throw Error('Limit the map to 80 stops and 200 roads.');
 if(!graph.has(from)||!graph.has(to)||from===to)throw Error('Choose two different stops from the map. Check capital letters.');
 const blocked=new Set(closed.split(/[\s,]+/).filter(Boolean));
 for(const id of blocked)if(!ids.has(id))throw Error('Unknown road '+id);
 function route(skip,extra){
  const dist=new Map([[from,0]]),prev=new Map(),open=new Set(graph.keys());
  while(open.size){
   let node,best=Infinity;
   for(const stop of open)if(dist.get(stop)<best){best=dist.get(stop);node=stop}
   if(!node)break;
   open.delete(node);
   for(const {id,target,cost} of graph.get(node)){
    if(skip.has(id)||id===extra)continue;
    if(best+cost<(dist.get(target)??Infinity)){
     dist.set(target,best+cost);prev.set(target,{node,id,cost,target});
    }
   }
  }
  const path=[];
  if(dist.has(to))for(let t=to;t!==from;t=prev.get(t).node)path.unshift(prev.get(t));
  return {path,time:dist.get(to)??null,dist};
 }
 const normal=route(new Set()),current=route(blocked);
 const risks=current.path.map(e=>({...e,alternative:route(blocked,e.id)}));
 const stops=[...graph.keys()].map(stop=>[stop,normal.dist.get(stop)??null,current.dist.get(stop)??null]);
 return {from,to,normal,current,risks,stops,blocked};
}
