// 011: how a scene is written. A part = one place and what happens in it; its cams = shots, each a list of [second, x, y, zoom] eased one after the other.
import React from 'react';
import {Layer} from '../camera/camera';
import {Ev, Person as Base, Scene, keys, real, seg, walkX} from '../v008/lib';
import {Symbols} from '../characters/symbols';
import {s0} from './clock';
export * from '../v008/lib';
export {w, s0, s1} from './clock'; // this video's words win over 008's
export {Layer};
export type K = [number, number, number, number];
export type Part = {from: number; draw: React.FC<{t: number}>; cams: K[][]; note: string; ev?: Ev[]; hold?: boolean};
/** Cut just before a line. */
export const cut = (line: string, d = 0.3) => Math.max(0, s0(line) - d);
export const mk = (id: string, title: string, bg: string, parts: Part[]): Scene => ({
  id, title, bg, from: parts[0].from, ev: parts.flatMap((p) => p.ev ?? []),
  shots: parts.flatMap((p) => p.cams.map((c, i) => ({from: i ? c[0][0] : p.from, note: p.note, hold: p.hold, keys: c.map(([t, x, y, zoom], k) => [i === 0 && k === 0 ? p.from : t, {x, y, zoom}] as [number, {x: number; y: number; zoom: number}])}))),
  draw: ({t}) => { const p = parts.reduce((a, b) => (t >= b.from - 1e-6 ? b : a), parts[0]), D = p.draw; return <D t={t} />; },
});
export const Back: React.FC<{children: React.ReactNode; d?: number}> = ({children, d = 0.92}) => <Layer depth={d}>{children}</Layer>;

// ---------- acting (D-148, D-149): one gesture with a cause, one person after the other ----------
/** Holds a value, then moves to the next one in `d` seconds: mv(0.5, [3, -0.6], [5, 0.5]). */
export const mv = (v0: number, ...k: [number, number][]): [number, number][] => { let v = v0; const o: [number, number][] = [[-9, v0]]; for (const [a, b] of k) { o.push([a, v], [a + MOVE, b]); v = b; } return o; };
const MOVE = 0.35;
type Sym = [kind: 'question' | 'exclaim' | 'sweat' | 'anger' | 'stars' | 'idea', at: number, len?: number];
type Acts = {le?: number | [number, number][]; jolt?: (number | [number, number])[]; nod?: number[]; no?: number[]; sym?: Sym};
const val = (t: number, v: number | [number, number][] | undefined, d: number) => (v === undefined ? d : typeof v === 'number' ? v : keys(t, v));
/** The actor of 008, who also leans from the feet (le), recoils (jolt: time or [time, degrees]), nods, says no, and gets one comic symbol. Hands stay on what they hold. */
export const Person: React.FC<React.ComponentProps<typeof Base> & Acts> = ({le, jolt, nod, no, sym, hands, ...p}) => {
  const {t, x, y, s = 1, c, go, flip} = p, px = go ? walkX(c, x, s, t, go, flip) : x;
  const kick = (jolt ?? []).reduce((a: number, j) => { const [at, deg] = typeof j === 'number' ? [j, flip ? 7 : -7] : j, u = t - at; return u <= 0 || u > 1.1 ? a : a + deg * (u < 0.14 ? seg(u, 0, 0.14) : 1 - seg(u, 0.4, 1.1)); }, 0);
  const ang = val(t, le, 0) + kick, r = (-ang * Math.PI) / 180, back = (h?: [number, number, number?]) => h && ([px + (h[0] - px) * Math.cos(r) - (h[1] - y) * Math.sin(r), y + (h[0] - px) * Math.sin(r) + (h[1] - y) * Math.cos(r), h[2]] as [number, number, number?]);
  const dip = (nod ?? []).reduce((a, n) => { const u = (t - n) / 0.62; return u > 0 && u < 1 ? a + 11 * Math.pow(Math.sin(2 * Math.PI * u), 2) * (1 - 0.4 * u) : a; }, 0);
  const shake = (no ?? []).reduce((a, n) => { const u = (t - n) / 0.95; return u > 0 && u < 1 ? a + 0.5 * Math.sin(u * 4 * Math.PI) * (1 - u * 0.4) : a; }, 0);
  const tn = val(t, p.tn, 0), lk = val(t, p.lk, tn), eyes = Array.isArray(p.ex) ? p.ex.slice(1).some(([a]) => t >= a - 0.05 && t < a + 0.04) : false; // a blink hides each change of face
  const fx = sym ? [{kind: sym[0], t: t - sym[1], until: sym[2] ?? 1.5}] : p.fx, hat = !!sym && c.id.startsWith('cook') && (sym[0] === 'idea' || sym[0] === 'question'), k = real(c, s), m = flip ? -k : k; // the chef's hat fills the place of these two: drawn above or beside it
  return <g transform={ang ? `rotate(${ang} ${px} ${y})` : undefined}><Base {...p} tn={tn + shake} lk={lk} headDy={(p.headDy ?? 0) + dip} hands={hands && {L: back(hands.L), R: back(hands.R)}} fx={hat ? undefined : fx} {...(eyes ? {blink: 0.05} : {})} />{hat && <g transform={`translate(${px - 200 * m} ${y - 552 * k}) scale(${m} ${k}) translate(${sym![0] === 'idea' ? '0 -96' : '44 -6'})`}><Symbols fx={fx} flip={flip} /></g>}</g>;
};
