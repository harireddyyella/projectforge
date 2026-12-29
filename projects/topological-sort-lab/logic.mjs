import {numbers,lines,round} from "../../assets/helpers.mjs";
// Order tasks with dependency edges and detect cycles.
export function run(input){
const g=new Map(),deg=new Map();for(const l of lines(input)){const [a,b]=l.split(",");if(!a||!b)throw Error("Invalid edge");for(const x of [a,b])if(!deg.has(x)){deg.set(x,0);g.set(x,[])}g.get(a).push(b);deg.set(b,deg.get(b)+1)}const q=[...deg].filter(x=>x[1]===0).map(x=>x[0]);for(let i=0;i<q.length;i++)for(const v of g.get(q[i])){deg.set(v,deg.get(v)-1);if(!deg.get(v))q.push(v)}return {cycle:q.length!==deg.size,order:q};
}
