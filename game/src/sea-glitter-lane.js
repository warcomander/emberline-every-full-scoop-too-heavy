// Glittering sea and the buoyed scoop lane: sun path sparkle, swell
// bands, orange buoys marking where probes may go down.
export function paintSea(c,W,H,pal,t,planeX){
 const y0=H*.60;
 const g=c.createLinearGradient(0,y0,0,H);
 g.addColorStop(0,pal.sea2);g.addColorStop(1,pal.sea1);
 c.fillStyle=g;c.beginPath();
 c.moveTo(0,y0);c.quadraticCurveTo(W*.45,y0-14,W*.72,y0+16);
 c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
 // sun glitter path
 for(let i=0;i<130;i++){const p=(i*37)%100/100;
  const y=y0+8+p*(H-y0-16),spread=26+p*150;
  const x=W*.30+Math.sin(i*12.9+t*2)*spread;
  c.fillStyle='rgba(255,220,150,'+(0.55-p*0.35)+')';
  c.fillRect(x,y,10+p*26,2);}
 // swell bands
 c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=2;
 for(let i=0;i<6;i++){c.beginPath();
  const y=y0+22+i*24;
  for(let x=0;x<=W*.8;x+=40)c.lineTo(x,y+Math.sin(x*.02+t*1.6+i)*3);
  c.stroke();}
 // scoop lane buoys converging ahead of the plane
 for(let i=0;i<7;i++){const p=i/6;
  const y=H*.97-p*H*.30,x1=W*.30+p*W*.10,x2=W*.72-p*W*.16,r=7-p*4;
  [x1,x2].forEach(x=>{c.fillStyle='#e8542e';c.beginPath();c.arc(x,y,r,0,7);c.fill();
   c.fillStyle='#ffd24d';c.fillRect(x-r*.4,y-r*1.7,r*.8,r*.9);});}
 c.fillStyle='rgba(255,210,77,.9)';c.font='800 12px system-ui';
 c.fillText('SCOOP LANE 92 KT',W*.315,H*.665);}
