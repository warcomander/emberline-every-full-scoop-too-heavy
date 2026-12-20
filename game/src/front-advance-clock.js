// Fire-front advance clock: fronts walk toward their town every
// second the player spends scooping, climbing or hesitating.
export function advanceFronts(fronts,dtMin,stalls){
 return fronts.map((f,i)=>({...f,etaMin:Math.max(0,f.etaMin-dtMin*(stalls[i]?0.25:1))}));}
export function anyFrontArrived(fronts){return fronts.some(f=>f.etaMin<=0);}
