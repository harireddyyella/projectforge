import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const a=numbers(input);if(a.some(x=>!Number.isInteger(x)||x<100||x>599))throw Error("Invalid HTTP code");const groups={"1xx":0,"2xx":0,"3xx":0,"4xx":0,"5xx":0};for(const n of a)groups[Math.floor(n/100)+"xx"]++;return {groups,errorRate:round((groups["4xx"]+groups["5xx"])/a.length*100)};
}
