const pi=Math.PI;
export const sample={rate:1024,cutoff:80,taps:31,data:Array.from({length:512},(_,i)=>(Math.sin(2*pi*i/32)+0.65*Math.sin(2*pi*180*i/1024)).toFixed(6)).join('\n')};
export function spectrum(x,rate){
 const n=2**Math.ceil(Math.log2(x.length));
 const re=new Float64Array(n),im=new Float64Array(n);
 const avg=x.reduce((a,b)=>a+b,0)/x.length;
 let gain=0;
 x.forEach((v,i)=>{
   const w=0.5-0.5*Math.cos(2*pi*i/(x.length-1));
   re[i]=(v-avg)*w;gain+=w;
 });
 for(let i=1,j=0;i<n;i++){
   let bit=n>>1;
   while(j&bit){j^=bit;bit>>=1}
   j^=bit;
   if(i<j)[re[i],re[j]]=[re[j],re[i]];
 }
 for(let width=2;width<=n;width*=2){
   for(let start=0;start<n;start+=width)for(let k=0;k<width/2;k++){
     const a=start+k,b=a+width/2,t=-2*pi*k/width;
     const u=re[b]*Math.cos(t)-im[b]*Math.sin(t),v=re[b]*Math.sin(t)+im[b]*Math.cos(t);
     re[b]=re[a]-u;im[b]=im[a]-v;re[a]+=u;im[a]+=v;
   }
 }
 return Array.from({length:n/2+1},(_,i)=>({hz:i*rate/n,amp:Math.hypot(re[i],im[i])*(i&&i<n/2?2:1)/gain}));
}
export function analyse({rate,cutoff,taps,data}){
 rate=Number(rate);cutoff=Number(cutoff);taps=Number(taps);
 if(!(rate>=1&&rate<=96000&&cutoff>0&&cutoff<rate/2&&[15,31,63].includes(taps)))throw Error('Set the cutoff above zero and below half the sample rate.');
 const x=data.trim().split(/,|\r?\n/).map(s=>s.trim()?Number(s):NaN);
 if(x.length<64||x.length>4096||x.some(v=>!Number.isFinite(v)||Math.abs(v)>1e8))throw Error('Enter 64–4096 numeric samples within ±100 million, with no missing values.');
 const m=(taps-1)/2;
 const kernel=Array.from({length:taps},(_,i)=>{
   const k=i-m;
   return (k?Math.sin(2*pi*cutoff*k/rate)/(pi*k):2*cutoff/rate)*(0.54-0.46*Math.cos(2*pi*i/(taps-1)));
 });
 const norm=kernel.reduce((a,b)=>a+b,0);
 const y=x.map((_,i)=>kernel.reduce((s,w,k)=>{
   let j=Math.abs(i+k-m);
   if(j>=x.length)j=2*x.length-2-j;
   return s+x[j]*w;
 },0)/norm);
 const before=spectrum(x,rate),after=spectrum(y,rate);
 const peaks=before.map((p,i)=>({...p,filtered:after[i].amp})).filter((p,i)=>i&&p.amp>1e-8&&p.amp>before[i-1].amp&&p.amp>=(before[i+1]?.amp??0)).sort((a,b)=>b.amp-a.amp).slice(0,5);
 const rms=z=>Math.sqrt(z.reduce((s,v)=>s+v*v,0)/z.length);
 return {x,y,before,after,peaks,rate,cutoff,rms:rms(x),out:rms(y)};
}
