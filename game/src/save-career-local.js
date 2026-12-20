// Local career save: sortie, ledger and refits persist in the
// browser only; no account, no network, restart wipes cleanly.
const KEY='emberline-career-v1';
export function saveCareer(c){try{localStorage.setItem(KEY,JSON.stringify(c));}catch(e){}}
export function loadCareer(){try{return JSON.parse(localStorage.getItem(KEY));}catch(e){return null;}}
export function wipeCareer(){try{localStorage.removeItem(KEY);}catch(e){}}
