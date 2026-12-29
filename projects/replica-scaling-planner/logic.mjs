import {numbers,lines,round} from "../../assets/helpers.mjs";
// Estimate desired replica count based on average utilization; no cluster connection.
export function run(input){
const [n,o,t]=numbers(input,3);if(!Number.isInteger(n)||n<1||o<0||t<=0||t>100)throw Error("Invalid utilization");return {desiredReplicas:Math.max(1,Math.ceil(n*o/t))};
}
