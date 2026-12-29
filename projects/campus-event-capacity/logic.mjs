import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate confirmed registrations and waitlist from event capacity.
export function run(input){
const [c,r]=numbers(input,2);if([c,r].some(x=>x<0||!Number.isInteger(x)))throw Error("Use counts");return {confirmed:Math.min(c,r),waitlisted:Math.max(0,r-c),available:Math.max(0,c-r)};
}
