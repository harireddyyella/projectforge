import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate Pearson correlation for paired samples; correlation is not causation.
export function run(input){
const a=lines(input).map(x=>numbers(x,2));if(a.length<2)throw Error("Need pairs");const mx=a.reduce((s,x)=>s+x[0],0)/a.length,my=a.reduce((s,x)=>s+x[1],0)/a.length;let p=0,x2=0,y2=0;for(const [x,y] of a){p+=(x-mx)*(y-my);x2+=(x-mx)**2;y2+=(y-my)**2}if(!x2||!y2)throw Error("Constant variable");return {correlation:round(p/Math.sqrt(x2*y2))};
}
