// Pine forest on the near slopes: three depth bands of conifers so
// the coast reads textured, never a flat silhouette.
export function paintPines(c,W,H){
 const bands=[[.585,9,'#22402f',170],[.635,13,'#1a3527',130],[.70,18,'#122a1e',80]];
 bands.forEach(([fy,h,col,n],bi)=>{
  c.fillStyle=col;
  for(let i=0;i<n;i++){const x=((i*173+bi*67)%(W*.62))+W*.40;
   const y=H*fy+((i*41)%26);
   c.beginPath();c.moveTo(x,y-h);c.lineTo(x+h*.42,y);c.lineTo(x-h*.42,y);c.closePath();c.fill();
   c.fillRect(x-1.4,y,2.8,h*.3);}});}
