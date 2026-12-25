// Look 'sticker3' = base 2.1, from 006 (D-116, Franco 2026-12-22: "augmenter la caricature … un peu ludique … un peu plus reconnaissable …
// une taille légèrement augmentée"): sticker2 + bigger head and figure, a real nose, ears, stronger expressions, and each
// person's known traits pushed (D-106: recognisable, never humiliating). sticker and sticker2 are untouched.
import React from 'react';
import {FACE, INK, LW, shade} from './style';
import {L, P, lw} from './parts';
import {CharacterDef, HairStyle} from './types';

export type Cari = {
  figure?: number; // whole character, feet planted
  head?: [number, number]; // head scale from the neck
  face?: string; // own head outline (same skull width as the base shapes)
  hair?: [number, number]; // hair volume, from the hairline
  hairStyle?: HairStyle;
  skin?: string;
  nose?: 'button' | 'round' | 'long' | 'wide';
  noseK?: number;
  ears?: number; // 0 = hidden by the hair
  brow?: number; // brow weight multiplier
  browsKind?: {weight?: number; color?: string};
  mouth?: number;
  eye?: number;
  glasses?: number;
  cheeks?: number; // blush opacity
  creases?: boolean; // smile lines
  jowls?: boolean;
  cleft?: boolean;
  freckles?: boolean;
  lashes?: boolean;
  earrings?: string;
  eyePatches?: string; // lighter skin around the eyes
  tieLong?: boolean;
  leather?: boolean;
  pearls?: boolean;
  lab?: boolean; // white lab coat: buttons, pockets, small flag patch (007)
};

// 0 = sticker2 proportions, 1 = the full values below. One dial for Franco's "plus" / "moins".
export const STRENGTH = 0.55;
const dial = (v: number) => 1 + (v - 1) * STRENGTH;

export const CARI_BASE: Required<Pick<Cari, 'figure' | 'head' | 'hair' | 'nose' | 'noseK' | 'ears' | 'brow' | 'mouth' | 'eye' | 'glasses' | 'cheeks'>> = {
  figure: 1.06, head: [1.08, 1.08], hair: [1.03, 1.1], nose: 'round', noseK: 1, ears: 1, brow: 1.35, mouth: 1.18, eye: 1, glasses: 1, cheeks: 0.28,
};

// head outlines: the skull stays where the hair expects it, the jaw makes the person
const SQUARE_JAW = 'M82 160 Q82 56 200 54 Q318 56 318 160 Q320 216 312 246 Q300 292 250 304 Q200 312 150 304 Q100 292 88 246 Q80 216 82 160 Z';
const LONG_THIN = 'M90 160 Q86 56 200 54 Q314 56 310 160 Q314 222 286 270 Q256 314 200 314 Q144 314 114 270 Q86 222 90 160 Z';
const JOWLY = 'M80 160 Q80 58 200 56 Q320 58 320 160 Q342 224 318 264 Q284 306 200 306 Q116 306 82 264 Q58 224 80 160 Z';
const PEAR = 'M82 160 Q82 58 200 56 Q318 58 318 160 Q336 214 312 256 Q276 298 200 298 Q124 298 88 256 Q64 214 82 160 Z';
const HEART = 'M80 164 Q80 58 200 56 Q320 58 320 164 Q320 218 284 258 Q246 296 200 296 Q154 296 116 258 Q80 218 80 164 Z';

export const CARI: Record<string, Cari> = {
  blase: {hair: [1.1, 1.28], nose: 'long', noseK: 0.9, face: HEART},
  founder: {hair: [1.06, 1.16], nose: 'button', freckles: true, lashes: true, cheeks: 0.42, eye: 1.08, ears: 0.8},
  ceo: {face: SQUARE_JAW, cleft: true, nose: 'wide', noseK: 1.05, hair: [1.04, 1.24], creases: true},
  investor: {head: [1.12, 1.18], nose: 'round', noseK: 1.35, ears: 1.25, brow: 1.8, browsKind: {weight: 7, color: '#f1f1f1'}},
  engineer: {hair: [1.14, 1.32], glasses: 1.1, nose: 'button', noseK: 1.15, ears: 0},
  journalist: {hair: [1.08, 1.14], nose: 'long', noseK: 0.85, lashes: true, earrings: '#d62828', ears: 0},
  // long square jaw + strong cleft chin + tall swept hair + flat brows
  'elon-musk': {face: SQUARE_JAW, head: [1.08, 1.18], hair: [1.02, 1.22], nose: 'wide', noseK: 1.05, brow: 1.5, cleft: true, creases: true, eye: 0.9, cheeks: 0.15},
  // high silver sweep, big glasses, wide smile with creases, zipped leather jacket
  'jensen-huang': {face: PEAR, hair: [1.05, 1.36], glasses: 1.04, nose: 'wide', noseK: 1.1, mouth: 1.35, creases: true, leather: true, browsKind: {weight: 6}},
  'colette-kress': {face: HEART, hair: [1.08, 1.18], nose: 'button', lashes: true, earrings: '#f4efe6', pearls: true, ears: 0},
  'harvey-jones': {face: LONG_THIN, head: [1.06, 1.2], nose: 'long', noseK: 1.25, ears: 1.45, brow: 1.7, browsKind: {weight: 7, color: '#eeeeee'}, creases: true},
  // golden swoop, tanned skin with paler eye area, small pursed mouth, jowls, very long tie
  'donald-trump': {face: JOWLY, head: [1.14, 1.12], hairStyle: 'swoop', hair: [1.05, 1.12], skin: '#f0a868', eyePatches: '#f9d3ac', browsKind: {weight: 8, color: '#e8c04a'}, nose: 'wide', noseK: 1.1, mouth: 0.86, eye: 0.82, jowls: true, tieLong: true, cheeks: 0.2},
  'chris-malachowsky': {face: PEAR, hair: [1.06, 1.3], nose: 'round', noseK: 1.25, mouth: 1.35, cheeks: 0.42},
  'curtis-priem': {face: LONG_THIN, head: [1.05, 1.18], hair: [1.03, 1.2], glasses: 1.12, nose: 'long', noseK: 1.15, ears: 1.2},
  'tim-cook': {face: LONG_THIN, head: [1.02, 1.17], hair: [1, 1.08], nose: 'long', noseK: 1.05, ears: 1.2, creases: true, glasses: 0.96, cheeks: 0.15},
  // huge black glasses, bushy white brows over them, jowls, big ears
  'warren-buffett': {face: JOWLY, head: [1.14, 1.12], hair: [1.02, 1.14], glasses: 1.1, brow: 1.7, nose: 'round', noseK: 1.4, ears: 1.5, jowls: true, creases: true, mouth: 1.3, cheeks: 0.4},
  // messy waves, very big round eyes, raised brows, slim face, long narrow nose
  'sam-altman': {face: LONG_THIN, head: [1.1, 1.14], hair: [1.06, 1.2], nose: 'long', noseK: 1.1, ears: 1.25, brow: 1.4, eye: 1.05, mouth: 0.95, cheeks: 0.22},
  // high bare forehead, heavy brows, strong nose, stubble
  'ilya-sutskever': {face: SQUARE_JAW, head: [1.06, 1.22], hair: [1.0, 1.04], nose: 'wide', noseK: 1.2, ears: 1.4, brow: 1.7, eye: 0.9, creases: true, cheeks: 0.12},
  // long brown hair, wide bright smile, strong brows
  'sarah-friar': {face: HEART, head: [1.06, 1.12], hair: [1.05, 1.12], nose: 'long', noseK: 0.85, lashes: true, brow: 1.5, mouth: 1.3, ears: 0, cheeks: 0.35},
  // messy black locks, one raised brow, lab coat; an invented engineer with a false name badge (007)
  'cn-engineer': {face: HEART, hair: [1.08, 1.2], nose: 'button', noseK: 1.1, ears: 1, brow: 1.4, eye: 1.05, cheeks: 0.3, lab: true},
  // thick black hair falling forward, broad face, heavy brows, 1980s suit
  'hiroo-kinoshita': {face: PEAR, head: [1.12, 1.08], hair: [1.05, 1.22], nose: 'wide', noseK: 1.05, ears: 1.15, brow: 1.6, eye: 0.92, cheeks: 0.2},
  // long face, strong jaw, short brown hair, thin smile with creases
  'christophe-fouquet': {face: LONG_THIN, head: [1.05, 1.2], hair: [1.02, 1.16], nose: 'long', noseK: 1.25, ears: 1.35, brow: 1.45, eye: 0.92, creases: true, cheeks: 0.15},
  // short blonde hair with a swept fringe, round soft face, gold earrings, calm half-smile
  'robyn-denholm': {head: [1.08, 1.08], hair: [1.05, 1.12], nose: 'round', noseK: 0.95, lashes: true, earrings: '#e0a92e', ears: 0, brow: 1.15, browsKind: {weight: 5, color: '#8a6237'}, eye: 0.95, creases: true, cheeks: 0.32},
  'seabury-stanton': {face: LONG_THIN, head: [1.04, 1.22], hair: [1, 1.12], nose: 'long', noseK: 1.4, ears: 1.25, brow: 1.7, browsKind: {weight: 7, color: '#eeeeee'}, cheeks: 0.12},
};

const NOSES = ['button', 'round', 'long', 'wide'] as const;
export const cariOf = (def: CharacterDef): Cari & typeof CARI_BASE => {
  const [id, variant] = def.id.split('@');
  let c: Cari = CARI[id] ?? {};
  if (def.id.startsWith('extra-')) {
    const n = Number(def.id.slice(6)) || 0;
    c = {nose: NOSES[n % 4], noseK: 0.9 + (n % 3) * 0.2, ears: 0.9 + (n % 4) * 0.15};
  }
  // era / outfit variants keep the proportions, but their own hair, skin and brows
  if (variant) c = {...c, hairStyle: undefined, browsKind: undefined, leather: undefined};
  const hidden = ['bob', 'long'].includes(def.hair.style);
  const m = {...CARI_BASE, ...c, ears: c.ears ?? (hidden ? 0 : CARI_BASE.ears)};
  const two = ([a, b]: [number, number]): [number, number] => [dial(a), dial(b)];
  return {...m, head: two(m.head), hair: [dial(m.hair[0]), 1 + (m.hair[1] - 1) * 0.75], noseK: 0.68 * dial(m.noseK), ears: m.ears ? 0.72 * dial(m.ears) : 0, mouth: dial(m.mouth), cheeks: m.cheeks * 0.75};
};
export const cariDef = (def: CharacterDef): CharacterDef => {
  const c = cariOf(def);
  return {...def, skin: c.skin ?? def.skin, hair: {...def.hair, style: c.hairStyle ?? def.hair.style}, brows: c.browsKind ?? def.brows, browScale: c.brow};
};

// raised arms reach past the bigger head (1 = arms hanging down); continuous in the angle, so gestures stay smooth
export const armReach = (a: number) => {
  const up = Math.max(0, Math.min(1, (Math.abs(a) - 30) / 60)), high = Math.max(0, Math.min(1, (Math.abs(a) - 110) / 50));
  return 1 + 0.3 * up - 0.2 * high;
};
// scale around a point
export const about = (sx: number, sy: number, x: number, y: number) => `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`;

export const CariHead: React.FC<{def: CharacterDef; c: Cari; base: React.ReactNode}> = ({def, c, base}) => {
  const k = c.ears ?? 1;
  const ear = (x: number, m: number) => (
    <g transform={`translate(${x} 190) scale(${m * k} ${k})`}>
      {P('M0 -22 Q-30 -34 -34 -4 Q-34 22 -4 24 Z', def.skin, LW * 0.8)}
      {L('M-8 -12 Q-24 -14 -22 4', 4, shade(def.skin, 0.7))}
    </g>
  );
  return <>{k > 0 && <>{ear(90, 1)}{ear(310, -1)}</>}{c.earrings && <>{[80, 320].map((x) => <circle key={x} cx={x} cy={232} r={10} fill={c.earrings} stroke={INK} style={{strokeWidth: lw(4)}} />)}</>}{c.face ? P(c.face, def.skin, LW) : base}</>;
};

export const Nose: React.FC<{c: Cari; skin: string; x: number; y: number; turn: number}> = ({c, skin, x, y, turn}) => {
  const f = shade(skin, 0.93), k = c.noseK ?? 1;
  const d = {
    button: 'M-10 -4 Q-14 10 0 11 Q14 10 10 -4',
    round: 'M-12 -10 Q-24 12 0 14 Q24 12 12 -10',
    long: 'M-7 -30 Q-12 -8 -16 4 Q-14 17 2 16 Q20 15 15 2 Q9 -10 7 -30',
    wide: 'M-9 -18 Q-12 -6 -21 2 Q-24 14 -8 12 Q0 18 8 12 Q24 14 21 2 Q12 -6 9 -18',
  }[c.nose ?? 'round'];
  return <g transform={`translate(${x + 5 * turn} ${y}) scale(${k})`}>{P(d, f, 5)}</g>;
};

// drawn on the skin, under the eyes and mouth
export const FaceUnder: React.FC<{c: Cari; skin: string; mx: number; my: number; at: [[number, number], [number, number]]; happy: boolean}> = ({c, skin, mx, my, at, happy}) => {
  const dark = shade(skin, 0.74);
  return (
    <>
      {c.eyePatches && at.map(([x, y], i) => <ellipse key={i} cx={x} cy={y + 2} rx={36} ry={33} fill={c.eyePatches} />)}
      {[-1, 1].map((s) => <ellipse key={s} cx={mx + s * 74} cy={my - 18} rx={happy ? 22 : 18} ry={happy ? 14 : 11} fill="#ee5a52" opacity={(c.cheeks ?? 0.28) * (happy ? 1.4 : 1)} />)}
      {c.freckles && [-1, 1].map((s) => <g key={s} fill={dark}>{[[-10, -4], [2, 2], [12, -5]].map(([a, b], i) => <circle key={i} cx={mx + s * 70 + a} cy={my - 20 + b} r={3} />)}</g>)}
      {c.creases && <>{L(`M${mx - 40} ${my - 26} Q${mx - 60} ${my - 8} ${mx - 50} ${my + 10}`, 4, dark)}{L(`M${mx + 40} ${my - 26} Q${mx + 60} ${my - 8} ${mx + 50} ${my + 10}`, 4, dark)}</>}
      {c.jowls && <>{L(`M${mx - 58} ${my + 26} Q${mx - 40} ${my + 42} ${mx - 24} ${my + 34}`, 4, dark)}{L(`M${mx + 58} ${my + 26} Q${mx + 40} ${my + 42} ${mx + 24} ${my + 34}`, 4, dark)}</>}
      {c.cleft && L(`M${mx - 1} ${my + 44} Q${mx + 5} ${my + 53} ${mx - 1} ${my + 62}`, 5, dark)}
    </>
  );
};
export const Lashes: React.FC<{at: [[number, number], [number, number]]; k: number}> = ({at, k}) => (
  <>{at.map(([x, y], i) => { const s = i ? 1 : -1; return <g key={i}>{L(`M${x + s * 24 * k} ${y - 18} l${s * 13} -9 M${x + s * 28 * k} ${y - 6} l${s * 14} -3`, 5)}</g>; })}</>
);

// drawn on the clothes (front view)
export const BodyExtras: React.FC<{c: Cari; def: CharacterDef}> = ({c, def}) => (
  <>
    {c.lab && <>
      {L('M200 336 L200 446', 4)}
      {[360, 392, 424].map((y) => <circle key={y} cx={208} cy={y} r={3.5} fill={INK} />)}
      {L('M154 408 H184 M218 408 H246', 4.5)}
      <g transform="translate(172 372)">
        <rect x={-15} y={-10} width={30} height={20} rx={2} fill="#de2910" stroke={INK} style={{strokeWidth: lw(3)}} />
        <path d="M-7 -7 l1.6 3.4 3.7 .4 -2.8 2.5 .8 3.7 -3.3 -1.9 -3.3 1.9 .8 -3.7 -2.8 -2.5 3.7 -.4Z" fill="#ffde00" />
        {[[2, -6], [5, -3], [5, 1], [2, 4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.3} fill="#ffde00" />)}
      </g>
    </>}
    {c.tieLong && P('M192 284 L208 284 L219 446 L200 478 L181 446Z', def.outfit.tie ?? '#c1121f', 5)}
    {c.pearls && [-34, -23, -12, 0, 12, 23, 34].map((dx) => <circle key={dx} cx={200 + dx} cy={300 - (dx * dx) / 60} r={6} fill="#fffaf0" stroke={INK} style={{strokeWidth: lw(2.5)}} />)}
    {c.leather && <>
      {P('M158 266 L140 300 L176 330 L196 340 Z M242 266 L262 300 L226 330 L206 340 Z', '#34343a', 5)}
      {L('M204 342 L214 442', 7, '#c9ced4')}{L('M204 342 L214 442', 2, INK)}
      {L('M154 352 Q148 390 152 424 M248 350 Q254 384 250 416', 5, '#6d6d78')}
      {L('M160 396 L186 388 M228 388 L246 394', 4.5, '#c9ced4')}
    </>}
  </>
);
export const FACE3 = {mouthDy: 14, noseDy: -8, browDy: -13, amp: 1.35, gap: 34, gapGlasses: 46, eyeY: FACE.eyeY};
