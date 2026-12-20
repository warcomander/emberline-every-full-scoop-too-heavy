// Smoke-and-gold sky: dawn/golden/dusk palettes, sun disc with glow,
// layered smoke bands drifting from the fire side of the bay.
export const PALETTES={
 dawn:{top:'#3a3a6e',mid:'#b45a7a',low:'#f2a879',sun:'#ffd9a0',sea1:'#1d4e5e',sea2:'#2e7d8c'},
 golden:{top:'#274b73',mid:'#d98a4b',low:'#f7c873',sun:'#ffe3a3',sea1:'#175263',sea2:'#2f8a96'},
 dusk:{top:'#1d2c4e',mid:'#8a4a52',low:'#e08a5a',sun:'#ffb37a',sea1:'#143c4c',sea2:'#22606e'}};
export function paintSky(c,W,H,pal,t){
 const g=c.createLinearGradient(0,0,0,H*.62);
 g.addColorStop(0,pal.top);g.addColorStop(.55,pal.mid);g.addColorStop(1,pal.low);
 c.fillStyle=g;c.fillRect(0,0,W,H*.62);
 const sx=W*.30,sy=H*.30;
 const glow=c.createRadialGradient(sx,sy,4,sx,sy,190);
 glow.addColorStop(0,'rgba(255,225,160,.95)');glow.addColorStop(.25,'rgba(255,190,110,.45)');glow.addColorStop(1,'rgba(255,180,100,0)');
 c.fillStyle=glow;c.fillRect(sx-200,sy-200,400,400);
 c.fillStyle=pal.sun;c.beginPath();c.arc(sx,sy,26,0,7);c.fill();
 c.fillStyle='rgba(255,244,214,.9)';c.beginPath();c.arc(sx,sy,19,0,7);c.fill();
 // smoke bands from the fire (right) drifting left
 for(let i=0;i<7;i++){const y=26+i*17+Math.sin(t*.3+i)*3;
  const sg=c.createLinearGradient(W*.45,0,W,0);
  sg.addColorStop(0,'rgba(70,58,60,0)');sg.addColorStop(1,'rgba(58,48,52,'+(0.34-i*0.03)+')');
  c.fillStyle=sg;c.beginPath();
  c.ellipse(W*.78+Math.sin(t*.2+i*2)*14,y,W*.34,10+i*2.4,-.06,0,7);c.fill();}
 // high cloud wisps lit from below
 c.fillStyle='rgba(255,214,170,.35)';
 for(let i=0;i<5;i++){c.beginPath();
  c.ellipse(120+i*230+Math.sin(t*.15+i)*8,44+i*13,110,7,0,0,7);c.fill();}}
