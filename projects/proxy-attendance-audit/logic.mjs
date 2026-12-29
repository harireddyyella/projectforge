import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const map=new Map(); for(const line of lines(input)){const [id,s,t]=line.split(",").map(x=>x.trim());if(!id||!s||!t)throw Error("Use student, session, token");const k=JSON.stringify([s,t]);if(!map.has(k))map.set(k,new Set());map.get(k).add(id)}return [...map].filter(([k,v])=>v.size>1).map(([k,v])=>({session:JSON.parse(k)[0],token:JSON.parse(k)[1],students:[...v],status:"Review required"}));
}
