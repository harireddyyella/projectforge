import {numbers,lines,round} from "../../assets/helpers.mjs";
// Train a simple Laplace-smoothed classifier on tiny labeled examples.
export function run(input){
const [q,...rows]=lines(input);const tok=s=>s.toLowerCase().match(/\p{L}+/gu)||[];if(!rows.length||!tok(q).length)throw Error("Need query and training rows");const vocab=new Set(),classes=new Map();for(const row of rows){const [label,doc]=row.split(";");if(!label||!doc)throw Error("Invalid training row");const m=classes.get(label)||{docs:0,total:0,words:new Map()};m.docs++;for(const w of tok(doc)){vocab.add(w);m.words.set(w,(m.words.get(w)||0)+1);m.total++}classes.set(label,m)}const scores=[...classes].map(([label,m])=>({label,score:Math.log(m.docs/rows.length)+tok(q).filter(w=>vocab.has(w)).reduce((s,w)=>s+Math.log(((m.words.get(w)||0)+1)/(m.total+vocab.size)),0)})).sort((a,b)=>b.score-a.score);return {prediction:scores[0].label};
}
