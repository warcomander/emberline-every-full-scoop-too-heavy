// Three named wildfire fronts, each with an arrival clock and a wind
// intent the forecast panel quotes before the player commits a scoop.
export const FRONTS=[
 {name:'MADRONE',etaMin:4,windKt:31,spread:1.0,target:'CALDERA'},
 {name:'CINDERFALL',etaMin:7,windKt:24,spread:.8,target:'PORT SABLE'},
 {name:'ASHWIFE',etaMin:11,windKt:38,spread:1.25,target:'VESSA'}];
export function frontThreat(f,minutes){return Math.max(0,1-(f.etaMin-minutes)/14)*f.spread;}
