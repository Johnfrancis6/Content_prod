import {seg} from '../v008/lib';
export * from './lib';
import {w as w_, s0 as s0_, s1 as s1_} from './clock';
/** Short ids: w('1.1.2', 'Sony') = line L01.01.02. */
const L = (k: string) => 'L' + k.split('.').map((x) => x.padStart(2, '0')).join('.');
export const w = (k: string, word: string, n = 1, end = false) => w_(L(k), word, n, end);
export const s0 = (k: string) => s0_(L(k));
export const s1 = (k: string) => s1_(L(k));
export const cut = (k: string, d = 0.3) => Math.max(0, s0(k) - d);
// D-148, acting: a gesture has a cause, the others answer one after the other, nothing loops.
/** Rises at a, falls back at b: a glance, a lean, a nod (0 → v → 0). */
export const up = (t: number, a: number, b: number, v = 1, q = 0.22) => v * (seg(t, a, a + q) - seg(t, b, b + q * 1.6));
/** Leans what it holds round the feet (x, y): r > 0 leans to the right. */
export const Lean: React.FC<{x: number; y: number; r: number; children: React.ReactNode}> = ({x, y, r, children}) => <g transform={`rotate(${r} ${x} ${y})`}>{children}</g>;
/** Two quick head shakes from a, then still. */
export const no2 = (t: number, a: number, v = 0.5) => (t > a && t < a + 0.9 ? Math.sin(((t - a) / 0.9) * Math.PI * 4) * v : 0);
