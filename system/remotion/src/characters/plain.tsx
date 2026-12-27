// Anonymous people (D-117, Franco 2026-12-23, from 006): simple black-and-white stickers. White round head with a
// grey crescent, dot eyes, black/grey/white clothes. Colour is kept for the named characters and the key objects,
// so the eye goes to them. `dim` = background crowd (dark greys). Same poses, expressions and acting API as the cast.
import React from 'react';
import {rnd} from './anim';
import {FACE, INK, LW, SHOULDER, ARM} from './style';
import {Brows, Eye, L, LipShape, Mouth, P, hairLayers} from './parts';
import {ArmPose, CharacterDef, Expr, HairStyle, HandKind} from './types';

const WHITE = '#ffffff', DIM = '#55565b';
type AnonOpts = {dim?: boolean; hair?: HairStyle | 'none'; outfit?: Partial<CharacterDef['outfit']>; glasses?: CharacterDef['glasses']; beard?: 'moustache'};
/** A stable anonymous person from a seed (no approval needed). Half of them have no hair; options force a trait. */
export const anon = (seed: number, o: AnonOpts = {}): CharacterDef => {
  const pick = <T,>(a: T[], k: number) => a[Math.floor(rnd(seed * 17 + k) * a.length) % a.length];
  const hair = o.hair ?? pick(['none', 'none', 'none', 'short', 'bob', 'bun', 'ponytail'] as (HairStyle | 'none')[], 1);
  const kind = pick(['suit', 'suit', 'tee', 'hoodie'] as CharacterDef['outfit']['kind'][], 2);
  const color = o.dim ? pick(['#1f1f22', '#2a2a2e'], 3) : kind === 'suit' ? pick(['#2b2b2e', '#6f7074'], 3) : pick(['#ffffff', '#b9babd', '#3a3a3e'], 3);
  return {
    id: `anon-${seed}`, name: `Anon ${seed}`, role: 'extra', description: 'anonymous, black and white', plain: o.dim ? 'dim' : 'light',
    skin: o.dim ? DIM : WHITE, head: 'round', hair: {style: hair === 'none' ? 'bald' : hair, color: INK}, accent: '#8a8b8f',
    beard: o.beard, glasses: 'glasses' in o ? o.glasses : (!o.dim && rnd(seed * 7 + 2) > 0.8 ? 'round' : undefined),
    outfit: {kind, color, shirt: o.dim ? DIM : WHITE, tie: kind === 'suit' ? (o.dim ? INK : pick(['#161616', '#8a8b8f'], 4)) : undefined, ...o.outfit},
    default_expr: 'neutral',
  } as CharacterDef;
};

const HEAD = 'M78 172 A122 110 0 1 1 322 172 A122 110 0 1 1 78 172 Z';
export const PlainHead: React.FC<{def: CharacterDef}> = ({def}) => (
  <>
    {P(HEAD, def.skin)}
    {P('M262 77 A122 110 0 0 1 262 267 Q312 172 262 77Z', def.plain === 'dim' ? '#434449' : '#b4b5b9')}
    {P(HEAD, 'none', LW)}
    {/* 009: the Salesman (cast.json CH02), pink cheeks; his 1962 variant wears a hat */}
    {(def.id.startsWith('salesman') || def.id.startsWith('grandma')) && <><ellipse cx={116} cy={214} rx={19} ry={12} fill="#f6a5b8" /><ellipse cx={270} cy={214} rx={19} ry={12} fill="#f6a5b8" /></>}
    {/* 011: the Cook (cast.json CH01), pink cheeks and a chef's hat; "burnt" = soot where the flame passed */}
    {def.id.startsWith('cook') && <>{!def.id.endsWith('-back') && <><ellipse cx={116} cy={214} rx={19} ry={12} fill="#f6a5b8" /><ellipse cx={270} cy={214} rx={19} ry={12} fill="#f6a5b8" /></>}{P('M112 78 Q60 40 92 -14 Q120 -52 162 -34 Q200 -84 246 -36 Q300 -48 314 4 Q328 48 288 78Z', '#ffffff', LW)}{P('M292 -36 Q330 40 288 78 L262 78 Q300 30 268 -40Z', '#d5d6da', 0)}{P('M106 66 Q200 40 294 66 L290 104 Q200 78 110 104Z', '#ffffff', LW)}</>}
    {def.id.includes('burnt') && <><path d="M92 122 Q130 96 176 116 Q230 98 304 124 Q300 150 262 142 Q204 158 150 144 Q104 154 92 122Z" fill="#3a3a3e" opacity={0.82} /><path d="M120 60 Q150 10 190 40 Q240 0 270 50 Q230 70 190 58 Q150 76 120 60Z" fill="#3a3a3e" opacity={0.7} /></>}
    {def.id === 'salesman-60' && <>{P('M104 84 Q106 0 140 -8 Q200 14 260 -8 Q294 0 296 84Z', '#7a5236', LW)}{P('M100 60 H300 V88 H100Z', '#3a2a20', 6)}{P('M46 92 Q200 62 354 92 Q360 116 200 112 Q40 116 46 92Z', '#7a5236', LW)}</>}
  </>
);
const hairFront = (def: CharacterDef) => (def.hair.style === 'bald' ? {} : hairLayers(def.hair.style, def.hair.color, def.accent));

// profile (+x): the face slides to the edge of the same round head, one eye, half a mouth; no nose, no ear
export const PlainProfile: React.FC<{def: CharacterDef; ex: Expr; blink: number; talk: number; lip?: LipShape; look?: number; flip?: boolean}> = ({def, ex, blink, talk, lip, look = 0, flip}) => {
  const h = hairFront(def), x = 276 + 5 * look, y = FACE.eyeY, mx = 284;
  return (
    <>
      {h.back}
      <g transform="translate(400 0) scale(-1 1)"><PlainHead def={def} /></g>
      {def.beard === 'moustache' && P(`M${mx - 22} ${FACE.mouthY - 8} Q${mx + 4} ${FACE.mouthY - 28} ${mx + 26} ${FACE.mouthY - 8}Z`, INK, 3)}
      {h.front}
      <Eye k={ex.eyes} at={[x, y]} open={blink} flip={flip} />
      <Brows k={ex.brows} only={1} at={[[x, y], [x, y]]} weight={5} color={INK} />
      {def.glasses && <><circle cx={x} cy={y} r={27} fill="none" stroke={INK} strokeWidth={5} />{L(`M${x - 27} ${y - 4} L190 ${y - 10}`, 5)}</>}
      <g transform={`translate(${mx} 0) scale(0.6 1) translate(${-mx} 0)`}><Mouth k={ex.mouth} talk={talk} shape={lip} x={mx} y={FACE.mouthY} /></g>
    </>
  );
};
export const PlainBack: React.FC<{def: CharacterDef}> = ({def}) => (
  <><PlainHead def={def.id.startsWith('cook') ? {...def, id: `${def.id}-back`} : def} />{def.hair.style !== 'bald' && P('M84 214 Q70 60 200 54 Q330 60 316 214 Q300 244 200 250 Q100 244 84 214Z', INK)}{def.hair.style === 'bun' && hairFront(def).back}</>
);

// ---------- contact: put a hand exactly on a point (D-117: hands touch what they use) ----------
/** Arm pose whose hand lands on local point (tx, ty) (400 × 600 units); elbow low. Clamped to the arm's length. */
export const reachTo = (tx: number, ty: number, o: {profile?: boolean; hand?: HandKind; over?: boolean} = {}): ArmPose => {
  const [sx, sy] = o.profile ? [214, 300] : SHOULDER.R;
  const U = ARM.upper, F = ARM.fore, dx = tx - sx, dy = ty - sy;
  const d = Math.min(U + F - 0.5, Math.max(Math.abs(U - F) + 1, Math.hypot(dx, dy)));
  const deg = 180 / Math.PI, phi = Math.atan2(dx, dy);
  const al = Math.acos((U * U + d * d - F * F) / (2 * U * d)), ga = Math.acos((U * U + F * F - d * d) / (2 * U * F));
  return {a: (phi - al) * deg, b: (Math.PI - ga) * deg, hand: o.hand ?? 'fist', over: o.over};
};
/** World point → local units of a character standing at (x, y), and back. */
export const toLocal = (wx: number, wy: number, c: {x: number; y: number; s: number; flip?: boolean}): [number, number] => [200 + ((wx - c.x) / c.s) * (c.flip ? -1 : 1), 552 + (wy - c.y) / c.s];
