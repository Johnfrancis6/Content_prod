// node plan.mjs scene.mjs out.json: writes the plan read by wd-camera from PLAN of the scene (one line per shot) and the rests of its camera (SHOTS)
import fs from 'node:fs'; import path from 'node:path'; import {open, ROOT} from './serve.mjs';
const [f, out] = process.argv.slice(2), {pg, close} = await open('system/cinema/page.mjs', {W: 320, H: 180, query: JSON.stringify({scene: '/' + path.relative(ROOT, path.resolve(f)), W: 320, H: 180})});
const p = await pg.evaluate(() => window.m.plan()); await close(); fs.writeFileSync(out, JSON.stringify(p, null, 1)); console.log(p.length, 'shots,', p.reduce((a, s) => a + s.hold.length, 0), 'rests');
