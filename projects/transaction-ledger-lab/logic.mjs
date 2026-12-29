import {numbers,lines,round} from "../../assets/helpers.mjs";
// Simulate atomic transfers in fictional accounts and roll back invalid requests.
export function run(input){
const {balances,transfers}=JSON.parse(input);if(!balances||!Array.isArray(transfers)||Object.values(balances).some(x=>!Number.isFinite(x)||x<0))throw Error("Invalid ledger");const b=new Map(Object.entries(balances));let committed=0,rejected=0;for(const [a,c,n] of transfers){if(a===c||!b.has(a)||!b.has(c)||!Number.isFinite(n)||n<=0||b.get(a)<n){rejected++;continue}b.set(a,b.get(a)-n);b.set(c,b.get(c)+n);committed++}return {balances:Object.fromEntries(b),committed,rejected};
}
