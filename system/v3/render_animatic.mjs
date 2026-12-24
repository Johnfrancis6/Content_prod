// 540p render of an animatic.json: node system/v3/render_animatic.mjs <animatic.json> <out.mp4> [from to]
import {createRequire} from 'module'; import {readFileSync} from 'fs'; import {resolve} from 'path';
const cwd0 = process.cwd();
const ROOT = new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
process.chdir(ROOT + '/system/remotion'); // the browser lives there
const req = createRequire(ROOT + '/system/remotion/package.json');
const {bundle} = req('@remotion/bundler'); const {selectComposition, renderMedia} = req('@remotion/renderer');
const [j, out, a, b] = process.argv.slice(2).map((x, i) => (i < 2 ? resolve(cwd0, x) : x)); const data = JSON.parse(readFileSync(j));
const serveUrl = await bundle({entryPoint: ROOT + '/system/remotion/src/v3/index.ts', publicDir: ROOT + '/system/remotion/public'});
const inputProps = {data, label: true};
const c = await selectComposition({serveUrl, id: 'Animatic-' + data.video.slice(0, 3), inputProps});
await renderMedia({composition: {...c, durationInFrames: Math.ceil(data.duration * 30)}, serveUrl, inputProps, codec: 'h264', crf: 22, scale: 0.5, concurrency: 4, outputLocation: out, ...(b ? {frameRange: [Math.round(+a * 30), Math.min(Math.ceil(data.duration * 30), Math.round(+b * 30)) - 1]} : {})});
