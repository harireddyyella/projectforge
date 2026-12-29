import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const time=s=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))throw Error("Use HH:MM");const [h,m]=s.split(":").map(Number);return h*60+m};const a=lines(input).map(l=>{const [day,subject,start,end]=l.split(",").map(x=>x.trim());if(!day||!subject||time(start)>=time(end))throw Error("Invalid class");return{day,subject,start:time(start),end:time(end)}});const clashes=[];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i].day===a[j].day&&a[i].start<a[j].end&&a[j].start<a[i].end)clashes.push([a[i].subject,a[j].subject]);return {clashes};
}
