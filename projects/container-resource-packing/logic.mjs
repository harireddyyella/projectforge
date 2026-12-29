import {numbers,lines,round} from "../../assets/helpers.mjs";
// Estimate identical container count from CPU and memory limits; simplified model.
export function run(input){
const [c,m,x,y]=numbers(input,4);if(c<=0||m<=0||x<=0||y<=0)throw Error("Invalid resources");return {cpuCapacity:Math.floor(c/x),memoryCapacity:Math.floor(m/y),containers:Math.min(Math.floor(c/x),Math.floor(m/y))};
}
