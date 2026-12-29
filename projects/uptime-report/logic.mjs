import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const a=input.split(",").map(x=>x.trim());if(a.some(x=>!["up","down"].includes(x)))throw Error("Use up/down");let longest=0,streak=0;for(const x of a){streak=x==="down"?streak+1:0;longest=Math.max(streak,longest)}return {uptime:round(a.filter(x=>x==="up").length/a.length*100),longestDownStreak:longest};
}
