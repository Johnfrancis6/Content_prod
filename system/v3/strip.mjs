// contact sheet of frames of an animatic.json, 4 at a time: node system/v3/strip.mjs <animatic.json> <out.jpg> <cols> <t1,t2,… | from:to:step> [scale 0.25]
// The bundle is kept in the system temp folder and rebuilt only when src/ changes; the data goes in as props (no rebuild for a new direction).
import {createRequire} from 'module'; import {readFileSync, mkdirSync, rmSync, statSync, readdirSync, existsSync} from 'fs'; import {resolve, join} from 'path'; import {tmpdir} from 'os'; import {execFileSync} from 'child_process';
const cwd0 = process.cwd(), ROOT = new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
process.chdir(ROOT + '/system/remotion');
const req = createRequire(ROOT + '/system/remotion/package.json');
const {bundle} = req('@remotion/bundler'); const {selectComposition, renderStill, openBrowser} = req('@remotion/renderer');
const [j, out, cols, list, sc = '0.25'] = process.argv.slice(2); const data = JSON.parse(readFileSync(resolve(cwd0, j)));
const newest = (d) => Math.max(...readdirSync(d, {withFileTypes: true}).map((f) => (f.isDirectory() ? newest(join(d, f.name)) : statSync(join(d, f.name)).mtimeMs)));
const dir = join(tmpdir(), 'wd-strip-bundle'), ok = existsSync(join(dir, 'index.html')) && statSync(join(dir, 'index.html')).mtimeMs > newest('src');
const serveUrl = ok ? dir : await bundle({entryPoint: ROOT + '/system/remotion/src/v3/index.ts', outDir: dir, publicDir: ROOT + '/system/remotion/public/chartest'});
let ts = list.includes(':') ? (([a, b, s]) => Array.from({length: Math.floor((b - a) / s + 1e-6) + 1}, (_, i) => a + i * s))(list.split(':').map(Number)) : list.split(',').map(Number);
const inputProps = {data: {...data, audio: 'x.mp3', sfx: [], clips: []}, label: true}, browser = await openBrowser('chrome');
const composition = await selectComposition({serveUrl, id: 'AnimaticStill-' + data.video.slice(0, 3), inputProps, puppeteerInstance: browser});
const comp = {...composition, fps: 30, durationInFrames: Math.ceil(data.duration * 30)}, tmp = resolve(cwd0, out) + '.frames'; rmSync(tmp, {recursive: true, force: true}); mkdirSync(tmp, {recursive: true});
let n = 0; await Promise.all([0, 1, 2, 3].map(async () => { while (n < ts.length) { const i = n++; await renderStill({composition: comp, serveUrl, inputProps, puppeteerInstance: browser, output: `${tmp}/${String(i).padStart(4, '0')}.jpeg`, imageFormat: 'jpeg', frame: Math.max(0, Math.min(comp.durationInFrames - 1, Math.round(ts[i] * 30))), scale: +sc}); } }));
await browser.close({silent: true}).catch(() => {});
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${tmp}/%04d.jpeg`, '-vf', `tile=${cols}x${Math.ceil(ts.length / +cols)}:padding=6:color=white`, '-frames:v', '1', '-q:v', '3', resolve(cwd0, out)]); rmSync(tmp, {recursive: true});
