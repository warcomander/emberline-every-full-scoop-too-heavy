// Nine-sortie career: 9 sorties x 5 drops = 45 drops, dawn to dusk,
// three fronts walking the whole day whether the player flies or not.
export const SORTIES=9,DROPS_PER=5,TOTAL_DROPS=SORTIES*DROPS_PER;
export const LIGHTS=['dawn','morning','noon','smoke-noon','afternoon','golden','ember-dusk','dusk','last-light'];
export function sortieLight(n){return LIGHTS[Math.min(8,Math.max(0,n-1))];}
