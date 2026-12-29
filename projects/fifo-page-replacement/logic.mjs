import {numbers,lines,round} from "../../assets/helpers.mjs";
// Count virtual-memory page faults using a FIFO frame policy.
export function run(input){
const [s,r]=lines(input);const n=Number(s);if(!Number.isInteger(n)||n<1||!r)throw Error("Invalid frames");const frames=[];let faults=0;for(const x of r.split(","))if(!frames.includes(x)){faults++;if(frames.length===n)frames.shift();frames.push(x)}return {faults,frames};
}
