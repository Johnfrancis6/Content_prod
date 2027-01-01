// Animation test 2, silent: the detective: magnifying glass, notebook, glint. node test_detective.mjs OUTDIR [all | stills:STEP]
import {createRequire} from 'module'; import {mkdirSync} from 'fs';
import {mascot, pose, blend, FACE, GESTE, REST, K, clamp, mix, ease, limb, hand, coin, slice, pen} from './rig.mjs';
const {chromium} = createRequire('/')('playwright'), [, , out, mode = 'all'] = process.argv, FPS = 30, N = 372, S = .85, G = 965, XE = -250; mkdirSync(out, {recursive: true});
const back = (t) => (t = clamp(t), 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2), wob = (t, t0, a, f = 3, d = 3) => t < t0 ? 0 : a * Math.exp(-d * (t - t0)) * Math.sin(2 * Math.PI * f * (t - t0));
const P = (d, w, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const k = (f = {}, g = {}) => pose({...f, ...g}), WR = GESTE.note, MT = {...GESTE.observe, r: {...GESTE.observe.r, at: [562, 478]}}, PEN = {r: {h: 'pen'}};
// the story: he walks in, a coin rolls by, an arm takes its share, he sees it, glint, he notes it
const KEYS = [
  [2.2, .3, k({tilt: 3, smile: 1.15})],
  [2.95, .3, k({turn: .7, look: [11, 7], tilt: 3, browR: [-5, 2]})],
  [4.1, .35, k({turn: .7, look: [11, 7], tilt: 5, smile: 1.1}, MT)],
  [4.95, .25, k({turn: .7, look: [11, -3], tilt: 1, smile: .3, mw: 28}, MT)],
  [5.5, .16, k({...FACE.surpris, turn: .7, look: [11, 6], by: -12, shrug: 12}, {l: {at: [252, 640], a: -22}, r: {at: [664, 600], a: 50, bend: 1}})],
  [5.95, .4, k({...FACE.surpris, turn: .75, look: [11, -10], tilt: 5}, {l: {at: [252, 640], a: -22}, r: {at: [664, 600], a: 50, bend: 1}})],
  [6.55, .3, k({...FACE.mefiant, turn: .6, look: [11, -3]})],
  [7.3, .3, k({...FACE.mefiant, turn: .2, look: [2, 0], lid: .26, tilt: -3, smile: .8, mx: 4, mw: 32}, PEN)],
  [8.0, .14, k({...FACE.mefiant, turn: 0, look: [0, 6], lid: .15, by: 9, tilt: -2}, PEN)],
  [8.14, .32, k({...FACE.note, turn: -.2}, WR), back],
  [10.9, .25, k({...FACE.note, turn: -.2, look: [6, 2], lid: .2, browR: [-9, 2]}, WR)],
  [11.25, .3, k({turn: .1, tilt: 4, smile: 1.2, lid: .14, browR: [-9, 3], browL: [3, 3]}, WR)],
];
const BL = [1.1, 2.6, 4.45, 6.5, 8.05, 10.85, 11.75], GL = [7.05, .8], CUT = [6.75, 8.1, 9.15, 10.75], WRITE = (t) => t > 8.45 && t < 11.0;
const at = (t) => {
  let p = k(); for (const [t0, d, q, f = ease] of KEYS) if (t > t0) { const u = (t - t0) / d; p = u >= 1 ? q : f === back ? {...blend(p, q, ease(u)), r: blend(p.r, q.r, f(u)), l: blend(p.l, q.l, f(u))} : blend(p, q, f(u)); if (u < 1 && u > 0 && f === back) { p.l.at = [0, 1].map((i) => p.l.at[i]); } }
  p = {...p, l: {...p.l}, r: {...p.r}};
  const W = 2.3, D = 940, L = 150, u = clamp(t / W), dist = D * (1 - (1 - u) ** 1.5), w = ease((W + .05 - t) / .35); p.x = dist - D + XE;
  if (t < W + .1) {
    const leg = (i) => { const f = (dist / (2 * L) + i * .5) % 1, sw = f >= .5, v = (f - .5) * 2; return {x: 442 + (sw ? mix(-L / 2, L / 2, v) : L / 2 - 2 * L * f), y: 1018 - (sw ? 42 * Math.sin(Math.PI * v) * clamp((W - t) / .25) : 0), k: -.3 - (sw ? .5 * Math.sin(Math.PI * v) : 0), a: sw ? 22 * Math.sin(Math.PI * v) * w : 0}; };
    const a = leg(1), b = leg(0), c = Math.cos(2 * Math.PI * dist / L), s = Math.sin(Math.PI * dist / L);
    Object.assign(p, {fl: [a.x, a.y], fr: [b.x, b.y], kl: mix(.06, a.k, w), kr: mix(-.06, b.k, w), al: a.a, ar: b.a, dl: mix(-1, 1, ease((W + .1 - t) / .3)), dr: 1, turn: p.turn + .75 * w, by: p.by + 7 * c * w, lean: 3 * w, look: [6 * w, 0]});
    p.r.at = [mix(p.r.at[0], 590 + 42 * s, w), mix(p.r.at[1], 730 - 10 * Math.abs(s), w)]; p.r.a = mix(p.r.a, 178 - 14 * s, w); p.l.at = [p.l.at[0], p.l.at[1] + 5 * c * w]; p.strand = -14 * w + 5 * c * w;
  }
  p.by += 1.6 * Math.sin(t * 3.4) * (1 - w * (t < 2.4)); p.tilt += .8 * Math.sin(t * 2.1);
  if (WRITE(t)) { p.r.at = [p.r.at[0] + 9 * Math.sin(t * 23) + 7 * Math.sin(t * 3.1), p.r.at[1] + 4 * Math.sin(t * 31)]; p.look = [p.look[0] + 4 * Math.sin(t * 3.1), p.look[1]]; }
  p.strand += wob(t, 2.3, 20) + wob(t, 5.5, -24, 4) + wob(t, 6.0, 14) + wob(t, 7.35, 12) + wob(t, 8.2, -18) + wob(t, 11.3, 12);
  for (const b of BL) p.blink = Math.max(p.blink, clamp(1.25 - Math.abs(t - b) / .085));
  const g = (t - GL[0]) / GL[1]; p.glint = g > 0 && g < 1 ? {side: 'b', u: g} : null;
  return p;
};
// world: the coin on the pavement and the arm that takes its share
const CX = 1290, R = 50, CY = G - R + 4, GAP = .95, GRAB = 5.1, CUTC = 5.4, AW = S;
const event = (t) => {
  if (t < 2.7) return ''; const u = clamp((t - 2.7) / 1.35), x = mix(2010, CX, 1 - (1 - u) ** 2), sh = t > GRAB && t < CUTC ? 3 * Math.sin(t * 95) : 0, c = `<ellipse cx="${x}" cy="${G + 2}" rx="46" ry="8" fill="#1a1233" opacity=".18"/>` + coin(x + sh, CY, {r: R, rot: (x - CX) / R * 57.3, gap: t > CUTC ? GAP : 0});
  if (t < 4.45 || t > 6.75) return c;
  const q = [CX + 40, CY - 26], a = t < GRAB ? 1 - ease((t - 4.45) / .62) : t < CUTC ? 0 : ease((t - CUTC - .1) / 1.1), hx = mix(q[0], 2150, a), hy = mix(q[1], 430, clamp(a * 1.6)) - 70 * Math.sin(Math.PI * clamp(a * 1.5)), g = t > GRAB;
  return c + `<g transform="translate(${hx} ${hy}) scale(${AW})">` + (t > CUTC ? slice(-50, 36, GAP) : '') + limb([1100, mix(-560, -120, a), 560, mix(-500, -110, a), mix(150, 120, a), mix(-240, -40, a), 14, -12], 30, 16, .3, 60) + hand(g ? 'hold' : 'open', [14, -12], 232, 0) + '</g>';
};
const tree = (x, s) => `<g transform="translate(${x} ${G - 40}) scale(${s})">${P('M-34 0 L-44 -74 H44 L34 0Z', 6, '#c96f4a')}<circle cx="0" cy="-150" r="82" fill="#5f9e6e" stroke="${K}" stroke-width="6"/>${P('M-40 -170 q18 -34 50 -34', 6, 'none', '#8cc493')}</g>`;
const SET = `<rect x="-400" y="-300" width="2720" height="1700" fill="#cfe4dc"/>` + [[-60, 90], [250, 620], [1560, 200], [1770, 560], [1500, 760], [90, 400]].map(([x, y]) => P(`M${x} ${y} h54 M${x + 20} ${y + 22} h60`, 5, 'none', '#a9c9be')).join('')
  + P('M420 210 H1500 V800 H420Z', 8, '#3f5a66') + P('M446 236 H1234 V774 H446Z M1266 236 H1474 V774 H1266Z', 6, '#a8d3de') + P('M500 700 L760 300 M560 720 L820 320 M1290 480 L1390 320', 14, 'none', '#c6e5ec')
  + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => P(`M${390 + i * 114} 130 H${504 + i * 114} L${504 + i * 114} 232 Q${447 + i * 114} 282 ${390 + i * 114} 232Z`, 6, i % 2 ? '#fbf6ea' : '#dd6b55')).join('') + P('M376 104 H1544 V134 H376Z', 7, '#3f5a66')
  + P('M1630 300 H1850 V925 H1630Z', 8, '#8a5a3c') + P('M1660 335 H1820 V600 H1660Z', 6, '#a8d3de') + `<circle cx="1655" cy="660" r="10" fill="#fdb528" stroke="${K}" stroke-width="5"/>` + P('M-400 925 H2320', 8) + `<rect x="-400" y="929" width="2720" height="600" fill="#e6dcc6"/>` + P('M-400 1046 H2320', 6, 'none', '#bfb398') + P('M140 929 L60 1046 M620 929 L580 1046 M1120 929 L1140 1046 M1620 929 L1700 1046', 5, 'none', '#bfb398') + tree(250, 1) + tree(1935, .9);

// insert: his page. Strokes drawn one after the other, no word and no figure
const arc = (cx, cy, r, a, b, n = 40) => [...Array(n + 1).keys()].map((i) => { const q = a + (b - a) * i / n, j = 1 + .012 * Math.sin(q * 3); return [cx + r * j * Math.cos(q), cy + r * j * Math.sin(q)]; });
const STK = [[[...arc(690, 560, 190, .02, 2 * Math.PI - .95), [690, 560], [884, 562]], .6], [[[800, 440], [905, 375], [1000, 352]], .13], [[[950, 318], [1004, 351], [962, 396]], .1], [[...arc(1180, 360, 62, -2.9, 1.1, 24), [1190, 450], [1186, 492]], .22], [[[1186, 548], [1189, 551]], .06]];
const page = (t) => {
  let s = (t - CUT[2] - .12) / 1.25 * 1.11, o = '', tip = [884, 562];
  for (const [pts, d] of STK) { if (s <= 0) break; const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = len.reduce((a, b) => a + b, 0); let l = tot * clamp(s / d), q = [pts[0]]; for (let i = 0; i < len.length && l > 0; i++) { const f = Math.min(1, l / len[i]); q.push([mix(pts[i][0], pts[i + 1][0], f), mix(pts[i][1], pts[i + 1][1], f)]); l -= len[i]; } tip = q[q.length - 1]; o += P('M' + q.map((v) => v.map((z) => z.toFixed(1)).join(' ')).join('L'), 13, 'none', '#c8372b'); s -= d; }
  const z = 1 + .04 * ease((t - CUT[2]) / 1.6);
  return `<rect width="1920" height="1080" fill="#d2a566"/><g transform="translate(960 540) scale(${z}) rotate(-2) translate(-960 -540)">${P('M330 60 H1620 V1300 H330Z', 12, '#fdb528')}${P('M370 90 H1580 V1300 H370Z', 9, '#fffdf4')}` + [250, 350, 450, 550, 650, 750, 850, 950, 1050].map((y) => P(`M400 ${y} H1550`, 3.5, 'none', '#bcdbe8')).join('') + [450, 590, 730, 870, 1010, 1150, 1290, 1430].map((x) => `<circle cx="${x}" cy="140" r="15" fill="#d2a566" stroke="${K}" stroke-width="6"/>` + P(`M${x} 140 V28`, 13)).join('') + o
    + `<g transform="translate(${tip[0]} ${tip[1]}) rotate(-28) scale(3.4)"><g transform="translate(-15 66)">${limb([0, 0, 30, 90, 90, 190, 150, 330], 15, 27, 0)}${hand('pen', [0, 0], 0, 1)}</g></g></g>`;
};
const cam = (t) => t < CUT[0] ? [960, 540, 1 + .05 * ease(t / 6.7)] : t < CUT[1] ? [765, 318, 2.1 + .2 * ease((t - CUT[0]) / 1.35)] : t < CUT[2] ? [750, 440, 1.5 + .05 * ease((t - CUT[1]) / 1)] : [750, 400, 1.65 + .07 * ease((t - CUT[3]) / 1.6)];
const svg = (vb, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="${vb}">${h}</svg>`;
const frame = (t) => { if (t >= CUT[2] && t < CUT[3]) return svg('0 0 1920 1080', page(t)); const [cx, cy, z] = cam(t), p = at(t), X = 960 - 442 * S; return svg(`${cx - 960 / z} ${cy - 540 / z} ${1920 / z} ${1080 / z}`, `${SET}<ellipse cx="${960 + p.x * S}" cy="${G - 2}" rx="118" ry="13" fill="#1a1233" opacity=".18"/><g transform="translate(${X} ${G - 1048 * S}) scale(${S})">${mascot(p)}</g>${event(t)}`); };
const all = [...Array(N).keys()], jobs = mode === 'all' ? all : all.filter((n) => n % Math.round(+mode.split(':')[1] * FPS) === 0), b = await chromium.launch();
await Promise.all([1, 2, 3, 4].map(async () => { const q = await b.newPage({viewport: {width: 1920, height: 1080}}); await q.setContent('<body style="margin:0;overflow:hidden">'); while (jobs.length) { const n = jobs.shift(); await q.evaluate((h) => { document.body.innerHTML = h; }, frame(n / FPS)); await q.screenshot({path: `${out}/f${String(n).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 95}); } }));
await b.close();
