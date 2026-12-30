const c=document.createElement('canvas');c.width=1280;c.height=720;
const x=c.getContext('2d');
function disk(a,b,r,color){x.fillStyle=color;x.beginPath();x.arc(a,b,r,0,Math.PI*2);x.fill()}
function balloon(a,b,k){
 x.save();x.translate(a,b);x.scale(k,k);
 x.fillStyle='#49243a';x.fillRect(-12,94,24,17);
 x.strokeStyle='#49243a';x.lineWidth=2;
 for(const s of [-1,1]){x.beginPath();x.moveTo(s*16,73);x.lineTo(s*10,95);x.stroke()}
 for(const [w,color] of [[104,'#892949'],[84,'#ff7841'],[51,'#ffd078'],[21,'#c32d48']]){
  x.beginPath();x.moveTo(0,-78);x.bezierCurveTo(w,-78,w,10,w*.16,78);x.lineTo(-w*.16,78);x.bezierCurveTo(-w,10,-w,-78,0,-78);x.fillStyle=color;x.fill();
 }
 x.restore();
}
export function scene(t){
 const g=x.createLinearGradient(0,0,0,550);
 g.addColorStop(0,'#38376f');g.addColorStop(.48,'#db7391');g.addColorStop(1,'#ffd292');
 x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
 for(let i=0;i<70;i++)disk((i*547)%1280,(i*173)%210,0.6+i%3/3,'#ffebbd90');
 disk(862-t*9,330-t*6,123,'#ffd78b30');disk(862-t*9,330-t*6,94,'#ffeaac');
 for(let j=0;j<5;j++){
  x.beginPath();x.moveTo(0,720);
  for(let i=0;i<=1280;i+=4){
   const p=i+t*(12+9*j);
   const y=382+68*j+53*Math.sin(p/147+3*j)+27*Math.sin(p/66-j)+8*Math.cos(p/23)+3*Math.sin(p/5);
   x.lineTo(i,y);
  }
  x.lineTo(1280,720);x.fillStyle=['#cd687a','#a74f70','#773b64','#452b54','#221e3f'][j];x.fill();
  if(j===1)balloon(1080-t*23,337-5*t,.46);
  if(j===2)balloon(40+t*35,233+12*Math.sin(t),.61);
 }
 balloon(360+t*60,314-18*t+9*Math.cos(t),1.34);
 return c;
}
