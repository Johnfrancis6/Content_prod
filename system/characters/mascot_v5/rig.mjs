// Economics Ground mascot, articulated (drawing approved by Franco 2027-01-01, D-158). mascot(pose) → SVG group, 1 unit = 1 px of mascot_D.svg, feet on y = 1048.
export const K = '#161616';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => (t = clamp(t), t * t * (3 - 2 * t));
const P = (d, w = 7, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// limb along a cubic curve: width w0 until t = hold, then eases to w1, round ends
export const limb = (b, w0, w1, hold = 0, n = 36) => {
  const L = [], R = []; let end;
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t, c = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3], d = [-3 * u * u, 3 * u * u - 6 * u * t, 6 * u * t - 3 * t * t, 3 * t * t];
    const s = (k, a) => k.reduce((z, q, j) => z + q * b[2 * j + a], 0), x = s(c, 0), y = s(c, 1), dx = s(d, 0), dy = s(d, 1), m = Math.hypot(dx, dy) || 1;
    const e = t < hold ? 0 : (t - hold) / (1 - hold), w = (w0 + (w1 - w0) * e * e * (3 - 2 * e)) / 2;
    L.push([x - dy / m * w, y + dx / m * w]); R.unshift([x + dy / m * w, y - dx / m * w]); end = [x, y];
  }
  return `<path d="M${[...L, ...R].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z" fill="${K}"/><circle cx="${b[0]}" cy="${b[1]}" r="${w0 / 2}" fill="${K}"/><circle cx="${end[0]}" cy="${end[1]}" r="${w1 / 2}" fill="${K}"/>`;
};
// soft joint: s → w with a limb of length len, bend -1..1 = side and amount of the elbow or knee
const joint = (s, w, len, bend, w0, w1, hold, el) => {
  let dx = w[0] - s[0], dy = w[1] - s[1], d = Math.hypot(dx, dy) || 1;
  if (d > len) { dx *= len / d; dy *= len / d; d = len; }
  const end = [s[0] + dx, s[1] + dy], h = Math.sqrt(Math.max(0, len * len - d * d)) / 2 * bend, e = el || [s[0] + dx / 2 - dy / d * h, s[1] + dy / 2 + dx / d * h];
  return [limb([...s, mix(s[0], e[0], .85), mix(s[1], e[1], .85), mix(end[0], e[0], .85), mix(end[1], e[1], .85), ...end], w0, w1, hold), end];
};
const finger = (x, y, mx, my, ex, ey, w = 10) => limb([x, y, mx, my, mx, my, ex, ey], w, 6.5, .2, 12);
// hands: wrist at 0,0, fingers up; right hand as seen (thumb on the left)
const HANDS = {
  relax: [[5, -6, 16, -16, 18, -30], [3, -16, 7, -32, 7, -46], [-1, -16, -3, -34, -4, -49], [-4, -12, -12, -28, -14, -42]],
  hold: [[-6, -14, -20, -22, -21, -40], [-1, -18, -4, -34, -3, -54], [4, -15, 16, -25, 16, -44]],
  open: [[-5, -8, -20, -14, -28, -24], [-5, -16, -12, -36, -18, -54], [0, -18, 0, -40, -1, -60], [5, -16, 12, -34, 17, -52]],
  point: [[-5, -8, -15, -12, -17, -24], [-2, -16, -3, -40, -3, -66, 11]],
  two: [[-4, -16, -9, -40, -14, -62, 11], [3, -16, 7, -40, 11, -62, 11]],
  three: [[-5, -16, -13, -36, -21, -56, 11], [0, -18, 0, -42, 0, -66, 11], [5, -16, 12, -36, 19, -56, 11]],
  fist: [],
};
export const hand = (k, [x, y], a, flip) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${flip ? -1 : 1} 1)"><ellipse cx="0" cy="-10" rx="${['relax', 'hold', 'open'].includes(k) ? 11 : 15}" ry="${['relax', 'hold', 'open'].includes(k) ? 13 : 15}" fill="${K}"/>${HANDS[k].map((f) => finger(...f)).join('')}</g>`;
export const coin = (x, y, {r = 59, spin = 1, rot = 0, gap = 0} = {}) => {
  const R = (q) => { if (gap < .01) return `M${-q} 0A${q} ${q} 0 1 1 ${q} 0A${q} ${q} 0 1 1 ${-q} 0Z`; const a = -gap / 2 - .5, b = gap / 2 - .5, o = (q === 59 ? 0 : 1); return o ? `M${q * Math.cos(b + .12)} ${q * Math.sin(b + .12)}A${q} ${q} 0 1 1 ${q * Math.cos(a - .12)} ${q * Math.sin(a - .12)}` : `M0 0L${q * Math.cos(b)} ${q * Math.sin(b)}A${q} ${q} 0 1 1 ${q * Math.cos(a)} ${q * Math.sin(a)}Z`; };
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${r / 59 * (Math.abs(spin) < .1 ? .1 : spin)} ${r / 59})">${P(R(59), 8, '#fdb528')}${P(R(43), 3.5, 'none', '#a86f0c')}${P('M-34 -20 Q-26 -40 -8 -46', 7, 'none', '#fff3cd')}</g>`;
};
// the slice missing from a coin with the same gap
export const slice = (x, y, gap, rot = 0) => { const a = -gap / 2 - .5, b = gap / 2 - .5, q = 59; return `<g transform="translate(${x} ${y}) rotate(${rot})">${P(`M0 0L${q * Math.cos(a)} ${q * Math.sin(a)}A${q} ${q} 0 0 1 ${q * Math.cos(b)} ${q * Math.sin(b)}Z`, 8, '#fdb528')}</g>`; };
const BODY = P('M419 452 V506 H466 V452', 7, '#fff') + P('M398 503 H487 L444 640Z', 5, '#fff')
  + P('M398 504 Q358 508 358 552 V755 Q358 766 369 766 H427 L441 750 L455 766 H515 Q526 766 526 755 V552 Q526 508 487 504 L441 640Z', 8, '#6f543f') + P('M441 642 V750', 6)
  + P('M400 503 L377 522 L387 592 L415 586 L441 640 M484 503 L507 522 L497 592 L470 586 L441 640', 5.5) + P('M433 527 L441 519 L450 527 L447 541 L458 604 L441 631 L427 604 L437 541Z', 5, '#86233a')
  + `<circle cx="453" cy="672" r="5.5" fill="${K}"/><circle cx="453" cy="711" r="5.5" fill="${K}"/>`;
// every value of a pose can be mixed with another (see blend). Hands l (image left) and r: at = wrist, a = hand angle, bend = elbow side
export const REST = {
  x: 0, y: 0, by: 0, lean: 0, sx: 1, sy: 1, shrug: 0, tilt: 0, turn: 0, hx: 0, hy: 0, strand: 0,
  look: [0, 0], eye: 1, blink: 0, lid: 0, lidA: 0, browL: [0, 0], browR: [0, 0], smile: 1, open: 0, mw: 38, mx: 0,
  l: {at: [220, 372], a: 0, bend: -.75, h: 'hold', front: 0}, r: {at: [587, 752], a: 180, bend: -.6, h: 'relax', front: 0},
  fl: [407, 1018], fr: [477, 1018], dl: -1, dr: 1, kl: .06, kr: -.06, coin: {at: [214, 281]},
};
export const blend = (a, b, t) => t <= 0 ? a : t >= 1 ? b : typeof a === 'number' ? mix(a, b, t) : Array.isArray(a) ? a.map((v, i) => mix(v, b[i], t)) : a && b && typeof a === 'object' ? Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, k in a && k in b ? blend(a[k], b[k], t) : k in b ? b[k] : a[k]])) : t < .5 ? a : b;
export const pose = (o, base = REST) => ({...base, ...o, l: {...base.l, ...o.l}, r: {...base.r, ...o.r}, coin: o.coin === null ? null : {...base.coin, ...o.coin}});
let uid = 0;
const head = (p) => {
  const id = `m${uid++}`, T = p.turn, fx = 24 * T, ex = -13 * T, [lx, ly] = p.look, far = (s) => 1 - .1 * Math.max(0, s * T);
  const cl = 385 + fx - 4 * T, cr = 499 + fx - 4 * T, rl = 45 * far(-1), rr = 45 * far(1);
  const glass = (c, rx, k) => `<g><clipPath id="${id}${k}"><ellipse cx="${c}" cy="347" rx="${rx}" ry="45"/></clipPath><ellipse cx="${c}" cy="347" rx="${rx}" ry="45" fill="#fff"/><g clip-path="url(#${id}${k})">`
    + (p.blink > .85 ? P(`M${c - 17 + lx} ${352 + ly} q17 ${p.smile > 1.1 ? -20 : 8} 34 0`, 7.5) : `<g transform="translate(${c + (k === 'a' ? 3 : -4) + lx} ${347 + ly}) scale(${p.eye} ${p.eye * (1 - p.blink)})"><ellipse rx="13.5" ry="20" fill="${K}"/><circle cx="-4" cy="-8" r="5" fill="#fff"/></g>`)
    + (p.lid > .02 ? `<g transform="translate(${c} ${302 + 90 * p.lid}) rotate(${p.lidA * (k === 'a' ? 1 : -1)})"><rect x="-70" y="-110" width="140" height="110" fill="#fff"/>${P('M-60 0H60', 6)}</g>` : '') + `</g><ellipse cx="${c}" cy="347" rx="${rx}" ry="45" fill="none" stroke="${K}" stroke-width="7"/></g>`;
  const brow = (c, [dy, a]) => `<g transform="translate(${c} ${291 + dy}) rotate(${a})">${P('M-31 5 Q0 -11 31 3', 9)}</g>`;
  const mx = 442 + fx * 1.15 + p.mx, w = p.mw, s = 17 * p.smile, yc = 427 - s, o = p.open;
  const mouth = o >= .04 && w < 20 ? `<ellipse cx="${mx}" cy="425" rx="${w}" ry="${6 + 24 * o}" fill="#3a1016" stroke="${K}" stroke-width="7"/>` : o < .04 ? P(`M${mx - w} ${yc} Q${mx} ${427 + s} ${mx + w} ${yc}`, 7)
    : `<clipPath id="${id}m"><path d="M${mx - w} ${yc} Q${mx} ${yc + 8 * p.smile} ${mx + w} ${yc} C${mx + w} ${yc + 20 + 50 * o} ${mx - w} ${yc + 20 + 50 * o} ${mx - w} ${yc}Z"/></clipPath><g clip-path="url(#${id}m)"><rect x="${mx - 90}" y="360" width="180" height="140" fill="#3a1016"/><ellipse cx="${mx}" cy="${yc + 17 + 36 * o}" rx="${w * .7}" ry="${6 + 12 * o}" fill="#e0575f"/></g>` + P(`M${mx - w} ${yc} Q${mx} ${yc + 8 * p.smile} ${mx + w} ${yc} C${mx + w} ${yc + 20 + 50 * o} ${mx - w} ${yc + 20 + 50 * o} ${mx - w} ${yc}Z`, 7);
  const edge = (x, y) => 442 + Math.sign(x) * 141 * Math.sqrt(1 - ((y - 330) / 138) ** 2), hx = 482 + 30 * T;
  return `<g transform="translate(${ex} 0)">${`<path d="M304 338 Q284 322 276 348 Q274 374 298 377 L345 373 V338Z" fill="#fff"/>` + P('M304 338 Q284 322 276 348 Q274 374 298 377 L330 374', 7, '#fff') + `<path d="M580 338 Q600 322 608 348 Q610 374 586 377 L540 373 V338Z" fill="#fff"/>` + P('M580 338 Q600 322 608 348 Q610 374 586 377 L554 374', 7, '#fff')}</g>`
    + `<g transform="rotate(${p.strand} 465 192)">${P('M465 194 C456 146 480 130 496 139 Q504 143 505 151', 6.5)}</g><ellipse cx="442" cy="330" rx="141" ry="138" fill="#fff" stroke="${K}" stroke-width="9"/>`
    + P(`M306 294 A141 138 0 0 1 578 294 Q${530 + 12 * T} 262 ${hx} 248 Q${440 + 26 * T} 276 ${362 + 20 * T} 274 Q328 280 306 294Z`, 4, K)
    + P(`M${cl + rl} 341 Q${(cl + rl + cr - rr) / 2} 334 ${cr - rr} 341 M${cl - rl} 341 L${edge(-1, 331)} 331 M${cr + rr} 341 L${edge(1, 333)} 333`, 5.5)
    + glass(cl, rl, 'a') + glass(cr, rr, 'b') + brow(cl - 3, p.browL) + brow(cr + 2, p.browR) + mouth;
};
const foot = ([x, y], d, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${(d < 0 ? 1 : -1) * Math.max(.45, Math.abs(d))} 1)">${P('M-7 0 Q-45 8 -46 22 Q-45 30 -29 29 L1 18 Q9 14 8 4Z', 3, K)}</g>`;
export const mascot = (p) => {
  const arm = (k, s) => { const q = p[k], [d, e] = joint([s[0], s[1] - p.shrug], q.at, 262, q.bend, 25, 14, .4, q.e); return [d, hand(q.h, e, q.a, k === 'l' ? 0 : 1), e]; };
  const [al, hl, el] = arm('l', [372, 550]), [ar, hr] = arm('r', [512, 548]), [gl] = joint([397, 760 + p.by], p.fl, 300, p.kl, 27, 18, .1), [gr] = joint([489, 760 + p.by], p.fr, 300, p.kr, 27, 18, .1);
  const c = p.coin ? coin(p.coin.at[0], p.coin.at[1], p.coin) : '';
  return `<g transform="translate(${p.x} ${p.y}) translate(442 1048) scale(${p.sx} ${p.sy}) translate(-442 -1048)">${gl}${gr}${foot(p.fl, p.dl, p.al || 0)}${foot(p.fr, p.dr, p.ar || 0)}<g transform="translate(0 ${p.by}) rotate(${p.lean} 442 760)">${p.l.front ? '' : al}${p.r.front ? '' : ar + hr}`
    + `<g transform="translate(0 ${-p.shrug * .35})">${BODY}</g><g transform="translate(${p.hx} ${p.hy}) rotate(${p.tilt} 442 470)">${head(p)}</g>${p.l.front ? al : ''}${p.r.front ? ar : ''}${c}${hl}${p.r.front ? hr : ''}</g></g>`;
};
// expressions (face only) and gestures (arms), to mix freely
export const FACE = {
  content: {}, parle: {open: .55, smile: .8, mw: 30}, rire: {open: 1, smile: 1.25, mw: 46, blink: 1, browL: [-3, -3], browR: [-3, 3], tilt: -4},
  surpris: {eye: 1.3, browL: [-8, -4], browR: [-12, 4], open: .6, smile: 0, mw: 15, hy: -6},
  mefiant: {lid: .32, lidA: 0, look: [9, 2], browL: [7, 7], browR: [-9, 2], smile: .25, mw: 27, mx: 8, tilt: 3, turn: .25},
  fache: {lid: .2, lidA: 14, browL: [6, 17], browR: [6, -17], smile: -.75, mw: 32},
  triste: {browL: [0, -19], browR: [0, 19], look: [0, 9], smile: -.8, mw: 27, hy: 5, tilt: 5, strand: 22},
  pense: {look: [8, -13], browL: [-3, -3], browR: [-9, 5], smile: .05, mw: 20, mx: 12, tilt: -5, turn: .2},
};
export const GESTE = {
  piece: {}, montre: {coin: null, l: {at: [318, 758], a: 190, h: 'relax', bend: 1}, r: {at: [738, 470], a: 72, h: 'point', bend: -.6}},
  compte: {coin: null, l: {at: [318, 758], a: 190, h: 'relax', bend: 1}, r: {at: [668, 430], a: 8, h: 'three', bend: 1}},
  epaules: {coin: null, shrug: 16, l: {at: [220, 560], a: -48, h: 'open', bend: -1}, r: {at: [664, 560], a: 48, h: 'open', bend: 1}},
  menton: {coin: null, l: {at: [318, 758], a: 190, h: 'relax', bend: 1}, r: {at: [476, 494], a: -18, h: 'fist', bend: 1, e: [640, 640], front: 1}},
};
