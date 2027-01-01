// node render.mjs scene.mjs out_dir [--at 7,9.5] [--from s --to s] [--fps 30] [--size 1920x1080] [--workers 4]   frames as jpg; prints the time per frame
import fs from 'node:fs'; import path from 'node:path'; import {open, ROOT} from './serve.mjs';
const [file, dir, ...r] = process.argv.slice(2), o = Object.fromEntries(r.join(' ').split('--').filter(Boolean).map((x) => x.trim().split(/\s+/))), [W, H] = (o.size || '1920x1080').split('x').map(Number), fps = +(o.fps || 30), N = +(o.workers || 4);
fs.mkdirSync(dir, {recursive: true}); const rel = path.relative(ROOT, path.resolve(file));
const start = async () => { const s = await open('system/cinema/page.mjs', {W: 400, H: 300, query: JSON.stringify({scene: '/' + rel, W, H})}); return {...s, shot: async (t, f) => fs.writeFileSync(f, Buffer.from(await s.pg.evaluate((t) => window.m.jpg(t), t), 'base64'))}; };
const first = await start(), meta = await first.pg.evaluate(() => window.m.meta()); let jobs;
if (o.at) jobs = o.at.split(',').map((t) => [+t, `${dir}/t${(+t).toFixed(2).padStart(7, '0')}.jpg`]); else { const a = +(o.from ?? meta.from), b = +(o.to ?? meta.to), n0 = Math.round(a * fps), n1 = Math.round(b * fps); jobs = Array.from({length: n1 - n0}, (_, i) => [(n0 + i) / fps, `${dir}/f${String(n0 + i).padStart(6, '0')}.jpg`]); }
const t0 = Date.now(), total = jobs.length, pool = [first, ...await Promise.all(Array.from({length: Math.min(N, jobs.length) - 1}, start))];
await Promise.all(pool.map(async (w) => { for (let j; (j = jobs.shift());) await w.shot(...j); await w.close(); })); console.log(`${total} frames, ${((Date.now() - t0) / 1000).toFixed(1)} s, ${((Date.now() - t0) / total).toFixed(0)} ms per frame`);
// CAM=path writes the camera track read by wd-camera: size and place of the point looked at
if (process.env.CAM) { const s = await start(); fs.writeFileSync(process.env.CAM, JSON.stringify(await s.pg.evaluate((f) => window.m.track(f), fps))); await s.close(); }
