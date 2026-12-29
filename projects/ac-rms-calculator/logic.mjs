import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate RMS and peak for a pure sinusoidal waveform.
export function run(input){
const [v]=numbers(input,1);if(v<0)throw Error("Invalid peak");return {rms:round(v/Math.sqrt(2)),peakToPeak:round(v*2)};
}
