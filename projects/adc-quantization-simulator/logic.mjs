import {numbers,lines,round} from "../../assets/helpers.mjs";
// Map input voltage to nearest ideal ADC code for a chosen bit depth.
export function run(input){
const [b,r,v]=numbers(input,3);if(!Number.isInteger(b)||b<1||b>24||r<=0||v<0||v>r)throw Error("Invalid ADC input");const max=2**b-1;return {code:Math.round(v/r*max),stepVolts:Number((r/max).toFixed(5))};
}
