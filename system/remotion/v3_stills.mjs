// Block D (v3): render many stills of a v3 composition from one bundle (look checks, E3 frame check, contact sheets).
//   node v3_stills.mjs <CompositionId> <outDir> <t1,t2,...  (seconds)> [--scale 0.5]
// Writes <outDir>/<seconds>.png for each time. Run from system/remotion.
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [id, outDir, list] = process.argv.slice(2);
const si = process.argv.indexOf('--scale');
const scale = si > 0 ? Number(process.argv[si + 1]) : 0.5;
const times = list.split(',').map(Number);
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/v3/index.ts')});
const composition = await selectComposition({serveUrl, id});
for (const t of times) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * composition.fps));
  const output = path.join(outDir, `${t.toFixed(2)}.png`);
  await renderStill({serveUrl, composition, frame, output, scale});
  console.log(output);
}
