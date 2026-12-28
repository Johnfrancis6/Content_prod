// 013, acting (D-148): a change of mood is seen in the body, not only on the face; people in a group answer one after the other.
import React from 'react';
import {Person as Base, PersonProps, clamp, keys, lerp, rnd, seg} from '../v008/lib';
import type {ExprName} from '../characters/types';
import {anon} from '../characters/plain';
type At<T> = [number, T][];
type P = PersonProps & {ln?: [number, number][]};
/** 0 → 1 → 0 around t0: quick out, slower back. */
export const kick = (t: number, t0: number, up = 0.16, hold = 0.25, down = 0.45) => t < t0 ? 0 : seg(t, t0, t0 + up) * (1 - seg(t, t0 + up + hold, t0 + up + hold + down));
/** One "no" with the head: two swings that die out. */
export const no = (t: number, t0: number, k = 0.55) => t < t0 || t > t0 + 1.1 ? 0 : k * Math.sin((t - t0) * 12) * (1 - (t - t0) / 1.1);
const react = (t: number, ex: P['ex'], look: number) => {
  const o = {tilt: 0, head: 0, lean: 0, body: 0};
  if (!ex || typeof ex === 'string') return o;
  const i = ex.reduce((b, k, j) => (t >= k[0] ? j : b), 0); if (i < 1) return o;       // the first mood is no reaction
  const [t0, m] = ex[i], d = look < -0.05 ? -1 : 1, on = seg(t, t0, t0 + 0.3), k = kick(t, t0);
  if (ex[i - 1][1] === m) return o;
  if (m === 'surprised' || m === 'shout') return {tilt: -5 * d * k, head: -10 * k, lean: -7 * d * k, body: 0};     // back from what he sees
  if (m === 'laugh') { const u = clamp((t - t0) / 1.3); return {tilt: -6 * d * on * (1 - 0.6 * u), head: 0, lean: -2 * d * on, body: 9 * Math.abs(Math.sin((t - t0) * 11)) * (1 - u)}; }
  if (m === 'sad' || m === 'worried') return {tilt: 5 * d * on, head: (m === 'sad' ? 11 : 6) * on, lean: 0, body: 0};   // the head drops and stays down
  if (m === 'skeptic' || m === 'suspicious') return {tilt: -7 * d * on, head: 0, lean: 3 * d * on, body: 0};           // leans in to see
  if (m === 'smug') return {tilt: -5 * d * on, head: -4 * on, lean: -3 * d * on, body: 0};
  if (m === 'blase') return {tilt: 3 * d * on, head: 5 * on, lean: 0, body: 6 * k};
  if (m === 'happy' || m === 'greedy') return {tilt: 0, head: -7 * k, lean: 2 * d * k, body: 0};
  return o;
};
/** 008's Person, with its reactions; ln: own lean around the feet, degrees. Whoever holds something keeps his body still: only the head answers. */
export const Person: React.FC<P> = ({ln, ...p}) => {
  const lk = p.lk ?? p.tn, look = (p.flip ? -1 : 1) * (lk === undefined ? 0 : typeof lk === 'number' ? lk : keys(p.t, lk)), r = react(p.t, p.ex, look);
  const free = !p.hands && !p.sit && !p.go && !p.feet, a = (free ? r.lean : 0) + (ln ? keys(p.t, ln) : 0), tl = p.tl === undefined ? 0 : typeof p.tl === 'number' ? p.tl : keys(p.t, p.tl);
  const el = <Base {...p} tl={tl + (p.flip ? -1 : 1) * r.tilt} headDy={(p.headDy ?? 0) + r.head} bodyDy={(p.bodyDy ?? 0) + (p.sit ? 0 : r.body)} />;
  return Math.abs(a) > 0.01 ? <g transform={`rotate(${a} ${p.x} ${p.y})`}>{el}</g> : el;
};
type CrowdP = {t: number; seed: number; n: number; x0: number; x1: number; y: number; s: number; dim?: boolean; turn?: number; ex?: ExprName | At<ExprName>; look?: [number, number][]; beats?: (i: number) => P['beats']; fx?: (i: number) => P['fx']};
/** 008's crowd (same people, same places); each one a little later than the one before. */
export const Crowd: React.FC<CrowdP> = ({t, seed, n, x0, x1, y, s, dim, turn = 0, ex, look, beats, fx}) => <>{Array.from({length: n}, (_, i) => {
  const q = seed + i, x = lerp(x0, x1, n > 1 ? i / (n - 0.5) : 0.5) + (rnd(q) - 0.5) * 26, late = ((i * 5) % n) * 0.11;
  const shift = <T,>(k: At<T>) => k.map(([a, v], j) => [j ? a + late : a, v] as [number, T]);
  return <Person key={q} c={anon(q, {dim})} x={x} y={y + (rnd(q + 9) - 0.5) * 14} s={s} t={t} seed={q} tn={look ? shift(look) : turn} ex={Array.isArray(ex) ? shift(ex) : ex} sh={0.16} beats={beats?.(i)} fx={fx?.(i)} />; })}</>;
