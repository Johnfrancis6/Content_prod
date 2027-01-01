// Economics Ground mascot, articulated (drawing approved by Franco 2027-01-01, D-158). mascot(pose) → SVG group, 1 unit = 1 px of mascot_D.svg, feet on y = 1048.
export const K = '#161616';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => (t = clamp(t), t * t * (3 - 2 * t));
const P = (d, w = 7, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// limb along a cubic curve: width w0 until t = hold, then eases to w1, round ends
export const limb = (b, w0, w1, hold = 0, n = 36, soft = 0) => {
  const L = [], R = []; let end, dots = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t, c = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3], d = [-3 * u * u, 3 * u * u - 6 * u * t, 6 * u * t - 3 * t * t, 3 * t * t];
    const s = (k, a) => k.reduce((z, q, j) => z + q * b[2 * j + a], 0), x = s(c, 0), y = s(c, 1), dx = s(d, 0), dy = s(d, 1), m = Math.hypot(dx, dy) || 1;
    const e = t < hold ? 0 : (t - hold) / (1 - hold), w = (w0 + (w1 - w0) * e * e * (3 - 2 * e)) / 2;
    L.push([x - dy / m * w, y + dx / m * w]); R.unshift([x + dy / m * w, y - dx / m * w]); end = [x, y]; if (soft) dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${w.toFixed(1)}" fill="${K}"/>`;
  }
  return dots + `<path d="M${[...L, ...R].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z" fill="${K}"/><circle cx="${b[0]}" cy="${b[1]}" r="${w0 / 2}" fill="${K}"/><circle cx="${end[0]}" cy="${end[1]}" r="${w1 / 2}" fill="${K}"/>`;
};
// soft joint: s → w with a limb of length len, bend -1..1 = side and amount of the elbow or knee
export const joint = (s, w, len, bend, w0, w1, hold, el, ew = 0) => {
  let dx = w[0] - s[0], dy = w[1] - s[1], d = Math.hypot(dx, dy) || 1;
  if (d > len) { dx *= len / d; dy *= len / d; d = len; }
  const end = [s[0] + dx, s[1] + dy], h = Math.sqrt(Math.max(0, len * len - d * d)) / 2 * bend, e = [s[0] + dx / 2 - dy / d * h, s[1] + dy / 2 + dx / d * h].map((v, i) => el ? mix(v, el[i], ew) : v);
  return [limb([...s, mix(s[0], e[0], .85), mix(s[1], e[1], .85), mix(end[0], e[0], .85), mix(end[1], e[1], .85), ...end], w0, w1, hold, ew > .01 ? 70 : 36, ew > .01), end];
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
  phone: [[-8, -12, -34, -20, -34, -44], [9, -13, 34, -24, 33, -46]], card: [[-6, -14, -20, -22, -21, -40], [4, -15, 16, -25, 16, -44]], terminal: [[-8, -12, -44, -22, -46, -50], [9, -13, 44, -24, 45, -52]], spoon: [[-8, -12, -20, -20, -15, -35], [9, -13, 12, -26, 0, -33]], tray: [[-8, -12, -26, -20, -40, -34], [0, -14, 0, -26, 0, -36], [9, -13, 26, -20, 40, -34]],
  fist: [], letter: [[-6, -14, -20, -22, -21, -40], [4, -15, 16, -25, 16, -44]], wrench: [[-8, -12, -20, -20, -15, -35], [9, -13, 12, -26, 0, -33]],
  scale: [[-8, -12, -20, -20, -15, -35], [4, -18, 2, -32, -9, -42], [9, -13, 12, -26, 0, -33]],
  part: [[-6, -14, -20, -22, -21, -40], [-1, -18, -4, -34, -3, -54], [4, -15, 16, -25, 16, -44]],
  wand: [[-8, -12, -20, -20, -15, -35], [4, -18, 2, -32, -9, -42], [9, -13, 12, -26, 0, -33]],
  loupe: [[-8, -12, -20, -20, -15, -35], [4, -18, 2, -32, -9, -42], [9, -13, 12, -26, 0, -33]],
  pen: [[-8, -12, -20, -20, -15, -35], [4, -18, 2, -32, -9, -42], [9, -13, 12, -26, 0, -33]],
};
// red pen, tip at 0,0, pointing up
export const pen = () => P('M-7 24 L-2 3 H2 L7 24Z', 4, '#fbf6ea') + P('M-7 24 H7 V104 Q7 110 0 110 Q-7 110 -7 104Z', 5, '#e0493b') + P('M0 88 V74', 4) + `<circle cx="0" cy="2" r="2.5" fill="${K}"/>`;
// notebook seen from its cover, held at the bottom, 0,0 = wrist
export const book = () => P('M-47 -142 H53 V-16 H-47Z', 5, '#fff') + P('M-53 -148 Q-53 -152 -49 -152 H43 Q47 -152 47 -148 V-24 Q47 -20 43 -20 H-49 Q-53 -20 -53 -24Z', 6.5, '#fdb528') + P('M30 -150 V-22', 5) + P('M-36 -124 H10 V-96 H-36Z', 4, '#fff8e2')
  + [-40, -22, -4, 14, 32].map((x) => P(`M${x} -143 V-162`, 5.5)).join('');
// magnifying glass, 0,0 = wrist, lens centre at 0,-134; eye = look of the magnified eye, or null
export const loupe = (eye = null) => P('M-8 -6 H8 V-74 H-8Z', 5, '#8a5a3c') + P('M-6 -72 H6 V-82 H-6Z', 5, '#c9ced3') + (eye ? `<circle cx="0" cy="-134" r="52" fill="#eef9fd"/><g transform="translate(${eye[0] * 1.5} ${-134 + eye[1] * 1.3}) rotate(${eye[3] || 0}) scale(1 ${eye[2] ?? 1})"><ellipse rx="23" ry="33" fill="${K}"/><circle cx="-7" cy="-13" r="8.5" fill="#fff"/></g>` : '<circle cx="0" cy="-134" r="52" fill="#d8f1fa" opacity=".55"/>')
  + `<circle cx="0" cy="-134" r="52" fill="none" stroke="${K}" stroke-width="15"/><circle cx="0" cy="-134" r="52" fill="none" stroke="#c9ced3" stroke-width="5"/>` + P('M-34 -142 Q-30 -162 -12 -168', 6, 'none', '#fff');
// four-point sparkle and five-point star, centre 0,0
export const spark = (x, y, s, rot = 0, f = '#ffe98a', w = 5) => s < .02 ? '' : `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${P('M0 -33Q4.6 -4.6 33 0Q4.6 4.6 0 33Q-4.6 4.6 -33 0Q-4.6 -4.6 0 -33Z', w, f)}<path d="M0 -15Q2 -2 15 0Q2 2 0 15Q-2 2 -15 0Q-2 -2 0 -15Z" fill="#fff"/></g>`;
const star5 = (q) => 'M' + [...Array(10).keys()].map((i) => { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? q * .48 : q; return `${(d * Math.cos(a)).toFixed(1)} ${(d * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
// magic wand, 0,0 = wrist, star at 0,-140
export const wand = () => P('M-5 20 V-112 H5 V20Z', 4.5, '#fbf6ea') + `<g transform="translate(0 -140)">${P(star5(40), 7, '#fdb528')}${P('M-12 -4 Q-9 -14 0 -18', 5, 'none', '#fff3cd')}</g>`;
// small scales, 0,0 = wrist, bal = tilt of the beam in degrees
export const scales = (bal = 0) => { const a = bal / 57.3, e = [-1, 1].map((s) => [s * 66 * Math.cos(a), -128 + s * 66 * Math.sin(a)]); return P('M0 -6 V-134', 9) + P('M0 -6 V-130', 3.5, 'none', '#fdb528') + e.map(([x, y]) => P(`M${x - 30} ${y + 52} L${x} ${y} L${x + 30} ${y + 52}`, 3.5) + P(`M${x - 34} ${y + 52} Q${x} ${y + 84} ${x + 34} ${y + 52}Z`, 5.5, '#fdb528')).join('') + P(`M${e[0].join(' ')} L${e[1].join(' ')}`, 11) + P(`M${e[0].join(' ')} L${e[1].join(' ')}`, 4, 'none', '#fdb528') + `<circle cx="0" cy="-128" r="10" fill="#fdb528" stroke="${K}" stroke-width="5"/>`; };
const TIP = [-15, -66];
const PROP = {
  phone: () => P('M-34 -142 Q-34 -152 -24 -152 H24 Q34 -152 34 -142 V-24 Q34 -14 24 -14 H-24 Q-34 -14 -34 -24Z', 6, '#2c3440') + P('M-24 -138 H24 V-32 H-24Z', 2, '#a8d3de', '#a8d3de') + P('M0 -60 Q-20 -84 -17 -98 A17 17 0 1 1 17 -98 Q20 -84 0 -60Z', 4, '#e0493b') + '<circle cx="0" cy="-100" r="5" fill="#fff"/>',
  card: () => P('M-50 -96 H50 V-34 H-50Z', 6, '#5b8fc7') + P('M-50 -78 H50', 9) + P('M-36 -52 H-8', 5, 'none', '#fff'),
  terminal: () => P('M-46 -168 Q-46 -178 -36 -178 H36 Q46 -178 46 -168 V-26 Q46 -14 34 -14 H-34 Q-46 -14 -46 -26Z', 6.5, '#3f4a58') + P('M-32 -160 H32 V-112 H-32Z', 4, '#bfe6c8') + [-94, -72, -50].map((y) => [-22, 0, 22].map((x) => `<rect x="${x - 7}" y="${y}" width="14" height="12" rx="3" fill="#e9edf1"/>`).join('')).join(''),
  spoon: () => P('M-5 30 V-96 H5 V30Z', 5, '#c98f5c') + P('M0 -162 Q28 -158 24 -122 Q18 -94 0 -92 Q-18 -94 -24 -122 Q-28 -158 0 -162Z', 6, '#c98f5c'),
  tray: () => P('M-96 -40 H96 L84 -26 H-84Z', 6, '#c9ced3') + P('M-44 -96 H0 V-62 Q0 -44 -22 -44 Q-44 -44 -44 -62Z M0 -86 Q20 -84 0 -62', 6, '#fff8e2') + P('M30 -108 H62 L58 -44 H34Z', 6, '#a8d3de'),
};
export const hand = (k, [x, y], a, flip, eye) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${flip ? -1 : 1} 1)">${PROP[k] ? PROP[k]() : k === 'pen' ? `<g transform="translate(${TIP[0]} ${TIP[1]}) rotate(-17)">${pen()}</g>` : k === 'loupe' ? `<g transform="scale(${flip ? -1 : 1} 1) rotate(0)">${loupe(eye)}</g>` : k === 'wand' ? wand() : k === 'scale' ? scales(eye) : k === 'part' ? slice(-22, -44, .95, -30) : k === 'letter' ? P('M-62 -104 H62 V-26 H-62Z M-62 -104 L0 -58 L62 -104', 5.5, '#fff8e2') : k === 'wrench' ? P('M-9 30 V-96 Q-34 -112 -26 -146 L-8 -130 H8 L26 -146 Q34 -112 9 -96 V30Z', 6, '#c9ced3') : ''}<ellipse cx="0" cy="-10" rx="${['relax', 'hold', 'open'].includes(k) ? 11 : 15}" ry="${['relax', 'hold', 'open'].includes(k) ? 13 : 15}" fill="${K}"/>${HANDS[k].map((f) => finger(...f)).join('')}</g>`;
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
// detective clothes (Franco, 2027-01-01): trench coat, same shirt and tie
const COAT = P('M419 452 V506 H466 V452', 7, '#fff') + P('M398 503 H487 L444 650Z', 5, '#fff') + P('M433 527 L441 519 L450 527 L447 541 L458 604 L441 640 L427 604 L437 541Z', 5, '#86233a')
  + P('M398 504 Q356 508 354 556 L348 700 L328 862 Q442 884 558 862 L536 700 L530 556 Q526 508 487 504 L443 640Z', 8, '#d2a566') + P('M443 640 L452 872', 6) + P('M398 503 L364 526 L372 606 L408 594 L443 650 M486 503 L522 526 L514 606 L478 594 L443 650', 6, '#e2bb80')
  + P('M349 692 H537 L539 722 H346Z', 6, '#7a5234') + P('M428 686 H466 V728 H428Z', 6, '#fdb528') + P('M366 768 L404 772 M482 772 L522 768', 7) + [[418, 664], [474, 664], [424, 800], [480, 800]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${K}"/>`).join('');
// fairy clothes (trial asked by Franco, 2027-01-01): petal tunic, wings, flower wreath
const petal = (x, y, w, h, f) => P(`M${x - w} ${y} Q${x - w * 1.25} ${y + h * .7} ${x} ${y + h} Q${x + w * 1.25} ${y + h * .7} ${x + w} ${y}Z`, 6, f);
const DRESS = P('M419 452 V512 H466 V452', 7, '#fff') + petal(365, 742, 34, 104, '#9f7fd6') + petal(519, 742, 34, 104, '#9f7fd6') + petal(408, 748, 32, 112, '#9f7fd6') + petal(476, 748, 32, 112, '#9f7fd6')
  + P('M402 506 Q362 510 360 556 L376 672 L330 758 Q442 800 554 758 L508 672 L524 556 Q522 510 482 506 Q442 540 402 506Z', 8, '#c3a8ec') + petal(372, 700, 24, 74, '#dccbf6') + petal(419, 704, 24, 84, '#dccbf6') + petal(466, 704, 24, 84, '#dccbf6') + petal(512, 700, 24, 74, '#dccbf6')
  + P('M374 668 H510 L514 700 H370Z', 6, '#fdb528') + P('M400 510 Q420 548 442 536 Q464 548 484 510 Q464 530 442 524 Q420 530 400 510Z', 5, '#7cc08a') + P('M442 548 L406 530 V570Z M442 548 L478 530 V570Z', 6, '#86233a') + `<circle cx="442" cy="549" r="8" fill="#86233a" stroke="${K}" stroke-width="5"/>`;
const wings = (f) => [-1, 1].map((s) => `<g transform="translate(442 0) scale(${s * (1 - .38 * f)} ${1 + .05 * f})"><g opacity=".88">${P('M20 590 C60 420 250 290 330 350 C400 420 260 590 20 612Z', 8, '#d3f1fb')}${P('M20 612 C140 600 270 690 236 770 C190 840 60 740 20 640Z', 8, '#f6d3e6')}</g>${P('M50 578 C120 480 210 410 276 396 M70 592 C160 540 230 500 280 458 M56 636 C110 650 160 690 186 738', 4.5, 'none', '#8fc6da')}${P('M290 372 q14 4 18 18', 6, 'none', '#fff')}</g>`).join('');
const flower = (x, y, f, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${13 * Math.sin(a / 57.3)}" cy="${-13 * Math.cos(a / 57.3)}" r="11" fill="${f}" stroke="${K}" stroke-width="4.5"/>`).join('')}<circle r="8" fill="#fdb528" stroke="${K}" stroke-width="4"/></g>`;
const WREATH = (T) => { const A = [[316, 262], [350, 224], [396, 200], [442, 192], [488, 200], [534, 224], [568, 262]].map(([x, y]) => [x + 10 * T * Math.cos((x - 442) / 126 * 1.2), y]); return P('M' + A.map((a) => a.join(' ')).join('L'), 13, 'none', '#4f9a62') + A.slice(1).map(([x, y], i) => { const [a, b] = A[i]; return P(`M${(x + a) / 2} ${(y + b) / 2} q-4 -20 14 -26 q8 18 -14 26Z`, 4, '#7cc08a'); }).join('') + A.map(([x, y], i) => flower(x, y, ['#f3a3c0', '#fff', '#f7c65a', '#f3a3c0', '#fff', '#f7c65a', '#f3a3c0'][i], i % 2 ? .9 : 1.08)).join(''); };
const cap = (T, strand, f, g, badge) => `<g transform="translate(${8 * T} 0)"><g transform="translate(0 -50)">${strand}</g>${P('M306 262 Q296 148 442 142 Q588 148 578 262 Q442 226 306 262Z', 8, f)}${badge}${P('M322 258 Q442 222 562 258 Q600 284 442 268 Q284 284 322 258Z', 7, g)}</g>`;
const NECK = P('M419 452 V506 H466 V452', 7, '#fff') + P('M398 503 H487 L444 640Z', 5, '#fff'), TIE = P('M433 527 L441 519 L450 527 L447 541 L458 604 L441 631 L427 604 L437 541Z', 5, '#86233a'), TRUNK = 'M398 504 Q358 508 358 552 V755 Q358 766 369 766 H515 Q526 766 526 755 V552 Q526 508 487 504 L441 640Z';
export const OUTFIT = {
  waiter: NECK + P(TRUNK, 8, '#fff') + P('M392 506 Q362 520 360 560 V764 H524 V560 Q522 520 492 506 L442 660Z', 7, '#3a4150') + P('M442 660 V762', 6) + P('M442 522 L404 502 V544Z M442 522 L480 502 V544Z', 6, '#86233a') + `<circle cx="442" cy="523" r="8" fill="#86233a" stroke="${K}" stroke-width="5"/><circle cx="456" cy="692" r="5" fill="#fdb528"/><circle cx="456" cy="728" r="5" fill="#fdb528"/>`,
  post: NECK + P(TRUNK, 8, '#33549a') + TIE + P('M441 642 V762', 6) + P('M360 712 H524', 9, 'none', '#fdb528') + `<circle cx="458" cy="676" r="5.5" fill="${K}"/>` + P('M494 508 L372 700', 17) + P('M494 508 L372 700', 8, 'none', '#8a5a3c') + P('M306 690 H402 V796 H306Z', 7, '#8a5a3c') + P('M306 690 H402 V726 L354 748 L306 726Z', 6, '#a8714c') + P('M322 690 V664 H360 V690 M344 690 V672 H388 V690', 5, '#fff8e2'),
  plumb: P('M419 452 V506 H466 V452', 7, '#fff') + P('M398 504 Q358 508 358 552 V755 Q358 766 369 766 H515 Q526 766 526 755 V552 Q526 508 487 504 Q442 530 398 504Z', 8, '#f2cf63') + P('M386 592 H498 V672 H526 V766 H358 V672 H386Z', 7, '#2f7f86') + P('M392 594 L384 510 M492 594 L500 510', 17) + P('M392 594 L384 510 M492 594 L500 510', 8, 'none', '#2f7f86') + P('M416 620 H468 V656 H416Z', 5, '#3f979e') + P('M442 522 L412 506 V540Z M442 522 L472 506 V540Z', 5, '#86233a') + `<circle cx="396" cy="604" r="6" fill="#fdb528" stroke="${K}" stroke-width="4"/><circle cx="488" cy="604" r="6" fill="#fdb528" stroke="${K}" stroke-width="4"/>`,
};
export const HATS = {
  horns: (T, strand) => strand + `<g transform="translate(${8 * T} 0)">${P('M318 242 Q296 196 318 150 Q336 190 366 208 Q336 218 318 242Z M566 242 Q588 196 566 150 Q548 190 518 208 Q548 218 566 242Z', 7, '#c8372b')}</g>`,
  halo: (T, strand) => `<ellipse cx="${442 + 6 * T}" cy="128" rx="92" ry="24" fill="none" stroke="${K}" stroke-width="27"/><ellipse cx="${442 + 6 * T}" cy="128" rx="92" ry="24" fill="none" stroke="#fdb528" stroke-width="14"/>` + P(`M${372 + 6 * T} 118 Q${400 + 6 * T} 107 ${436 + 6 * T} 107`, 5, 'none', '#fff3cd') + strand,
  fairy: (T, strand) => strand + WREATH(T),
  post: (T, strand) => cap(T, strand, '#33549a', '#22396b', P('M424 196 H460 V220 H424Z M424 196 L442 210 L460 196', 4, '#fff8e2')),
  plumb: (T, strand) => cap(T, strand, '#f08a3c', '#c9661f', P('M442 190 q16 20 0 32 q-16 -12 0 -32Z', 4, '#a8d3de')),
  fedora: (T, strand) => { const d = 8 * T; return `<g transform="translate(${d} 0)"><g transform="translate(0 -62)">${strand}</g>${P('M318 246 Q316 128 380 124 Q442 150 500 124 Q566 128 566 246Z', 8, '#7a5234')}${P('M317 212 Q442 192 567 212 V250 H317Z', 6, '#86233a')}${P('M256 246 Q300 262 322 240 Q442 224 562 240 Q584 262 628 246 Q612 284 442 270 Q272 284 256 246Z', 8, '#7a5234')}</g>`; },
  deer: (T, strand, id) => { const d = 8 * T, dome = 'M294 268 Q288 146 442 142 Q596 146 590 268 Q442 236 294 268Z'; return `<g transform="translate(${d} 0)"><g transform="translate(0 -44)">${strand}</g><clipPath id="${id}h"><path d="${dome}"/></clipPath>${P(dome, 8, '#b98a55')}<g clip-path="url(#${id}h)">${[330, 386, 442, 498, 554].map((x) => P(`M${442 + (x - 442) * .55} 138 Q${x} 180 ${442 + (x - 442) * 1.15} 280`, 5, 'none', '#7a5234')).join('')}${[178, 216, 254].map((y) => P(`M280 ${y + 12} Q442 ${y - 16} 604 ${y + 12}`, 5, 'none', '#7a5234')).join('')}</g>${P(dome, 8)}`
    + P('M296 262 Q300 196 356 176 Q404 168 436 148 Q420 214 372 236 Q332 248 296 262Z M588 262 Q584 196 528 176 Q480 168 448 148 Q464 214 512 236 Q552 248 588 262Z', 7, '#9a6d3f') + P('M442 148 Q404 118 400 142 Q404 162 442 148 Q480 118 484 142 Q480 162 442 148Z', 6, '#86233a') + P('M322 254 Q442 208 562 254 Q572 276 442 264 Q312 276 322 254Z', 8, '#9a6d3f') + '</g>'; },
};
// every value of a pose can be mixed with another (see blend). Hands l (image left) and r: at = wrist, a = hand angle, bend = elbow side
export const REST = {
  x: 0, y: 0, by: 0, lean: 0, sx: 1, sy: 1, shrug: 0, tilt: 0, turn: 0, hx: 0, hy: 0, strand: 0,
  look: [0, 0], eye: 1, blink: 0, lid: 0, lidA: 0, browL: [0, 0], browR: [0, 0], smile: 1, open: 0, mw: 38, mx: 0,
  l: {at: [276, 690], a: -8, bend: .4, h: 'hold', front: 0}, r: {at: [612, 726], a: 172, bend: -.7, h: 'loupe', front: 0, e: [618, 690], ew: 0}, book: 1, penEar: 0, coat: 1, hat: 'fedora', zoom: 0, fairy: 0, flap: 0, skin: '#fff', fang: 0, wav: 0, bal: 0, winkA: 0, winkB: 0, animal: 0, outfit: null, glint: null,
  fl: [407, 1018], fr: [477, 1018], dl: -1, dr: 1, kl: .06, kr: -.06, coin: null,
};
export const blend = (a, b, t) => t <= 0 ? a : t >= 1 ? b : typeof a === 'number' ? mix(a, b, t) : Array.isArray(a) ? a.map((v, i) => mix(v, b[i], t)) : a && b && typeof a === 'object' ? Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, k in a && k in b ? blend(a[k], b[k], t) : k in b ? b[k] : a[k]])) : t < .5 ? a : b;
export const pose = (o, base = REST) => ({...base, ...o, l: {...base.l, ...o.l}, r: {...base.r, ...o.r}, coin: o.coin ? {...base.coin, ...o.coin} : null});
let uid = 0;
const CAT = (ex, f) => [-1, 1].map((d) => P(`M${442 + d * 128 + ex} 268 L${442 + d * 118 + ex} 138 L${442 + d * 34 + ex} 206Z`, 9, f) + P(`M${442 + d * 112 + ex} 226 L${442 + d * 106 + ex} 172 L${442 + d * 68 + ex} 204Z`, 2, '#f0a9ba', '#f0a9ba')).join('');
export const head = (p) => {
  const id = `m${uid++}`, T = p.turn, fx = 24 * T, ex = -13 * T, [lx, ly] = p.look, far = (s) => 1 - .1 * Math.max(0, s * T);
  const cl = 385 + fx - 4 * T, cr = 499 + fx - 4 * T, rl = 45 * far(-1), rr = 45 * far(1);
  const tint = (k) => { if (!p.glint || p.glint.side !== k) return ''; const u = p.glint.u, c = k === 'a' ? cl : cr, x = mix(-95, 95, ease(u / .75)); return `<g style="mix-blend-mode:multiply" clip-path="url(#${id}${k})"><rect x="${c - 60}" y="290" width="120" height="120" fill="#7fd0ee" opacity="${clamp(Math.min(u / .15, (1 - u) / .3))}"/><path d="M${c + x - 8} 400 L${c + x + 30} 294 H${c + x + 66} L${c + x + 28} 400Z M${c + x - 30} 400 L${c + x + 8} 294 H${c + x + 18} L${c + x - 20} 400Z" fill="#fff"/></g>`; };
  const glass = (c, rx, k, bk = Math.max(p.blink, k === 'a' ? p.winkA : p.winkB)) => `<g><clipPath id="${id}${k}"><ellipse cx="${c}" cy="347" rx="${rx}" ry="45"/></clipPath><ellipse cx="${c}" cy="347" rx="${rx}" ry="45" fill="#fff"/><g clip-path="url(#${id}${k})">`
    + (bk > .85 ? P(`M${c - 17 + lx} ${352 + ly} q17 ${p.smile > 1.1 || p.winkA + p.winkB > .8 ? -20 : 8} 34 0`, 7.5) : `<g transform="translate(${c + (k === 'a' ? 3 : -4) + lx} ${347 + ly}) scale(${p.eye} ${p.eye * (1 - bk)})"><ellipse rx="13.5" ry="20" fill="${K}"/><circle cx="-4" cy="-8" r="5" fill="#fff"/></g>`)
    + (p.lid > .02 ? `<g transform="translate(${c} ${302 + 90 * p.lid}) rotate(${p.lidA * (k === 'a' ? 1 : -1)})"><rect x="-70" y="-110" width="140" height="110" fill="#fff"/>${P('M-60 0H60', 6)}</g>` : '') + `</g>${tint(k)}<ellipse cx="${c}" cy="347" rx="${rx}" ry="45" fill="none" stroke="${K}" stroke-width="7"/></g>`;
  const star = p.glint ? (() => { const [s, u] = [p.glint.side, p.glint.u], q = Math.sin(Math.PI * clamp((u - .45) / .55)), c = s === 'a' ? cl : cr, rx = s === 'a' ? rl : rr, d = (a) => `M0 ${-a}Q${a * .14} ${-a * .14} ${a} 0Q${a * .14} ${a * .14} 0 ${a}Q${-a * .14} ${a * .14} ${-a} 0Q${-a * .14} ${-a * .14} 0 ${-a}Z`; return q > .03 ? `<g transform="translate(${c + rx * .9} 306) rotate(${30 * u}) scale(${q})">${P(d(33), 5, '#ffe98a')}<path d="${d(15)}" fill="#fff"/></g>` : ''; })() : '';
  const brow = (c, [dy, a]) => `<g transform="translate(${c} ${291 + dy}) rotate(${a})">${P('M-31 5 Q0 -11 31 3', 9)}</g>`;
  const mx = 442 + fx * 1.15 + p.mx, w = p.mw, s = 17 * p.smile, yc = 427 - s, o = p.open;
  const mouth = o >= .04 && w < 20 ? `<ellipse cx="${mx}" cy="425" rx="${w}" ry="${6 + 24 * o}" fill="#3a1016" stroke="${K}" stroke-width="7"/>` : o < .04 ? P(`M${mx - w} ${yc} Q${mx} ${427 + s} ${mx + w} ${yc}`, 7)
    : `<clipPath id="${id}m"><path d="M${mx - w} ${yc} Q${mx} ${yc + 8 * p.smile} ${mx + w} ${yc} C${mx + w} ${yc + 20 + 50 * o} ${mx - w} ${yc + 20 + 50 * o} ${mx - w} ${yc}Z"/></clipPath><g clip-path="url(#${id}m)"><rect x="${mx - 90}" y="360" width="180" height="140" fill="#3a1016"/><ellipse cx="${mx}" cy="${yc + 17 + 36 * o}" rx="${w * .7}" ry="${6 + 12 * o}" fill="#e0575f"/></g>` + P(`M${mx - w} ${yc} Q${mx} ${yc + 8 * p.smile} ${mx + w} ${yc} C${mx + w} ${yc + 20 + 50 * o} ${mx - w} ${yc + 20 + 50 * o} ${mx - w} ${yc}Z`, 7);
  const strand = `<g transform="rotate(${p.strand} 465 192)">${P('M465 194 C456 146 480 130 496 139 Q504 143 505 151', 6.5)}</g>`;
  const edge = (x, y) => 442 + Math.sign(x) * 141 * Math.sqrt(1 - ((y - 330) / 138) ** 2), hx = 482 + 30 * T;
  const snout = `<ellipse cx="${mx}" cy="404" rx="62" ry="40" fill="#f1ecef"/>` + P(`M${mx - 74} 398 L${mx - 150} 384 M${mx - 74} 412 L${mx - 150} 420 M${mx + 74} 398 L${mx + 150} 384 M${mx + 74} 412 L${mx + 150} 420`, 4.5) + `<ellipse cx="${mx}" cy="386" rx="15" ry="11" fill="#e8859b" stroke="${K}" stroke-width="5"/>`;
  return (p.animal === 2 ? CAT(ex, p.skin) : p.animal === 3 ? '' : p.animal ? [-1, 1].map((d) => `<circle cx="${442 + d * 122 + ex}" cy="212" r="68" fill="${p.skin}" stroke="${K}" stroke-width="9"/><circle cx="${442 + d * 122 + ex}" cy="216" r="40" fill="#f0a9ba"/>`).join('') : `<g transform="translate(${ex} 0)">${`<path d="M304 338 Q284 322 276 348 Q274 374 298 377 L345 373 V338Z" fill="${p.skin}"/>` + P('M304 338 Q284 322 276 348 Q274 374 298 377 L330 374', 7, p.skin) + `<path d="M580 338 Q600 322 608 348 Q610 374 586 377 L540 373 V338Z" fill="${p.skin}"/>` + P('M580 338 Q600 322 608 348 Q610 374 586 377 L554 374', 7, p.skin)}</g>`)
    + (p.hat ? '' : strand) + `<ellipse cx="442" cy="330" rx="141" ry="138" fill="${p.skin}" stroke="${K}" stroke-width="9"/>`
    + (p.animal === 3 ? '' : p.animal ? snout : P(`M306 294 A141 138 0 0 1 578 294 Q${530 + 12 * T} 262 ${hx} 248 Q${440 + 26 * T} 276 ${362 + 20 * T} 274 Q328 280 306 294Z`, 4, K))
    + P(`M${cl + rl} 341 Q${(cl + rl + cr - rr) / 2} 334 ${cr - rr} 341 M${cl - rl} 341 L${edge(-1, 331)} 331 M${cr + rr} 341 L${edge(1, 333)} 333`, 5.5)
    + (p.hat ? HATS[p.hat](T, strand, id) : '') + glass(cl, rl, 'a') + glass(cr, rr, 'b') + brow(cl - 3, p.browL) + brow(cr + 2, p.browR) + mouth + (p.fang && p.smile > .2 ? P(`M${mx + w * .36} ${o < .04 ? .6 * yc + .4 * (427 + s) + 3 : yc + 5} l7 17 l9 -19Z`, 4.5, '#fff') : '') + star;
};
export const foot = ([x, y], d, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${(d < 0 ? 1 : -1) * Math.max(.45, Math.abs(d))} 1)">${P('M-7 0 Q-45 8 -46 22 Q-45 30 -29 29 L1 18 Q9 14 8 4Z', 3, K)}</g>`;
export const mascot = (p) => {
  const arm = (k, s) => { const q = p[k], [d, e] = joint([s[0], s[1] - p.shrug], q.at, 262, q.bend, 25, 14, .4, q.e, q.ew); return [d, hand(q.h, e, q.a, k === 'l' ? 0 : 1, k === 'r' && p.zoom ? [p.look[0], p.look[1], 1 - p.blink * .9, -q.a] : null), e]; };
  const [al, hl, el] = arm('l', [372, 550]), [ar, hr] = arm('r', [512, 548]), [gl] = joint([397, 760 + p.by], p.fl, 300, p.kl, 27, 18, .1), [gr] = joint([489, 760 + p.by], p.fr, 300, p.kr, 27, 18, .1);
  const c = p.coin ? coin(p.coin.at[0], p.coin.at[1], p.coin) : '';
  const note = p.book ? `<g transform="translate(${el[0]} ${el[1]}) rotate(${p.l.a})">${book()}</g>` : '', ear = p.penEar ? `<g transform="translate(530 372) rotate(${-112})">${pen()}</g>` : '';
  return `<g transform="translate(${p.x} ${p.y}) translate(442 1048) scale(${p.sx} ${p.sy}) translate(-442 -1048)">${gl}${gr}${foot(p.fl, p.dl, p.al || 0)}${foot(p.fr, p.dr, p.ar || 0)}<g transform="translate(0 ${p.by}) rotate(${p.lean} 442 760)">${p.fairy ? wings(p.flap) : ''}${p.l.front ? '' : al}${p.r.front ? '' : ar + hr}`
    + `<g transform="translate(0 ${-p.shrug * .35})">${p.fairy ? DRESS : p.outfit ? OUTFIT[p.outfit] : p.coat ? COAT : BODY}</g><g transform="translate(${p.hx} ${p.hy}) rotate(${p.tilt} 442 470)">${ear}${head(p)}</g>${p.r.front ? ar + hr : ''}${p.l.front ? al : ''}${note}${c}${hl}</g></g>`;
};
// little spirit: same head, no legs, a tail that waves (p.wav, radians). Origin of the group = head centre
export const spirit = (p) => {
  const arm = (k, s) => { const q = p[k], [d, e] = joint([s[0], s[1] - p.shrug], q.at, 232, q.bend, 23, 13, .4, q.e, q.ew); return [d, hand(q.h, e, q.a, k === 'l' ? 0 : 1, q.h === 'scale' ? p.bal : null)]; };
  const [al, hl] = arm('l', [376, 560]), [ar, hr] = arm('r', [508, 560]), a = 20 * Math.sin(p.wav), b = 14 * Math.sin(p.wav + 1.2), d = p.kind === 'malin' ? 1 : -1;
  const body = `<g transform="translate(442 0) scale(${d} 1) translate(-442 0)">${P(`M384 456 Q346 520 348 604 Q350 690 ${402 + b} 752 Q${446 + b} 806 ${540 + a} ${812 + b} Q${494 + a} 782 ${500 + b} 730 Q538 680 536 600 Q538 520 500 456Z`, 9, p.skin)}${P(`M372 600 Q374 680 ${416 + b} 736`, 7, 'none', p.kind === 'malin' ? '#a98be0' : '#b9e0f0')}</g>`;
  const tie = p.kind === 'malin' ? P('M430 500 H456 L449 522 L466 590 L440 616 L421 588 L437 522Z', 5, '#86233a') : P('M442 512 L404 492 V534Z M442 512 L480 492 V534Z', 6, '#86233a') + `<circle cx="442" cy="513" r="8" fill="#86233a" stroke="${K}" stroke-width="5"/>`;
  return `<g transform="rotate(${p.lean} 442 560)" opacity=".95">${p.l.front ? '' : al}${p.r.front ? '' : ar}${body}${tie}<g transform="translate(${p.hx} ${p.hy}) rotate(${p.tilt} 442 470)">${head(p)}</g>${p.l.front ? al : ''}${p.r.front ? ar : ''}${hl}${hr}</g>`;
};
export const ruse = {lid: .26, lidA: 8, browL: [6, 15], browR: [-4, -8], smile: 1.35, mw: 42, mx: 4, tilt: -5}, ferme = {lid: .12, browL: [4, 8], browR: [4, -8], smile: .3, mw: 28};
const SP = {book: 0, l: {at: [262, 640], a: -60, h: 'open', bend: -.7}, r: {at: [622, 640], a: 60, h: 'open', bend: .7}};
export const MALIN = {...SP, kind: 'malin', hat: 'horns', skin: '#cdb6f2', fang: 1}, JUSTE = {...SP, kind: 'juste', hat: 'halo', skin: '#e2f5fc', r: {at: [612, 610], a: 0, h: 'scale', bend: .7}};
// expressions (face only) and gestures (arms), to mix freely
export const FACE = {
  content: {}, parle: {open: .55, smile: .8, mw: 30}, rire: {open: 1, smile: 1.25, mw: 46, blink: 1, browL: [-3, -3], browR: [-3, 3], tilt: -4},
  surpris: {eye: 1.3, browL: [-8, -4], browR: [-12, 4], open: .6, smile: 0, mw: 15, hy: -6},
  mefiant: {lid: .32, lidA: 0, look: [9, 2], browL: [7, 7], browR: [-9, 2], smile: .25, mw: 27, mx: 8, tilt: 3, turn: .25},
  fache: {lid: .2, lidA: 14, browL: [6, 17], browR: [6, -17], smile: -.75, mw: 32},
  triste: {browL: [0, -19], browR: [0, 19], look: [0, 9], smile: -.8, mw: 27, hy: 5, tilt: 5, strand: 22},
  note: {look: [-3, 14], browL: [3, 4], browR: [3, -4], smile: .5, mw: 24, tilt: -3, hy: 6, lid: .12},
  pense: {look: [8, -13], browL: [-3, -3], browR: [-9, 5], smile: .05, mw: 20, mx: 12, tilt: -5, turn: .2},
};
// roles: same face, glasses, strand and glint; only clothes change
export const ROLE = {waiter: {outfit: 'waiter', hat: null, book: 0, l: {at: [300, 745], a: 190, h: 'relax', bend: .4}, r: {at: [650, 500], a: 0, h: 'tray', bend: .8}}, post: {outfit: 'post', hat: 'post', book: 0, l: {at: [300, 745], a: 190, h: 'relax', bend: .4}, r: {at: [616, 620], a: 24, h: 'letter', bend: .8}}, plumb: {outfit: 'plumb', hat: 'plumb', book: 0, l: {at: [290, 740], a: 190, h: 'relax', bend: .5}, r: {at: [640, 590], a: 22, h: 'wrench', bend: .8}}};
// walk: d = distance walked in units (signed), feet stay on the ground; spread over a pose
export const walk = (d, A = 62) => { const f = (o) => { const u = (((Math.abs(d) / (4 * A) + o) % 1) + 1) % 1, s = d < 0 ? -1 : 1; return u < .5 ? [s * A * (1 - 4 * u), 0] : [-s * A * Math.cos((u - .5) * 2 * Math.PI), -34 * Math.sin((u - .5) * 2 * Math.PI)]; }, [a, b] = [f(0), f(.5)]; return {fl: [424 + a[0], 1018 + a[1]], fr: [460 + b[0], 1018 + b[1]], dl: d < 0 ? -1 : 1, dr: d < 0 ? -1 : 1, by: -7 * Math.abs(Math.cos(Math.abs(d) / (4 * A) * 2 * Math.PI))}; };
// mouse: head and shoulders out of a hole
export const mouse = (p) => `${P('M330 640 Q340 470 442 462 Q544 470 554 640Z', 9, p.skin)}${P('M388 640 Q392 540 442 534 Q492 540 496 640Z', 2, '#f1ecef', '#f1ecef')}${P('M442 500 L410 484 V518Z M442 500 L474 484 V518Z', 5, '#86233a')}<g transform="translate(${p.hx} ${p.hy}) rotate(${p.tilt} 442 470)">${head(p)}</g>${[352, 532].map((x) => P(`M${x - 24} 606 q24 -34 48 0 q-4 22 -24 22 q-20 0 -24 -22Z`, 7, '#f0a9ba')).join('')}`;
export const MOUSE = {animal: 1, hat: null, skin: '#b9b4c2', book: 0};
// fairy: spread over a pose, with FAIRY.r for the arm that holds the wand
export const FAIRY = {fairy: 1, hat: 'fairy', book: 0, l: {at: [292, 720], a: 200, h: 'relax', bend: .5}, r: {at: [640, 540], a: 24, h: 'wand', bend: .9}};
export const FLY = {fl: [414, 1004], fr: [462, 990], kl: -.1, kr: .5, al: -34, ar: 30};
export const GESTE = {
  carnet: {},
  observe: {zoom: 1, r: {at: [548, 476], a: -22, e: [650, 640], ew: 1, front: 1}},
  note: {l: {at: [392, 724], a: 5, bend: 1, front: 1}, r: {at: [488, 562], a: 236, ew: 1, front: 1, h: 'pen'}},
  montre: {r: {at: [742, 470], a: 74, bend: -.6, h: 'pen'}},
  epaules: {shrug: 16, l: {at: [222, 588], a: -30, bend: -1}, r: {at: [668, 570], a: 42, bend: 1}},
  menton: {r: {at: [500, 512], a: -28, e: [640, 640], ew: 1, front: 1, h: 'pen'}},
};
