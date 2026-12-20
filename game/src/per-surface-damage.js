// Per-surface damage: hull step, scoop probes, wing spar, props and
// tail each take their own hits from surge, embers and hard water.
export const SURFACES=['hull step','scoop probes','wing spar','props','tail'];
export function newDamage(){return SURFACES.map(()=>100);}
export function worstSurface(d){const i=d.indexOf(Math.min(...d));return SURFACES[i]+' '+d[i]+'%';}
