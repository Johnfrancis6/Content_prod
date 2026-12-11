// Contact sheet of story reel v2 (session 06e): one bundle, stills every N seconds over a range, at a scale,
// then a grid with time and shot id under each frame (Python PIL). Check by eye before every presentation (D-61).
//   node src/anim/contact_sheet.mjs --from 0 --to 137.3 --every 2 --scale 0.25 --out out/sheet_S01-S03.png
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {spawnSync} from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {videoAliases} from '../../video_alias.mjs';

const arg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  return i > 0 ? process.argv[i + 1] : d;
};
const from = parseFloat(arg('from', '0'));
const to = parseFloat(arg('to', '10'));
const every = parseFloat(arg('every', '2'));
const scale = parseFloat(arg('scale', '0.25'));
const out = arg('out', 'out/sheet.png');
const times = arg('times', '') ? arg('times', '').split(',').map(Number) : null;
const VIDEO = process.env.WD_VIDEO ?? '001-nvidia'; // block C 002: WD_VIDEO=002-anthropic --comp StoryReel002
const comp = arg('comp', VIDEO === '001-nvidia' ? 'StoryReelV2' : 'StoryReel002');
const browserExecutable = arg('browser', process.env.WD_BROWSER ?? null);
const shots = JSON.parse(fs.readFileSync(`../../videos/${VIDEO}/05_production/shots.json`, 'utf8')).shots;

const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), webpackOverride: (c) => ({...c, resolve: {...c.resolve, alias: {...(c.resolve && c.resolve.alias), ...videoAliases()}}})});
const composition = await selectComposition({serveUrl, id: comp, browserExecutable});
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-'));
const list = times ?? Array.from({length: Math.floor((to - from) / every) + 1}, (_, i) => from + i * every + every / 2).filter((t) => t < to);
const items = [];
for (const t of list) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * 30));
  const file = path.join(dir, `${String(frame).padStart(6, '0')}.png`);
  await renderStill({composition, serveUrl, output: file, frame, scale, browserExecutable});
  const sh = shots.find((s) => t >= s.start && t < s.end);
  items.push({file, label: `${t.toFixed(1)} s ${sh ? sh.id + ' ' + (sh.frame?.size ?? sh.size) : ''}`});
}
fs.mkdirSync(path.dirname(out), {recursive: true});
const py = `
import json, sys
from PIL import Image, ImageDraw
items = json.loads(sys.argv[1]); out = sys.argv[2]
ims = [Image.open(i['file']).convert('RGB') for i in items]
w, h = ims[0].size; cols = 6 if w <= 500 else 4; rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * w, rows * (h + 22)), 'white'); d = ImageDraw.Draw(sheet)
for k, (im, it) in enumerate(zip(ims, items)):
    x, y = (k % cols) * w, (k // cols) * (h + 22)
    sheet.paste(im, (x, y)); d.text((x + 4, y + h + 4), it['label'], fill='black')
sheet.save(out); print(out, sheet.size, len(ims), 'frames')
`;
const r = spawnSync('python3', ['-c', py, JSON.stringify(items), out], {stdio: 'inherit'});
process.exit(r.status ?? 1);
