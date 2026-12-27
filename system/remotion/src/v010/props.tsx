// 010 props: the Eye (CH01, the sensor), the Sony phone (CH02), the bucket people (CH03), buckets, phones, signs.
import React from 'react';
import {anon} from '../characters/plain';
import {CharacterDef} from '../characters/types';
import {Box, Glow, INK, T, clamp, lerp, rnd, st} from '../v008/lib';
import {Person, PersonProps} from '../v008/lib';
export {G, pop, Label, Coins, Coin, Pile, Scale as Balance} from '../v009/props';
import {G} from '../v009/props';

export const YEL = '#f5c63a', BLUE = '#2f7fd6', RED = '#e0453a', GOLD = '#f0b63f', GREEN = '#2f9e72', NIGHT = '#1b2447';

export type EyeMood = 'calm' | 'wow' | 'happy' | 'sad' | 'worried' | 'proud' | 'angry' | 'shy';
export type EyeProps = {x: number; y: number; s?: number; t: number; look?: [number, number]; open?: number; old?: boolean; red?: boolean; mood?: EyeMood; pupil?: number; r?: number; board?: boolean; tag?: string; dark?: number; seed?: number; in?: React.ReactNode; o?: number};
/** The Eye: an eyeball in the middle of a chip. old = brown ceramic, amber iris; red = the other one. (x, y) = centre, board 320 px. */
export const Eye: React.FC<EyeProps> = ({x, y, s = 1, t, look = [0, 0], open = 1, old, red, mood = 'calm', pupil = 1, r = 0, board = true, tag = 'SONY', dark = 0, seed = 1, in: inner, o = 1}) => {
  const b = (t + seed * 1.73) % 4.9, k = clamp(open) * (b < 0.13 && open > 0.6 ? 0.08 : 1) * (mood === 'happy' ? 0.78 : mood === 'sad' ? 0.72 : 1), h = 212 * k, id = `ey${Math.round(x)}_${Math.round(y)}_${seed}${old ? 'o' : ''}`;
  const lens = `M-112 0 Q0 ${-h} 112 0 Q0 ${h} -112 0Z`, body = old ? '#9a6a48' : red ? '#7a3440' : '#2f8a66', edge = old ? '#7a5036' : red ? '#5c2430' : '#236b4f', iris = old ? '#e39a2d' : red ? '#d23b3b' : '#2f86d9', deep = old ? '#a8631a' : red ? '#8c1f27' : '#1c5aa5';
  const ix = look[0] * 40, iy = look[1] * 30, p = 25 * pupil * (mood === 'wow' ? 0.72 : mood === 'shy' ? 1.25 : 1);
  const br: Record<EyeMood, [number, number]> = {calm: [0, 0], wow: [0, -20], happy: [0, -8], sad: [14, 4], worried: [11, -4], proud: [-9, -6], angry: [-16, 12], shy: [8, 2]};
  return <G x={x} y={y} s={s} r={r} o={o}>
    {board && <>
      {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-114 + i * 38} -158 v-26`} {...st(13, INK)} />)}{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-114 + i * 38} -158 v-24`} {...st(7, GOLD)} />)}</g>)}
      <path d="M-160 -150 Q-160 -162 -148 -162 L150 -160 Q161 -160 160 -148 L162 150 Q160 161 150 160 L-150 162 Q-162 161 -161 148Z" fill={body} {...st(8)} /><path d="M-160 120 L160 118 L162 150 Q160 161 150 160 L-150 162 Q-162 161 -161 148Z" fill={edge} opacity={0.7} />
      {old ? <><path d="M-20 -160 Q0 -128 20 -160" fill={edge} {...st(6)} /><rect x={-128} y={-112} width={256} height={224} rx={6} fill="#c9a06f" {...st(6)} /></> : <><rect x={-130} y={-130} width={260} height={260} rx={10} fill={red ? '#4a1a24' : '#17503c'} {...st(6)} /><path d="M-118 -118 h26 M-118 -118 v26 M118 118 h-26 M118 118 v-26" {...st(5, red ? '#c96a6a' : '#7fd6b2')} /></>}
      {tag && <T x={0} y={150} z={24} f={old ? '#ffe9c4' : '#d9fbe9'}>{tag}</T>}
    </>}
    <circle r={114} fill={old ? '#6d4a32' : red ? '#2e1016' : '#0f3a2b'} {...st(board ? 6 : 8)} />
    <clipPath id={id}><path d={lens} /></clipPath>
    <g clipPath={`url(#${id})`}><circle r={114} fill="#fffdf8" /><path d="M-114 -20 Q0 -150 114 -20 V-120 H-114Z" fill="#c9d6e4" opacity={0.55} />
      <g transform={`translate(${ix} ${iy})`}><circle r={60} fill={iris} {...st(6)} />{Array.from({length: 18}, (_, i) => { const a = i * Math.PI / 9; return <path key={i} d={`M${Math.cos(a) * 32} ${Math.sin(a) * 32} L${Math.cos(a) * 52} ${Math.sin(a) * 52}`} {...st(5, deep)} opacity={0.75} />; })}{inner}<circle r={p} fill="#0c0f18" /><circle cx={-20} cy={-22} r={13} fill="#fff" /><circle cx={18} cy={20} r={6} fill="#fff" opacity={0.8} /></g></g>
    <path d={lens} fill="none" {...st(8)} />
    <g transform={`translate(0 ${-96 + br[mood][1]}) rotate(0)`}><path d={`M-62 ${-br[mood][0] * -1} Q0 ${-26 - Math.abs(br[mood][0]) * 0.4} 62 ${br[mood][0]}`} fill="none" {...st(13, board ? (old ? '#5a3a26' : '#d9fbe9') : INK)} opacity={board && k < 0.3 ? 0.6 : 1} transform={mood === 'sad' || mood === 'worried' || mood === 'shy' ? `rotate(${mood === 'sad' ? 9 : 6})` : mood === 'angry' ? 'rotate(-6)' : undefined} /></g>
    {dark > 0 && <rect x={-190} y={-190} width={380} height={380} fill="#070a18" opacity={dark} />}
  </G>;
};

export type SPMood = 'happy' | 'proud' | 'worried' | 'sad' | 'wow' | 'run' | 'dead' | 'angry';
/** The Sony phone: a black phone with a face on its screen, arms and legs. (x, y) = feet, about 480 px tall. */
export const SonyPhone: React.FC<{x: number; y: number; s?: number; r?: number; t: number; mood?: SPMood; look?: [number, number]; crack?: number; off?: number; run?: boolean; arms?: 'down' | 'up' | 'hips' | 'wide'; band?: boolean; sweat?: boolean; limbs?: boolean; o?: number; flip?: boolean}> = ({x, y, s = 1, r = 0, t, mood = 'happy', look = [0, 0], crack = 0, off = 0, run, arms = 'down', band, sweat, limbs = true, o = 1, flip}) => {
  const q = run ? Math.sin(t * 15) : 0, bob = run ? Math.abs(Math.sin(t * 15)) * -14 : Math.sin(t * 2.2) * 2, bl = (t * 1.0 + 0.7) % 4.3 < 0.13 ? 0.1 : 1, wide = mood === 'wow' ? 1.25 : 1;
  const A = {down: ['M-104 -270 Q-150 -230 -146 -160', 'M104 -270 Q150 -230 146 -160'], up: ['M-104 -280 Q-160 -320 -170 -410', 'M104 -280 Q160 -320 170 -410'], hips: ['M-104 -270 Q-176 -236 -108 -180', 'M104 -270 Q176 -236 108 -180'], wide: ['M-104 -280 Q-170 -300 -214 -270', 'M104 -280 Q170 -300 214 -270']}[arms];
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    {limbs && <><ellipse cx={0} cy={3} rx={104} ry={13} fill="#0b0d18" opacity={r ? 0 : 0.25} />
      <path d={run ? `M-40 -92 Q${-40 + q * 40} -50 ${-40 + q * 76} ${-8 - Math.max(0, -q) * 34} M40 -92 Q${40 - q * 40} -50 ${40 - q * 76} ${-8 - Math.max(0, q) * 34}` : 'M-40 -92 V-6 h-22 M40 -92 V-6 h22'} fill="none" {...st(13)} />
      <path d={run ? `M-104 -270 Q-150 -240 ${-130 - q * 40} ${-210 + q * 30} M104 -270 Q150 -240 ${130 - q * 40} ${-210 - q * 30}` : A[0] + ' ' + A[1]} fill="none" {...st(13)} /></>}
    <g transform={`translate(0 ${bob})`}><rect x={-108} y={-490} width={216} height={404} rx={26} fill="#262b38" {...st(10)} /><rect x={-92} y={-462} width={184} height={346} rx={9} fill={off > 0.5 ? '#12151f' : '#2b63b8'} {...st(5)} /><path d="M-92 -300 L20 -462 H92 L-92 -196Z" fill="#fff" opacity={off > 0.5 ? 0.05 : 0.13} />
      <T x={0} y={-470} z={0.01}>{''}</T>
      <g opacity={1 - off * 0.75}>{[-42, 42].map((e) => <g key={e} transform={`translate(${e} -318)`}>{mood === 'dead' ? <path d="M-20 -20 L20 20 M20 -20 L-20 20" {...st(10, '#fff')} /> : <><ellipse rx={28 * wide} ry={36 * bl * wide} fill="#fff" {...st(6)} /><circle cx={look[0] * 12} cy={look[1] * 14} r={13 * Math.min(1, bl * 2)} fill={INK} /></>}</g>)}
        {mood !== 'dead' && <path d={{happy: 'M-72 -372 Q-46 -388 -20 -374 M20 -374 Q46 -388 72 -372', proud: 'M-72 -366 L-20 -378 M20 -378 L72 -366', worried: 'M-72 -364 L-22 -384 M22 -384 L72 -364', sad: 'M-74 -356 L-22 -380 M22 -380 L74 -356', wow: 'M-70 -390 Q-46 -404 -20 -392 M20 -392 Q46 -404 70 -390', run: 'M-72 -384 L-20 -366 M20 -366 L72 -384', angry: 'M-72 -386 L-20 -364 M20 -364 L72 -386', dead: ''}[mood]} fill="none" {...st(9, '#fff')} />}
        <path d={{happy: 'M-40 -236 Q0 -196 40 -236', proud: 'M-34 -230 Q8 -212 42 -240', worried: 'M-34 -222 Q-16 -238 0 -224 Q18 -210 34 -226', sad: 'M-36 -210 Q0 -246 36 -210', wow: 'M-16 -222 a16 20 0 1 0 32 0 a16 20 0 1 0 -32 0', run: 'M-34 -236 H34 V-214 H-34Z', angry: 'M-34 -216 Q0 -240 34 -216', dead: 'M-32 -216 H32'}[mood]} fill={mood === 'run' ? '#fff' : 'none'} {...st(8, '#fff')} /></g>
      <T x={0} y={-140} z={30} f={off > 0.5 ? '#565c6b' : '#dfeaff'}>SONY</T>
      {band && <path d="M-114 -430 Q0 -412 114 -430 V-398 Q0 -380 -114 -398Z" fill={RED} {...st(7)} />}
      {crack > 0 && <path d="M60 -462 L22 -410 L48 -372 L-14 -322 L10 -280 L-60 -230 M22 -410 L-30 -396 M-14 -322 L-70 -330 M10 -280 L64 -262" fill="none" {...st(6, '#e9f2ff')} pathLength={1} strokeDasharray={`${crack} 1`} />}
      {sweat && [0, 1].map((i) => { const u = (t * 1.2 + i * 0.5) % 1; return <path key={i} d="M0 -14 Q12 4 0 12 Q-12 4 0 -14Z" transform={`translate(${i ? 128 : -128} ${-440 + 70 * u})`} fill="#8fd3ff" opacity={1 - u} {...st(4)} />; })}</g>
  </g>;
};

/** A plain phone standing up, screen to us. */
export const Slab: React.FC<{x: number; y: number; s?: number; r?: number; on?: number; c?: string; body?: string; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, on = 1, c = '#58a6e8', body = '#23262f', children}) => <G x={x} y={y} s={s} r={r}><rect x={-60} y={-230} width={120} height={230} rx={17} fill={body} {...st(8)} /><rect x={-49} y={-213} width={98} height={196} rx={6} fill={on > 0.02 ? c : '#141722'} {...st(4)} /><rect x={-49} y={-213} width={98} height={196} rx={6} fill="#141722" opacity={1 - clamp(on)} /><path d="M-49 -120 L16 -213 H46 L-49 -76Z" fill="#fff" opacity={0.05 + 0.14 * on} />{children}</G>;
/** The back of a phone: three lenses in a bar. (x, y) = centre of the main lens. swing 0..1 = the main lens opens like a porthole. */
export const PhoneBack: React.FC<{x: number; y: number; s?: number; r?: number; c?: string; bar?: string; swing?: number; inside?: React.ReactNode; swing2?: number; inside2?: React.ReactNode; t?: number}> = ({x, y, s = 1, r = 0, c = '#d9743a', bar = '#c9652e', swing = 0, inside, swing2 = 0, inside2}) => {
  const Lens = ({cx, cy, k, u, ins}: {cx: number; cy: number; k: number; u: number; ins?: React.ReactNode}) => { const q = Math.cos(u * Math.PI * 0.82); return <g transform={`translate(${cx} ${cy}) scale(${k})`}><circle r={214} fill="#aeb4bd" {...st(9 / k)} /><circle r={192} fill="#0d0f16" {...st(8 / k)} />{u > 0.01 && ins}
    <g transform={`translate(-192 0) scale(${q} 1) translate(192 0)`}><circle r={190} fill={q < 0 ? '#7d8490' : '#191d2a'} {...st(8 / k)} />{q > 0 && <><circle r={138} fill="#242c42" {...st(5 / k)} /><circle r={86} fill="#141a30" {...st(5 / k)} /><circle r={42} fill="#0a0d18" /><path d="M-128 -58 Q-84 -140 8 -150" fill="none" {...st(16, '#8fb8ff')} opacity={0.6} /><circle cx={62} cy={66} r={16} fill="#6d8cff" opacity={0.55} /></>}</g>{u > 0.01 && <rect x={-226} y={-30} width={30} height={60} rx={8} fill="#8b929e" {...st(7 / k)} />}</g>; };
  return <G x={x} y={y} s={s} r={r}><rect x={-760} y={-420} width={1560} height={2900} rx={190} fill={c} {...st(12)} /><path d="M-740 -200 Q-740 -400 -560 -404 H600" fill="none" {...st(14, '#fff')} opacity={0.25} /><rect x={-690} y={-350} width={1420} height={700} rx={180} fill={bar} {...st(10)} /><path d="M-640 -250 Q-620 -318 -520 -322 H500" fill="none" {...st(10, '#fff')} opacity={0.25} />
    <Lens cx={-420} cy={-140} k={0.62} u={swing2} ins={inside2} /><Lens cx={-420} cy={170} k={0.62} u={0} /><Lens cx={0} cy={0} k={1} u={swing} ins={inside} /><circle cx={420} cy={-150} r={62} fill="#fff4cf" {...st(8)} /><circle cx={420} cy={150} r={40} fill="#0d0f16" {...st(8)} /></G>;
};

// ---------- buckets ----------
/** A bucket from the side, a little from above. (x, y) = middle of its base; 100 px wide at s 1. w 0..1 = water. */
export const Bucket: React.FC<{x: number; y: number; s?: number; w?: number; c?: string; cut?: boolean; ruler?: number; glow?: number; lw?: number}> = ({x, y, s = 1, w = 0, c = '#c9d2dc', cut, ruler = 0, lw = 7}) => <G x={x} y={y} s={s}>
  <path d="M-38 0 L-52 -92 H52 L38 0 Q0 12 -38 0Z" fill={c} {...st(lw)} /><path d="M-47 -60 L-43 -34 H-30 L-34 -60Z" fill="#fff" opacity={0.5} />
  {cut && w > 0 && <path d={`M${-lerp(38, 50, w)} ${-8 - 78 * w} H${lerp(38, 50, w)} L37 -4 Q0 6 -37 -4Z`} fill="#4aa8f0" {...st(lw * 0.6)} />}
  <ellipse cx={0} cy={-92} rx={52} ry={16} fill="#5b6675" {...st(lw)} />{w > 0.05 && <ellipse cx={0} cy={-92 + 10 * (1 - w)} rx={46 * lerp(0.86, 1, w)} ry={12.5} fill="#4db2f7" />}{w > 0.05 && <path d="M-24 -95 Q-8 -101 10 -99" fill="none" {...st(4, '#e9f8ff')} />}
  {ruler > 0.01 && <g transform={`translate(14 ${-96 - 30 * ruler}) rotate(6)`} opacity={ruler}><rect x={-9} y={-58} width={18} height={84} fill={YEL} {...st(4)} /><path d="M-9 -44 h9 M-9 -30 h6 M-9 -16 h9 M-9 -2 h6" {...st(3)} /></g>}
</G>;
/** Buckets on a flat roof, in rows that go away from us. at(r, i) = water. */
export const Rows: React.FC<{x?: number; y0?: number; rows?: number; n?: number; at: (r: number, i: number) => number; ruler?: number; rulerAt?: (r: number, i: number) => number; hide?: (r: number, i: number) => boolean; k?: number}> = ({x = 960, y0 = 720, rows = 7, n = 15, at, ruler = 0, rulerAt, hide, k = 1}) => <>{Array.from({length: rows}, (_, r) => { const s = (0.42 + r * 0.11) * k, y = y0 + (r * 26 + r * r * 5.2) * k; return Array.from({length: n}, (_, i) => hide?.(r, i) ? null : <Bucket key={`${r}-${i}`} x={x + (i - (n - 1) / 2) * 128 * s} y={y} s={s} w={at(r, i)} lw={6} ruler={rulerAt ? rulerAt(r, i) : ruler} />); })}</>;
export const Rain: React.FC<{t: number; o?: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; seed?: number; c?: string; slant?: number; sp?: number; skip?: (x: number, y: number) => boolean; z?: number}> = ({t, o = 1, n = 120, x0 = -300, x1 = 2220, y0 = -300, y1 = 1000, seed = 1, c = '#9fd6ff', slant = 0.08, sp = 1500, skip, z = 1}) => o < 0.01 ? null : <g opacity={o}>{Array.from({length: n}, (_, i) => { const h = y1 - y0, y = y0 + ((rnd(i + seed) * h + t * sp * (0.8 + 0.4 * rnd(i + 50))) % h), x = lerp(x0, x1, rnd(i * 3 + seed)) - (y - y0) * slant; return skip?.(x, y) ? null : <path key={i} d={`M${x} ${y} l${-slant * 46 * z} ${46 * z}`} {...st(5 * z, c)} opacity={0.5 + 0.4 * rnd(i + 9)} />; })}</g>;
export const Drop: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#4db2f7', o = 1}) => <G x={x} y={y} s={s} o={o}><path d="M0 -26 Q22 6 14 18 Q0 34 -14 18 Q-22 6 0 -26Z" fill={c} {...st(6)} /><path d="M-7 8 Q-6 16 0 18" fill="none" {...st(4, '#fff')} /></G>;

// ---------- people ----------
export const RAINER = (n: number): CharacterDef => ({...anon(n, {hair: 'none', glasses: undefined, outfit: {kind: 'trench', color: YEL}})});
export const ENG = (n: number): CharacterDef => anon(n, {hair: (['short', 'none', 'bun', 'short', 'bob'] as const)[n % 5], outfit: {kind: 'suit', color: n % 2 ? '#2b2b2e' : '#4a4c55', tie: '#161616'}});
export const LAB = (n: number): CharacterDef => anon(n, {hair: (['bun', 'short', 'none', 'bob'] as const)[n % 4], glasses: n % 2 ? 'round' : undefined, outfit: {kind: 'trench', color: '#f4f6f8'}});
/** A bucket person: raincoat and sou'wester. */
export const Rainer: React.FC<Omit<PersonProps, 'c'> & {n?: number; hat?: boolean}> = ({n = 1, hat = true, ...p}) => { const s = p.s ?? 1; return <g><Person c={RAINER(n)} {...p} seed={p.seed ?? n} />{hat && <G x={p.x} y={p.y - 486 * s + Math.sin(p.t * 1.9 + n) * 2 * s} s={s}><path d="M-104 14 Q-104 -84 0 -88 Q104 -84 104 14Z" fill={YEL} {...st(9)} /><path d="M-150 26 Q0 -34 150 26 Q160 44 132 42 Q0 0 -132 42 Q-160 44 -150 26Z" fill="#e0ad22" {...st(9)} /></G>}</g>; };
/** A hand holding something, coming from below. (x, y) = where it holds. */
export const Hand: React.FC<{x: number; y: number; s?: number; r?: number; c?: string; sleeve?: string; flip?: boolean}> = ({x, y, s = 1, r = 0, c = '#fff', sleeve = '#2b2b2e', flip}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}><path d="M-54 120 L-70 620 H70 L50 120Z" fill={sleeve} {...st(10)} /><path d="M-52 110 Q-64 50 -52 10 Q-84 -34 -60 -48 Q-40 -56 -22 -18 L-12 -4 Q-2 -34 18 -24 Q44 -28 46 -2 Q66 4 58 34 Q60 90 48 128 Q0 142 -52 110Z" fill={c} {...st(10)} /><path d="M46 -2 Q30 4 16 0 M58 34 Q40 40 22 34" fill="none" {...st(6)} /></g>;

// ---------- light and air ----------
export const Mist: React.FC<{t: number; y: number; o?: number; c?: string; n?: number; s?: number}> = ({t, y, o = 0.6, c = '#f3f1ea', n = 9, s = 1}) => <g opacity={o}>{Array.from({length: n}, (_, i) => { const x = -500 + ((i * 330 + t * (10 + 8 * rnd(i))) % 3000); return <ellipse key={i} cx={x} cy={y + (rnd(i + 4) - 0.5) * 50 * s} rx={(330 + 160 * rnd(i)) * s} ry={(44 + 26 * rnd(i + 2)) * s} fill={c} opacity={0.5} />; })}</g>;
/** A cone of light. */
export const Beam: React.FC<{x: number; y: number; w: number; h: number; top?: number; c?: string; o?: number; r?: number}> = ({x, y, w, h, top = 40, c = '#ffe9a8', o = 0.35, r = 0}) => { const id = `bm${Math.round(x)}_${Math.round(y)}_${Math.round(w)}`; return <g transform={`translate(${x} ${y}) rotate(${r})`}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient></defs><path d={`M${-top} 0 H${top} L${w / 2} ${h} H${-w / 2}Z`} fill={`url(#${id})`} /></g>; };
export const Stars: React.FC<{n?: number; y1?: number; t: number}> = ({n = 70, y1 = 480, t}) => <>{Array.from({length: n}, (_, i) => <circle key={i} cx={-700 + rnd(i) * 3300} cy={-500 + rnd(i + 31) * (y1 + 500)} r={2 + 3 * rnd(i + 7)} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 1.4 + i)} />)}</>;
/** City at night or day: towers with lit windows. */
export const City: React.FC<{y: number; c?: string; lit?: string; n?: number; h?: number; seed?: number; x0?: number; dx?: number; on?: number; line?: boolean}> = ({y, c = '#232c55', lit = '#ffd97a', n = 26, h = 420, seed = 1, x0 = -900, dx = 150, on = 0.4, line = true}) => <>{Array.from({length: n}, (_, i) => { const hh = h * (0.35 + 0.65 * rnd(i + seed)), bw = dx * (0.75 + 0.35 * rnd(i + seed + 40)), x = x0 + i * dx; return <g key={i}><path d={`M${x} ${y} V${y - hh} l${bw} ${(rnd(i) - 0.5) * 10} V${y}Z`} fill={c} {...st(line ? 6 : 0, line ? INK : 'none')} />{on > 0 && Array.from({length: Math.floor(hh / 52) * 3}, (_, q) => rnd(q * 7 + i * 13 + seed) < on ? <rect key={q} x={x + 18 + (q % 3) * (bw - 48) / 2.4} y={y - hh + 24 + Math.floor(q / 3) * 50} width={17} height={24} fill={lit} opacity={0.85} /> : null)}</g>; })}</>;
export const Plate: React.FC<{x: number; y: number; text: string; z?: number; f?: string; c?: string; u?: number; r?: number}> = ({x, y, text, z = 40, f = GOLD, c = INK, u = 1, r = 0}) => { const w = text.length * z * (/[A-Z]{4}/.test(text) ? 0.7 : 0.58) + z * 1.2; return u < 0.01 ? null : <G x={x} y={y} s={u} r={r}><rect x={-w / 2} y={-z * 0.95} width={w} height={z * 1.75} rx={z * 0.2} fill={f} {...st(z * 0.15)} /><T x={0} y={z * 0.3} z={z} f={c}>{text}</T></G>; };
/** Small caption on a corner of the set, for a source or a real name. */
export const Tag: React.FC<{x: number; y: number; text: string; u?: number; z?: number}> = ({x, y, text, u = 1, z = 22}) => u < 0.01 ? null : <G x={x} y={y} o={u}><rect x={-(text.length * z * 0.58 + 26) / 2} y={-z * 0.95} width={text.length * z * 0.58 + 26} height={z * 1.75} rx={5} fill="#fffdf6" {...st(4)} /><T x={0} y={z * 0.3} z={z} b={600}>{text}</T></G>;
export {Glow, Box};
