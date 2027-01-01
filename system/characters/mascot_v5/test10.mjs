// 10 s animation test of the mascot, silent. node test10.mjs OUTDIR [all | stills:STEP]
import {createRequire} from 'module'; import {mkdirSync} from 'fs';
import {mascot, pose, blend, FACE, GESTE, REST, K, clamp, mix, ease, limb, hand, coin, slice} from './rig.mjs';
const {chromium} = createRequire('/')('playwright'), [, , out, mode = 'all'] = process.argv, FPS = 30, N = 300, S = .85, G = 965; mkdirSync(out, {recursive: true});
const back = (t) => (t = clamp(t), 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2), wob = (t, t0, a, f = 3, d = 3) => t < t0 ? 0 : a * Math.exp(-d * (t - t0)) * Math.sin(2 * Math.PI * f * (t - t0));
const P = (d, w, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
// poses in order: [start, length, pose, easing]
const up = {at: [220, 372], a: 0, h: 'hold', bend: -.75}, side = {at: [587, 752], a: 180, h: 'relax', bend: -.6};
const k = (o, l = up, r = side) => { const {coin: _, ...q} = pose({...o, l, r}); return q; };
const KEYS = [
  [2.25, .3, k({...FACE.content, tilt: 3, smile: 1.15}, up, {at: [640, 560], a: 30, h: 'open', bend: 1})],
  [2.95, .3, k({turn: -.5, look: [-11, 0], tilt: -3})],
  [3.2, .2, k({turn: -.5, look: [-11, 5], tilt: -2, by: 14, sy: .985}, {...up, at: [214, 448]})],
  [3.42, .14, k({turn: -.5, look: [-10, -12], tilt: -7, by: -8, open: .3, mw: 26}, {...up, at: [214, 330], h: 'open'})],
  [3.7, .3, k({turn: -.5, look: [-10, -15], tilt: -9, open: .3, mw: 26, browL: [-4, -3], browR: [-9, 3]}, {...up, at: [214, 372], h: 'open'})],
  [4.3, .12, k({turn: -.5, look: [-11, 0], tilt: -3, by: 10}, {...up, at: [214, 412]})],
  [4.5, .3, k({turn: 0, smile: 1.2, tilt: 3})],
  [5.72, .25, k({turn: -.6, look: [-12, 0], tilt: -3, browR: [-7, 3], smile: .5, mw: 28})],
  [6.02, .16, k({...FACE.surpris, turn: -.6, look: [-9, 0], by: -12, shrug: 10}, up, {at: [668, 610], a: 60, h: 'open', bend: 1})],
  [6.4, .35, k({...FACE.surpris, turn: .75, look: [11, -7], tilt: 4}, up, {at: [668, 610], a: 60, h: 'open', bend: 1})],
  [7.15, .35, k({...FACE.mefiant, turn: .75, look: [12, -2]})],
  [7.95, .3, k({...FACE.mefiant, turn: 0, look: [0, 0], mx: 0, tilt: -3})],
  [8.6, .16, k({...FACE.mefiant, turn: 0, look: [0, 0], tilt: -5, lid: .15}, up, {at: [560, 650], a: 120, h: 'point', bend: -1})],
  [8.76, .28, k({turn: .35, look: [3, 0], tilt: 5, open: .35, smile: .9, mw: 30, browL: [-2, -3], browR: [-10, 4]}, up, {at: [748, 486], a: 78, h: 'point', bend: -.6}), back],
  [9.4, .3, k({turn: 0, tilt: 2, smile: 1, lid: .18, browR: [-9, 3], browL: [5, 4]}, up, {at: [744, 490], a: 78, h: 'point', bend: -.6})],
];
const BL = [1.1, 2.75, 5.1, 8.25, 9.75], GAP = .95, T1 = 3.5, T2 = 4.34;
const at = (t) => {
  let p = k({}); for (const [t0, d, q, f = ease] of KEYS) if (t > t0) { const u = f((t - t0) / d); p = u > 1 ? {...q, r: {...q.r, at: [mix(p.r.at[0], q.r.at[0], u), mix(p.r.at[1], q.r.at[1], u)]}} : blend(p, q, u); }
  // walk in: one foot always planted, the last step lands in the resting stance
  const W = 2.3, D = 940, L = 150, u = clamp(t / W), dist = D * (1 - (1 - u) ** 1.5), w = ease((W + .05 - t) / .35);
  p.x = dist - D;
  if (t < W + .1) {
    const leg = (i) => { const f = (dist / (2 * L) + i * .5) % 1, sw = f >= .5, v = (f - .5) * 2; return {x: 442 + (sw ? mix(-L / 2, L / 2, v) : L / 2 - 2 * L * f), y: 1018 - (sw ? 42 * Math.sin(Math.PI * v) * clamp((W - t) / .25) : 0), k: -.3 - (sw ? .5 * Math.sin(Math.PI * v) : 0), a: sw ? 22 * Math.sin(Math.PI * v) * w : 0}; };
    const a = leg(.5), b = leg(0), c = Math.cos(2 * Math.PI * dist / L);
    Object.assign(p, {fl: [a.x - 0, a.y], fr: [b.x, b.y], kl: mix(.06, a.k, w), kr: mix(-.06, b.k, w), al: a.a, ar: b.a, dl: mix(-1, 1, ease((W + .1 - t) / .3)), dr: 1, turn: p.turn + .75 * w, by: p.by + 7 * c * w, lean: 3 * w, look: [6 * w, 0]});
    const s = Math.sin(Math.PI * dist / L); p.r = {...p.r, at: [mix(p.r.at[0], 520 + 62 * s, w), mix(p.r.at[1], 742 - 10 * Math.abs(s), w)], a: mix(p.r.a, 180 - 16 * s, w)}; p.strand = -14 * w + 5 * c * w;
  }
  p.by += 1.6 * Math.sin(t * 3.4) * (1 - w * (t < 2.4)); p.tilt += .8 * Math.sin(t * 2.1);
  p.strand += wob(t, 2.3, 20) + wob(t, 3.5, -14) + wob(t, 4.35, 16) + wob(t, 6.05, -24, 4) + wob(t, 6.55, 18) + wob(t, 8.0, -12) + wob(t, 8.85, 14);
  for (const b of BL) p.blink = Math.max(p.blink, clamp(1.25 - Math.abs(t - b) / .085));
  const c = [p.l.at[0] - 6, p.l.at[1] - 91], f = (t - T1) / (T2 - T1), shake = t > 5.35 && t < 5.72 ? 3 * Math.sin(t * 95) : 0;
  p.coin = f > 0 && f < 1 ? {at: [208, mix(239, 321, f) - 235 * 4 * f * (1 - f)], spin: Math.cos(6 * Math.PI * f)} : {at: [c[0] + shake, c[1]], gap: t > 5.72 ? GAP : 0}; p.coin.r = 59;
  return p;
};
// the long arm that takes its share
const thief = (t) => {
  if (t < 4.75 || t > 7.1) return '';
  const q = [214 + 62, 281 - 40], a = t < 5.35 ? 1 - ease((t - 4.75) / .6) : t < 5.72 ? 0 : ease((t - 5.85) / 1.1) + .05 * ease((t - 5.72) / .13), x = mix(q[0], 1900, a), y = mix(q[1], 60, clamp(a * 2.2)) - 50 * Math.sin(Math.PI * clamp(a * 2)), g = t > 5.35;
  return (g && t > 5.72 ? slice(x - 62, y + 40, GAP) : '') + limb([2100, -20, mix(1250, 2100, a), -10, x + mix(190, 100, a), y - mix(150, 20, a), x + 14, y - 12], 30, 16, .3, 60) + hand(g ? 'hold' : 'open', [x + 14, y - 12], 232, 0);
};
const tree = (x, s) => `<g transform="translate(${x} ${G - 40}) scale(${s})">${P('M-34 0 L-44 -74 H44 L34 0Z', 6, '#c96f4a')}<circle cx="0" cy="-150" r="82" fill="#5f9e6e" stroke="${K}" stroke-width="6"/>${P('M-40 -170 q18 -34 50 -34', 6, 'none', '#8cc493')}</g>`;
const SET = `<rect x="-400" y="-300" width="2720" height="1700" fill="#cfe4dc"/>` + [[-60, 90], [250, 620], [1560, 200], [1770, 560], [1500, 760], [90, 400]].map(([x, y]) => P(`M${x} ${y} h54 M${x + 20} ${y + 22} h60`, 5, 'none', '#a9c9be')).join('')
  + P('M420 210 H1500 V800 H420Z', 8, '#3f5a66') + P('M446 236 H1234 V774 H446Z M1266 236 H1474 V774 H1266Z', 6, '#a8d3de') + P('M500 700 L760 300 M560 720 L820 320 M1290 480 L1390 320', 14, 'none', '#c6e5ec')
  + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => P(`M${390 + i * 114} 130 H${504 + i * 114} L${504 + i * 114} 232 Q${447 + i * 114} 282 ${390 + i * 114} 232Z`, 6, i % 2 ? '#fbf6ea' : '#dd6b55')).join('') + P('M376 104 H1544 V134 H376Z', 7, '#3f5a66')
  + P('M1630 300 H1850 V925 H1630Z', 8, '#8a5a3c') + P('M1660 335 H1820 V600 H1660Z', 6, '#a8d3de') + `<circle cx="1655" cy="660" r="10" fill="#fdb528" stroke="${K}" stroke-width="5"/>` + P('M-400 925 H2320', 8) + `<rect x="-400" y="929" width="2720" height="600" fill="#e6dcc6"/>` + P('M-400 1046 H2320', 6, 'none', '#bfb398') + P('M140 929 L60 1046 M620 929 L580 1046 M1120 929 L1140 1046 M1620 929 L1700 1046', 5, 'none', '#bfb398') + tree(250, 1) + tree(1935, .9);
const cam = (t) => t < 7.15 ? [960, 540, 1 + .05 * ease(t / 7)] : t < 8.5 ? [985, 385, 2.05 + .08 * ease((t - 7.15) / 1.35)] : [1055, 470, 1.5 + .05 * ease((t - 8.5) / 1.5)];
const frame = (t) => { const [cx, cy, z] = cam(t), p = at(t), X = 960 - 442 * S; return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="${cx - 960 / z} ${cy - 540 / z} ${1920 / z} ${1080 / z}">${SET}<ellipse cx="${960 + p.x * S}" cy="${G - 2}" rx="118" ry="13" fill="#1a1233" opacity=".18"/><g transform="translate(${X} ${G - 1048 * S}) scale(${S})">${mascot(p)}${thief(t)}</g></svg>`; };
const all = [...Array(N).keys()], jobs = mode === 'all' ? all : all.filter((n) => n % Math.round(+mode.split(':')[1] * FPS) === 0), b = await chromium.launch();
await Promise.all([1, 2, 3, 4].map(async () => { const q = await b.newPage({viewport: {width: 1920, height: 1080}}); await q.setContent('<body style="margin:0;overflow:hidden">'); while (jobs.length) { const n = jobs.shift(); await q.evaluate((h) => { document.body.innerHTML = h; }, frame(n / FPS)); await q.screenshot({path: `${out}/f${String(n).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 95}); } }));
await b.close();
