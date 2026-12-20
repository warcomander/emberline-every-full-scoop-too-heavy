// Keeper event log: the newest narration sentence, kept short enough
// to read at thumbnail size and always naming a person or a place.
export function keeperLine(kind,s){
 const lines={
  start:'Mara: "Lane is buoyed, Ines. Six tonnes saves Caldera and strands you."',
  scoop:'Mara: "Probes down — '+s.tankT.toFixed(1)+' tonnes and climbing nowhere."',
  heavy:'Tomas: "Ridge margin '+s.margin+' feet. Trade water for sky, now."',
  drop:'Tower: "Curtain on the break. Caldera roofs are steaming, not burning."',
  front:'Tower: "Madrone walks while we scoop. Minutes, Ines, minutes."',
  dawn:'Mara: "First light, last town breathing. Bring her home heavy."'};
 return lines[kind]||lines.start;}
