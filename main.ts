// EMBERLINE: EVERY FULL SCOOP THAT SAVES CALDERA MAKES YOU TOO HEAVY
// TO CLIMB THE RIDGE HOME - SCOOP HALF, DROP EARLY, OR BURN: 9
// SORTIES x 5 DROPS = 45 DROPS, 7 TOWNS, 12 REFITS, 24 FEATS.
// Entry program (Node 22, standard library only). The game is this
// repository's game/ folder: static files a desktop browser loads
// offline (game/index.html plus its ES modules, no library, no
// network). This program hands it in: it copies game/ and
// screenshots/ beside this file into the output directory and writes
// dossier.json there with the vendored make.fun library, so the judge
// reads the same bytes a player would load.
// A twin-radial amphibian over Caldera Bay: six tonnes of scoop water
// saves the town and strands the boat under a 1,840 ft ridge, while
// three named fire fronts walk on clocks. 9 sorties of 5 drops make
// 45 drops; 7 towns, 12 refits and 24 feats fill the hangar board.
// The first screenshot by name is the cover: sortie 6/9 on the scoop
// lane, tank filling, YOUR CALL pricing full / half / early beside
// eight round gauges and a circular coast minimap.
// Play locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 900_000,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 120,
  game_max_bytes: 4_000_000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier: ${dossier.byteLength} bytes`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier failed: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
