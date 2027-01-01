// 014 animatic: helpers shared by every scene. World = 1920x1080 units at zoom 1, centre 960,540. Times = seconds of voice.flac.
import {readFileSync} from 'fs';
import {K, clamp, mix, ease, pose, blend, walk, mascot, coin, limb, hand as handK} from '../../characters/mascot_v5/rig.mjs';
import {person} from '../../characters/mascot_v5/extras.mjs';
export {K, clamp, mix, ease, pose, blend, walk, mascot, person, coin};
export const WD = JSON.parse(readFileSync(new URL('../../../videos/014-uber-price/04_audio/words.json', import.meta.url)));
export const P = (d, w = 7, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const R = (x, y, w, h, f, r = 0, sw = 7, s = K) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${sw ? s : 'none'}" stroke-width="${sw}"/>`;
export const C = (x, y, r, f, sw = 6, s = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${sw ? s : 'none'}" stroke-width="${sw}"/>`;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// text: f = 'I' printed (Inter) or 'K' by hand (Kalam)
export const T = (x, y, s, z, {f = 'I', c = K, a = 'middle', r = 0, o = 1} = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="${f === 'I' ? 'Int' : 'Kal'}" font-weight="700" font-size="${z}" fill="${c}" opacity="${o}"${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}>${esc(s)}</text>`;
export const G = (x, y, h, s = 1, r = 0, o = 1) => o <= .01 || s === 0 ? '' : `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"${o < 1 ? ` opacity="${o}"` : ''}>${h}</g>`;
export const on = (t, a, d = .35) => ease((t - a) / d);                     // 0 → 1 from a
export const during = (t, a, b, d = .25) => Math.min(on(t, a, d), 1 - on(t, b - d, d));
export const pop = (t, a, d = .3) => { const u = clamp((t - a) / d); return u <= 0 ? 0 : 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2; };
export const wob = (t, t0, a, f = 3, d = 3) => t < t0 ? 0 : a * Math.exp(-d * (t - t0)) * Math.sin(2 * Math.PI * f * (t - t0));
// keys [[time, value], …] eased; value = number or array
export const path = (t, L) => { let v = L[0][1]; for (let i = 1; i < L.length; i++) { const [a, x] = L[i - 1], [b, y] = L[i]; if (t >= a) { const u = ease((t - a) / (b - a || 1e-6)); v = Array.isArray(x) ? x.map((q, k) => mix(q, y[k], u)) : mix(x, y, u); } } return v; };
// mouth on the real words of a line
export const talk = (t, id) => { const w = WD[id].find((q) => t >= q[1] - .03 && t <= q[2] + .02); return w ? .14 + .42 * Math.abs(Math.sin((t - w[1]) * 13 + .7)) : 0; };
const blinks = (t, seed) => { const per = 3.1 + (seed * 7 % 13) / 9, u = ((t + seed * 1.37) % per + per) % per; return clamp(1.25 - Math.abs(u - .2) / .085); };
const NEUTRAL = {book: 0, hat: null, l: {at: [296, 740], a: 190, h: 'relax', bend: .4}, r: {at: [588, 740], a: 170, h: 'relax', bend: -.4}};
const full = (o, base) => pose({...base, ...o, l: {...base.l, ...o.l}, r: {...base.r, ...o.r}});
const runK = (KEYS, t, base) => { let p = full(KEYS[0][2], base); for (const [t0, d, o] of KEYS) if (t >= t0) p = blend(p, full(o, base), ease((t - t0) / d)); return {...p, l: {...p.l}, r: {...p.r}}; };
// feet follow x(t): d in world px, s = drawing scale
export const stroll = (p, xf, t, s) => { const v = (xf(t + .03) - xf(t - .03)) / .06; if (Math.abs(v) > 8) { const q = walk((xf(t) - xf(-1e3)) / s || 1e-3, 56); Object.assign(p, {...q, dl: v < 0 ? -1 : 1, dr: v < 0 ? -1 : 1}); p.turn = clamp(p.turn + (v < 0 ? -.45 : .45), -.8, .8); } return p; };
export const put = (x, h, s = .85, g = 965, sh = 1) => `<g transform="translate(${x - 442 * s} ${g - 1048 * s}) scale(${s})">${sh ? '<ellipse cx="442" cy="1046" rx="130" ry="14" fill="#1a1233" opacity=".18"/>' : ''}${h}</g>`;
// someone on stage. o: x (number or function), s, g, say (line ids), seed, extra(p) → more values (mid, headOver …)
export const act = (c, t, KEYS, o = {}) => { const {x = 960, s = .85, g = 965, seed = 1, say = [], sh = 1} = o, xf = typeof x === 'function' ? x : () => x, p = runK(KEYS, t, NEUTRAL); p.by += 2.2 * Math.sin(t * 3.1 + seed * 2); p.blink = Math.max(p.blink, blinks(t, seed)); for (const id of [say].flat()) { const q = talk(t, id); if (q) { p.open = Math.max(p.open, q); } } if (typeof x === 'function') stroll(p, xf, t, s); return put(xf(t), person({...p, ...c, ...(o.extra ? o.extra(p) : {})}), s, g, sh); };
export const wink = (p, t, t0) => { const u = t - t0; if (u < -.1 || u > 1) return p; p.winkB = clamp(Math.min((u + .1) / .1, (.55 - u) / .12)); if (u > 0 && u < .8) p.glint = {side: 'a', u: u / .8}; p.smile = Math.max(p.smile, 1.25); p.tilt += 5 * clamp(Math.min((u + .1) / .15, (.8 - u) / .2)); return p; };
// pose of the mascot over time; base = role
export const mpose = (base, t, KEYS, {seed = 2, say = [], winkAt, glint, x, s = .85} = {}) => { const p = runK(KEYS, t, pose({...base})); p.by += 2.2 * Math.sin(t * 3.1 + seed * 2); p.blink = Math.max(p.blink, blinks(t, seed)); for (const id of [say].flat()) { const q = talk(t, id); if (q) { p.open = Math.max(p.open, q + .1); p.mw = 30; } } if (glint !== undefined) { const u = (t - glint) / .8; if (u > 0 && u < 1) p.glint = {side: 'b', u}; p.strand += wob(t, glint, 18); } if (typeof x === 'function') stroll(p, x, t, s); return winkAt !== undefined ? wink(p, t, winkAt) : p; };
export const mactor = (base, t, KEYS, o = {}) => { const {x = 960, s = .85, g = 965, over = ''} = o, p = mpose(base, t, KEYS, o); return put(typeof x === 'function' ? x(t) : x, mascot(p) + (typeof over === 'function' ? over(p) : over), s, g); };
// ---- props
// phone: centre 0,0, screen units 200 x 380; col = colour of its owner
export const phone = (x, y, s, inner, {col = '#2c3440', r = 0, bg = '#f6fbfd', old = 0} = {}) => G(x, y, R(-116, -216, 232, 432, col, old ? 22 : 34, 9) + R(-100, old ? -170 : -194, 200, old ? 320 : 388, bg, old ? 6 : 20, 5) + (old ? C(0, 183, 17, '#4a5361', 5) : '') + `<g>${inner}</g>`, s, r);
export const UBER = (y = -140, c = K, z = 46) => T(0, y, 'UBER', z, {c});
export const pin = (x, y, s = 1, f = '#e0493b') => G(x, y, P('M0 0 Q-30 -40 -27 -62 A27 27 0 1 1 27 -62 Q30 -40 0 0Z', 6, f) + C(0, -62, 9, '#fff', 0), s);
export const miniMap = (y = 90, h = 170) => `<g>${R(-94, y - h / 2, 188, h, '#e7efe2', 8, 4)}${P(`M-94 ${y - 20} H94 M-94 ${y + 42} H94 M-40 ${y - h / 2} V${y + h / 2} M36 ${y - h / 2} V${y + h / 2}`, 7, 'none', '#fff')}${P(`M-66 ${y + 62} L-40 ${y + 42} V${y - 20} H${36} V${y - 32}`, 8, 'none', '#3b82bf')}${C(-66, y + 62, 8, '#2f9e5b', 4)}${pin(36, y - 24, .8)}</g>`;
// price screen: was = crossed-out price, or null
export const scrPrice = (now, was, {cross = 1, shown = 1, map = 1, brand = 1, nowC = K, wasO = 1, z} = {}) => (brand ? UBER(-142) : '') + (shown > 0 ? `<g opacity="${clamp(shown)}">${was ? `<g opacity="${wasO}">` + T(0, -82, was, 40, {c: '#7b858e'}) + P(`M-66 -95 L${mix(-66, 66, cross)} -95`, 6, 'none', '#e0493b') + '</g>' : ''}${T(0, -22, now, z || 50, {c: nowC})}</g>` : '') + (map ? miniMap(92) : '');
export const plate = (x, y, lines, {z = 34, bg = '#fff', c = K, w, o = 1, s = 1, r = 0, f = 'I', b = K} = {}) => { const L = [lines].flat(), ww = w || Math.max(...L.map((l) => l.length)) * z * (f === 'I' ? .6 : .52) + z * 1.3, h = L.length * z * 1.24 + z * .8; return G(x, y, R(-ww / 2, -h / 2, ww, h, bg, 12, 5, b) + L.map((l, i) => T(0, -h / 2 + z * 1.28 + i * z * 1.24, l, z, {c, f})).join(''), s, r, o); };
export const ex = (x, y, o = 1, z = 30, r = -5) => G(x, y, R(-z * 2.15, -z * .8, z * 4.3, z * 1.5, '#fff3cd', 6, 4) + T(0, z * .32, 'example', z, {f: 'K', c: '#b5332a'}), 1, r, o);
export const note = (x, y, s = 1, r = 0, o = 1) => G(x, y, R(-62, -32, 124, 64, '#9ccf9f', 6, 6) + C(0, 0, 18, '#d9f0d8', 4) + T(0, 11, '$', 30), s, r, o);
export const bolt = (x, y, s = 1, r = 0) => G(x, y, P('M14 -70 L-36 10 H-4 L-16 70 L38 -16 H6 Z', 7, '#fdb528'), s, r);
export const umbrella = (x, y, s = 1, col = '#dd6b55', shut = 0, r = 0) => G(x, y, P('M0 -4 V150 Q0 176 22 176 Q40 174 40 156', 8) + (shut ? P('M0 -30 L-20 96 Q0 108 20 96Z', 7, col) : P('M-120 0 Q-112 -112 0 -118 Q112 -112 120 0 Q100 -20 80 0 Q60 -20 40 0 Q20 -20 0 0 Q-20 -20 -40 0 Q-60 -20 -80 0 Q-100 -20 -120 0Z', 7, col) + P('M0 -118 Q-44 -70 -40 -4 M0 -118 Q44 -70 40 -4', 5) + P('M0 -118 V-134', 8)), s, r);
export const die = (x, y, s = 1, r = 0, face = 5, blind = 0) => { const D = {1: [[0, 0]], 2: [[-24, -24], [24, 24]], 3: [[-26, -26], [0, 0], [26, 26]], 4: [[-24, -24], [24, -24], [-24, 24], [24, 24]], 5: [[-26, -26], [26, -26], [0, 0], [-26, 26], [26, 26]], 6: [[-24, -28], [24, -28], [-24, 0], [24, 0], [-24, 28], [24, 28]]}[face]; return G(x, y, P('M-56 -44 L-30 -72 H78 L54 -46Z', 6, '#fff') + P('M54 -46 L78 -72 V34 L54 58Z', 6, '#d8dde2') + R(-56, -48, 110, 108, '#fbf6ea', 12, 7) + D.map(([a, b]) => C(a - 1, b + 6, 9, '#e0493b', 0)).join('') + (blind ? P('M-60 -26 H56 L80 -50 V-20 L56 8 H-60Z', 6, '#3a4150') + P('M-60 -12 L-104 -30 M-60 -6 L-100 14', 12, 'none', '#3a4150') : ''), s, r); };
export const coupon = (x, y, s = 1, txt = '-25%', col = '#f7c65a', r = 0) => G(x, y, P('M-110 -52 H110 V-16 A16 16 0 0 0 110 16 V52 H-110 V16 A16 16 0 0 0 -110 -16Z', 7, col) + P('M-58 -46 V46', 4, 'none', K).replace('/>', ' stroke-dasharray="4 12"/>') + T(26, 20, txt, 54), s, r);
export const car = (x, y, s, col, {flip = 0, lit = 0, top = '', driver = '', rot = 0, door = 0} = {}) => G(x, y, `<g transform="scale(${flip ? -1 : 1} 1)">${lit ? P('M262 -70 L640 -150 V50 Z', 0, 'rgba(255,236,160,.28)', 'none') : ''}${P('M-150 -112 Q-120 -196 -66 -200 H66 Q112 -196 158 -112Z', 8, col)}${P('M-126 -116 Q-104 -178 -62 -180 H-8 V-116Z M10 -116 V-180 H60 Q92 -176 126 -116Z', 6, lit ? '#ffe9a8' : '#a8d3de')}<g>${driver}</g>${P('M-262 -30 Q-266 -104 -214 -110 H200 Q262 -100 266 -60 V-26 H-262Z', 8, col)}${door ? P(`M-6 -108 L${-90 * door - 6} -96 V${-10} L-6 -28Z`, 7, col) : P('M0 -108 V-32 M-34 -84 H-12', 5)}${R(240, -84, 26, 22, '#fff3cd', 6, 5)}${R(-266, -84, 20, 22, '#e0493b', 5, 5)}</g>` + [-150, 158].map((q) => `<g transform="translate(${flip ? -q : q} -24) rotate(${rot})">${C(0, 0, 44, '#2c3440', 8)}${C(0, 0, 20, '#c9ced3', 5)}${P('M0 -20 V20 M-20 0 H20', 4)}</g>`).join('') + top, s);
export const TAXI = G(0, -214, R(-42, -26, 84, 32, '#fff8e2', 6, 6) + T(0, 0, 'TAXI', 24));
export const rain = (t, n = 70, o = .55) => `<g opacity="${o}">` + [...Array(n).keys()].map((i) => { const x = (i * 397) % 2500 - 300, y = ((i * 611 + t * 1500) % 1400) - 200; return `<path d="M${x} ${y} l-10 46" stroke="#7fa6c9" stroke-width="5" stroke-linecap="round"/>`; }).join('') + '</g>';
export const night = (o) => `<rect x="-1500" y="-900" width="5000" height="3000" fill="#171c45" opacity="${o}"/>`;
export const hex = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('');
// big hand coming from a side: fingertip at x,y; dir = angle of the arm
export const bigHand = (x, y, s = 1, r = 0, press = 0) => G(x, y, `<g transform="scale(4) translate(3 69)">${limb([0, 0, 4, 60, 10, 140, 16, 330], 15, 27, .1)}${handK('point', [0, 0], 0, 0)}</g>`, s * (1 - .04 * press), r);
// two hands holding a big object by its lower corners
export const twoHands = (x, y, dx, s = 3.2) => [-1, 1].map((q) => `<g transform="translate(${x + q * dx} ${y}) scale(${-q * s} ${s}) rotate(24)">${limb([0, 0, -10, 50, -20, 110, -60, 260], 15, 27, .1)}${handK('hold', [0, 0], 0, 0)}</g>`).join('');
// pencil look: fills go white, lines stay
export const pencil = (h, u) => u <= 0 ? h : `<g style="filter:grayscale(${u}) brightness(${1 + 2.1 * u}) contrast(${1 + .2 * u})">${h}</g>`;
