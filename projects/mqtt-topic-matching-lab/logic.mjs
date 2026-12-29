import {numbers,lines,round} from "../../assets/helpers.mjs";
// Test a topic against simple MQTT wildcard subscriptions locally.
export function run(input){
const [f,t]=lines(input);if(!t)throw Error("Need filter and topic");const a=f.split("/"),b=t.split("/");if(b.some(x=>x.includes("+")||x.includes("#"))||a.some((x,i)=>(x.includes("+")&&x!=="+")||(x.includes("#")&&(x!=="#"||i!==a.length-1))))throw Error("Invalid topic/filter");if(t.startsWith("$")&&!f.startsWith("$"))return {matches:false};for(let i=0;i<a.length;i++){if(a[i]==="#")return {matches:true};if(i>=b.length||(a[i]!=="+"&&a[i]!==b[i]))return {matches:false}}return {matches:a.length===b.length};
}
