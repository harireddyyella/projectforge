import {numbers,lines,round} from "../../assets/helpers.mjs";
// Demonstrate a simple 8-bit additive checksum, not cryptographic integrity.
export function run(input){
const a=numbers(input);if(a.some(x=>!Number.isInteger(x)||x<0||x>255))throw Error("Use byte values");return {checksum:a.reduce((s,x)=>(s+x)%256,0)};
}
