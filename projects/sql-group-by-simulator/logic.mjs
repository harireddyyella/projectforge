import {numbers,lines,round} from "../../assets/helpers.mjs";
// Aggregate sales or lab values by category without a SQL engine.
export function run(input){
const m=new Map();for(const r of lines(input)){const [k,v]=r.split(",");if(!k||!v||!Number.isFinite(+v))throw Error("Invalid row");const a=m.get(k)||{category:k,count:0,sum:0};a.count++;a.sum+=+v;m.set(k,a)}return [...m.values()].map(x=>({...x,mean:round(x.sum/x.count)}));
}
