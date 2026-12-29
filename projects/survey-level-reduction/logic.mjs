import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute reduced levels using height-of-instrument readings in a single fictional setup.
export function run(input){
const [s,r]=lines(input);const bm=Number(s);if(!r||!Number.isFinite(bm))throw Error("Invalid RL");const [bs,...fs]=numbers(r);if(bs<0||!fs.length||fs.some(x=>x<0))throw Error("Invalid readings");const hi=bm+bs;return {heightOfInstrument:round(hi),reducedLevels:fs.map(x=>round(hi-x))};
}
