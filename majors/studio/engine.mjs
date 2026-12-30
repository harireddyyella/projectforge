export const initial=end=>({start:0,end,aspect:'source',look:'Original',title:'',position:'Bottom',color:'#ffffff',mute:false});
export function validate(s,max){
 if(!Number.isFinite(s.start)||!Number.isFinite(s.end)||s.start<0||s.end>max||s.end-s.start<0.2)throw Error('Select at least 0.2 seconds within the source.');
 if(!['source','tall','wide','square'].includes(s.aspect)||!['Cinematic','Original','Warm','Vivid','Mono'].includes(s.look)||!['Top','Center','Bottom'].includes(s.position)||!/^#[a-f0-9]{6}$/i.test(s.color)||typeof s.title!=='string'||s.title.length>60||typeof s.mute!=='boolean')throw Error('Check your edit settings.');
 return s;
}
export function parse(text,current,max){
 const s={...current};
 for(const part of text.trim().split(/[,;\n](?=(?:[^"]*"[^"]*")*[^"]*$)/)){
  const line=part.trim().replace(/^(please |then )/i,''),key=line.toLowerCase();
  let m;
  if((m=line.match(/^trim (?:from )?(\d+(?:\.\d+)?)s? (?:to|-) (\d+(?:\.\d+)?)s?$/i))){s.start=+m[1];s.end=+m[2]}
  else if((m=key.match(/^(?:keep )?(first|last) (\d+(?:\.\d+)?) ?s(?:econds?)?$/))){s.start=m[1]==='first'?0:max-Number(m[2]);s.end=m[1]==='first'?Number(m[2]):max}
  else if((m=line.match(/^add (?:text|title) "([^"]+)"$/i)))s.title=m[1];
  else if(key==='remove text')s.title='';
  else if(['mute','unmute'].includes(key))s.mute=key==='mute';
  else if(['square','portrait','landscape'].includes(key))s.aspect=({square:'square',portrait:'tall',landscape:'wide'})[key];
  else if(['original','warm','cinematic','vivid','black and white'].includes(key))s.look=key==='black and white'?'Mono':key[0].toUpperCase()+key.slice(1);
  else throw Error('Unsupported edit “'+line+'”. Check supported commands.');
 }
 return validate(s,max);
}
export function fit(w,h,aspect){
 const ratio=({wide:16/9,tall:9/16,square:1})[aspect]||w/h;
 const sw=Math.min(w,h*ratio),sh=sw/ratio,scale=Math.min(1,1280/Math.max(sw,sh));
 return {x:(w-sw)/2,y:(h-sh)/2,sw,sh,width:Math.max(2,2*Math.floor(sw*scale/2)),height:Math.max(2,2*Math.floor(sh*scale/2))};
}
export const sampleAt=(s,i,n)=>s.start+(i+0.5)*(s.end-s.start)/n;
