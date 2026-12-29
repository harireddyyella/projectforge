import {numbers,lines,round} from "../../assets/helpers.mjs";
// Locate a single corrupted bit in a seven-bit Hamming code with even parity.
export function run(input){
const s=input.trim();if(!/^[01]{7}$/.test(s))throw Error("Need 7 bits");const a=[0,...s.split("").map(Number)];let syndrome=0;for(const p of [1,2,4]){let parity=0;for(let i=1;i<=7;i++)if(i&p)parity^=a[i];if(parity)syndrome+=p}if(syndrome)a[syndrome]^=1;return {errorPosition:syndrome||null,corrected:a.slice(1).join("")};
}
