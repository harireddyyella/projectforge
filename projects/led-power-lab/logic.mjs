import {numbers,lines,round} from "../../assets/helpers.mjs";
// Explore theoretical electrical power using nominal voltage and current; not a wiring guide.
export function run(input){
const [v,i,n]=numbers(input,3);if(v<0||i<0||n<1||!Number.isInteger(n))throw Error("Invalid input");return {singleWatts:round(v*i/1000),totalWatts:round(v*i*n/1000)};
}
