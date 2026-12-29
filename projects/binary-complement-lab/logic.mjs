import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute ones' and twos' complement for a fixed-width binary number.
export function run(input){
const s=input.trim();if(!/^[01]{1,32}$/.test(s))throw Error("Use 1–32 bits");const ones=s.replace(/[01]/g,c=>c==="1"?"0":"1");return {ones,twos:((BigInt("0b"+ones)+1n)%(1n<<BigInt(s.length))).toString(2).padStart(s.length,"0")};
}
