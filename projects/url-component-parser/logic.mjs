import {numbers,lines,round} from "../../assets/helpers.mjs";
// Inspect the components of a regular HTTP or HTTPS URL locally.
export function run(input){
const u=new URL(input);if(!["http:","https:"].includes(u.protocol)||u.username||u.password)throw Error("Use HTTP(S) URL without credentials");return {protocol:u.protocol,host:u.hostname,port:u.port,path:u.pathname,query:[...u.searchParams],fragment:u.hash};
}
