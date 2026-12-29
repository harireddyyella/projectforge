import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [v,b]=input.split(",").map(x=>x.trim());if(!/^\d+\.\d+\.\d+$/.test(v)||!["major","minor","patch"].includes(b))throw Error("Use version, major/minor/patch");let [a,m,p]=v.split(".").map(Number);if(b==="major"){a++;m=0;p=0}else if(b==="minor"){m++;p=0}else p++;return {version:[a,m,p].join(".")};
}
