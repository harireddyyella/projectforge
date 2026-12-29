import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compare observed failed requests against a service-level objective.
export function run(input){
const [t,f,p]=numbers(input,3);if(t<=0||f<0||f>t||p<=0||p>100)throw Error("Invalid SLO");const budget=round(t*(100-p)/100);return {allowedFailures:budget,remaining:round(budget-f),met:f<=budget};
}
