// Meridia National Statistics Office — hand-in program (Node 22, standard library only).
// The site is this directory's app/ folder: plain static files a browser opens at app/index.html
// (ES modules, CSS, SVG charts, no build step), every figure held in its own files so nothing runs,
// styles or shows over the network. This program copies app/ and screenshots/ from beside this file
// to /output and writes /output/dossier.json, the summary the judge reads.
//
// vendor/makefun-frontend.ts is the kit's own copy, unchanged: the scorer requires dossier.json to
// be byte for byte what it writes.
//
// Serve locally with `node serve.ts`, then open http://localhost:8080. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps: text_max_bytes shapes the dossier text; the rest refuse an entry the scorer
// would refuse (at most 4 screenshots of 256 KiB each; at most 993 entries and 16 MiB in app/).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

const screens = existsSync(join(here, 'screenshots')) ? `+ screenshots/` : '';
console.log(`national-stats-site -> ${out} (app/ ${screens}, dossier.json written)`);
