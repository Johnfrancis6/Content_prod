// 008 animatic: word clock, acting shorthand and shared props. Style D-125 to D-129: calm bodies, the camera moves, objects are
// carried or part of the set, text only on objects of the set. Plain numbers and w() = seconds of voice v1; clock.ts turns them into the seconds of today's voice.
import React from 'react';
import words from './voice_v1.json';
import {LIVE, toNew} from './clock';
import {Cam} from '../camera/camera';
import {Beat, blink, breath, clamp, keys, lerp, perform, rnd, seg, walkPath} from '../characters/anim';
import {seated} from '../characters/actions';
import {cariOf} from '../characters/caricature';
import {byId} from '../characters/cast';
import {Character, CharacterProps} from '../characters/Character';
import {anon, reachTo, toLocal} from '../characters/plain';
import {ArmPose, CharacterDef, ExprName, Pose, PoseName} from '../characters/types';

export {clamp, keys, lerp, rnd, seg, anon};
export const INK = '#17181c';
export const st = (w: number, c = INK) => ({stroke: c, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

// ---------- the clock ----------
type W3 = [string, number, number];
const WORDS = words as unknown as Record<string, W3[]>;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$%']/g, '');
/** Start of a word of a line: w('L01.03.01', 'lost'); n = which time it is said; end = its end. */
export const w = (line: string, word: string, n = 1, end = false): number => {
  const hit = (WORDS[line] ?? []).filter((x) => norm(x[0]) === norm(word))[n - 1];
  if (!hit) throw new Error(`${line}: no word "${word}" (${n}) in: ${(WORDS[line] ?? []).map((x) => x[0]).join(' ')}`);
  return hit[end ? 2 : 1];
};
export const s0 = (line: string) => WORDS[line][0][1];
export const s1 = (line: string) => WORDS[line][WORDS[line].length - 1][2];

// ---------- the edit ----------
/** One camera shot: keys = [time, camera] eased one after the other. A new Shot = a cut. */
export type Sh = {from: number; keys: [number, Cam][]; note: string; tempo?: 'calm' | 'normal' | 'fast'; hold?: boolean};
export type Ev = [number, string]; // for the sound plan (D-130)
export type Scene = {id: string; title: string; from: number; shots: Sh[]; ev: Ev[]; wide?: {x: number}[]; draw: React.FC<{t: number; T: number}>; bg?: string; over?: React.FC<{T: number}>};
/** A scene written on the old clock, put on the film's clock (shots, camera, events). */
export const retime = (s: Scene): Scene => ({...s, from: toNew(s.from), ev: s.ev.map(([t, x]) => [toNew(t), x]), shots: s.shots.map((h) => ({...h, from: toNew(h.from), keys: h.keys.map(([t, c]) => [toNew(t), c])}))});
export const cam = (x: number, y: number, zoom: number): Cam => ({x, y, zoom});

// ---------- people ----------
export const MUSK = byId('elon-musk'), ROBYN = byId('robyn-denholm');
type At<T> = [number, T][];
const step = <T,>(t: number, k: At<T>): T => { let v = k[0][1]; for (const [a, b] of k) if (t >= a) v = b; return v; };
export type PersonProps = Omit<CharacterProps, 'def' | 'expr' | 'turn' | 'look' | 'tilt' | 'pose'> & {
  c: CharacterDef; x: number; y: number; s?: number; t: number; seed?: number; beats?: Beat[]; rest?: PoseName | Pose; pose?: Pose;
  ex?: ExprName | At<ExprName>; tn?: number | [number, number][]; lk?: number | [number, number][]; tl?: number | [number, number][];
  sit?: boolean | number; go?: {t0: number; steps: number; rate?: number}; hands?: {L?: [number, number, number?]; R?: [number, number, number?]};
  sh?: number; // floor shadow opacity
};
const num = (t: number, v: number | [number, number][] | undefined, d: number) => v === undefined ? d : typeof v === 'number' ? v : keys(t, v);
/** Scale of the figure really drawn (the caricature grows from the feet). */
export const real = (c: CharacterDef, s: number) => s * (c.plain || c.logo ? 1 : cariOf(c)?.figure ?? 1);
/** x of a walker at t (whole planted steps). */
export const walkX = (c: CharacterDef, x: number, s: number, t: number, g: {t0: number; steps: number; rate?: number}, flip = false) =>
  x + (flip ? -1 : 1) * walkPath(t, g.t0, g.steps, {rate: g.rate}).adv * real(c, s);
/** A person who breathes, blinks, looks, and does the beats. hands: world points the hands hold ([x, y, k 0..1]). */
export const Person: React.FC<PersonProps> = ({c, x, y, s = 1, t, seed = 1, beats, rest = 'idle', pose, ex, tn, lk, tl, sit, go, hands, sh = 0.2, flip, view, bodyDy = 0, headDy = 0, ...o}) => {
  const p = perform(t, beats ?? [], rest), k = real(c, s);
  const wk = go ? walkPath(t, go.t0, go.steps, {rate: go.rate}) : null;
  const moving = !!wk && wk.walking;
  const px = wk ? x + (flip ? -1 : 1) * wk.adv * k : x;
  const v = moving ? 'profile' : view;
  const sk = sit === true ? 1 : sit || 0, se = seated();
  const seat = sk > 0 ? {bodyDy: se.bodyDy * sk, feet: {L: [se.feet.L[0] * sk, 0], R: [se.feet.R[0] * sk, 0]} as typeof se.feet} : null;
  const body = bodyDy + (wk?.bodyDy ?? 0) + (moving ? 0 : breath(LIVE.T, seed)) + (seat?.bodyDy ?? 0);
  let P: Pose = pose ?? (moving ? {...wk!.arms, lean: wk!.lean} : {...p.pose, lean: (p.pose.lean ?? 0) + p.lean});
  for (const side of ['L', 'R'] as const) {
    const h = hands?.[side]; if (!h) continue;
    const [lx, ly] = toLocal(h[0], h[1], {x: px, y, s: k, flip});
    const arm: ArmPose = reachTo(v === 'profile' || side === 'R' ? lx : 400 - lx, ly - body, {profile: v === 'profile', hand: 'fist'});
    const q = h[2] ?? 1, from = P[side];
    P = {...P, crossed: q > 0.5 ? false : P.crossed, [side]: {a: lerp(from.a, arm.a, q), b: lerp(from.b, arm.b, q), hand: q > 0.5 ? 'fist' : from.hand, behind: from.behind && q < 0.5}};
  }
  return (
    <g>
      {sh > 0 && <ellipse cx={px + (flip ? -30 : 30) * k * sk} cy={y + 3} rx={90 * k} ry={14 * k} fill="#14121c" opacity={sh} />}
      <Character def={c} x={px} y={y} scale={s} flip={flip} view={v} pose={P} feet={seat?.feet ?? wk?.feet} narrow={wk?.narrow} bodyDy={body}
        headDy={headDy + p.headDy + (wk?.headDy ?? 0)} tilt={num(t, tl, 0) + p.tilt + (wk?.tilt ?? 0)} turn={num(t, tn, 0)} look={num(t, lk, num(t, tn, 0))}
        expr={ex === undefined ? 'neutral' : typeof ex === 'string' ? ex : step(t, ex)} blink={blink(LIVE.T, seed)} prop={null} shadow={false} {...o} />
    </g>
  );
};
/** A quiet crowd in black and white (D-117). */
export const Crowd: React.FC<{t: number; seed: number; n: number; x0: number; x1: number; y: number; s: number; dim?: boolean; turn?: number; ex?: ExprName | At<ExprName>; rows?: number; dy?: number; view?: 'back'; look?: [number, number][]}> = ({t, seed, n, x0, x1, y, s, dim, turn = 0, ex, rows = 1, dy = 60, view, look}) => (
  <>{Array.from({length: rows}, (_, r) => Array.from({length: n}, (_, i) => {
    const q = seed + r * 40 + i, k = s * (1 - 0.08 * (rows - 1 - r));
    const x = lerp(x0, x1, n > 1 ? (i + (r % 2) * 0.5) / (n - 0.5) : 0.5) + (rnd(q) - 0.5) * 26;
    return <Person key={q} c={anon(q, {dim})} x={x} y={y - (rows - 1 - r) * dy + (rnd(q + 9) - 0.5) * 14} s={k} t={t} seed={q} tn={look ?? turn} ex={ex} view={view} sh={0.16} />;
  }))}</>
);

// ---------- hand-drawn primitives: straight things a little crooked ----------
/** A rectangle whose corners are off by a few px, always the same way. */
export const box = (x: number, y: number, bw: number, h: number, seed = 1, j = 4) => {
  const d = (k: number) => (rnd(seed * 3.7 + k) - 0.5) * 2 * j;
  return `M${x + d(1)} ${y + d(2)} L${x + bw + d(3)} ${y + d(4)} L${x + bw + d(5)} ${y + h + d(6)} L${x + d(7)} ${y + h + d(8)}Z`;
};
export const Box: React.FC<{x: number; y: number; w: number; h: number; f: string; k?: number; j?: number; sw?: number; o?: number; c?: string}> = ({x, y, w: bw, h, f, k = 1, j = 4, sw = 6, o = 1, c = INK}) => <path d={box(x, y, bw, h, k + x * 0.013 + y * 0.007, j)} fill={f} opacity={o} {...st(sw, sw ? c : 'none')} />;
export const T: React.FC<{x: number; y: number; z: number; f?: string; a?: 'start' | 'middle' | 'end'; b?: number; o?: number; children: React.ReactNode; hand?: boolean}> = ({x, y, z, f = INK, a = 'middle', b = 800, o = 1, children, hand}) =>
  <text x={x} y={y} textAnchor={a} fontFamily={hand ? '"Shantell Sans"' : 'Inter, sans-serif'} fontWeight={b} fontSize={z} fill={f} opacity={o}>{children}</text>;

// ---------- objects ----------
/** Wall calendar: month band, big line, small line; `u` 0..1 = the sheet being turned. Middle top at (x, y). */
export const Calendar: React.FC<{x: number; y: number; s?: number; top: string; big: string; low?: string; u?: number; col?: string}> = ({x, y, s = 1, top, big, low, u = 0, col = '#e4574c'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-1.5)`}>
    <rect x={-86} y={8} width={172} height={196} rx={8} fill="#000" opacity={0.18} transform="translate(7 8)" />
    <rect x={-86} y={0} width={172} height={204} rx={8} fill="#fffdf6" {...st(6)} />
    <path d="M-86 50 V8 Q-86 0 -78 0 H78 Q86 0 86 8 V50Z" fill={col} {...st(6)} />
    <T x={0} y={37} z={top.length > 7 ? 25 : 30} f="#fff">{top}</T>
    <T x={0} y={low ? 138 : 152} z={big.length > 2 ? 62 : 90}>{big}</T>
    {low && <T x={0} y={184} z={34} f="#55565b">{low}</T>}
    {u > 0 && u < 1 && <path d={`M-86 50 H86 V${50 + 154 * (1 - u)} Q0 ${50 + 154 * (1 - u) + 30 * Math.sin(Math.PI * u)} -86 ${50 + 154 * (1 - u)}Z`} fill="#f1ead8" {...st(5)} />}
    <path d="M-44 -14 V14 M44 -14 V14" {...st(8, '#6b6d75')} />
  </g>
);
/** Chair, seat top 58·s above the floor. Side view, backrest on the left (flip for the other side). */
export const Chair: React.FC<{x: number; y: number; s?: number; flip?: boolean; f?: string; back?: boolean; old?: boolean; rot?: number; o?: number}> = ({x, y, s = 1, flip, f = '#c8413a', back, old, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <ellipse cx={0} cy={2} rx={84} ry={12} fill="#14121c" opacity={0.18} />
    {back ? <>
      <path d="M-52 0 L-46 -70 M52 0 L46 -70" {...st(11, old ? '#6b4a35' : '#4a4c55')} />
      <path d="M-62 -84 Q-70 -222 -48 -236 Q0 -250 48 -236 Q70 -222 62 -84Z" fill={f} {...st(7)} /><path d="M-40 -104 Q-44 -200 -30 -212 Q0 -220 30 -212" fill="none" {...st(4, 'rgba(255,255,255,0.45)')} />
      <rect x={-66} y={-94} width={132} height={26} rx={12} fill={f} {...st(7)} /></> : <>
      <path d="M-50 0 L-46 -52 M54 0 L48 -52" {...st(11, old ? '#6b4a35' : '#4a4c55')} />
      <path d="M-62 -62 Q-86 -190 -70 -226 Q-52 -240 -44 -222 Q-54 -160 -36 -62Z" fill={f} {...st(7)} />
      <rect x={-62} y={-74} width={128} height={26} rx={12} fill={f} {...st(7)} /></>}
  </g>
);
/** The long table: top seen from slightly above, front panel, so people behind it hide their legs. y = floor of its front. */
export const Table: React.FC<{x0: number; x1: number; y: number; h?: number; d?: number; f?: string; side?: string}> = ({x0, x1, y, h = 165, d = 62, f = '#c98d55', side = '#8f5b35'}) => (
  <g>
    <path d={`M${x0 + 20} ${y + 6} L${x1 - 20} ${y + 6} L${x1 + 30} ${y - 26} L${x0 - 30} ${y - 26}Z`} fill="#14121c" opacity={0.18} />
    <path d={`M${x0 + 90} ${y - h + 10} L${x0 + 104} ${y} H${x0 + 176} L${x0 + 188} ${y - h + 10}Z M${x1 - 90} ${y - h + 10} L${x1 - 104} ${y} H${x1 - 176} L${x1 - 188} ${y - h + 10}Z`} fill={side} {...st(7)} />
    <path d={`M${x0 + 180} ${y - h + 14} L${x0 + 184} ${y - 44} L${x1 - 184} ${y - 40} L${x1 - 180} ${y - h + 14}Z`} fill={side} opacity={1} {...st(6)} />
    <path d={`M${x0} ${y - h} H${x1} V${y - h + 26} Q${(x0 + x1) / 2} ${y - h + 32} ${x0} ${y - h + 26}Z`} fill={side} {...st(7)} />
    <path d={`M${x0} ${y - h} L${x0 + 58} ${y - h - d} L${x1 - 58} ${y - h - d + 3} L${x1} ${y - h}Z`} fill={f} {...st(7)} />
    <path d={`M${x0 + 120} ${y - h - d + 20} L${x0 + 560} ${y - h - d + 22} M${x1 - 640} ${y - h - 16} L${x1 - 190} ${y - h - 18}`} fill="none" {...st(5, 'rgba(255,255,255,0.35)')} />
  </g>
);
/** Folder lying on the table, u 0 = open … 1 = closed. (x, y) = middle of its front edge. */
export const Folder: React.FC<{x: number; y: number; u?: number; f?: string; s?: number}> = ({x, y, u = 1, f = '#e9b44c', s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-92 0 L-74 -44 H84 L96 0Z" fill={f} {...st(6)} />
    {u < 0.98 && <path d="M-78 -6 L-63 -38 H74 L82 -6Z" fill="#fffdf6" {...st(4)} />}
    {u < 0.98 && <path d="M-50 -28 H54 M-54 -18 H40" {...st(4, '#9a9ca5')} />}
    <path d={`M-74 -44 H84 L${lerp(96, 96, u)} ${lerp(-150, 0, u)} L${lerp(-70, -92, u)} ${lerp(-152, 0, u)}Z`} fill={f} {...st(6)} />
    {u > 0.98 && <path d="M0 0 L-2 -44" {...st(5, '#b9812a')} />}
  </g>
);
/** Framed photo of a handshake; n = 0: empty frame. Centre (x, y). */
export const Frame: React.FC<{x: number; y: number; n: number; s?: number; col?: [string, string]}> = ({x, y, n, s = 1, col = ['#e4574c', '#4f8fd0']}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${[1.4, -1.6, 1, -1.2, 1.8][n] ?? 0})`}>
    <rect x={-64} y={-52} width={128} height={104} fill="#000" opacity={0.2} transform="translate(6 8)" />
    <rect x={-64} y={-52} width={128} height={104} rx={4} fill={n ? '#8a5a3c' : '#caa36a'} {...st(6)} />
    <rect x={-50} y={-38} width={100} height={76} fill={n ? '#cfe6f3' : '#f4ecdb'} {...st(4)} />
    {n > 0 && <g><path d="M-50 20 H50 V38 H-50Z" fill="#a9c78a" />
      <path d="M-50 18 L-22 -2 L4 6 L-4 24 L-30 34 L-50 34Z" fill={col[0]} {...st(4)} /><path d="M50 18 L22 -4 L-4 2 L-2 22 L28 34 L50 34Z" fill={col[1]} {...st(4)} />
      <path d="M-16 0 Q-4 -12 10 -4 Q18 6 10 18 Q-4 26 -14 14Z" fill="#f3c4a2" {...st(4)} /><path d="M-4 -8 L8 14 M2 -8 L13 8" {...st(3)} /></g>}
  </g>
);
/** Screen on the wall. Children in its own px, origin top left. */
export const Screen: React.FC<{x: number; y: number; w: number; h: number; on?: number; children?: React.ReactNode; f?: string}> = ({x, y, w: bw, h, on = 1, children, f = '#12263f'}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={box(-14, -14, bw + 28, h + 28, 5, 3)} fill="#2b2d36" {...st(7)} />
    <rect width={bw} height={h} fill={on > 0 ? f : '#22262e'} {...st(4)} />
    <g opacity={on}>{children}</g>
    <path d={`M${bw * 0.08} ${h * 0.1} L${bw * 0.2} ${h * 0.1} L${bw * 0.1} ${h * 0.4}Z`} fill="#fff" opacity={0.12} />
  </g>
);
/** A falling (or rising) line that draws itself: pts in px, u 0..1. */
export const Line: React.FC<{pts: [number, number][]; u: number; c: string; sw?: number}> = ({pts, u, c, sw = 8}) => {
  if (u <= 0.001) return null;
  return <path d={'M' + pts.map((p) => p.join(' ')).join(' L')} pathLength={1} strokeDasharray={`${Math.min(1, u)} 1`} fill="none" {...st(sw, c)} />;
};
export const Paper: React.FC<{x: number; y: number; s?: number; r?: number; lines?: number}> = ({x, y, s = 1, r = 0, lines = 4}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-40} y={-52} width={80} height={104} rx={4} fill="#fffdf6" {...st(5)} />{Array.from({length: lines}, (_, i) => <path key={i} d={`M-26 ${-34 + i * 17} H${i % 2 ? 16 : 26}`} {...st(4, '#9a9ca5')} />)}</g>
);
/** Phone held up, screen to us: children 100 x 170 px. */
export const Phone: React.FC<{x: number; y: number; s?: number; r?: number; f?: string; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, f = '#fffdf6', children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-60} y={-100} width={120} height={200} rx={16} fill="#23252d" {...st(6)} /><rect x={-50} y={-85} width={100} height={170} rx={5} fill={f} {...st(3)} /><g transform="translate(-50 -85)">{children}</g></g>
);
export const Veil: React.FC<{c?: string; o: number}> = ({c = '#0d1540', o}) => o > 0.003 ? <rect x={-1400} y={-1000} width={4800} height={3200} fill={c} opacity={o} /> : null;
export const Glow: React.FC<{x: number; y: number; r: number; c?: string; o?: number}> = ({x, y, r, c = '#ffd27a', o = 0.5}) => { const id = `gl${Math.round(x)}_${Math.round(y)}_${Math.round(r)}`; return <><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>; };
/** D-127: rises from the ground in 0.55 s, starting 0.3 s before its word, no overshoot, a little dust. */
export const Rise: React.FC<{t: number; at: number; x: number; y: number; h: number; w: number; children: React.ReactNode}> = ({t, at, x, y, h, w: bw, children}) => {
  const u = (t - (at - 0.3)) / 0.55; if (u <= 0) return null;
  const k = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3), d = (t - at + 0.15) / 0.6, id = `rs${Math.round(x)}_${Math.round(at * 10)}`;
  return <g transform={`translate(${x} ${y})`}><clipPath id={id}><rect x={-bw} y={-h - 300} width={bw * 2} height={h + 300} /></clipPath><g clipPath={`url(#${id})`}><g transform={`translate(0 ${(1 - k) * h})`}>{children}</g></g>
    {d > 0 && d < 1 && <g opacity={(1 - d) * 0.8}>{[-1, -0.6, 0.6, 1].map((q, i) => <circle key={i} cx={q * (bw / 2 + 20 + 60 * d)} cy={-8 - 26 * d * (1 + (i % 2) * 0.5)} r={14 + 20 * d} fill="#f3ead9" {...st(4, '#b9ad98')} />)}</g>}</g>;
};
/** Tent card on a table; stands up with u 0..1. */
export const Tent: React.FC<{x: number; y: number; text: string; f?: string; c?: string; z?: number; u?: number}> = ({x, y, text, f = '#fffdf6', c = INK, z = 34, u = 1}) => {
  if (u <= 0.01) return null; const bw = text.length * z * 0.62 + 40;
  return <g transform={`translate(${x} ${y}) scale(1 ${u})`}><path d={`M${-bw / 2 + 12} ${-z * 1.7} L${bw / 2 + 12} ${-z * 1.7} L${bw / 2 + 18} -6 H${-bw / 2}Z`} fill="#000" opacity={0.18} /><path d={`M${-bw / 2 + 6} ${-z * 1.7} H${bw / 2 - 6} L${bw / 2} 0 H${-bw / 2}Z`} fill={f} {...st(5)} /><T x={0} y={-z * 0.45} z={z} f={c}>{text}</T></g>;
};
/** Board on a stand: a share of a whole, as a pie. */
export const Pie: React.FC<{x: number; y: number; r: number; k: number; c: string; rest?: string}> = ({x, y, r, k, c, rest = '#fffdf6'}) => { const a = 2 * Math.PI * k, ex = Math.sin(a) * r, ey = -Math.cos(a) * r; return <g transform={`translate(${x} ${y})`}><circle r={r} fill={rest} {...st(6)} />{k > 0.002 && <path d={`M0 0 V${-r} A${r} ${r} 0 ${k > 0.5 ? 1 : 0} 1 ${ex} ${ey}Z`} fill={c} {...st(6)} />}</g>; };
export const Stand: React.FC<{x: number; y: number; w?: number; h?: number; f?: string; children?: React.ReactNode}> = ({x, y, w: bw = 180, h = 210, f = '#fffdf6', children}) => <g transform={`translate(${x} ${y})`}><path d={`M${-bw / 2 + 24} ${-h * 0.5} L${-bw / 2 + 6} 0 M${bw / 2 - 24} ${-h * 0.5} L${bw / 2 - 6} 0`} {...st(11, '#6b4a35')} /><path d={box(-bw / 2, -h - 70, bw, h, bw + x, 3)} fill={f} {...st(7)} /><g transform={`translate(0 ${-h - 70})`}>{children}</g></g>;
export const Seated: React.FC<PersonProps & {chair?: string; old?: boolean}> = ({chair = '#c8413a', old, ...p}) => <><Chair x={p.x} y={p.y} s={real(p.c, p.s ?? 1)} flip={p.flip} f={chair} old={old} /><Person {...p} view="profile" sit={p.sit ?? true} /></>;
