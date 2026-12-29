import {numbers,lines,round} from "../../assets/helpers.mjs";
// Keep the newest N backup timestamps in a sample list.
export function run(input){
const [s,r]=lines(input);const n=Number(s);if(!Number.isInteger(n)||n<0||!r)throw Error("Invalid retention");const a=[...new Set(r.split(","))];if(a.some(x=>!/^\d{4}-\d{2}-\d{2}$/.test(x)||!Number.isFinite(Date.parse(x))||new Date(x).toISOString().slice(0,10)!==x))throw Error("Invalid date");a.sort().reverse();return {keep:a.slice(0,n),expire:a.slice(n)};
}
