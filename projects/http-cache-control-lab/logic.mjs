import {numbers,lines,round} from "../../assets/helpers.mjs";
// Simulate max-age freshness using fictional cache age and TTL.
export function run(input){
const [a,t]=numbers(input,2);if(a<0||t<0)throw Error("Invalid age");return {fresh:a<t,remaining:Math.max(0,t-a),revalidate:a>=t};
}
