// Circular coast minimap: bay, seven towns, three fire fronts with
// ETA rings, the scoop lane and the boat as a heading wedge.
export function minimap(c,x,y,r,s){
 c.fillStyle='rgba(12,24,34,.92)';c.beginPath();c.arc(x,y,r,0,7);c.fill();
 c.strokeStyle='#c9a86a';c.lineWidth=2.4;c.stroke();
 c.save();c.beginPath();c.arc(x,y,r-3,0,7);c.clip();
 c.fillStyle='#1d4e5e';c.fillRect(x-r,y-r,r*2,r*2);
 c.fillStyle='#2c4a3a';c.beginPath();
 c.moveTo(x-r*.2,y-r);c.quadraticCurveTo(x+r*.5,y-r*.3,x+r,y-r*.1);
 c.lineTo(x+r,y+r);c.lineTo(x+r*.1,y+r);
 c.quadraticCurveTo(x-r*.4,y+r*.2,x-r*.2,y-r);c.fill();
 s.ledger.forEach((t,i)=>{const tx=x-r*.1+i*r*.15,ty=y+r*.34-((i*37)%40);
  c.fillStyle=t.savedPct>85?'#57d99a':'#ffd24d';
  c.beginPath();c.arc(tx,ty,4,0,7);c.fill();});
 s.fronts.forEach((f,i)=>{const fx=x+r*.34+i*r*.2,fy=y-r*.42+i*r*.16;
  c.fillStyle='#e8542e';c.beginPath();c.arc(fx,fy,6.5,0,7);c.fill();
  c.fillStyle='#fff';c.font='900 9.5px system-ui';c.textAlign='center';
  c.fillText(Math.ceil(f.etaMin)+'m',fx,fy+3);});
 c.strokeStyle='#ffd24d';c.lineWidth=3;c.setLineDash([5,4]);
 c.beginPath();c.moveTo(x-r*.62,y+r*.66);c.lineTo(x-r*.1,y+r*.1);c.stroke();
 c.setLineDash([]);
 const px=x+s.x*r*.4,py=y+r*.18,a=(s.heading-90)*Math.PI/180;
 c.fillStyle='#fff';c.beginPath();
 c.moveTo(px+Math.cos(a)*11,py+Math.sin(a)*11);
 c.lineTo(px+Math.cos(a+2.5)*8,py+Math.sin(a+2.5)*8);
 c.lineTo(px+Math.cos(a-2.5)*8,py+Math.sin(a-2.5)*8);c.closePath();c.fill();
 c.restore();c.textAlign='left';
 c.fillStyle='#ffd9a0';c.font='900 10.5px system-ui';c.textAlign='center';
 c.fillText('CALDERA BAY',x,y+r+14);c.textAlign='left';}
