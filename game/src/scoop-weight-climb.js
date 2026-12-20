// THE INVERSION: every full scoop that saves Caldera makes the boat
// too heavy to climb the ridge home. Tank tonnes trade directly
// against climb margin in feet over the 1,840 ft ridge crest.
export const TANK_MAX_T=6.0,RIDGE_FT=1840;
export function climbMarginFt(tankT,throttle,refits=0){
 const base=420+throttle*260+refits*38;
 return Math.round(base-tankT*118);}
export function stallKt(tankT){return Math.round(74+tankT*4.5);}
export function verdict(tankT,throttle){
 const m=climbMarginFt(tankT,throttle);
 return m<0?'TOO HEAVY - DUMP OR TURN':m<90?'MARGIN THIN - COMMIT':'CLEAR OF THE RIDGE';}
