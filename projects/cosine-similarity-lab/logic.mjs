import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compare vector direction using cosine similarity.
export function run(input){
const [a,b]=lines(input);if(!b)throw Error("Need two vectors");const x=numbers(a),y=numbers(b,x.length),nx=Math.hypot(...x),ny=Math.hypot(...y);if(!nx||!ny)throw Error("Zero vector");return {similarity:round(x.reduce((s,v,i)=>s+v*y[i],0)/(nx*ny))};
}
