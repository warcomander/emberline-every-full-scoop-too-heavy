// The amphibian herself, drawn big: high wing with dihedral, twin
// radial nacelles with blurred prop discs, stepped hull, T-tail,
// wing floats and red-and-gold livery. Rear three-quarter chase view,
// banking, top surfaces lit by the low sun. No cartoon eyes, ever.
function wingPanel(c,x,y,w,h,flip){
 const g=c.createLinearGradient(x,y,x,y+h);
 g.addColorStop(0,'#f4ead2');g.addColorStop(.55,'#e3d3ae');g.addColorStop(1,'#b8a37e');
 c.fillStyle=g;c.beginPath();
 c.moveTo(x,y);
 c.lineTo(x+flip*w,y-h*.34);           // leading edge to tip
 c.quadraticCurveTo(x+flip*(w+16),y-h*.30,x+flip*(w+10),y-h*.05);
 c.lineTo(x+flip*w*.30,y+h*.62);       // trailing edge back
 c.lineTo(x,y+h*.55);c.closePath();c.fill();
 c.strokeStyle='rgba(90,70,40,.55)';c.lineWidth=2;c.stroke();
 // red tip band + panel lines + aileron hinge
 c.fillStyle='#c23b2a';c.beginPath();
 c.moveTo(x+flip*w*.80,y-h*.27);c.lineTo(x+flip*w,y-h*.34);
 c.quadraticCurveTo(x+flip*(w+16),y-h*.30,x+flip*(w+10),y-h*.05);
 c.lineTo(x+flip*w*.82,y+h*.16);c.closePath();c.fill();
 c.strokeStyle='rgba(90,70,40,.4)';c.lineWidth=1.6;
 [.3,.52,.7].forEach(p=>{c.beginPath();
  c.moveTo(x+flip*w*p,y-h*.34*p+2);c.lineTo(x+flip*w*p,y+h*(.55-.2*p));c.stroke();});
 c.beginPath();c.moveTo(x+flip*w*.34,y+h*.44);
 c.lineTo(x+flip*w*.86,y+h*.10);c.stroke();}
function nacelle(c,x,y,s,t,side){
 // prop disc (blurred, facing camera) + blade ghosts
 c.fillStyle='rgba(40,36,34,.30)';
 c.beginPath();c.ellipse(x,y-6*s,13*s,34*s,side*.16,0,7);c.fill();
 c.strokeStyle='rgba(30,26,24,.5)';c.lineWidth=3*s;
 for(let i=0;i<3;i++){const a=t*22+i*2.09;
  c.beginPath();c.moveTo(x,y-6*s);
  c.lineTo(x+Math.sin(a)*11*s,y-6*s+Math.cos(a)*32*s);c.stroke();}
 // nacelle body receding to trailing edge
 const g=c.createLinearGradient(x-16*s,y,x+16*s,y);
 g.addColorStop(0,'#8f2f20');g.addColorStop(.45,'#d8542e');g.addColorStop(1,'#7e2a1c');
 c.fillStyle=g;c.beginPath();
 c.moveTo(x-15*s,y-24*s);c.quadraticCurveTo(x,y-34*s,x+15*s,y-24*s);
 c.lineTo(x+12*s,y+30*s);c.quadraticCurveTo(x,y+38*s,x-12*s,y+30*s);
 c.closePath();c.fill();
 c.fillStyle='#2c2622';c.beginPath();
 c.ellipse(x,y-25*s,13.5*s,7*s,0,0,7);c.fill();
 c.fillStyle='#4a423c';c.beginPath();c.arc(x,y-25*s,5*s,0,7);c.fill();
 c.fillStyle='#f2c14e';c.fillRect(x-15*s,y+2*s,30*s,5*s);
 // exhaust streak
 c.fillStyle='rgba(50,40,34,.35)';
 c.fillRect(x+8*s,y+30*s,5*s,26*s);}
export function paintAmphibian(c,cx,cy,scale,bank,t,opts={}){
 c.save();c.translate(cx,cy);c.rotate(bank);c.scale(scale,scale);
 // soft shadow ellipse far below handled by caller
 // wings (span 660 local units)
 wingPanel(c,-14,-58,318,64,-1);
 wingPanel(c,14,-58,318,64,1);
 // wing registration text on right wing
 c.save();c.translate(196,-56);c.rotate(-.10);
 c.fillStyle='rgba(140,44,28,.85)';c.font='900 19px system-ui';c.textAlign='center';
 c.fillText('EMBERLINE 41',0,0);c.restore();c.textAlign='left';
 // nacelles on the wing
 nacelle(c,-128,-66,1.06,t,-1);
 nacelle(c,128,-66,1.06,t,1);
 // wing floats on struts
 [-238,238].forEach(x=>{
  c.strokeStyle='#5a4a38';c.lineWidth=5;
  c.beginPath();c.moveTo(x,-34);c.lineTo(x-8,26);c.moveTo(x+16,-36);c.lineTo(x+8,26);c.stroke();
  const g=c.createLinearGradient(x-14,26,x+14,26);
  g.addColorStop(0,'#a83224');g.addColorStop(.5,'#e05838');g.addColorStop(1,'#8f2f20');
  c.fillStyle=g;c.beginPath();
  c.moveTo(x-13,26);c.quadraticCurveTo(x,18,x+13,26);
  c.lineTo(x+9,58);c.quadraticCurveTo(x,66,x-9,58);c.closePath();c.fill();});
 // fuselage hull: nose far (top), tail near (bottom), top surfaces lit
 const hull=c.createLinearGradient(-46,0,46,0);
 hull.addColorStop(0,'#b8a37e');hull.addColorStop(.32,'#f6eeda');
 hull.addColorStop(.62,'#e9dcbc');hull.addColorStop(1,'#a68f68');
 c.fillStyle=hull;c.beginPath();
 c.moveTo(0,-172);                                   // nose
 c.quadraticCurveTo(34,-158,40,-104);
 c.quadraticCurveTo(46,-40,38,44);
 c.quadraticCurveTo(32,104,14,138);
 c.lineTo(-14,138);
 c.quadraticCurveTo(-32,104,-38,44);
 c.quadraticCurveTo(-46,-40,-40,-104);
 c.quadraticCurveTo(-34,-158,0,-172);
 c.closePath();c.fill();
 c.strokeStyle='rgba(90,70,40,.5)';c.lineWidth=2;c.stroke();
 // hull step + keel shading
 c.fillStyle='rgba(120,96,60,.35)';c.beginPath();
 c.moveTo(-30,58);c.lineTo(30,58);c.lineTo(16,138);c.lineTo(-16,138);c.closePath();c.fill();
 // cheatline stripe along hull sides
 c.fillStyle='#c23b2a';
 c.beginPath();c.moveTo(-42,-70);c.quadraticCurveTo(-44,20,-28,104);
 c.lineTo(-20,104);c.quadraticCurveTo(-34,10,-34,-66);c.closePath();c.fill();
 c.beginPath();c.moveTo(42,-70);c.quadraticCurveTo(44,20,28,104);
 c.lineTo(20,104);c.quadraticCurveTo(34,10,34,-66);c.closePath();c.fill();
 c.fillStyle='#f2c14e';
 c.fillRect(-34,-66,4,120);c.fillRect(30,-66,4,120);
 // cockpit glazing near nose + cabin windows
 c.fillStyle='#1d2c38';c.beginPath();
 c.moveTo(-24,-140);c.quadraticCurveTo(0,-154,24,-140);
 c.lineTo(20,-116);c.quadraticCurveTo(0,-126,-20,-116);c.closePath();c.fill();
 c.fillStyle='rgba(170,220,240,.75)';
 c.beginPath();c.moveTo(-18,-138);c.lineTo(-4,-144);c.lineTo(-6,-122);c.lineTo(-16,-120);c.closePath();c.fill();
 c.fillStyle='#24384a';
 for(let i=0;i<4;i++){const y=-96+i*30;
  c.beginPath();c.ellipse(-33,y,5.5,7.5,.2,0,7);c.fill();
  c.beginPath();c.ellipse(33,y,5.5,7.5,-.2,0,7);c.fill();}
 // dorsal spine + aerial
 c.strokeStyle='rgba(90,70,40,.6)';c.lineWidth=3;
 c.beginPath();c.moveTo(0,-112);c.lineTo(0,120);c.stroke();
 c.lineWidth=1.6;c.beginPath();c.moveTo(0,-96);c.lineTo(0,96);c.stroke();
 // T-tail near camera: fin + stabiliser with red tips
 const fin=c.createLinearGradient(-16,96,16,96);
 fin.addColorStop(0,'#c9b48c');fin.addColorStop(.5,'#f2e6ca');fin.addColorStop(1,'#b39d72');
 c.fillStyle=fin;c.beginPath();
 c.moveTo(-7,128);c.lineTo(-5,64);c.quadraticCurveTo(0,54,5,64);c.lineTo(7,128);
 c.closePath();c.fill();
 c.fillStyle='#c23b2a';c.fillRect(-6,64,12,15);
 c.fillStyle='#fff3d0';c.font='900 11px system-ui';c.textAlign='center';
 c.fillText('41',0,76);c.textAlign='left';
 const stab=c.createLinearGradient(0,112,0,140);
 stab.addColorStop(0,'#efe2c4');stab.addColorStop(1,'#b8a37e');
 c.fillStyle=stab;c.beginPath();
 c.moveTo(-104,124);c.lineTo(-16,112);c.lineTo(16,112);c.lineTo(104,124);
 c.quadraticCurveTo(110,132,100,136);c.lineTo(14,132);c.lineTo(-14,132);
 c.lineTo(-100,136);c.quadraticCurveTo(-110,132,-104,124);c.closePath();c.fill();
 c.strokeStyle='rgba(90,70,40,.5)';c.lineWidth=2;c.stroke();
 c.fillStyle='#c23b2a';
 c.fillRect(-104,122,20,13);c.fillRect(84,122,20,13);
 // scoop probes under hull
 if(opts.scooping){c.strokeStyle='#3a342e';c.lineWidth=6;
  c.beginPath();c.moveTo(-12,74);c.lineTo(-16,104);c.moveTo(12,74);c.lineTo(16,104);c.stroke();}
 c.restore();}
export function paintSpray(c,cx,cy,t){
 for(let i=0;i<70;i++){const p=(i*29+t*140)%90;
  const x=cx-60+((i*47)%120)+p*.9,y=cy+p*.55+Math.sin(i*3.1)*8;
  c.fillStyle='rgba(230,248,255,'+(0.85-p/110)+')';
  c.beginPath();c.arc(x,y,2.6+p*.05,0,7);c.fill();}
 c.fillStyle='rgba(240,252,255,.8)';
 c.beginPath();c.ellipse(cx,cy+16,86,13,0,0,7);c.fill();}
export function paintCurtain(c,cx,cy,t){
 const g=c.createLinearGradient(0,cy,0,cy+150);
 g.addColorStop(0,'rgba(215,242,255,.92)');g.addColorStop(1,'rgba(160,215,245,.25)');
 c.fillStyle=g;c.beginPath();
 c.moveTo(cx-26,cy);c.lineTo(cx+26,cy);
 c.lineTo(cx+96,cy+150);c.lineTo(cx-96,cy+150);c.closePath();c.fill();
 c.fillStyle='rgba(255,255,255,.75)';
 for(let i=0;i<40;i++){const x=cx-80+((i*53)%160),y=cy+((i*37+t*260)%150);
  c.fillRect(x,y,3,9);}}
