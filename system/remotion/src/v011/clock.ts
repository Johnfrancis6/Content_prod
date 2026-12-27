// 011: one clock, the film's. w('L01.01.01', 'plane') = the second this word starts (n = which time it is said; end = its end).
import data from '../../../../videos/011-china-nvidia/04_audio/words.json';
type W3 = [string, number, number];
const B = data as unknown as Record<string, W3[]>;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$%]/g, '');
export const w = (line: string, word: string, n = 1, end = false): number => {
  const all = B[line] ?? [], h = all.filter((x) => norm(x[0]) === norm(word))[n - 1] ?? all.filter((x) => x[0].toLowerCase().startsWith(`${word.toLowerCase()}-`))[n - 1]; // "eighty" finds "eighty-four"
  if (!h) throw new Error(`${line}: no word "${word}" (${n}) in: ${(B[line] ?? []).map((x) => x[0]).join(' ')}`);
  return h[end ? 2 : 1];
};
export const s0 = (l: string) => B[l][0][1];
export const s1 = (l: string) => B[l][B[l].length - 1][2];
