const themes=[
 ['ocean',/sea\b|ocean|sail|boat|waves?|beach|coast|ship|సముద్ర|పడవ/i,'a boat sailing across ocean waves by the beach'],
 ['city',/city|urban|buildings?|neon|skyline|traffic|skyscraper|హైదరాబాద్|నగరం/i,'urban buildings and a skyline with night traffic'],
 ['village',/village|rural|festival|sankranthi|sankranti|kites?|పల్లె|పండుగ|సంక్రాంతి/i,'a traditional village festival with kites and fields'],
 ['space',/space|planet|cosmos|galaxy|rocket|astronaut|saturn|అంతరిక్ష/i,'outer space with a rocket flying between planets'],
 ['mountains',/mountain|snow|forest|pine|valley|hills?|peaks?|కొండ/i,'a forest and snow capped peaks in a mountain valley'],
 ['balloon',/balloon/i,'a hot air balloon floating in the sky']
];
export function plan(text,semantic){
 const p=text.trim();
 if(!p||p.length>600)throw Error('Describe a scene in 1–600 characters.');
 const kind=/balloon/i.test(p)?'balloon':themes.find(t=>t[1].test(p))?.[0]||semantic;
 if(!kind)return null;
 let seed=17;for(const char of p)seed=(seed*31+char.codePointAt(0))>>>0;
 return {kind,seed,night:/night|moon|dark|midnight|రాత్రి/i.test(p),gold:/dawn|gold|sunset|sunrise|evening|orange/i.test(p),rain:/rain|storm|వర్ష/i.test(p),snow:/snow|winter/i.test(p),speed:/fast|quick|racing/i.test(p)?1.65:/slow|gentle|calm/i.test(p)?.54:1,reverse:/left|reverse/i.test(p),zoom:/zoom|push in/i.test(p)};
}
export async function interpret(text,notify){
 const known=plan(text);
 if(known)return known;
 notify('Matching prompt to a visual theme with MiniLM. First use downloads the model…');
 const lib=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2');
 lib.env.allowLocalModels=false;lib.env.backends.onnx.wasm.numThreads=1;
 const extractor=await lib.pipeline('feature-extraction','Xenova/all-MiniLM-L6-v2',{device:'wasm',dtype:'q8'});
 try{
  const [q,...features]=(await extractor([text,...themes.map(x=>x[2])],{pooling:'mean',normalize:true})).tolist();
  const scores=features.map(f=>f.reduce((s,x,i)=>s+x*q[i],0));
  const peak=Math.max(...scores);
  if(peak<.18)throw Error('No close theme. Try a village, ocean, mountain, city, balloon or space prompt.');
  return {...plan(text,themes[scores.indexOf(peak)][0]),matched:true};
 }finally{await extractor.dispose()}
}
export function render(p,t,seconds){
 const c=surface??=document.createElement('canvas');
 if(c.width!==1280){c.width=1280;c.height=720}
 const g=c.getContext('2d'),pi=Math.PI;
 let state=p.seed;
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const mod=(a,b)=>((a%b)+b)%b;
 const time=t*p.speed,d=time*(p.reverse?-1:1),dark=p.night||p.kind==='space';
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 const dot=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()};
 const shape=(color,...points)=>{g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.closePath();g.fillStyle=color;g.fill()};
 const line=(x,y,a,b,color,w)=>{g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()};
 const grad=(y,h,...colors)=>{const v=g.createLinearGradient(0,y,0,y+h);colors.forEach((color,i)=>v.addColorStop(i/(colors.length-1),color));return v};
 g.save();
 if(p.zoom){g.translate(640,360);g.scale(1+.32*t/seconds,1+.32*t/seconds);g.translate(-640,-360)}
 rect(0,0,1280,720,dark?grad(0,650,'#090f29','#352556','#d46573'):p.gold?grad(0,540,'#6a5b9e','#fc9470','#fff1ac'):grad(0,560,'#137fb4','#82cfe0','#fef0ba'));
 if(dark)for(let i=0;i<230;i++)dot(mod(rand()*1300-d*7,1300),rand()*550,.6+rand()*1.4,'#fffbe5');
 const sun=710+rand()*230-d*4;
 dot(sun,216,101,'#fff3b525');dot(sun,216,78,dark?'#fff8e3':'#ffe9a5');
 if(p.kind!=='space')for(let i=0;i<9;i++){
  const x=mod(rand()*1600+d*13,1600)-180,y=rand()*300+52;
  for(let j=0;j<4;j++){g.beginPath();g.ellipse(x+j*42,y-j%2*8,54,13+rand()*13,0,0,pi*2);g.fillStyle=dark?'#dddafa10':'#fffcdf60';g.fill()}
 }
 if(p.kind==='space'){
  const x=343-d*9;dot(x,237,132,grad(100,280,'#facd8e','#ea728d','#552469'));
  g.beginPath();g.ellipse(x,238,215,39,-.31,0,pi*2);g.strokeStyle='#ffdbb9ad';g.lineWidth=14;g.stroke();
  for(let i=0;i<75;i++)dot(mod(rand()*1500-d*100,1500)-100,rand()*720,rand()*3,'#e3efff');
  g.translate(640+180*Math.sin(d*.48),410+63*Math.sin(time*.93));if(p.reverse)g.scale(-1,1);g.rotate(-.29);
  shape('#f54e42',[-62,0],[-120,-55],[12,-23],[12,23],[-120,55]);
  shape('#ffcb49',[-85,-17],[-170-18*Math.sin(time*30),0],[-85,17]);
  g.beginPath();g.ellipse(0,0,112,34,0,0,2*pi);g.fillStyle='#fff7e2';g.fill();dot(25,0,25,'#75b5c9');dot(25,0,18,'#18294b');
 }else if(p.kind==='balloon'){
  for(let j=0;j<4;j++){
   g.beginPath();g.moveTo(0,720);
   for(let i=0;i<=1280;i+=5)g.lineTo(i,440+j*65+42*Math.sin(i/115+d*(j+1)*.14)+20*Math.cos(i/55+j));
   g.lineTo(1280,720);g.fillStyle=['#c4847b','#964d71','#503852','#1e203d'][j];g.fill();
  }
  for(let i=0;i<5;i++){
   g.save();g.translate(640+(i-2)*213+70*Math.sin(d*.58+i),215+i%3*74+55*Math.cos(time*.65+i));g.scale(i===2?1.25:.62,i===2?1.25:.62);
   rect(-13,93,26,16,'#4b2632');line(-10,72,-10,95,'#341827',2);line(10,72,10,95,'#341827',2);
   for(const [w,col] of [[100,'#b64151'],[75,'#ff913f'],[36,'#fff1bf']]){
    g.beginPath();g.moveTo(0,-80);g.bezierCurveTo(w,-80,w,2,16,78);g.lineTo(-16,78);g.bezierCurveTo(-w,2,-w,-80,0,-80);g.fillStyle=col;g.fill();
   }g.restore();
  }
 }else if(p.kind==='ocean'){
  for(let j=0;j<13;j++){
   const y=357+j*32;
   g.beginPath();g.moveTo(0,720);
   for(let x=0;x<=1280;x+=5)g.lineTo(x,y+(4+j*.9)*Math.sin(x/(30+j)+d*1.5+j*4));
   g.lineTo(1280,720);g.fillStyle='hsl('+(dark?223:192+j)+',55%,'+((dark?35:53)-j*2)+'%)';g.fill();
   for(let n=0;n<20;n++)rect(mod(sun+(rand()-.5)*(120+j*55)+15*Math.sin(time*3+n),1280),y+rand()*23,rand()*50,2,'#ffe7a475');
   if(j===5){
    g.save();g.translate(625+210*Math.sin(d*.33),492+8*Math.sin(time*2));g.rotate(.055*Math.sin(time*2));
    shape('#64323a',[-112,-14],[120,-14],[65,25],[-80,25]);line(0,-214,0,0,'#412530',6);
    shape('#fff1cb',[-8,-203],[-8,-30],[-98,-30]);shape('#ff7044',[8,-166],[92,-30],[8,-30]);g.restore();
   }
  }
 }else if(p.kind==='city'){
  for(let layer=0;layer<3;layer++)for(let i=0;i<24;i++){
   const w=75+layer*12,x=mod(i*w-d*(12+layer*23),w*24)-w,y=140+layer*102+rand()*190;
   rect(x,y,w-3,640-y,['#534571','#303355','#121d39'][layer]);
   for(let j=0;j<15;j++)for(let k=0;k<4;k++)if(rand()>.44)rect(x+10+k*16,y+16+j*23,7,10,rand()>.6?'#fdaf74':'#56d8ed');
  }
  rect(0,610,1280,110,'#141927');
  for(let i=0;i<14;i++)rect(mod(i*141+d*290,1600)-100,631+i%3*28,98,5,i%2?'#fa5367':'#fff8b6');
 }else{
  for(let j=0;j<3;j++){
   const y=220+j*78;
   for(let i=0;i<8;i++){
    const x=mod(i*300-d*(7+j*8),2400)-400,top=y+rand()*90;
    shape(['#655a89','#365375','#183d4d'][j],[x-310,660],[x,top],[x+310,660]);
    if(p.kind==='mountains')shape('#e3e7e8',[x-310*75/(660-top),top+75],[x,top],[x+310*75/(660-top),top+75],[x+12,top+54],[x,top+82],[x-13,top+56]);
   }
  }
  rect(0,520,1280,200,grad(520,200,'#aebc49','#285045'));
  if(p.kind==='village'){
   for(let i=0;i<13;i++){
    const x=mod(i*151-d*39,1963)-150,y=460+rand()*45;
    rect(x,y,130,87,'#ffcf80');shape('#ac3e25',[x-14,y],[x+65,y-67],[x+145,y]);rect(x+46,y+28,33,59,'#492439');rect(x+94,y+18,22,25,'#814328');
   }
   for(let i=0;i<7;i++){
    const x=200+rand()*860+45*Math.sin(time+i),y=80+rand()*185+24*Math.cos(time*1.2+i);
    line(x,y,x-125,470,'#fff9e38a',1.5);
    shape(['#ed3e32','#ffc133','#9543aa'][i%3],[x-32,y],[x,y-34],[x+32,y],[x,y+47]);shape('#fff0b8',[x,y],[x+32,y],[x,y+47]);
   }
   for(let j=0;j<5;j++)rect(0,595+j*27,1280,8,'#efd85f85');
  }else for(let i=0;i<55;i++){
   const x=mod(i*34-70*d,1870)-100,y=600+rand()*140,h=75+rand()*160;
   rect(x-4,y-52,8,52,'#212637');shape('#0d313b',[x-43,y-25],[x,y-h],[x+43,y-25]);
  }
 }
 g.restore();
 if(p.rain||p.snow)for(let i=0;i<240;i++){
  const x=mod(rand()*1280-d*45,1280),y=mod(rand()*740+time*(p.snow?65:540),740)-10;
  if(p.snow)dot(x,y,1+rand()*3,'#ffffffbf');else line(x,y,x-6,y+19,'#bbe4ff89',1.6);
 }
 return c;
}
let surface;
