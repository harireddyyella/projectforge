import {numbers,lines,round} from "../../assets/helpers.mjs";
// Generate primes using the Sieve of Eratosthenes.
export function run(input){
const [n]=numbers(input,1);if(!Number.isInteger(n)||n<2||n>100000)throw Error("Use 2–100000");const a=new Uint8Array(n+1);const primes=[];for(let i=2;i<=n;i++)if(!a[i]){primes.push(i);for(let j=i*i;j<=n;j+=i)a[j]=1}return primes;
}
