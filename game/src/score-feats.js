// Score and feats: drops, towns held and heavy climbs pay; souls
// lost to a walked front are deducted where the player can see it.
export function sortieScore(drops,soulsSafeNow,featsHit){
 return drops*420+Math.round(soulsSafeNow/9)+featsHit*250;}
