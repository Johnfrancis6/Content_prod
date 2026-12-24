// review frames, one bundle: node system/v3/stills.mjs 006 <outdir> t1 t2 …
import {createRequire} from 'module'; import {resolve} from 'path';
const cwd0 = process.cwd();
const ROOT = new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
process.chdir(ROOT + '/system/remotion'); // the browser lives there
const req = createRequire(ROOT + '/system/remotion/package.json');
const {bundle} = req('@remotion/bundler'); const {selectComposition, renderStill, openBrowser} = req('@remotion/renderer');
const [vid, out0, ...ts] = process.argv.slice(2); const out = resolve(cwd0, out0);
const opt = {browserExecutable: process.env.WD_CHROME || undefined};
const serveUrl = await bundle({entryPoint: ROOT + '/system/remotion/src/v3/index.ts', publicDir: ROOT + '/system/remotion/public'});
const composition = await selectComposition({serveUrl, id: 'Animatic-' + vid, ...opt});
for (const t of ts) await renderStill({composition, serveUrl, output: `${out}/${String(Math.round(t * 100)).padStart(6, '0')}.png`, frame: Math.min(composition.durationInFrames - 1, Math.round(t * 30)), scale: 1 / 3, ...opt});
