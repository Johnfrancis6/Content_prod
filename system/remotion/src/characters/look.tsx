// Character look (D-112, 2026-12-21). Same parts, poses and acting API; only the rendering changes.
//   'sticker' (base v1, D-92): thick clean outline, flat bright fills. Default: 003 and 004 stay as they are.
//   'ink'     (base v2, D-112, from 005): clean, sharp hand-drawn ink line (never wobbly, Franco 2026-12-21),
//             flat fills with a light marker texture, colours mapped to the channel palette (palette.ts, provisional).
// Choose it per scene with <CharacterLook.Provider value="ink"> or per character with the `drawStyle` prop.
// Lines stay sharp and still (INK_LOOK.wobble = 0). `boil` only matters if a scene sets a wobble on purpose.
import React, {createContext} from 'react';
import {INK_LOOK, PALETTE_V2_SWATCHES} from './palette';
import {CharacterDef} from './types';

export type Look = 'sticker' | 'sticker2' | 'sticker3' | 'ink' | 'plain';
// 'plain' (D-117, from 006): anonymous people only, never set by hand: anon() in plain.tsx carries it, whatever the scene's look.
// 'sticker3' (base 2.1, from 006, D-116): sticker2 with a stronger, playful caricature; see caricature.tsx.
export const isRetouch = (l: Look) => l === 'sticker2' || l === 'sticker3';
// 'sticker2' (D-113, 2026-12-21, from 005 after Franco's OK): the sticker base retouched from Franco's reference
// screenshots (wddrive:channel/style/refs/): big round white eyes with a black pupil that can look around,
// thinner outline, small hands; same parts, poses, colours and acting API.
export const RETOUCH = {line: 0.85, hand: 0.65, eye: {rx: 28, ry: 32, pupil: 12, look: 12, gap: 31}};
export const CharacterLook = createContext<Look>('sticker');

// stable small integer from a string (character id) for the noise seed
export const hashSeed = (s: string) => {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
  return h + 1;
};
// opt-in "boiling line": a new noise seed `rate` times per second (2–4 reads as hand-drawn, 0 = still)
export const boilSeed = (frame: number, fps = 30, rate = 3) => (rate > 0 ? Math.floor((frame / fps) * rate) % 3 : 0);

const hex = (c: string): [number, number, number] | null => {
  const m = /^#([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
// nearest palette swatch (weighted RGB distance, "redmean"); non-hex colours are kept
export const toPalette = (c: string | undefined): string | undefined => {
  if (!c) return c;
  const a = hex(c);
  if (!a) return c;
  let best = c, bd = Infinity;
  for (const s of PALETTE_V2_SWATCHES) {
    const b = hex(s)!;
    const rm = (a[0] + b[0]) / 2;
    const d = (2 + rm / 256) * (a[0] - b[0]) ** 2 + 4 * (a[1] - b[1]) ** 2 + (2 + (255 - rm) / 256) * (a[2] - b[2]) ** 2;
    if (d < bd) { bd = d; best = s; }
  }
  return best;
};
// clothes and accessories take the palette; skin and hair keep their own colours (people stay recognisable)
export const inkDef = (def: CharacterDef): CharacterDef => {
  const o = def.ink ?? {};
  return {
    ...def,
    outfit: {...def.outfit, color: o.color ?? toPalette(def.outfit.color)!, shirt: o.shirt ?? toPalette(def.outfit.shirt), tie: o.tie ?? toPalette(def.outfit.tie)},
    accent: o.accent ?? toPalette(def.accent),
    browScale: INK_LOOK.brows,
  };
};

// The filter: (1) optional displacement (INK_LOOK.wobble, 0 by default: sharp lines); (2) multiply the fills by a
// streaky noise → marker strokes. Defined inside each character's <g> (ids repeat with identical content: harmless).
export const inkFilterId = (seed: number) => `wd-ink-${seed}`;
export const InkFilter: React.FC<{seed: number}> = ({seed}) => (
  <defs>
    <filter id={inkFilterId(seed)} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency={INK_LOOK.wobbleFreq} numOctaves={2} seed={seed} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={INK_LOOK.wobble} xChannelSelector="R" yChannelSelector="G" result="w" />
      <feTurbulence type="fractalNoise" baseFrequency={INK_LOOK.streakFreq} numOctaves={1} seed={seed + 11} result="s" />
      <feColorMatrix in="s" type="matrix"
        values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${INK_LOOK.streak} 0 0 0 ${-INK_LOOK.streak * 0.45}`} result="sa" />
      <feComposite in="sa" in2="w" operator="in" result="streaks" />
      <feMerge><feMergeNode in="w" /><feMergeNode in="streaks" /></feMerge>
    </filter>
  </defs>
);
