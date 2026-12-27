// 010 animatic (custom scenes in system/remotion/src/v010):
//   node system/v3/a010.mjs sheet OUT.jpg COLS t1,t2,… | a:b:step   contact sheet of moments
//   node system/v3/a010.mjs final OUT.mp4 [from to]                 1080p, no label, no sound (the final picture)
//   node system/v3/a010.mjs render OUT.mp4 [from to]                540p with the voice
//   node system/v3/a010.mjs data                                    05_production/animatic.json, shot_list.md, sound_events.tsv (then check_v3.py)
import {createRequire} from 'module'; import {resolve, dirname, join} from 'path'; import {tmpdir} from 'os';
import {existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync} from 'fs'; import {execFileSync} from 'child_process';
const cwd0 = process.cwd(), ROOT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''), RM = ROOT + '/system/remotion', V = ROOT + '/videos/010-sony-sensor/05_production';
process.chdir(RM); const req = createRequire(RM + '/package.json');
const ID = process.env.COMP ?? 'A010'; // COMP=S1 … S3: a Short (v010/shorts.json)
const [cmd, out0, ...a] = process.argv.slice(2), out = out0 && resolve(cwd0, out0);
// D-144: how this film fixes the two named weak points of 009
const D144 = `
## The two points of this film (D-144)
- **Framing.** Every strong moment has its close-up or insert: the eye in the lens, the fingertip gluing the chip, the dry buckets seen from above, the paper-thin edge of the door, one millimetre on a ruler, the name under the microscope, the vote of the twelve dark phones. Each scene over 40 s mixes at least four of: wide, medium, close-up, insert, from above, from below, over the shoulder, moving 3D camera. Heads stay whole in every frame unless the shot is a close-up of a hand or an eye.
- **Places.** Each place is drawn for its scene (cemetery, seismograph room, jet cabin, rooftop, bucket line, factory gate, workbench, night kitchen, stadium, treadmill hall, phone museum, microscope room, plant floor, canteen, building site...). No panelled room of 009 comes back; a place seen twice (the roof, the cemetery, the basement) comes back because the story returns there, at another hour.
`;
const PUB = RM + '/public/v3/010-sony-sensor';
if (cmd === 'data') {
  const f = join(tmpdir(), 'a010-scenes.mjs');
  req('esbuild').buildSync({entryPoints: [RM + '/src/v010/scenes.ts'], bundle: true, platform: 'node', format: 'esm', outfile: f, external: ['react', 'remotion', 'react/jsx-runtime'], loader: {'.css': 'empty', '.woff2': 'empty', '.woff': 'empty'}, jsx: 'transform', logLevel: 'error'});
  writeFileSync(RM + '/node_modules/.a010.mjs', readFileSync(f)); const {SCENES, END} = await import(RM + '/node_modules/.a010.mjs'); rmSync(RM + '/node_modules/.a010.mjs');
  const shots = [], ev = []; let n = 0;
  const B = JSON.parse(readFileSync(V + '/../04_audio/blocks.json')).blocks, blockAt = (t) => B.reduce((k, b) => (t >= b.start - 0.7 ? b : k), B[0]).id;
  const blocks = B.map((b, i) => { const s = SCENES.find((x) => x.id === 'S' + b.id.slice(1, 3)); return {id: b.id, from: b.start, to: B[i + 1]?.start ?? END, stations: (s.wide ?? [{x: -500}, {x: 0}, {x: 500}]).map((q, k) => ({id: 'w' + k, kind: 'custom', x: q.x})), cast: [], els: []}; });
  SCENES.forEach((s, i) => { const end = SCENES[i + 1]?.from ?? END; s.ev.forEach(([t, x]) => ev.push({t: +t.toFixed(2), scene: s.id, sound: x}));
    s.shots.forEach((h, k) => { const e = s.shots[k + 1]?.from ?? end, ks = h.keys; if (ks[0][0] > h.from + 0.01) console.log('late first key', s.id, h.from);
      // one row per camera leg: a leg is a cut (first) or the continuation of the same move; legs under 2 s join the previous one
      const cut = [h.from]; for (const [t] of ks.slice(1, -1)) if (t - cut[cut.length - 1] >= 2 && e - t >= 2) cut.push(t);
      const at = (t) => { let c = ks[0][1]; for (let q = 1; q < ks.length; q++) { if (t <= ks[q][0]) { const u = Math.max(0, Math.min(1, (t - ks[q - 1][0]) / (ks[q][0] - ks[q - 1][0]))), g = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2, A = ks[q - 1][1], B = ks[q][1]; return {x: A.x + (B.x - A.x) * g, y: A.y + (B.y - A.y) * g, zoom: A.zoom * (B.zoom / A.zoom) ** g}; } c = ks[q][1]; } return c; };
      cut.forEach((c, q) => { const to = cut[q + 1] ?? e; shots.push({id: String(++n).padStart(3, '0'), scene: s.id, block: blockAt(c), from: +c.toFixed(3), to: +to.toFixed(3), cam: at(c), pan: at(to), tempo: h.tempo ?? (to - c < 2 ? 'fast' : 'normal'), trans: q ? 'continue' : 'cut', note: h.note + (h.hold ? ' (HOLD)' : '')}); }); }); });
  mkdirSync(V, {recursive: true});
  writeFileSync(V + '/animatic.json', JSON.stringify({video: '010-sony-sensor', kind: 'custom scenes: system/remotion/src/v010', fps: 30, duration: END, audio: 'v3/010-sony-sensor/voice.wav', blocks, shots}, null, 1) + '\n');
  writeFileSync(V + '/sound_events.tsv', 'seconds\tscene\tsound\n' + ev.sort((x, y) => x.t - y.t).map((e) => `${e.t.toFixed(2)}\t${e.scene}\t${e.sound}`).join('\n') + '\n');
  const mm = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  writeFileSync(V + '/shot_list.md', `# 010 shot list (generated by \`system/v3/a010.mjs data\`, do not edit)\nA "continue" row is the same camera move going on (D-125), not a cut.\n${D144}` + SCENES.map((s) => `\n## ${s.id} · ${s.title}\n| # | Start | Length | Cut | Camera | Note |\n|---|---|---|---|---|---|\n` + shots.filter((h) => h.scene === s.id).map((h) => `| ${h.id} | ${mm(h.from)} | ${(h.to - h.from).toFixed(1)} s | ${h.trans} | x${h.cam.zoom.toFixed(1)} to x${h.pan.zoom.toFixed(1)} | ${h.note} |`).join('\n') + '\n').join(''));
  console.log(`${shots.length} rows, ${shots.filter((h) => h.trans === 'cut').length} cuts, ${ev.length} sound events`); process.exit(0);
}
const {bundle} = req('@remotion/bundler'), {selectComposition, renderStill, renderMedia, openBrowser} = req('@remotion/renderer');
const newest = (d) => Math.max(...readdirSync(d, {withFileTypes: true}).map((f) => (f.isDirectory() ? newest(join(d, f.name)) : statSync(join(d, f.name)).mtimeMs)));
const dir = join(tmpdir(), 'wd-a010-bundle'), pub = join(tmpdir(), 'wd-a010-public'), src = Math.max(newest('src/v010'), newest(PUB));
if (!existsSync(dir + '/index.html') || statSync(dir + '/index.html').mtimeMs < src) {
  rmSync(pub, {recursive: true, force: true}); mkdirSync(pub + '/v3', {recursive: true}); execFileSync('cp', ['-r', PUB, pub + '/v3/']); // only this video's files
  await bundle({entryPoint: RM + '/src/v010/Root.tsx', outDir: dir, publicDir: pub});
}
if (cmd === 'sheet') {
  const [cols, list, sc = '0.25'] = a, ts = list.includes(':') ? (([x, y, s]) => Array.from({length: Math.floor((y - x) / s + 1e-6) + 1}, (_, i) => x + i * s))(list.split(':').map(Number)) : list.split(',').map(Number);
  const inputProps = {id: ID, label: true, sound: false, at: ts}, b = await openBrowser('chrome'), c = await selectComposition({serveUrl: dir, id: ID, inputProps, puppeteerInstance: b}), tmp = out + '.frames'; rmSync(tmp, {recursive: true, force: true}); mkdirSync(tmp, {recursive: true});
  let n = 0; await Promise.all([0, 1, 2, 3].map(async () => { while (n < ts.length) { const i = n++; await renderStill({composition: c, serveUrl: dir, inputProps, puppeteerInstance: b, output: `${tmp}/${String(i).padStart(4, '0')}.jpeg`, imageFormat: 'jpeg', frame: i, scale: +sc}); } }));
  await b.close({silent: true}).catch(() => {}); mkdirSync(dirname(out), {recursive: true});
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${tmp}/%04d.jpeg`, '-vf', `tile=${cols}x${Math.ceil(ts.length / +cols)}:padding=6:color=white`, '-frames:v', '1', '-q:v', '3', out]); rmSync(tmp, {recursive: true});
} else {
  const fin = cmd === 'final', inputProps = {id: ID, label: !fin, sound: !fin}, c = await selectComposition({serveUrl: dir, id: ID, inputProps}), [f, t] = a.map(Number);
  await renderMedia({composition: c, serveUrl: dir, inputProps, codec: 'h264', crf: fin ? 15 : 22, scale: fin ? 1 : 0.5, concurrency: 4, outputLocation: out, ...(a.length === 2 ? {frameRange: [Math.round(f * 30), Math.min(c.durationInFrames, Math.round(t * 30)) - 1]} : {})});
}
