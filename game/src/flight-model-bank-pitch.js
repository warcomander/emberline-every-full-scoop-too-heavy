// Bank-and-pitch flight model: arrows bank and pitch the boat, speed
// trades against altitude, a full tank wallows in every turn.
export function stepFlight(s,dt){
 const turn=s.bank*(0.55-s.tankT*0.045);
 s.x=Math.max(-1,Math.min(1,s.x+turn*dt));
 s.heading=(s.heading+s.bank*38*dt+360)%360;
 const climb=(s.pitch*620+(s.throttle-.62)*540-s.tankT*46);
 s.altFt=Math.max(18,Math.min(3200,s.altFt+climb*dt));
 s.speedKt=Math.max(62,Math.min(168,s.speedKt+(s.throttle*46-24-s.pitch*30-s.tankT*1.6)*dt));
 s.vsi=Math.round(climb);
 return s;}
