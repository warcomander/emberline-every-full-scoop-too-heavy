// Caldera town on the shore: clustered houses with lit windows, a
// church tower, harbour masts and the striped lighthouse on the point.
export function paintTown(c,W,H,t){
 const bx=W*.60,by=H*.615;
 // shore shelf
 c.fillStyle='#8a7a52';c.beginPath();
 c.moveTo(bx-190,by+16);c.quadraticCurveTo(bx+90,by-8,W,by+4);
 c.lineTo(W,by+44);c.quadraticCurveTo(bx+40,by+34,bx-190,by+30);c.closePath();c.fill();
 const roof=['#b0492f','#8f3b2a','#c25a36','#7a4a3a'];
 for(let i=0;i<58;i++){const col=i%15,row=(i/15)|0;
  const x=bx-165+col*25+((i*53)%11),y=by-2-row*13-((i*29)%6),w=15+((i*17)%8),h=10+((i*11)%6);
  c.fillStyle=['#e3d2b2','#d8bd96','#c9a87e','#e8dcc4'][i%4];c.fillRect(x,y-h,w,h);
  c.fillStyle=roof[i%4];c.beginPath();
  c.moveTo(x-2,y-h);c.lineTo(x+w/2,y-h-11);c.lineTo(x+w+2,y-h);c.closePath();c.fill();
  c.fillStyle='rgba(255,196,92,.95)';
  c.fillRect(x+3,y-h+4,3.4,4.4);c.fillRect(x+w-7,y-h+4,3.4,4.4);}
 // church tower
 c.fillStyle='#efe4cc';c.fillRect(bx+66,by-72,20,72);
 c.fillStyle='#5a6d8c';c.beginPath();
 c.moveTo(bx+62,by-72);c.lineTo(bx+76,by-98);c.lineTo(bx+90,by-72);c.closePath();c.fill();
 c.fillStyle='#ffd24d';c.beginPath();c.arc(bx+76,by-58,5,0,7);c.fill();
 // harbour masts + hulls
 for(let i=0;i<6;i++){const x=bx-120+i*34,y=by+30;
  c.strokeStyle='#3a2e22';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-30);c.stroke();
  c.fillStyle=i%2?'#a33b2a':'#2e5a6e';c.beginPath();
  c.moveTo(x-13,y);c.lineTo(x+13,y);c.lineTo(x+8,y+7);c.lineTo(x-8,y+7);c.closePath();c.fill();}
 // lighthouse on the point
 const lx=W*.545,ly=by+6;
 for(let i=0;i<4;i++){c.fillStyle=i%2?'#e8e2d2':'#c23b2a';
  c.fillRect(lx-7+i*.8,ly-52+i*13,14-i*1.6,13);}
 c.fillStyle='#2c3440';c.fillRect(lx-8,ly-60,16,9);
 const beam=c.createLinearGradient(lx,ly-56,lx-190,ly-90);
 beam.addColorStop(0,'rgba(255,230,160,.5)');beam.addColorStop(1,'rgba(255,230,160,0)');
 c.fillStyle=beam;c.beginPath();
 c.moveTo(lx,ly-56);c.lineTo(lx-200,ly-104);c.lineTo(lx-200,ly-38);c.closePath();c.fill();}
