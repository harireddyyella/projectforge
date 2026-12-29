import {numbers,lines,round} from "../../assets/helpers.mjs";
// Use dynamic programming to compute the shared subsequence length.
export function run(input){
const [a,b]=lines(input);if(!b||a.length*b.length>1000000)throw Error("Enter two short strings");let prev=new Array(b.length+1).fill(0);for(const x of a){let row=[0];for(let j=1;j<=b.length;j++)row[j]=x===b[j-1]?prev[j-1]+1:Math.max(prev[j],row[j-1]);prev=row}return {length:prev[b.length]};
}
