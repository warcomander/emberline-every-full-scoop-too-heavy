// EMBERLINE main loop: nine sorties over Caldera Bay where every full
// scoop that saves the town makes the boat too heavy to climb the
// 1,840 ft ridge home. Canvas world, crisis dashboard, priced calls.
import {TOWNS,TOTAL_SOULS} from './towns-seven.js';
import {FRONTS} from './fire-fronts-three.js';
import {advanceFronts} from './front-advance-clock.js';
import {newLedger,applyDrop,soulsSafe} from './town-saved-ledger.js';
import {climbMarginFt} from './scoop-weight-climb.js';
import {fillStep,surgeRisk} from './tank-scoop-fill.js';
import {dropScore} from './drop-curtain-ballistics.js';
import {stepFlight} from './flight-model-bank-pitch.js';
import {heatStep,powerFactor} from './throttle-mixture-heat.js';
import {newDamage} from './per-surface-damage.js';
import {bindInput} from './input-keyboard-mouse.js';
import {startAudio,audioThrottle} from './audio-engine-twin.js';
import {saveCareer,wipeCareer} from './save-career-local.js';
import {keeperLine} from './event-log-keeper.js';
import {PALETTES,paintSky} from './sky-smoke-light.js';
import {paintRidges} from './ridge-coast-painter.js';
import {paintSea} from './sea-glitter-lane.js';
import {paintTown} from './town-caldera-painter.js';
import {paintFire,paintDropRing} from './fire-front-painter.js';
import {paintPines} from './pine-forest-slopes.js';
import {paintAmphibian,paintSpray,paintCurtain} from './amphibian-anatomy.js';
import {gaugeStrip} from './gauge-strip-eight.js';
import {minimap} from './minimap-coast-circle.js';
import {hud} from './hud-crisis-dashboard.js';
import {hangar} from './hangar-board-scene.js';

const cv=document.getElementById('view'),c=cv.getContext('2d');
const W=1280,H=480;
const params=new URLSearchParams(location.search);
const scene=parseInt(params.get('scene')||'0',10);

function freshState(){
 const s={sortie:6,dropsDone:27,dropsThis:2,tankT:4.2,altFt:96,speedKt:92,
  heading:64,vsi:-320,throttle:.86,pitch:-.1,bank:-.14,x:-.08,fuel:58,
  hull:86,heat:.6,score:18450,featsHit:14,refitsOwned:[0,3,5],
  ledger:newLedger(TOWNS),fronts:FRONTS.map(f=>({...f})),
  damage:[86,78,94,91,97],log:'',margin:0,totalSouls:TOTAL_SOULS,
  soulsSafe:0,over:false,scooping:true,dropping:0,stalls:[false,false,false]};
 s.ledger[0].savedPct=74;s.ledger[0].drops=9;
 s.ledger[1].savedPct=63;s.ledger[1].drops=6;
 s.ledger[2].savedPct=58;s.ledger[2].drops=5;
 s.soulsSafe=soulsSafe(s.ledger);
 s.margin=climbMarginFt(s.tankT,s.throttle);
 s.log=keeperLine('scoop',s);
 return s;}
let S=freshState();
if(scene===2){Object.assign(S,{sortie:6,tankT:5.6,altFt:318,speedKt:104,vsi:-486,
 bank:.10,x:.18,score:22100,dropping:1,scooping:false,heading:81});
 S.log=keeperLine('drop',S);}
if(scene===4){Object.assign(S,{sortie:9,dropsDone:43,tankT:6.0,altFt:1640,
 speedKt:88,vsi:210,bank:-.30,x:-.3,score:31750,scooping:false,heading:128,fuel:31});
 S.fronts[0].etaMin=2;S.log=keeperLine('dawn',S);}
S.margin=climbMarginFt(S.tankT,S.throttle);

const keys={};
function answerCall(n){
 startAudio();
 if(n===1){S.tankT=6;S.scooping=true;S.log=keeperLine('heavy',{...S,margin:climbMarginFt(6,S.throttle)});}
 if(n===2){S.tankT=Math.min(S.tankT,3);S.score+=300;S.log=keeperLine('scoop',S);}
 if(n===3){S.fronts[0].etaMin+=2;S.tankT=0;S.score+=150;S.log=keeperLine('front',S);}
 S.margin=climbMarginFt(S.tankT,S.throttle);}
function doDrop(){
 startAudio();
 if(S.tankT<0.4)return;
 const sc=dropScore(S.tankT,Math.abs(S.x)*60,S.refitsOwned.includes(2));
 S.score+=sc;S.dropsDone++;S.dropsThis++;S.dropping=1.6;
 applyDrop(S.ledger,'CALDERA',S.tankT,sc);
 S.soulsSafe=soulsSafe(S.ledger);S.tankT=0;S.scooping=false;
 S.log=keeperLine('drop',S);
 if(S.dropsThis>=5){S.sortie=Math.min(9,S.sortie+1);S.dropsThis=0;S.fuel=100;}
 saveCareer({sortie:S.sortie,score:S.score,dropsDone:S.dropsDone});}
function restart(){wipeCareer();S=freshState();}
bindInput(keys,answerCall,doDrop,restart);

let last=performance.now(),t0=last;
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 const t=(now-t0)/1000;
 if(scene===0&&!S.over){
  S.bank+=(((keys.ArrowRight||keys.KeyD)?0.5:0)+((keys.ArrowLeft||keys.KeyA)?-0.5:0)-S.bank)*dt*3;
  S.pitch+=(((keys.ArrowUp||keys.KeyW)?0.45:0)+((keys.ArrowDown||keys.KeyS)?-0.45:-0.05)-S.pitch)*dt*2.4;
  if(keys.ShiftLeft||keys.ShiftRight)S.throttle=Math.min(1,S.throttle+dt*.5);
  if(keys.ControlLeft||keys.ControlRight)S.throttle=Math.max(.2,S.throttle-dt*.5);
  if(keys.mouse&&keys.mouseX!==undefined)S.bank=(keys.mouseX-.5)*.9;
  stepFlight(S,dt*powerFactor(S.heat));
  S.heat=heatStep(S.heat,S.throttle,S.tankT,dt);
  S.fuel=Math.max(0,S.fuel-dt*.55);
  S.scooping=keys.Space&&S.altFt<130&&S.speedKt>74;
  if(S.scooping){S.tankT=fillStep(S.tankT,S.speedKt,dt);
   if(Math.random()<surgeRisk(S.speedKt)*dt*2){S.damage[1]-=3;S.hull-=1;}}
  S.fronts=advanceFronts(S.fronts,dt/60,S.stalls);
  if(S.dropping>0)S.dropping-=dt;
  S.margin=climbMarginFt(S.tankT,S.throttle);
  audioThrottle(S.throttle);
  if(S.fuel<=0||S.hull<=0){S.over=true;
   S.log='Mara: "That is the bay claiming her. Press R and fly the day again."';}}
 draw(t);
 requestAnimationFrame(frame);}
function draw(t){
 if(scene===3){hangar(c,W,H,S,t);return;}
 const pal=scene===4?PALETTES.dawn:PALETTES.golden;
 paintSky(c,W,H,pal,t);
 paintRidges(c,W,H,t);
 paintSea(c,W,H,pal,t,S.x);
 paintPines(c,W,H);
 paintTown(c,W,H,t);
 paintFire(c,W,H,t,scene===2?1.25:1);
 if(scene===2||S.dropping>0)paintDropRing(c,W*.80,H*.565,86,t);
 // plane: big, centre, banking; shadow on water
 const px=W*.47+S.x*W*.16,py=scene===2?H*.45:scene===4?H*.42:H*.525;
 c.fillStyle='rgba(8,30,40,.4)';
 c.beginPath();c.ellipse(px+30,H*.90,240,20,-.05,0,7);c.fill();
 if(S.scooping)paintSpray(c,px,py+128,t);
 paintAmphibian(c,px,py,scene===2?.92:1.0,S.bank,t,{scooping:S.scooping});
 if(S.dropping>0)paintCurtain(c,px+215,py+70,t);
 hud(c,W,H,S);
 minimap(c,84,H-196,58,S);
 gaugeStrip(c,W,H,S);
 if(S.over){c.fillStyle='rgba(8,12,18,.72)';c.fillRect(0,0,W,H);
  c.fillStyle='#ffe9b8';c.font='900 40px system-ui';c.textAlign='center';
  c.fillText('EMBERLINE — DAY FLOWN',W/2,H/2-30);
  c.font='900 22px system-ui';c.fillStyle='#fff';
  c.fillText('Score '+S.score.toLocaleString('en-US')+' · Souls safe '+S.soulsSafe.toLocaleString('en-US')+' · Drops '+S.dropsDone+'/45 — press R',W/2,H/2+14);
  c.textAlign='left';}}
window.__ember={get state(){return S;},totalDrops:45,towns:7,fronts:3,refits:12};
requestAnimationFrame(frame);
