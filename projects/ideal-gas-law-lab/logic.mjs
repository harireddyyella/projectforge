import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate ideal gas pressure with SI units in a classroom simulation.
export function run(input){
const [n,t,v]=numbers(input,3);if(n<0||t<=0||v<=0)throw Error("Invalid gas state");return {pressurePa:round(n*8.314462618*t/v)};
}
