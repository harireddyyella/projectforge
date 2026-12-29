import {numbers,lines,round} from "../../assets/helpers.mjs";
// Return the midpoint values visited by binary search on a sorted array.
export function run(input){
const [q,s]=lines(input);const target=Number(q);if(!s||!Number.isFinite(target))throw Error("Invalid target");const a=numbers(s);if(a.some((x,i)=>i&&x<a[i-1]))throw Error("Array must be sorted");let lo=0,hi=a.length-1,visited=[];while(lo<=hi){const m=Math.floor((lo+hi)/2);visited.push(a[m]);if(a[m]===target)return {index:m,visited};if(a[m]<target)lo=m+1;else hi=m-1}return {index:-1,visited};
}
