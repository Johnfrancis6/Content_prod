export * from './lib';
import {w as w_, s0 as s0_, s1 as s1_} from './clock';
/** Short ids: w('1.1.2', 'Sony') = line L01.01.02. */
const L = (k: string) => 'L' + k.split('.').map((x) => x.padStart(2, '0')).join('.');
export const w = (k: string, word: string, n = 1, end = false) => w_(L(k), word, n, end);
export const s0 = (k: string) => s0_(L(k));
export const s1 = (k: string) => s1_(L(k));
export const cut = (k: string, d = 0.3) => Math.max(0, s0(k) - d);
