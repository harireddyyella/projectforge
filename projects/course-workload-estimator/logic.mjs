import {numbers,lines,round} from "../../assets/helpers.mjs";
// Sum weekly lecture and lab hours and flag overload against a chosen limit.
export function run(input){
const [limit,...rows]=lines(input);const cap=Number(limit);if(!Number.isFinite(cap)||cap<0||!rows.length)throw Error("Invalid limit");let hours=0;for(const r of rows){const [name,a,b]=r.split(",");if(!name)throw Error("Subject required");const z=numbers(a+","+b,2);if(z.some(x=>x<0))throw Error("Invalid hours");hours+=z[0]+z[1]}return {hours,remaining:round(cap-hours),overloaded:hours>cap};
}
