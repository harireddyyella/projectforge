import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute ideal RC charging voltage at a chosen time.
export function run(input){
const [r,c,v,t]=numbers(input,4);if(r<=0||c<=0||v<0||t<0)throw Error("Invalid RC values");return {tauSeconds:round(r*c),voltage:round(v*(1-Math.exp(-t/(r*c))))};
}
