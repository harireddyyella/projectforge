import {numbers,lines,round} from "../../assets/helpers.mjs";
// Traverse a directed graph from a start vertex.
export function run(input){
const [start,...edges]=lines(input);const g=new Map();for(const e of edges){const [a,b]=e.split(",");if(!a||!b)throw Error("Invalid edge");if(!g.has(a))g.set(a,[]);g.get(a).push(b)}const seen=new Set([start]),q=[start];for(let i=0;i<q.length;i++)for(const v of g.get(q[i])||[])if(!seen.has(v)){seen.add(v);q.push(v)}return q;
}
