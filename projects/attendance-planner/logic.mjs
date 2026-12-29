import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [a,t,p]=numbers(input,3); if(a<0||t<=0||a>t||p<=0||p>=100||!Number.isInteger(a)||!Number.isInteger(t)) throw Error("Use valid class counts and target below 100%"); return {percentage:round(a/t*100),classesNeeded:Math.max(0,Math.ceil((p*t-100*a)/(100-p))),classesCanMiss:Math.max(0,Math.floor(100*a/p-t))};
}
