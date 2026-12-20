// Eight round lit gauges on a dark strip: ALT SPD HDG VSI RPM FUEL
// TANK HULL, each with ticks, needle and a label readable at 128px.
export function gauge(c,x,y,r,label,value,frac,redFrom){
 c.fillStyle='#10161e';c.beginPath();c.arc(x,y,r,0,7);c.fill();
 c.strokeStyle='#c9a86a';c.lineWidth=2.4;c.stroke();
 for(let i=0;i<=10;i++){const a=Math.PI*.75+i*Math.PI*1.5/10;
  c.strokeStyle=i/10>=redFrom?'#e8542e':'#9fb4c4';c.lineWidth=2;
  c.beginPath();
  c.moveTo(x+Math.cos(a)*(r-6),y+Math.sin(a)*(r-6));
  c.lineTo(x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2));c.stroke();}
 const a=Math.PI*.75+Math.max(0,Math.min(1,frac))*Math.PI*1.5;
 c.strokeStyle='#ffd24d';c.lineWidth=3;c.beginPath();
 c.moveTo(x,y);c.lineTo(x+Math.cos(a)*(r-8),y+Math.sin(a)*(r-8));c.stroke();
 c.fillStyle='#e8e2d2';c.beginPath();c.arc(x,y,3.4,0,7);c.fill();
 c.fillStyle='#ffd9a0';c.font='900 10.5px system-ui';c.textAlign='center';
 c.fillText(label,x,y+r*.62);
 c.fillStyle='#fff';c.font='900 12px system-ui';
 c.fillText(value,x,y-r*.38);c.textAlign='left';}
export function gaugeStrip(c,W,H,s){
 const y=H-34;
 c.fillStyle='rgba(10,15,22,.92)';c.fillRect(0,H-68,W,68);
 c.strokeStyle='#c9a86a';c.lineWidth=2;
 c.beginPath();c.moveTo(0,H-68);c.lineTo(W,H-68);c.stroke();
 const items=[
  ['ALT',Math.round(s.altFt),s.altFt/3200,.92],
  ['SPD',Math.round(s.speedKt),s.speedKt/180,.9],
  ['HDG',String(Math.round(s.heading)).padStart(3,'0'),s.heading/360,2],
  ['VSI',(s.vsi>=0?'+':'')+s.vsi,(s.vsi+1200)/2400,.9],
  ['RPM',Math.round(900+s.throttle*1500),s.throttle,.92],
  ['FUEL',Math.round(s.fuel)+'%',s.fuel/100,2],
  ['TANK',s.tankT.toFixed(1)+'T',s.tankT/6,.98],
  ['HULL',Math.round(s.hull)+'%',s.hull/100,2]];
 items.forEach((it,i)=>gauge(c,W*.315+i*W*.0565,y,29,it[0],it[1],it[2],it[3]));}
