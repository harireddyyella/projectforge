import {setup,stats,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
function chart(a,b,label,positive=false){
 const scale=Math.max(...a.map(Math.abs),...b.map(Math.abs))||1;
 const line=(values,color)=>'<polyline stroke="'+color+'" fill="none" stroke-width="1.6" points="'+values.map((v,i)=>(800*i/(values.length-1)).toFixed(2)+','+((positive?155:80)-v/scale*(positive?150:75)).toFixed(2)).join(' ')+'"/>';
 return '<svg role="img" aria-label="'+label+'" viewBox="0 0 800 160" preserveAspectRatio="none" height="154">'+line(a,'#808ba7')+line(b,'#a3360c')+'</svg>';
}
setup('pf.signal.v1',sample,analyse,({x,y,rate,cutoff,rms,out,before,after,peaks})=>{
 $('report').innerHTML='<h2>Low-pass filter · '+cutoff+' Hz</h2>'+stats([['Samples',x.length],['Input RMS',rms.toPrecision(4)],['Output RMS',out.toPrecision(4)]])+
 '<p><strong style="color:#64708c">● Input</strong> &nbsp; <strong style="color:#a3360c">● Filtered</strong></p><h3>Waveform · first '+Math.min(128,x.length)+' samples</h3>'+chart(x.slice(0,128),y.slice(0,128),'Amplitude over time')+
 '<h3>Amplitude spectrum · 0 to '+rate/2+' Hz</h3>'+chart(before.map(p=>p.amp),after.map(p=>p.amp),'Spectrum',true)+
 '<p class="note">Both traces use the same vertical scale in each plot. The spectrum removes the mean and applies a Hann window.</p><h3>Strongest input peaks</h3><div class="scroll"><table><tr><th>Hz</th><th>Input</th><th>Filtered</th><th>Change</th></tr>'+peaks.map(p=>'<tr><td>'+p.hz.toFixed(2)+'</td><td>'+p.amp.toPrecision(4)+'</td><td>'+p.filtered.toPrecision(4)+'</td><td>'+(20*Math.log10(p.filtered/p.amp)).toFixed(1)+' dB</td></tr>').join('')+'</table></div>'+(peaks.length?'':'<p>No distinct AC peaks detected.</p>')+
 '<button id="export">Export waveform</button><button id="freq">Export spectrum</button>';
 $('export').onclick=()=>download('waveform.csv',[['Seconds','Original','Filtered'],...x.map((v,i)=>[i/rate,v,y[i]])]);
 $('freq').onclick=()=>download('spectrum.csv',[['Hz','Original','Filtered'],...before.map((v,i)=>[v.hz,v.amp,after[i].amp])]);
});
