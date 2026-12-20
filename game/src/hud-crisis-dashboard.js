// Crisis dashboard: inversion banner, sortie checklist with forecast,
// aircraft state with per-surface damage, priced YOUR CALL panel,
// composition strip and big speed/altitude readouts.
import {emberCalls} from './your-call-ember.js';
import {worstSurface} from './per-surface-damage.js';
import {climbMarginFt,verdict} from './scoop-weight-climb.js';
function panel(c,x,y,w,h){c.fillStyle='rgba(10,16,24,.88)';
 c.strokeStyle='#c9a86a';c.lineWidth=1.8;
 c.beginPath();c.roundRect(x,y,w,h,9);c.fill();c.stroke();}
function title(c,t,x,y){c.fillStyle='#ffd24d';c.font='900 13px system-ui';c.fillText(t,x,y);}
export function hud(c,W,H,s){
 // banner
 panel(c,W*.235,7,W*.53,52);
 c.fillStyle='#ffe9b8';c.font='900 20.5px system-ui';c.textAlign='center';
 c.fillText('EVERY FULL SCOOP MAKES YOU TOO HEAVY',W/2,31);
 c.fillStyle='#ffb84d';c.font='900 15.5px system-ui';
 c.fillText('TO CLIMB THE RIDGE HOME — CALDERA BURNS AT 1,840 FT',W/2,52);
 c.textAlign='left';
 // left sortie + checklist
 panel(c,8,7,252,150);
 title(c,'SORTIE '+s.sortie+'/9 · DROPS '+s.dropsDone+'/45',18,28);
 c.fillStyle='#e8e2d2';c.font='700 13px system-ui';
 const checks=[
  ['Scoop the lane at 92 kt',s.tankT>0.2],
  ['Clear ridge 1,840 ft heavy',s.margin>0&&s.tankT>3],
  ['Curtain on the drop ring',s.dropsDone>0],
  ['Hold CALDERA break 62%+',s.ledger[0].savedPct>=62],
  ['Beat MADRONE to the roofs',s.fronts[0].etaMin>6]];
 checks.forEach(([t,done],i)=>{
  c.fillStyle=done?'#57d99a':'#8fa5b5';
  c.fillText(done?'✓':'○',18,52+i*19);
  c.fillStyle=done?'#bfe8d2':'#e8e2d2';c.fillText(t,38,52+i*19);});
 c.fillStyle='#ffb84d';c.font='900 13px system-ui';
 c.fillText('MADRONE '+Math.ceil(s.fronts[0].etaMin)+' MIN · WIND '+s.fronts[0].windKt+' KT → CALDERA',18,150);
 // right score + state
 panel(c,W-262,7,254,118);
 c.fillStyle='#fff';c.font='900 21px system-ui';c.textAlign='right';
 c.fillText('SCORE '+s.score.toLocaleString('en-US'),W-18,32);
 c.fillStyle='#ffd24d';c.font='900 13px system-ui';
 c.fillText('SOULS SAFE '+s.soulsSafe.toLocaleString('en-US')+' / '+s.totalSouls.toLocaleString('en-US'),W-18,52);
 c.textAlign='left';c.font='700 13px system-ui';c.fillStyle='#e8e2d2';
 const margin=climbMarginFt(s.tankT,s.throttle);
 const rows=[['TANK',s.tankT.toFixed(1)+' / 6.0 T'],['RIDGE MARGIN',(margin>=0?'+':'')+margin+' FT'],
  ['WORST',worstSurface(s.damage)],['FEATS',s.featsHit+'/24']];
 rows.forEach(([k,v],i)=>{c.fillStyle='#9fb4c4';c.fillText(k,W-248,74+i*15);
  c.fillStyle=k==='RIDGE MARGIN'&&margin<0?'#ff7a5c':'#ffe9b8';
  c.font='900 13px system-ui';c.fillText(v,W-140,74+i*15);c.font='700 13px system-ui';});
 // YOUR CALL
 const calls=emberCalls({...s,marginFull:climbMarginFt(6,s.throttle)});
 panel(c,W-322,H-238,314,142);
 title(c,'⚠ YOUR CALL — TANK '+s.tankT.toFixed(1)+'T · RIDGE '+(climbMarginFt(s.tankT,s.throttle)>=0?'+':'')+climbMarginFt(s.tankT,s.throttle)+' FT',W-310,H-216);
 calls.forEach((call,i)=>{const y=H-206+i*38;
  c.fillStyle=call.tone==='good'?'rgba(46,120,80,.75)':call.tone==='bad'?'rgba(140,45,38,.75)':'rgba(120,96,30,.75)';
  c.beginPath();c.roundRect(W-312,y,294,34,6);c.fill();
  c.fillStyle='#fff';c.font='900 14.5px system-ui';
  c.fillText('['+call.key+'] '+call.label,W-302,y+15);
  c.fillStyle='#ffe9b8';c.font='700 12px system-ui';
  c.fillText(call.cost,W-302,y+29);});
 // big readouts
 c.fillStyle='rgba(10,16,24,.85)';c.beginPath();c.roundRect(160,H-168,150,58,9);c.fill();
 c.strokeStyle='#c9a86a';c.stroke();
 c.fillStyle='#fff';c.font='900 34px system-ui';
 c.fillText(Math.round(s.speedKt)+' KT',172,H-132);
 c.fillStyle='#9fd8c9';c.font='900 14px system-ui';
 c.fillText(Math.round(s.altFt)+' FT · '+(s.vsi>=0?'+':'')+s.vsi+' FPM',172,H-114);
 // composition strip above gauges
 c.fillStyle='rgba(10,16,24,.9)';c.fillRect(0,H-92,W,24);
 c.fillStyle='#ffd9a0';c.font='900 15.5px system-ui';c.textAlign='center';
 c.fillText('9 SORTIES × 5 DROPS = 45 DROPS · 7 TOWNS · 3 FIRE FRONTS · 12 REFITS · 24 FEATS · RIDGE 1,840 FT',W/2,H-75);
 c.textAlign='left';
 // event log line
 panel(c,8,H-132,540,34);
 c.fillStyle='#cfe8dc';c.font='italic 700 13.5px system-ui';
 c.fillText(s.log,18,H-110);}
