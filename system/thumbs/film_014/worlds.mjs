// worlds of every shot, and the three passages that are drawn: page, fade, whip (unused). Cuts, follows and matches are plain cuts.
import {P, G, K, clamp, ease, mix, on, bigHand, R} from './base.mjs'; import {measure} from '../../characters/mascot_v5/notebook.mjs';
import * as a from './s01.mjs';
export const WORLDS = {street: a.s1street, phones: a.s1phones, note1: a.note1, stall: a.s2stall, causes: a.causes};
const LISTS = [a.Q1];
for (const [f, add] of [['./s03.mjs'], ['./s04.mjs'], ['./s05.mjs'], ['./s06.mjs'], ['./s07.mjs'], ['./s08.mjs']]) { try { const m = await import(f); Object.assign(WORLDS, m.W); LISTS.push(...(m.LISTS || [])); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export const prepare = (q) => measure(q, LISTS);
// the page: the picture itself is the page of the notebook. Rings on top, the detective's hand takes the lower corner and turns it over the top; the next place is an ink drawing that takes its colours
const PD = .72, RINGS = (o) => o <= 0 ? '' : `<g opacity="${o}" transform="translate(0 ${-70 * (1 - o)})">${P('M-20 -20 H1940 V22 H-20Z', 6, '#fdb528')}${[...Array(15).keys()].map((i) => P(`M${60 + i * 129} 52 V-10`, 20) + P(`M${60 + i * 129} 48 V-4`, 9, 'none', '#c9ced3')).join('')}</g>`;
const HAND = (x, y) => G(x, y, P('M-16 40 Q-40 0 -10 -22 Q16 -38 40 -14 Q62 10 44 52 L90 900 H-40Z', 8, '#161616') + P('M-52 250 L112 236 L170 1100 H-80Z', 8, '#d2a566') + P('M-56 250 L116 234 L120 290 L-56 306Z', 7, '#e2bb80'), 1.15);
export const TR = (t, i, S, shot) => { const s = S[i], n = S[i + 1]; let h;
  const u = t - s.at;
  if (s.type === 'page' && u < 1.5) { const f = ease(u / PD), ink = 1 - on(t, s.at + .45, .75); h = ink > 0 ? `<g style="filter:grayscale(${ink}) brightness(${1 + .75 * ink}) contrast(${1 + .1 * ink})">${shot(i, t)}</g>` : shot(i, t); if (f < 1) { const v = Math.cos(f * Math.PI / 2), c = 1080 * v; h += `<clipPath id="pgc"><rect width="1920" height="1080"/></clipPath><rect x="0" y="${c}" width="1920" height="${Math.min(150, 1080 - c)}" fill="#1a1233" opacity="${.22 * (1 - f)}"/><g transform="scale(1 ${Math.max(.002, v)})"><g clip-path="url(#pgc)">${shot(i - 1, s.at - .01 + Math.min(u, .3) * 0)}<rect width="1920" height="1080" fill="#1a1233" opacity="${.3 * f}"/></g></g>${P(`M0 ${c} H1920`, 8)}` + HAND(mix(1640, 1560, f), c - 20); } else h += HAND(1560, mix(0, -900, on(t, s.at + PD, .4))); h += RINGS(1 - on(t, s.at + .95, .4)); return h; }
  h = shot(i, t);
  if (s.type === 'fade' && u < .45) h += `<rect width="1920" height="1080" fill="#0d1026" opacity="${1 - ease(u / .45)}"/>`;
  if (n && n.type === 'fade' && n.at - t < .4) h += `<rect width="1920" height="1080" fill="#0d1026" opacity="${1 - ease((n.at - t) / .4)}"/>`;
  if (n && n.type === 'page' && n.at - t < .45) { const q = 1 - (n.at - t) / .45; h += HAND(mix(1760, 1640, ease(q)), mix(1500, 1060, ease(q))) + RINGS(ease(q)); }
  return h; };
