// Trial, silent: the detective turns into a fairy and shows where the share went. node test_fairy.mjs OUTDIR [all | stills:STEP]
import {createRequire} from 'module'; import {mkdirSync} from 'fs';
import {mascot, pose, blend, FACE, FAIRY, FLY, GESTE, K, clamp, mix, ease, coin, slice, spark} from './rig.mjs';
const {chromium} = createRequire('/')('playwright'), [, , out, mode = 'all'] = process.argv, FPS = 30, N = 330, S = .85, G = 965, X0 = -250; mkdirSync(out, {recursive: true});
const wob = (t, t0, a, f = 3, d = 3) => t < t0 ? 0 : a * Math.exp(-d * (t - t0)) * Math.sin(2 * Math.PI * f * (t - t0));
const P = (d, w, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const fee = (o = {}) => ({...FAIRY, ...o, l: {...FAIRY.l, ...o.l}, r: {...FAIRY.r, ...o.r}}), k = (f = {}, g = {}) => pose({...f, ...g});
const T0 = 2.75, AIR = {at: [236, 620], a: -62, h: 'open', bend: -.6}, OB = {...GESTE.observe, r: {...GESTE.observe.r, at: [562, 478]}}, FX = 112;
// detective looks at the coin that lost a share, a spark circles him, flash, fairy, flight, spell, the trail leads to the share
const KEYS = [
  [-1, .01, k({turn: .7, look: [11, 7], tilt: 4, x: X0}, OB)],
  [1.0, .25, k({...FACE.surpris, turn: .5, look: [8, -12], x: X0}, {r: {at: [660, 600], a: 50, bend: 1}})],
  [1.6, .5, k({...FACE.surpris, turn: -.3, look: [-8, -4], x: X0}, {r: {at: [660, 600], a: 50, bend: 1}})],
  [2.35, .4, k({blink: 1, smile: .2, mw: 20, x: X0, shrug: 14, by: 14})],
  [T0, .01, k({...FACE.surpris, x: X0}, fee({l: AIR}))],
  [3.15, .3, k({look: [-4, 15], tilt: -7, smile: .6, open: .3, mw: 24, x: X0}, fee({l: AIR, r: {at: [668, 560], a: 34}}))],
  [3.75, .3, k({...FACE.rire, x: X0}, fee({l: AIR}))],
  [4.15, .2, k({look: [0, -6], smile: 1.2, x: X0, by: 20, sy: .97}, fee())],
  [4.35, .55, k({look: [6, -8], turn: .3, smile: 1.25, x: X0, y: -95}, fee({...FLY, l: AIR}))],
  [4.9, 1.1, k({look: [10, 8], turn: .7, smile: 1.1, x: FX, y: -52, lean: 7}, fee({...FLY, l: AIR, r: {at: [610, 470], a: -6, bend: 1}}))],
  [6.0, .22, k({look: [10, 10], turn: .7, smile: 1, x: FX, y: -62, lean: 3}, fee({...FLY, l: AIR, r: {at: [630, 430], a: -18, bend: 1}}))],
  [6.24, .16, k({look: [10, 14], turn: .7, smile: .8, open: .4, mw: 26, x: FX, y: -32, lean: 9}, fee({...FLY, l: AIR, r: {at: [640, 752], a: 150, bend: -.5}}))],
  [6.75, .5, k({look: [12, -6], turn: .8, smile: .9, x: FX - 30, y: -56, lean: 0}, fee({...FLY, l: AIR, r: {at: [700, 590], a: 70, bend: .7}}))],
  [8.2, .3, k({...FACE.mefiant, turn: .5, look: [8, -3], x: FX - 30, y: -50}, fee({...FLY, l: AIR}))],
  [8.85, .35, k({turn: 0, lid: .16, browR: [-9, 3], browL: [3, 3], smile: 1.25, tilt: 5, x: FX - 30, y: -50}, fee({...FLY, l: AIR, r: {at: [664, 540], a: 30}}))],
];
const BL = [.5, 1.95, 5.3, 7.5, 9.9], GL = [8.5, .8], CUT = [8.15, 9.6];
const at = (t) => {
  let p = k({x: X0}); for (const [t0, d, q] of KEYS) if (t >= t0) { const u = (t - t0) / d; p = t0 === T0 ? q : blend(p, q, ease(u)); }
  p = {...p, l: {...p.l}, r: {...p.r}}; const air = clamp(-p.y / 40);
  p.y += air * 9 * Math.sin(t * 3.6); p.by += (1 - air) * 1.6 * Math.sin(t * 3.4); p.tilt += .8 * Math.sin(t * 2.1);
  if (p.fairy) p.flap = .5 + .5 * Math.sin(2 * Math.PI * t * mix(1.3, 5, air)); if (air > .3) { p.kr += .12 * Math.sin(t * 3.6); p.ar += 5 * Math.sin(t * 3.6 + 1); }
  p.strand += wob(t, 1.05, -22, 4) + wob(t, T0, 26) + wob(t, 4.4, -18) + wob(t, 6.4, 18) + wob(t, 8.9, 12);
  for (const b of BL) p.blink = Math.max(p.blink, clamp(1.25 - Math.abs(t - b) / .085));
  const g = (t - GL[0]) / GL[1]; p.glint = g > 0 && g < 1 ? {side: 'b', u: g} : null;
  return p;
};
const tree = (x, s) => `<g transform="translate(${x} ${G - 40}) scale(${s})">${P('M-34 0 L-44 -74 H44 L34 0Z', 6, '#c96f4a')}<circle cx="0" cy="-150" r="82" fill="#5f9e6e" stroke="${K}" stroke-width="6"/>${P('M-40 -170 q18 -34 50 -34', 6, 'none', '#8cc493')}</g>`;
const SET = `<rect x="-400" y="-300" width="2720" height="1700" fill="#cfe4dc"/>` + [[-60, 90], [250, 620], [1560, 200], [1770, 560], [1500, 760], [90, 400]].map(([x, y]) => P(`M${x} ${y} h54 M${x + 20} ${y + 22} h60`, 5, 'none', '#a9c9be')).join('')
  + P('M420 210 H1500 V800 H420Z', 8, '#3f5a66') + P('M446 236 H1234 V774 H446Z M1266 236 H1474 V774 H1266Z', 6, '#a8d3de') + P('M500 700 L760 300 M560 720 L820 320 M1290 480 L1390 320', 14, 'none', '#c6e5ec')
  + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => P(`M${390 + i * 114} 130 H${504 + i * 114} L${504 + i * 114} 232 Q${447 + i * 114} 282 ${390 + i * 114} 232Z`, 6, i % 2 ? '#fbf6ea' : '#dd6b55')).join('') + P('M376 104 H1544 V134 H376Z', 7, '#3f5a66')
  + P('M1630 300 H1850 V925 H1630Z', 8, '#8a5a3c') + P('M1660 335 H1820 V600 H1660Z', 6, '#a8d3de') + `<circle cx="1655" cy="660" r="10" fill="#fdb528" stroke="${K}" stroke-width="5"/>` + P('M-400 925 H2320', 8) + `<rect x="-400" y="929" width="2720" height="600" fill="#e6dcc6"/>` + P('M-400 1046 H2320', 6, 'none', '#bfb398') + P('M140 929 L60 1046 M620 929 L580 1046 M1120 929 L1140 1046 M1620 929 L1700 1046', 5, 'none', '#bfb398') + tree(250, 1) + tree(1935, .9);


const rnd = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }, COL = ['#ffc21f', '#f2709f', '#ffffff', '#ffd95c'], dot = (x, y, s, rot, f) => s < .02 ? '' : `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 -33Q6 -6 33 0Q6 6 0 33Q-6 6 -33 0Q-6 -6 0 -33Z" fill="${f}"/>`;
// path of the magic spark: in from the top right, then three turns up around him
const MX = 960 + X0 * S, orb = (t) => { if (t < 1.35) { const u = ease((t - .7) / .65); return [mix(1990, MX + 190, u), mix(60, G - 60, u) - 190 * Math.sin(Math.PI * u), 1]; } const u = clamp((t - 1.35) / 1.25), a = u * 6 * Math.PI; return [MX + 190 * (1 - .25 * u) * Math.cos(a), G - 60 - 640 * u + 26 * Math.sin(a), Math.sin(a) < 0 ? 0 : 1]; };
const orbit = (t, front) => { if (t < .7 || t > T0) return ''; let o = ''; for (let i = 26; i >= 0; i--) { const q = t - i * .022; if (q < .7) continue; const [x, y, f] = orb(q); if (!!f !== front) continue; o += i ? dot(x + 16 * (rnd(i + Math.floor(q * 45)) - .5), y + i * .8, .75 * (1 - i / 27), i * 40 + t * 90, COL[i % 4]) : spark(x, y, 1.25, t * 200); } return o; };
const burst = (x, y, t, t0, n, R, d = .9, seed = 0) => { const u = (t - t0) / d; if (u <= 0 || u >= 1) return ''; return [...Array(n).keys()].map((i) => { const a = i / n * 6.283 + rnd(i + seed), r = R * (.55 + .45 * rnd(i * 3 + seed)) * (1 - (1 - u) ** 3); return (i % 3 ? dot : spark)(x + r * Math.cos(a), y + r * Math.sin(a) + 90 * u * u, (1 - u) * (.6 + .6 * rnd(i * 7 + seed)), 120 * u + i * 30, COL[i % 4]); }).join(''); };
const flash = (t) => { const u = (t - T0 + .2) / .55; if (u <= 0 || u >= 1) return ''; const r = 560 * (u < .36 ? ease(u / .36) : 1), o = u < .45 ? 1 : 1 - (u - .45) / .55, y = G - 400, ray = [...Array(24).keys()].map((i) => { const a = i / 24 * 6.283 + u * .5, q = i % 2 ? r * .68 : r; return `${MX + q * Math.cos(a)} ${y + q * Math.sin(a)}`; }).join('L'); return `<g opacity="${o}">${P('M' + ray + 'Z', 9, '#ffe98a')}<circle cx="${MX}" cy="${y}" r="${r * .56}" fill="#fff"/></g>`; };
// the coin without its share; the spell draws a trail to the share hidden behind the door window
const CX = 1290, R = 50, CY = G - R + 4, GAP = .95, HIT = 6.38, EX = 1744, EY = 478, trail = (u) => [mix(CX + 30, EX - 20, u), mix(CY - 30, EY + 20, u) - 250 * Math.sin(Math.PI * u) * (1 - .3 * u)];
const coinNow = (t) => { const h = wob(t, HIT, 9, 5, 5); return `<ellipse cx="${CX}" cy="${G + 2}" rx="46" ry="8" fill="#1a1233" opacity=".18"/>` + coin(CX, CY - Math.abs(h), {r: R, gap: GAP}); };
const share = (t) => { const u = ease((t - HIT - .55) / .35); if (u <= 0) return ''; const b = EY + 6 * Math.sin(t * 5); return `<clipPath id="win"><path d="M1660 335 H1820 V600 H1660Z"/></clipPath><g clip-path="url(#win)"><rect x="1660" y="335" width="160" height="265" fill="#ffe98a" opacity="${.75 * u}"/><g transform="translate(${EX - 22} ${mix(660, b + 12, u)}) scale(1.35)">${slice(0, 0, GAP)}</g></g>` + P('M1660 335 H1820 V600 H1660Z', 6) + spark(EX + 58, b - 62, .8 * u * (.8 + .2 * Math.sin(t * 9)), t * 60) + spark(EX - 66, b + 50, .55 * u * (.8 + .2 * Math.cos(t * 8)), -t * 60, '#fff'); };
const way = (t) => { const u = (t - HIT - .05) / .6; if (u <= 0) return ''; return [...Array(19).keys()].map((i) => { const q = (i + .5) / 19, on = clamp((u - q) * 6), [x, y] = trail(q); return dot(x, y, on * (.62 + .2 * Math.sin(t * 7 + i * 1.3)) * (u - q < .12 ? 1.6 : 1), i * 25 + t * 40, COL[i % 2 * 2]); }).join(''); };
const dust = (t, p) => { if (t < 4.4) return ''; let o = ''; for (let i = 0; i < 26; i++) { const age = ((t * 1.1 + i / 26) % 1), b = t - age / 1.1; if (b < 4.4) continue; const q = at(b); o += dot(960 + q.x * S + 110 * (rnd(i * 5) - .5), G + (q.y - 90) * S + 90 * age, .5 * (1 - age), i * 50, COL[i % 4]); } return o; };
const cam = (t) => t < CUT[0] ? [960, 540, 1 + .05 * ease(t / 8)] : t < CUT[1] ? [1030, 318, 2.1 + .15 * ease((t - CUT[0]) / 1.4)] : [1120, 520, 1.12 - .04 * ease((t - CUT[1]) / 1.4)];
const svg = (vb, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="${vb}">${h}</svg>`;
const frame = (t) => { const [cx, cy, z] = cam(t), p = at(t), X = 960 - 442 * S, lift = clamp(1 + p.y / 260, .5, 1), hx = CX; return svg(`${cx - 960 / z} ${cy - 540 / z} ${1920 / z} ${1080 / z}`, `${SET}${share(t)}${coinNow(t)}<ellipse cx="${960 + p.x * S}" cy="${G - 2}" rx="${118 * lift}" ry="${13 * lift}" fill="#1a1233" opacity="${.18 * lift}"/>${orbit(t, false)}${dust(t, p)}<g transform="translate(${X} ${G - 1048 * S}) scale(${S})">${mascot(p)}</g>${orbit(t, true)}${flash(t)}${burst(MX, G - 420, t, T0 - .05, 22, 620, 1.1)}${way(t)}${burst(hx, CY - 60, t, HIT, 14, 190, .7, 50)}`); };
const all = [...Array(N).keys()], jobs = mode === 'all' ? all : all.filter((n) => n % Math.round(+mode.split(':')[1] * FPS) === 0), b = await chromium.launch();
await Promise.all([1, 2, 3, 4].map(async () => { const q = await b.newPage({viewport: {width: 1920, height: 1080}}); await q.setContent('<body style="margin:0;overflow:hidden">'); while (jobs.length) { const n = jobs.shift(); await q.evaluate((h) => { document.body.innerHTML = h; }, frame(n / FPS)); await q.screenshot({path: `${out}/f${String(n).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 95}); } }));
await b.close();
