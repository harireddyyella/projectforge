import {numbers,lines,round} from "../../assets/helpers.mjs";
// Generate a two-input digital gate truth table.
export function run(input){
const g=input.trim().toUpperCase();const f={AND:(a,b)=>a&b,OR:(a,b)=>a|b,XOR:(a,b)=>a^b,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b),XNOR:(a,b)=>1-(a^b)};if(!Object.hasOwn(f,g))throw Error("Unknown gate");return [0,1].flatMap(a=>[0,1].map(b=>({a,b,out:f[g](a,b)})));
}
