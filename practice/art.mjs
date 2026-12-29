// Isometric layers represent the browser, API and database.
export function draw(canvas){
  const ratio=Math.min(devicePixelRatio||1,2);
  const w=canvas.clientWidth,h=canvas.clientHeight;
  canvas.width=w*ratio;canvas.height=h*ratio;
  const c=canvas.getContext('2d');
  c.scale(ratio,ratio);c.translate(w*.52,h*.5);
  const z=Math.min(w/480,h/300);
  c.scale(z,z);
  function path(points,stroke,fill,width=1){
    c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
    if(fill){c.fillStyle=fill;c.fill()}
    c.strokeStyle=stroke;c.lineWidth=width;c.stroke();
  }
  for(let i=-7;i<=7;i++){
    for(const sign of [-1,1])path([[-260,i*34+sign*130],[260,i*34-sign*130]],'#dbdeff15');
  }
  for(const [x,y] of [[-184,-71],[157,-92],[203,40],[-160,92],[100,122],[-95,-120]]){
    path([[x-4,y],[x+4,y]],'#c2c2ffbb');path([[x,y-4],[x,y+4]],'#c2c2ffbb');
  }
  for(const [x,y] of [[-113,38],[113,38],[-58,77],[58,77]]){
    const sign=Math.sign(x);
    const end=[x+sign*90,y-14];
    path([[x,y],[x+sign*30,y+15],end],'#aba8fb99',null,1.4);
    c.fillStyle='#84edff';c.beginPath();c.arc(...end,3,0,Math.PI*2);c.fill();
  }
  c.lineJoin='round';
  for(const [y,top,bottom,edge] of [[40,'#6658d8','#2e2593','#948ff6'],[-6,'#8a85ff','#4732c7','#b8bcff'],[-52,'#d5d3ff','#8172f7','#e1e1ff']]){
    const pts=[[0,y-66],[133,y],[0,y+66],[-133,y],[0,y-66]];
    const g=c.createLinearGradient(-100,y-45,90,y+50);
    g.addColorStop(0,top);g.addColorStop(1,bottom);
    c.shadowColor='#16104bab';c.shadowBlur=22;c.shadowOffsetY=13;
    path([[-133,y],[0,y+66],[133,y],[133,y+14],[0,y+80],[-133,y+14],[-133,y]],edge,'#31259c',2);
    c.shadowBlur=0;c.shadowOffsetY=0;
    path([[0,y+66],[133,y],[133,y+14],[0,y+80],[0,y+66]],edge,'#6154e1',1.4);
    path(pts,edge,g,2);
    for(let i=0;i<3;i++){c.fillStyle='#94f8ee';c.beginPath();c.arc(-112+i*9,y+17+i*4.5,1.8,0,2*Math.PI);c.fill()}
  }
  c.translate(0,-51);c.transform(1,.49,-1,.49,0,0);c.lineCap='round';
  for(const pts of [[[-18,-14],[-35,0],[-18,14]],[[18,-14],[35,0],[18,14]],[[7,-22],[-7,22]]])path(pts,'#fff',null,5);
}
