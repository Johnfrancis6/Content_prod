// Trial, silent: the cunning spirit takes a share, the fair spirit has it given back. node test_spirits.mjs OUTDIR [all | stills:STEP]
import {createRequire} from 'module'; import {mkdirSync} from 'fs';
import {mascot, spirit, pose, blend, FACE, MALIN, JUSTE, ruse, ferme, K, clamp, mix, ease, spark} from './rig.mjs';
const {chromium} = createRequire('/')('playwright'), [, , out, mode = 'all'] = process.argv, FPS = 30, N = 360, S = .85, G = 965; mkdirSync(out, {recursive: true});
const back = (t) => (t = clamp(t), 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2), wob = (t, t0, a, f = 3, d = 3) => t < t0 ? 0 : a * Math.exp(-d * (t - t0)) * Math.sin(2 * Math.PI * f * (t - t0));
const P = (d, w, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const mk = (Q, o = {}) => pose({...Q, ...o, l: {...Q.l, ...o.l}, r: {...Q.r, ...o.r}}), run = (KEYS, t) => { let p = KEYS[0][2]; for (const [t0, d, q] of KEYS) if (t >= t0) p = blend(p, q, ease((t - t0) / d)); return {...p, l: {...p.l}, r: {...p.r}}; };
const talk = (t, a, b) => t > a && t < b ? .12 + .42 * Math.abs(Math.sin((t - a) * 11) * Math.sin((t - a) * 4.3 + .6)) : 0;
// times: cunning spirit in, grab, laugh; fair spirit in, freeze, give back
const IN1 = 1.0, TAKE = 3.05, IN2 = 4.55, GIVE = 7.45, CUT = [8.15, 10.2], GL = [8.75, .8], GAP = .95;
const C = {book: 0, l: {at: [220, 372], a: 0, h: 'hold', bend: -.75}, r: {at: [590, 742], a: 176, h: 'relax', bend: -.7}}, d = (f = {}, r = {}) => pose({...f, ...C, r: {...C.r, ...r}}), HIP = {at: [664, 610], a: 55, h: 'open', bend: 1};
const DET = [
  [0, .01, d({turn: -.5, look: [-10, -3], smile: 1.15})],
  [1.2, .25, d({...FACE.surpris, turn: -.7, look: [-12, 1], mw: 13})],
  [1.8, .4, d({...FACE.pense, turn: -.7, look: [-12, 1], tilt: -4})],
  [3.2, .16, d({...FACE.surpris, turn: -.7, look: [-12, 0], by: -10, shrug: 10}, HIP)],
  [4.75, .3, d({...FACE.surpris, turn: .7, look: [12, 0], mw: 13, tilt: 3})],
  [5.4, .35, d({turn: .6, look: [11, 0], smile: .7, tilt: 3, browR: [-8, 3]})],
  [6.35, .35, d({...FACE.mefiant, turn: -.7, look: [-12, 0], mx: -6, tilt: -3})],
  [7.55, .3, d({turn: -.5, look: [-9, -3], smile: 1.2})],
  [8.3, .35, d({turn: 0, lid: .24, browL: [4, 5], browR: [-9, 2], smile: .8, tilt: 2})],
  [9.5, .3, d({turn: 0, lid: .1, smile: 1.3, tilt: 4, browR: [-9, 3]})],
  [10.9, .3, d({...FACE.rire, tilt: 2}, HIP)],
];
const M0 = [505, 330], Mgrab = [604, 296];
const MAL = [
  [0, .01, mk(MALIN, {...ruse, turn: .6, look: [10, 2], x: M0[0], y: M0[1]})],
  [2.6, .3, mk(MALIN, {...ruse, turn: .7, look: [11, -2], x: M0[0] - 42, y: M0[1] + 14, lean: -8, r: {at: [600, 640], a: 30}})],
  [2.9, .18, mk(MALIN, {...ruse, turn: .8, look: [12, -2], x: Mgrab[0], y: Mgrab[1], lean: 9, r: {at: [712, 452], a: 62, h: 'open', bend: .5}})],
  [3.12, .3, mk(MALIN, {...ruse, turn: .2, x: M0[0] - 60, y: M0[1] - 20, lean: -5, r: {at: [640, 500], a: 24, h: 'part'}})],
  [3.45, .3, mk(MALIN, {...FACE.rire, x: M0[0] - 70, y: M0[1] - 10, r: {at: [640, 490], a: 18, h: 'part'}})],
  [4.3, .3, mk(MALIN, {...ruse, turn: -.6, look: [-8, 0], x: M0[0] - 130, y: M0[1] - 30, lean: -9, r: {at: [622, 520], a: 10, h: 'part'}})],
  [4.95, .18, mk(MALIN, {...FACE.surpris, turn: .7, look: [11, 0], x: M0[0] - 120, y: M0[1] - 40, shrug: 16, r: {at: [622, 520], a: 10, h: 'part'}})],
  [6.1, .4, mk(MALIN, {...FACE.triste, fang: 0, turn: .5, look: [7, 9], x: M0[0] - 90, y: M0[1] + 10, r: {at: [622, 540], a: 10, h: 'part'}, l: {at: [330, 700], a: -170, h: 'relax', bend: .5}})],
  [6.95, .5, mk(MALIN, {...FACE.triste, fang: 0, turn: .7, look: [11, 2], x: Mgrab[0], y: Mgrab[1], lean: 8, r: {at: [712, 452], a: 62, h: 'part', bend: .5}, l: {at: [330, 700], a: -170, h: 'relax', bend: .5}})],
  [7.6, .4, mk(MALIN, {smile: -.3, lid: .2, turn: .3, look: [6, 2], x: M0[0] + 10, y: M0[1] + 10, l: {at: [330, 700], a: -170, h: 'relax', bend: .5}, r: {at: [556, 700], a: 170, h: 'relax', bend: -.5}})],
  [8.2, .01, mk(MALIN, {smile: -.3, lid: .2, turn: .6, look: [9, -2], x: 620, y: 330})],
  [10.2, .01, mk(MALIN, {smile: .2, lid: .2, turn: .4, look: [6, 0], x: M0[0] + 10, y: M0[1]})],
  [10.75, .3, mk(MALIN, {...ruse, turn: 0, look: [0, 0], x: M0[0] + 10, y: M0[1], r: {at: [640, 520], a: 20, h: 'two'}})],
];
const J0 = [1345, 345];
const JUS = [
  [0, .01, mk(JUSTE, {...ferme, turn: -.5, look: [-9, 0], x: J0[0], y: J0[1], bal: 0})],
  [5.1, .3, mk(JUSTE, {...ferme, turn: -.6, look: [-11, 0], smile: -.2, x: J0[0] - 24, y: J0[1], lean: -6, bal: -18, l: {at: [214, 520], a: -66, h: 'point', bend: -.4}})],
  [7.5, .5, mk(JUSTE, {turn: -.4, look: [-8, 0], smile: 1.15, x: J0[0], y: J0[1], bal: 0})],
  [8.2, .01, mk(JUSTE, {turn: -.6, look: [-9, 0], smile: 1.1, x: 1300, y: 330, bal: 0})],
  [10.2, .01, mk(JUSTE, {turn: -.3, look: [-5, 0], smile: 1.1, x: J0[0], y: J0[1], bal: 0})],
  [10.8, .3, mk(JUSTE, {turn: 0, smile: 1.25, tilt: -4, x: J0[0], y: J0[1], bal: 0, l: {at: [262, 540], a: -24, h: 'open'}})],
];
const blink = (p, t, L) => { for (const b of L) p.blink = Math.max(p.blink, clamp(1.25 - Math.abs(t - b) / .085)); return p; };
const det = (t) => { const p = run(DET, t); blink(p, t, [.6, 2.4, 4.7, 6.3, 8.28, 10.6]); p.by += 1.6 * Math.sin(t * 3.4); p.tilt += .8 * Math.sin(t * 2.1); p.strand += wob(t, 1.1, -14) + wob(t, 3.2, -24, 4) + wob(t, 4.7, 16) + wob(t, 9.5, 12); const sh = t > TAKE - .05 && t < TAKE + .1 ? 4 * Math.sin(t * 95) : 0; p.coin = {at: [214 + sh, 281 + wob(t, GIVE, 5, 5, 5)], gap: t > TAKE + .08 && t < GIVE ? GAP : 0}; const g = (t - GL[0]) / GL[1]; p.glint = g > 0 && g < 1 ? {side: 'b', u: g} : null; return p; };
const mal = (t) => { const p = run(MAL, t); blink(p, t, [1.9, 5.8, 7.2, 9.1]); if (t > 11.35 && t < 11.75) p.blink = 0; const o = talk(t, 1.45, 2.55); if (o > .1) { p.open = o; p.mw = 32; } p.y += 9 * Math.sin(t * 3.1); p.x += 5 * Math.sin(t * 1.7); p.wav = t * 4.2; p.strand += wob(t, 3.2, 20) + wob(t, 4.95, -24, 4); if (t >= GIVE && p.r.h === 'part') p.r.h = 'open'; return p; };
const jus = (t) => { const p = run(JUS, t); blink(p, t, [5.05, 6.6, 9.3, 10.5]); const o = talk(t, 5.3, 6.3); if (o > .1) { p.open = o; p.mw = 28; } p.y += 8 * Math.sin(t * 2.6 + 1); p.wav = t * 3.4; p.bal += 2.5 * Math.sin(t * 5) + wob(t, 7.7, 9, 1.6, 2.2); return p; };
const tree = (x, s) => `<g transform="translate(${x} ${G - 40}) scale(${s})">${P('M-34 0 L-44 -74 H44 L34 0Z', 6, '#c96f4a')}<circle cx="0" cy="-150" r="82" fill="#5f9e6e" stroke="${K}" stroke-width="6"/>${P('M-40 -170 q18 -34 50 -34', 6, 'none', '#8cc493')}</g>`;
const SET = `<rect x="-400" y="-300" width="2720" height="1700" fill="#cfe4dc"/>` + [[-60, 90], [250, 620], [1560, 200], [1770, 560], [1500, 760], [90, 400]].map(([x, y]) => P(`M${x} ${y} h54 M${x + 20} ${y + 22} h60`, 5, 'none', '#a9c9be')).join('')
  + P('M420 210 H1500 V800 H420Z', 8, '#3f5a66') + P('M446 236 H1234 V774 H446Z M1266 236 H1474 V774 H1266Z', 6, '#a8d3de') + P('M500 700 L760 300 M560 720 L820 320 M1290 480 L1390 320', 14, 'none', '#c6e5ec')
  + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => P(`M${390 + i * 114} 130 H${504 + i * 114} L${504 + i * 114} 232 Q${447 + i * 114} 282 ${390 + i * 114} 232Z`, 6, i % 2 ? '#fbf6ea' : '#dd6b55')).join('') + P('M376 104 H1544 V134 H376Z', 7, '#3f5a66')
  + P('M1630 300 H1850 V925 H1630Z', 8, '#8a5a3c') + P('M1660 335 H1820 V600 H1660Z', 6, '#a8d3de') + `<circle cx="1655" cy="660" r="10" fill="#fdb528" stroke="${K}" stroke-width="5"/>` + P('M-400 925 H2320', 8) + `<rect x="-400" y="929" width="2720" height="600" fill="#e6dcc6"/>` + P('M-400 1046 H2320', 6, 'none', '#bfb398') + P('M140 929 L60 1046 M620 929 L580 1046 M1120 929 L1140 1046 M1620 929 L1700 1046', 5, 'none', '#bfb398') + tree(250, 1) + tree(1935, .9);



const rnd = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }, dot = (x, y, s, rot, f) => s < .02 ? '' : `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 -33Q6 -6 33 0Q6 6 0 33Q-6 6 -33 0Q-6 -6 0 -33Z" fill="${f}"/>`;
const puff = (x, y, t, t0, col, seed) => { const u = (t - t0 + .12) / .7; if (u <= 0 || u >= 1) return ''; return [...Array(11).keys()].map((i) => { const a = i / 11 * 6.283 + rnd(i + seed), r = 120 * (1 - (1 - u) ** 3) * (.7 + .5 * rnd(i * 3 + seed)), q = 46 * (1 - u) * (.7 + .6 * rnd(i * 5 + seed)) * clamp(u * 9); return `<circle cx="${x + r * Math.cos(a)}" cy="${y + r * Math.sin(a) * .9}" r="${q}" fill="${i % 3 ? col : '#fff'}" stroke="${K}" stroke-width="5"/>`; }).join(''); };
const pop = (x, y, t, t0, n, R, col, seed) => { const u = (t - t0) / .75; if (u <= 0 || u >= 1) return ''; return [...Array(n).keys()].map((i) => { const a = i / n * 6.283 + rnd(i + seed), r = R * (.6 + .4 * rnd(i * 3 + seed)) * (1 - (1 - u) ** 3); return (i % 3 ? dot : spark)(x + r * Math.cos(a), y + r * Math.sin(a) + 40 * u * u, (1 - u) * (.5 + .5 * rnd(i * 7 + seed)), 120 * u + i * 30, col[i % col.length]); }).join(''); };
const SC = .52, sp = (p, t, t0) => { const u = (t - t0) / .4; if (u <= 0) return ''; const s = SC * back(u); return `<g transform="translate(${p.x} ${p.y}) scale(${s}) translate(-442 -400)">${spirit(p)}</g>`; };
const cam = (t) => t < CUT[0] ? [945, 480, 1.24 + .05 * ease(t / 8)] : t < CUT[1] ? [960, 345, 1.72 + .1 * ease((t - CUT[0]) / 2)] : [945, 490, 1.3 - .05 * ease((t - CUT[1]) / 1.8)];
const svg = (vb, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="${vb}">${h}</svg>`, CO = [766, 313];
const frame = (t) => { const [cx, cy, z] = cam(t), X = 960 - 442 * S, m = mal(t), j = jus(t); return svg(`${cx - 960 / z} ${cy - 540 / z} ${1920 / z} ${1080 / z}`, `${SET}<ellipse cx="960" cy="${G - 2}" rx="118" ry="13" fill="#1a1233" opacity=".18"/><g transform="translate(${X} ${G - 1048 * S}) scale(${S})">${mascot(det(t))}</g>${puff(M0[0], M0[1] + 40, t, IN1, '#cdb6f2', 1)}${puff(J0[0], J0[1] + 40, t, IN2, '#ffe98a', 9)}${sp(m, t, IN1)}${sp(j, t, IN2)}${pop(CO[0] + 30, CO[1] - 10, t, TAKE + .04, 10, 110, ['#b79be0', '#c8372b', '#fff'], 20)}${pop(CO[0], CO[1], t, GIVE, 14, 150, ['#ffc21f', '#fff', '#ffd95c'], 50)}`); };
const all = [...Array(N).keys()], jobs = mode === 'all' ? all : all.filter((n) => n % Math.round(+mode.split(':')[1] * FPS) === 0), b = await chromium.launch();
await Promise.all([1, 2, 3, 4].map(async () => { const q = await b.newPage({viewport: {width: 1920, height: 1080}}); await q.setContent('<body style="margin:0;overflow:hidden">'); while (jobs.length) { const n = jobs.shift(); await q.evaluate((h) => { document.body.innerHTML = h; }, frame(n / FPS)); await q.screenshot({path: `${out}/f${String(n).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 95}); } }));
await b.close();
