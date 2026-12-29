import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute term frequencies for a small text corpus.
export function run(input){
if(!input.trim())throw Error("Enter text");const words=input.toLowerCase().match(/\p{L}+/gu)||[];if(!words.length)throw Error("No words");const m=new Map();for(const x of words)m.set(x,(m.get(x)||0)+1);return [...m].sort((a,b)=>b[1]-a[1]).map(([term,count])=>({term,count,frequency:round(count/words.length)}));
}
