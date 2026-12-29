import {numbers,lines,round} from "../../assets/helpers.mjs";
// Estimate ideal output speed and torque for an external gear pair.
export function run(input){
const [a,b,r,t]=numbers(input,4);if(a<=0||b<=0||!Number.isInteger(a)||!Number.isInteger(b)||r<0||t<0)throw Error("Invalid gear data");return {ratio:round(b/a),outputRPM:round(r*a/b),outputTorqueNm:round(t*b/a)};
}
