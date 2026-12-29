import {numbers,lines,round} from "../../assets/helpers.mjs";
// Find network and broadcast of an IPv4 CIDR block.
export function run(input){
const [ip,p]=input.trim().split("/"),parts=ip.split(".").map(Number),n=Number(p);if(!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(input.trim())||parts.some(x=>x<0||x>255)||!Number.isInteger(n)||n<0||n>32)throw Error("Invalid CIDR");let value=parts.reduce((a,b)=>a*256+b,0),size=2**(32-n),base=Math.floor(value/size)*size;const fmt=x=>[24,16,8,0].map(b=>(x>>>b)&255).join(".");return {network:fmt(base),broadcast:fmt(base+size-1),addresses:size};
}
