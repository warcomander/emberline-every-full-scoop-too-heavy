// Drop curtain ballistics: a 6-tonne curtain falls 90 ft, drifts
// with the front wind and lands as a line whose width foam widens.
export function curtainWidthM(tankT,foam){return Math.round(38+tankT*9+(foam?14:0));}
export function driftM(windKt,altFt){return Math.round(windKt*altFt/260);}
export function dropScore(tankT,ringErrorM,foam){
 const w=curtainWidthM(tankT,foam);
 return Math.max(0,Math.round(900-ringErrorM*14+tankT*60+(foam?120:0)-Math.abs(w-92)*2));}
