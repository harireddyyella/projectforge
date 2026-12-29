import {numbers,lines,round} from "../../assets/helpers.mjs";
// Prioritize fictional service incidents by severity then duration.
export function run(input){
return lines(input).map(r=>{const [service,s,m]=r.split(",");const severity=Number(s),minutes=Number(m);if(!service||!Number.isInteger(severity)||severity<1||severity>4||!Number.isFinite(minutes)||minutes<0)throw Error("Invalid incident");return {service,severity,minutes}}).sort((a,b)=>a.severity-b.severity||b.minutes-a.minutes);
}
