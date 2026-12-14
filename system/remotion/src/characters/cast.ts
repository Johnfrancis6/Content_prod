// The channel's character base: ./characters.json (data only; Franco approves descriptions).
import data from './characters.json';
import {CharacterDef} from './types';
import {HAIR, INK, SKIN} from './style';
import {rnd} from './anim';

export const CAST: CharacterDef[] = (data as any).characters;
export const byId = (id: string, variant?: string): CharacterDef => {
  const c = CAST.find((x) => x.id === id);
  if (!c) throw new Error(`character ${id} not in system/remotion/src/characters/characters.json`);
  if (!variant) return c;
  const v = c.variants?.[variant];
  if (!v) throw new Error(`character ${id} has no variant ${variant}`);
  // era / outfit variant: same person, a few traits overridden (hair, outfit, glasses…)
  return {...c, ...v, hair: {...c.hair, ...(v.hair ?? {})}, outfit: {...c.outfit, ...(v.outfit ?? {})}, id: `${c.id}@${variant}`} as CharacterDef;
};

/** Background extras: stable random characters from a seed (no approval needed: no real person, no speech). */
export const extra = (seed: number): CharacterDef => {
  const pick = <T,>(a: T[], k: number) => a[Math.floor(rnd(seed * 13 + k) * a.length) % a.length];
  const skins = Object.values(SKIN), hairs = Object.values(HAIR).filter((h) => h !== INK || rnd(seed) > 0.5);
  const tops = ['#3a86ff', '#ff006e', '#8338ec', '#fb5607', '#2a9d8f', '#e9c46a', '#264653', '#6c757d', '#e76f51'];
  return {
    id: `extra-${seed}`, name: `Extra ${seed}`, role: 'extra', description: 'generated extra',
    skin: pick(skins, 1), head: pick(['round', 'round', 'wide'] as const as any, 2),
    hair: {style: pick(['short', 'bob', 'curly', 'bald', 'ponytail', 'bun', 'buzz', 'slick'] as any, 3), color: pick(hairs, 4)},
    glasses: rnd(seed * 7) > 0.75 ? 'round' : undefined,
    outfit: {kind: pick(['tee', 'hoodie', 'suit', 'dress'] as any, 5), color: pick(tops, 6), shirt: '#fff'},
    default_expr: pick(['neutral', 'happy', 'blase'] as any, 7),
  } as CharacterDef;
};
