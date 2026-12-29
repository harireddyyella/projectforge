import {numbers,lines,round} from "../../assets/helpers.mjs";
// Simulate least-recently-used cache hits and evictions.
export function run(input){
const [s,k]=lines(input);const n=Number(s);if(!Number.isInteger(n)||n<1||!k)throw Error("Invalid capacity");const cache=new Map();let hits=0,misses=0;for(const x of k.split(",")){if(cache.has(x)){hits++;cache.delete(x)}else{misses++;if(cache.size===n)cache.delete(cache.keys().next().value)}cache.set(x,true)}return {hits,misses,cache:[...cache.keys()]};
}
