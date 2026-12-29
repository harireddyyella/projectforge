import {numbers,lines,round} from "../../assets/helpers.mjs";
// Flag simple URL warning signs in a fictional link; not a safety verdict.
export function run(input){
const u=new URL(input);if(!["http:","https:"].includes(u.protocol))throw Error("Use HTTP(S)");const flags=[];if(u.protocol!=="https:")flags.push("No HTTPS");if(/^\d+\.\d+\.\d+\.\d+$/.test(u.hostname))flags.push("IP address host");if(u.username||u.password)flags.push("Embedded credentials");if(u.hostname.includes("xn--"))flags.push("Punycode hostname");return {flags,verdict:"Manual verification required"};
}
