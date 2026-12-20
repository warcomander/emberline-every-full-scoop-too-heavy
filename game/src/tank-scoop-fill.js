// Scoop-lane fill model: probes down below 60 ft over the buoy lane
// fill 6 tonnes in 12 seconds; surge risk rises past 96 knots.
export function scoopRateKt(speedKt){return speedKt<78?0:speedKt>96?.34:.5;}
export function fillStep(tankT,speedKt,dt){
 return Math.min(6,tankT+scoopRateKt(speedKt)*dt);}
export function surgeRisk(speedKt){return Math.max(0,(speedKt-96)/40);}
