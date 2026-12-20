// The Madrone fire front: flame tongues on the ridge shoulder, ember
// particles, smoke columns and the glowing drop ring on the break.
export function paintFire(c,W,H,t,intensity){
 const fx=W*.80,fy=H*.50;
 // smoke columns
 for(let i=0;i<9;i++){const x=fx-120+i*30;
  const g=c.createLinearGradient(x,fy,x+40,fy-170);
  g.addColorStop(0,'rgba(52,44,46,.75)');g.addColorStop(1,'rgba(52,44,46,0)');
  c.fillStyle=g;c.beginPath();
  c.ellipse(x+18+Math.sin(t+i)*6,fy-78,26+i*2,86,-.22,0,7);c.fill();}
 // flame tongues
 for(let i=0;i<42;i++){const x=fx-150+i*7.4+Math.sin(i*7.3)*4;
  const hgt=(26+((i*37)%38))*intensity*(0.85+0.3*Math.sin(t*7+i*1.7));
  const y=fy+16-Math.abs(i-21)*1.1;
  const g=c.createLinearGradient(x,y,x,y-hgt);
  g.addColorStop(0,'rgba(255,240,180,.95)');g.addColorStop(.45,'rgba(255,140,40,.92)');g.addColorStop(1,'rgba(200,50,20,0)');
  c.fillStyle=g;c.beginPath();
  c.moveTo(x-6,y);c.quadraticCurveTo(x,y-hgt,x+6,y);c.closePath();c.fill();}
 // ember particles
 c.fillStyle='rgba(255,190,90,.95)';
 for(let i=0;i<46;i++){const x=fx-150+((i*61+t*26*(1+i%3))%300);
  const y=fy-((i*43+t*34)%150);
  c.fillRect(x,y,2.4,2.4);}
 // charred slope
 c.fillStyle='rgba(30,24,22,.55)';c.beginPath();
 c.moveTo(fx-170,fy+26);c.quadraticCurveTo(fx,fy-6,fx+180,fy+20);
 c.lineTo(fx+180,fy+44);c.lineTo(fx-170,fy+44);c.closePath();c.fill();}
export function paintDropRing(c,x,y,r,t){
 c.strokeStyle='#ffd24d';c.lineWidth=5;
 c.beginPath();c.ellipse(x,y,r,r*.34,0,0,7);c.stroke();
 c.strokeStyle='rgba(255,210,77,.45)';c.lineWidth=11;
 c.beginPath();c.ellipse(x,y,r+7,(r+7)*.34,0,0,7);c.stroke();
 c.fillStyle='#fff3d0';c.font='900 15px system-ui';c.textAlign='center';
 c.fillText('DROP RING',x,y-r*.34-12);c.textAlign='left';}
