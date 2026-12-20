// Throttle, mixture and cylinder heat: full power at full tank cooks
// the radials; heat past redline costs power until the player eases.
export function heatStep(heat,throttle,tankT,dt){
 return Math.max(0,Math.min(1.15,heat+(throttle*.16-.085+tankT*.006)*dt));}
export function powerFactor(heat){return heat>1?0.72:heat>.88?0.9:1;}
