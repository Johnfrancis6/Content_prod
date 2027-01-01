// Passers-by: same line and limbs as the mascot, no glasses, no strand, so that the mascot stays the only one with them. Same units as the rig.
import {K, joint, foot, hand, pose, clamp} from './rig.mjs';
const P = (d, w = 7, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const HAIR = {
  bun: (c) => `<circle cx="442" cy="196" r="44" fill="${c}" stroke="${K}" stroke-width="7"/>` + P('M322 350 Q306 226 442 218 Q578 226 562 350 Q552 292 500 274 Q440 300 372 282 Q334 304 322 350Z', 7, c),
  short: (c) => P('M322 332 Q306 218 442 212 Q580 216 562 332 Q552 296 540 282 Q442 292 344 282 Q330 300 322 332Z', 7, c),
  bald: (c) => P('M320 372 Q306 330 326 300 Q340 330 338 372Z M564 372 Q578 330 558 300 Q544 330 546 372Z', 6, c),
};
// o: skin, hair, hairC, top, apron, skirt, moustache, and the pose values x, y, turn, look, blink, open, smile, browL, browR, l, r, fl, fr
export const person = (o) => {
  const p = pose({book: 0, hat: null, l: {at: [296, 740], a: 190, h: 'relax', bend: .4}, r: {at: [588, 740], a: 170, h: 'relax', bend: -.4}, ...o}), T = p.turn * 26, [lx, ly] = p.look.map((v) => v * .7);
  const arm = (k, s) => { const q = p[k], [d, e] = joint(s, q.at, 250, q.bend, 25, 14, .4); return [d, hand(q.h, e, q.a, k === 'l' ? 0 : 1)]; }, [al, hl] = arm('l', [374, 568]), [ar, hr] = arm('r', [510, 568]);
  const [gl] = joint([400, 770], p.fl, 290, .06, 27, 18, .1), [gr] = joint([484, 770], p.fr, 290, -.06, 27, 18, .1);
  const eye = (x) => p.blink > .8 ? P(`M${x - 13} 352 q13 8 26 0`, 7) : `<ellipse cx="${x + lx}" cy="${350 + ly}" rx="10" ry="${15 * (1 - p.blink)}" fill="${K}"/>`, brow = (x, [dy, a]) => `<g transform="translate(${x} ${312 + dy}) rotate(${a})">${P('M-22 3 Q0 -7 22 3', 8)}</g>`;
  const m = 442 + T * 1.1, mouth = p.open > .04 ? `<ellipse cx="${m}" cy="418" rx="${16 + 8 * p.smile}" ry="${5 + 20 * p.open}" fill="#3a1016" stroke="${K}" stroke-width="6"/>` : P(`M${m - 28} ${418 - 12 * p.smile} Q${m} ${418 + 14 * p.smile} ${m + 28} ${418 - 12 * p.smile}`, 7);
  const body = o.skirt ? P('M398 504 Q360 510 360 556 L372 680 L326 856 Q442 882 558 856 L512 680 L524 556 Q524 510 486 504 Q442 530 398 504Z', 8, o.top) : P('M398 504 Q352 508 350 560 V778 H534 V560 Q532 508 486 504 Q442 530 398 504Z', 8, o.top);
  return `<g transform="translate(${p.x} ${p.y})">${gl}${gr}${foot(p.fl, p.dl)}${foot(p.fr, p.dr)}<g transform="translate(0 ${p.by})">${al}${ar}${P('M420 440 V508 Q442 522 464 508 V440', 7, o.skin)}${body}${o.apron ? P('M396 590 H488 V690 H520 V826 H364 V690 H396Z M396 590 L402 510 M488 590 L482 510', 7, o.apron) : ''}`
    + `<g transform="rotate(${p.tilt} 442 460)"><circle cx="${326 - T * .4}" cy="354" r="20" fill="${o.skin}" stroke="${K}" stroke-width="7"/><circle cx="${558 - T * .4}" cy="354" r="20" fill="${o.skin}" stroke="${K}" stroke-width="7"/><ellipse cx="442" cy="342" rx="119" ry="122" fill="${o.skin}" stroke="${K}" stroke-width="9"/>${HAIR[o.hair](o.hairC)}${eye(400 + T)}${eye(486 + T)}${brow(398 + T, p.browL)}${brow(488 + T, p.browR)}${P(`M${m - 2} 366 q12 14 -4 20`, 6)}${o.moustache ? P(`M${m} 394 Q${m - 30} 384 ${m - 46} 406 Q${m - 22} 416 ${m} 402 Q${m + 22} 416 ${m + 46} 406 Q${m + 30} 384 ${m} 394Z`, 4, o.hairC) : ''}${mouth}</g>${hl}${hr}</g></g>`;
};
export const ANNA = {skin: '#e9b48d', hair: 'bun', hairC: '#7c3f24', top: '#d95f59', skirt: 1}, OMAR = {skin: '#a86f4c', hair: 'bald', hairC: '#4a3b35', top: '#f3efe4', apron: '#3f7d5a', moustache: 1}, LEO = {skin: '#f2c9a5', hair: 'short', hairC: '#c98a2e', top: '#5b8fc7'};
