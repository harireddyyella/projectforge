export const sample={data:'19, 4, 11, 4, 27, 1, 8, 16, 7, 22',algorithm:'Merge',target:'11'};
export function trace(values,name){
 const a=values.map((v,id)=>({v,id})),frames=[];
 let comparisons=0,writes=0;
 function record(action,focus=[]){frames.push({action,focus,comparisons,writes,a:a.slice()})}
 function compare(i,j){comparisons++;record('Compare positions '+i+' and '+j,[i,j]);return a[i].v-a[j].v}
 function swap(i,j){[a[i],a[j]]=[a[j],a[i]];writes+=2;record('Swap '+i+' and '+j,[i,j])}
 record('Input');
 if(name==='Insertion'){
  for(let i=1;i<a.length;i++)for(let j=i;j>0&&compare(j-1,j)>0;j--)swap(j-1,j);
 }else if(name==='Heap'){
  function sink(i,n){
   while(i*2+1<n){
    let child=i*2+1;
    if(child+1<n&&compare(child,child+1)<0)child++;
    if(compare(i,child)>=0)break;
    swap(i,child);i=child;
   }
  }
  for(let i=Math.floor(a.length/2)-1;i>=0;i--)sink(i,a.length);
  for(let n=a.length-1;n>0;n--){swap(0,n);sink(0,n)}
 }else if(name==='Merge'){
  function merge(l,r){
   if(r-l<2)return;
   const mid=Math.floor((l+r)/2);merge(l,mid);merge(mid,r);
   const buffer=[];let i=l,j=mid;
   while(i<mid||j<r)buffer.push(j===r||i<mid&&compare(i,j)<=0?a[i++]:a[j++]);
   a.splice(l,r-l,...buffer);writes+=r-l;
   record('Merge positions '+l+' through '+(r-1),buffer.map((_,k)=>k+l));
  }
  merge(0,a.length);
 }else throw Error('Choose a sorting algorithm.');
 record('Sorted');
 const stable=a.every((item,i)=>!i||item.v!==a[i-1].v||item.id>a[i-1].id);
 return {name,frames,stable,comparisons,writes,sorted:a};
}
export function analyse({data,algorithm,target}){
 const values=data.trim().split(/[\s,]+/).map(Number);
 if(!data.trim()||/^,|,$|,\s*,/.test(data.trim())||values.length<2||values.length>40||values.some(x=>!Number.isInteger(x)||x<1||x>999))throw Error('Enter 2–40 whole numbers from 1 to 999.');
 target=Number(target);
 if(!Number.isInteger(target)||target<1||target>999)throw Error('Enter a search value from 1 to 999.');
 const runs=['Merge','Heap','Insertion'].map(name=>trace(values,name));
 const active=runs.find(r=>r.name===algorithm);
 if(!active)throw Error('Unknown algorithm.');
 const {frames,sorted}=active;
 let low=0,high=sorted.length-1,found=-1,probes=0;
 while(low<=high){
  const mid=Math.floor((low+high)/2);probes++;
  frames.push({...frames.at(-1),focus:[mid],action:'Search ['+low+', '+high+'] · probe '+mid+' = '+sorted[mid].v,probes});
  if(sorted[mid].v===target){found=mid;break}
  if(sorted[mid].v<target)low=mid+1;else high=mid-1;
 }
 const result='Search '+target+' · '+(found<0?'not found':'index '+found);
 frames.push({...frames.at(-1),focus:found<0?[]:[found],action:result});
 return {runs,active,result,found,probes,peak:Math.max(...values)};
}
