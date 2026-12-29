import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate how many equal-width cards fit in a viewport.
export function run(input){
const [w,c,g]=numbers(input,3);if(w<=0||c<=0||g<0)throw Error("Invalid dimensions");const columns=Math.max(1,Math.floor((w+g)/(c+g)));return {columns,cardWidth:round((w-(columns-1)*g)/columns)};
}
