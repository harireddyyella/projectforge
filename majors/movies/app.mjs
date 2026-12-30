import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
setup('pf.movies.v1',sample,analyse,({items,rated,ranked,top,profile})=>{
 $('report').innerHTML='<h2>Your watchlist</h2>'+stats([['Rated',rated.length],['Available',ranked.length],['Shortlisted',top.length]])+
 '<p>Strongest preferences · '+esc(profile.filter(t=>t[1]>0).slice(0,4).map(t=>t[0]).join(', ')||'No positive tags')+'</p>'+
 (top.map((m,i)=>'<div class="entry"><strong>'+esc(m.title)+'</strong> · '+esc(m.lang)+' · '+m.score.toFixed(3)+'<p>'+esc(m.impact.map(([t,x])=>(x>0?'+ ':x<0?'− ':'')+t).join(' · '))+'</p><button data-rate="'+i+'">Like · 5</button><button data-low="'+i+'">Dislike · 1</button></div>').join('')||'<p>No unrated titles in this language. Try Any or add a film.</p>')+
 '<p class="note">Cosine similarity ranges from −1 to 1. Tag signs show how each tag contributed. Ratings update the dataset immediately.</p><button id="export">Export ranked films</button>';
 for(const b of $('report').querySelectorAll('[data-rate],[data-low]'))b.onclick=()=>{
  const pick=top[b.dataset.rate??b.dataset.low];
  $('data').value=items.map(m=>[m.title,m.lang,m.tags.join(' '),m.title===pick.title?('rate' in b.dataset?5:1):m.rating||''].join(',')).join('\n');
  $('inputs').requestSubmit();
 };
 $('export').onclick=()=>download('recommendations.csv',[['Title','Language','Similarity','Tags'],...ranked.map(m=>[m.title,m.lang,m.score,m.tags.join(' ')])]);
});
