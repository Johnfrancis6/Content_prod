// The scenes were drawn on voice v1. Voice v3 (2026-12-26) adds lines: this file is the only place that knows both clocks.
// Old clock = every plain number and w() in the scenes. New clock = the film; written W('L..','word') or N(seconds) in shots and events, and `T` in a draw.
import v1 from './voice_v1.json';
import v3 from '../../../../videos/008-tesla-spacex/04_audio/words.json';
type W3 = [string, number, number];
const A = v1 as unknown as Record<string, W3[]>, B = v3 as unknown as Record<string, W3[]>;
const MOVED: Record<string, string> = {'L02.01.02': 'L02.01.04', 'L02.01.03': 'L02.01.05'}; // same words, new id
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$%']/g, '');
const NEW = 1e4;
export const N = (T: number) => NEW + T;
export const say = (line: string, word: string, n = 1, end = false) => { const h = B[line].filter((x) => norm(x[0]) === norm(word))[n - 1]; if (!h) throw new Error(`${line}: no word "${word}"`); return h[end ? 2 : 1]; };
export const W = (line: string, word: string, n = 1, end = false) => N(say(line, word, n, end));
// old second, new second. By hand: the cuts next to an added line.
const pts: [number, number][] = [[27.74, 27.74], [27.75, 32.95], [33.0, 47.3], [414.94, 432.45], [414.95, 432.46], [433.34, 456.42], [433.35, 456.43]];
for (const k of Object.keys(A)) { const a = A[k], b = B[MOVED[k] ?? k];
  if (k === 'L02.01.01') { pts.push([28.3, 34.6]); for (const q of ['Same', 'look']) pts.push([a.find((x) => norm(x[0]) === norm(q))![1], say(k, q)]); pts.push([a[a.length - 1][2], b[b.length - 1][2]]); continue; }
  pts.push([a[0][1], b[0][1]], [a[a.length - 1][2], b[b.length - 1][2]]); }
pts.sort((x, y) => x[0] - y[0]);
const at = (t: number, i: 0 | 1, o: 0 | 1) => { const n = pts.length; if (t <= pts[0][i]) return t + pts[0][o] - pts[0][i]; if (t >= pts[n - 1][i]) return t + pts[n - 1][o] - pts[n - 1][i];
  let k = 1; while (pts[k][i] < t) k++; const a = pts[k - 1], b = pts[k]; return b[i] - a[i] < 1e-6 ? b[o] : a[o] + (b[o] - a[o]) * (t - a[i]) / (b[i] - a[i]); };
export const toNew = (t: number) => t >= NEW ? t - NEW : at(t, 0, 1);
export const toOld = (T: number) => at(T, 1, 0);
/** Film second being drawn: breathing and blinking follow it, so nobody freezes where the old clock runs slowly. */
export const LIVE = {T: 0};
