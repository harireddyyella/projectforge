import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compress repeated characters into run counts without ambiguous concatenation.
export function run(input){
if(!input)throw Error("Enter text");let out=[];for(const c of input){const last=out[out.length-1];if(last&&last[0]===c)last[1]++;else out.push([c,1])}return out;
}
