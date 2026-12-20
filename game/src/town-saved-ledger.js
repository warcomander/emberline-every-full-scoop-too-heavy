// Town-saved ledger: one snapshot object feeds checklist, hangar
// board and end screen so the numbers can never contradict.
export function newLedger(towns){return towns.map(t=>({...t,savedPct:t.breakPct,drops:0}));}
export function applyDrop(ledger,townName,tankT,score){
 const t=ledger.find(x=>x.name===townName);if(!t)return ledger;
 t.drops++;t.savedPct=Math.min(100,t.savedPct+Math.round(tankT*2.6+score/220));
 return ledger;}
export function soulsSafe(ledger){return ledger.reduce((a,t)=>a+Math.round(t.souls*t.savedPct/100),0);}
