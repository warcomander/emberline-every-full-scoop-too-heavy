// Seven named coastal towns of Caldera Bay, each with souls, a harbour
// and a firebreak percentage the player defends across 9 sorties.
export const TOWNS=[
 {name:'CALDERA',souls:4120,houses:96,breakPct:62,x:.62},
 {name:'PORT SABLE',souls:2380,houses:61,breakPct:48,x:.74},
 {name:'VESSA',souls:1745,houses:44,breakPct:55,x:.52},
 {name:'KORINTH BAY',souls:1290,houses:38,breakPct:41,x:.83},
 {name:'TALMERE',souls:980,houses:29,breakPct:66,x:.43},
 {name:'OSTROV',souls:760,houses:22,breakPct:37,x:.90},
 {name:'BRINEWICK',souls:540,houses:17,breakPct:71,x:.35}];
export const TOTAL_SOULS=TOWNS.reduce((a,t)=>a+t.souls,0);
export const TOTAL_HOUSES=TOWNS.reduce((a,t)=>a+t.houses,0);
