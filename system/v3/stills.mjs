// review frames, one bundle: node system/v3/stills.mjs 006 <outdir> [--final] [--scale 0.333] t1 t2 …   (4 pages in parallel; --final = Final-006)
import {createRequire} from 'module'; import {resolve} from 'path';
const cwd0 = process.cwd();
const ROOT = new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
process.chdir(ROOT + '/system/remotion'); // the browser lives there
const req = createRequire(ROOT + '/system/remotion/package.json');
const {bundle} = req('@remotion/bundler'); const {selectComposition, renderStill, openBrowser} = req('@remotion/renderer');
const args = process.argv.slice(2), fin = args.includes('--final'), si = args.indexOf('--scale');
const scale = si >= 0 ? +args[si + 1] : 1 / 3; if (si >= 0) args.splice(si, 2);
const [vid, out0, ...ts] = args.filter((a) => a !== '--final'); const out = resolve(cwd0, out0);
const opt = {browserExecutable: process.env.WD_CHROME || undefined};
const serveUrl = await bundle({entryPoint: ROOT + '/system/remotion/src/v3/index.ts', publicDir: ROOT + '/system/remotion/public'});
const composition = await selectComposition({serveUrl, id: (fin ? 'Final-' : 'Animatic-') + vid, ...opt});
const todo = [...ts];
await Promise.all([0, 1, 2, 3].map(async () => {
  const puppeteerInstance = await openBrowser('chrome', opt);
  for (let t; (t = todo.shift()) !== undefined;) await renderStill({composition, serveUrl, puppeteerInstance, output: `${out}/${String(Math.round(t * 100)).padStart(6, '0')}.png`, frame: Math.min(composition.durationInFrames - 1, Math.round(t * 30)), scale, ...opt});
  await puppeteerInstance.close({silent: true});
}));
