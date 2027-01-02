// node check.mjs scene.mjs [--fps 6] [--gap .05] : known defects, before the long computing (D-182). Exit code 1 if it finds one.
// hand away from its arm (more than --gap metres, hand inside the picture) · white tag under .034 of the height, or cut by the edge.
// Not seen by it: a text hidden by a finger, a hand that crosses a body, a face. Those stay a check by eye.
import path from 'node:path'; import {open, ROOT} from './serve.mjs';
const [file, ...r] = process.argv.slice(2), o = Object.fromEntries(r.join(' ').split('--').filter(Boolean).map((x) => x.trim().split(/\s+/))), fps = +(o.fps || 6), GAP = +(o.gap || .05), W = 480, H = 270, N = 4;
const start = () => open('system/cinema/page.mjs', {W, H, query: JSON.stringify({scene: '/' + path.relative(ROOT, path.resolve(file)), W, H})});
const pool = await Promise.all(Array.from({length: N}, start)), m = await pool[0].pg.evaluate(() => window.m.meta()), T = []; for (let t = m.from; t < m.to; t += 1 / fps) T.push(t);
const bad = new Map(), add = (k, t, v) => { const b = bad.get(k) || {t0: t, t1: t, v, at: t}; b.t0 = Math.min(b.t0, t); b.t1 = Math.max(b.t1, t); if (v > b.v) { b.v = v; b.at = t; } bad.set(k, b); }; let n = 0; const jobs = [...T];
await Promise.all(pool.map(async (w) => { for (let t; (t = jobs.shift()) !== undefined;) { const shot = m.cuts.filter((c) => t >= c - 1e-6).length;
  for (const q of await w.pg.evaluate((t) => window.m.inspect(t), t)) { n++;
    if (q.hand) { if (q.gap > GAP && q.at[2] > .15 && q.at[0] > 0 && q.at[0] < W && q.at[1] > 0 && q.at[1] < H) add(`shot ${shot}: ${q.hand === 'l' ? 'left' : 'right'} hand${q.obj ? ' (' + q.obj + ')' : ''} away from its arm, worst picture, cm`, t, q.gap * 100); }
    else { if (q.size < .034) add(`shot ${shot}: tag "${q.text}" too small, 1/1000 of the height`, t, q.size * 1000); if (q.box[0] < 0 || q.box[1] < 0 || q.box[2] > 1 || q.box[3] > 1) add(`shot ${shot}: tag "${q.text}" cut by the edge, share`, t, Math.max(-q.box[0], -q.box[1], q.box[2] - 1, q.box[3] - 1)); } } } await w.close(); }));
for (const [k, b] of [...bad].sort((a, b) => a[1].t0 - b[1].t0)) console.log(`${b.t0.toFixed(2)}-${b.t1.toFixed(2)}  ${k} ${b.v.toFixed(b.v < 1 ? 3 : 0)} at ${b.at.toFixed(2)}`);
console.log(`${T.length} pictures, ${n} arms and tags read, ${bad.size} to correct`); process.exit(bad.size ? 1 : 0);
