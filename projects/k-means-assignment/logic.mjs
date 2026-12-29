import {numbers,lines,round} from "../../assets/helpers.mjs";
// Perform one assignment and centroid update step for two-dimensional points.
export function run(input){
const {points,centroids}=JSON.parse(input);const valid=a=>Array.isArray(a)&&a.length&&a.every(x=>Array.isArray(x)&&x.length===2&&x.every(Number.isFinite));if(!valid(points)||!valid(centroids))throw Error("Need 2D vectors");const groups=centroids.map(()=>[]);const labels=points.map(p=>{const ds=centroids.map(c=>Math.hypot(p[0]-c[0],p[1]-c[1]));const i=ds.indexOf(Math.min(...ds));groups[i].push(p);return i});return {labels,centroids:groups.map((g,i)=>g.length?[round(g.reduce((s,p)=>s+p[0],0)/g.length),round(g.reduce((s,p)=>s+p[1],0)/g.length)]:centroids[i])};
}
