// Layered ridge and coast: three textured mountain bands with snow
// shoulders, pine speckle and a headland the heavy boat must clear.
function ridge(c,W,base,amp,color,seed,snow){
 c.beginPath();c.moveTo(-20,base);
 const pts=[];for(let x=-20;x<=W+20;x+=46){
  const y=base-amp*(0.45+0.55*Math.abs(Math.sin(seed+x*0.0061)*Math.cos(seed*2+x*0.0027)));
  pts.push([x,y]);c.lineTo(x,y);}
 c.lineTo(W+20,base+90);c.lineTo(-20,base+90);c.closePath();
 c.fillStyle=color;c.fill();
 if(snow){c.fillStyle='rgba(240,246,250,.85)';
  pts.forEach(([x,y],i)=>{if(y<base-amp*.82){c.beginPath();
   c.moveTo(x-17,y+13);c.lineTo(x,y);c.lineTo(x+17,y+13);
   c.lineTo(x+6,y+9);c.lineTo(x,y+14);c.lineTo(x-7,y+8);c.closePath();c.fill();}});}
 // slope shading facets
 c.fillStyle='rgba(0,0,0,.14)';
 pts.forEach(([x,y],i)=>{if(i%2===0){c.beginPath();
  c.moveTo(x,y);c.lineTo(x+46,base-amp*.4);c.lineTo(x+46,base+40);c.lineTo(x,base+40);
  c.closePath();c.fill();}});}
export function paintRidges(c,W,H,t){
 ridge(c,W,H*.50,H*.30,'#5a6d8c',3.1,true);
 ridge(c,W,H*.56,H*.24,'#3f5a52',7.7,true);
 ridge(c,W,H*.62,H*.17,'#2c4a3a',12.3,false);
 // pine speckle on near ridge
 c.fillStyle='rgba(18,42,30,.8)';
 for(let i=0;i<260;i++){const x=(i*197)%W,y=H*.47+((i*89)%90);
  c.beginPath();c.moveTo(x,y);c.lineTo(x+3,y+8);c.lineTo(x-3,y+8);c.closePath();c.fill();}}
