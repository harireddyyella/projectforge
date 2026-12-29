import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [q,...rows]=lines(input);const x=Number(q);if(!Number.isFinite(x)||rows.length<2)throw Error("Need prediction and two samples");const a=rows.map(l=>numbers(l,2));const mx=a.reduce((s,p)=>s+p[0],0)/a.length,my=a.reduce((s,p)=>s+p[1],0)/a.length;const d=a.reduce((s,p)=>s+(p[0]-mx)**2,0);if(!d)throw Error("Training x values must vary");const slope=a.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0)/d,intercept=my-slope*mx;return {slope:round(slope),intercept:round(intercept),prediction:round(slope*x+intercept)};
}
