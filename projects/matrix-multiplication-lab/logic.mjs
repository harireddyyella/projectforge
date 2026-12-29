import {numbers,lines,round} from "../../assets/helpers.mjs";
// Multiply rectangular matrices supplied as JSON.
export function run(input){
const {A,B}=JSON.parse(input);const valid=m=>Array.isArray(m)&&m.length&&Array.isArray(m[0])&&m[0].length&&m.every(r=>Array.isArray(r)&&r.length===m[0].length&&r.every(Number.isFinite));if(!valid(A)||!valid(B)||A[0].length!==B.length)throw Error("Incompatible matrices");return A.map(r=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));
}
