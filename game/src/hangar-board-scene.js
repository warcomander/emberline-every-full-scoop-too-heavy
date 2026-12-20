// Hangar board scene: the boat at rest under lamps, twelve refits
// with prices, the seven-town ledger and feats — a different frame,
// not the cover with new numbers.
import {REFITS} from './refit-board-twelve.js';
import {paintAmphibian} from './amphibian-anatomy.js';
export function hangar(c,W,H,s,t){
 const g=c.createLinearGradient(0,0,0,H);
 g.addColorStop(0,'#16222e');g.addColorStop(.7,'#24384a');g.addColorStop(1,'#10161e');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 // hangar ribs + lamps
 c.strokeStyle='rgba(160,190,215,.25)';c.lineWidth=5;
 for(let i=0;i<6;i++){c.beginPath();
  c.moveTo(60+i*230,H-70);c.quadraticCurveTo(60+i*230,26,300+i*190,20);c.stroke();}
 for(let i=0;i<5;i++){const x=180+i*240;
  const lg=c.createRadialGradient(x,54,2,x,54,120);
  lg.addColorStop(0,'rgba(255,220,160,.8)');lg.addColorStop(1,'rgba(255,220,160,0)');
  c.fillStyle=lg;c.fillRect(x-120,0,240,180);
  c.fillStyle='#ffe3a3';c.beginPath();c.arc(x,54,7,0,7);c.fill();}
 // apron
 c.fillStyle='#2a3138';c.fillRect(0,H-78,W,78);
 c.strokeStyle='rgba(255,210,77,.5)';c.lineWidth=3;c.setLineDash([26,18]);
 c.beginPath();c.moveTo(0,H-40);c.lineTo(W,H-40);c.stroke();c.setLineDash([]);
 paintAmphibian(c,W*.50,H*.52,.82,.02,t,{});
 // left refit board
 c.fillStyle='rgba(10,16,24,.92)';c.strokeStyle='#c9a86a';c.lineWidth=2;
 c.beginPath();c.roundRect(10,10,330,392,10);c.fill();c.stroke();
 c.fillStyle='#ffd24d';c.font='900 17px system-ui';
 c.fillText('REFIT BOARD — 12 ANSWERS',24,38);
 c.font='700 13.5px system-ui';
 REFITS.forEach(([name,cost,what],i)=>{const y=64+i*27;
  c.fillStyle=s.refitsOwned.includes(i)?'#57d99a':'#e8e2d2';
  c.fillText((s.refitsOwned.includes(i)?'✓ ':'○ ')+name,24,y);
  c.fillStyle='#ffd9a0';c.textAlign='right';c.fillText(cost+'',326,y);c.textAlign='left';
  c.fillStyle='#8fa5b5';c.font='700 11.5px system-ui';c.fillText(what,42,y+13);
  c.font='700 13.5px system-ui';});
 // right town ledger
 c.fillStyle='rgba(10,16,24,.92)';
 c.beginPath();c.roundRect(W-340,10,330,392,10);c.fill();c.stroke();
 c.fillStyle='#ffd24d';c.font='900 17px system-ui';
 c.fillText('SEVEN TOWNS — SOULS SAFE '+s.soulsSafe.toLocaleString('en-US'),W-326,38);
 s.ledger.forEach((town,i)=>{const y=72+i*42;
  c.fillStyle='#fff';c.font='900 15px system-ui';c.fillText(town.name,W-326,y);
  c.fillStyle='#9fb4c4';c.font='700 12.5px system-ui';
  c.fillText(town.souls.toLocaleString('en-US')+' souls · '+town.houses+' houses · '+town.drops+' drops',W-326,y+16);
  c.fillStyle='#26313d';c.fillRect(W-326,y+21,300,9);
  c.fillStyle=town.savedPct>85?'#57d99a':town.savedPct>60?'#ffd24d':'#e8542e';
  c.fillRect(W-326,y+21,300*town.savedPct/100,9);
  c.fillStyle='#fff';c.font='900 12.5px system-ui';
  c.fillText(town.savedPct+'%',W-326+306-34,y+16);});
 c.fillStyle='#ffe9b8';c.font='900 16px system-ui';c.textAlign='center';
 c.fillText('HANGAR — SORTIE '+s.sortie+'/9 · FEATS '+s.featsHit+'/24 · SCORE '+s.score.toLocaleString('en-US'),W/2,H-14);
 c.textAlign='left';}
