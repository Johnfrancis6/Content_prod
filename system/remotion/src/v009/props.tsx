// 009 props: the Engine and its counter, the Salesman, the Hen, planes, cakes, coins, labels.
import React from 'react';
import {anon} from '../characters/plain';
import {CharacterDef} from '../characters/types';
import {Box, INK, T, clamp, lerp, rnd, st} from '../v008/lib';

export const RED = '#e23b34', GREEN = '#2fae5b', GOLD = '#f0b63f', BLUE = '#2f62c9';
export const SALES: CharacterDef = {...anon(7, {hair: 'none', glasses: undefined, outfit: {kind: 'suit', color: BLUE, shirt: '#ffffff', tie: '#d62828'}}), id: 'salesman', default_expr: 'happy'};
export const SALES60: CharacterDef = {...SALES, id: 'salesman-60'};
export const boss = (n: number): CharacterDef => anon(n, {hair: (['none', 'short', 'bun', 'none', 'bob'] as const)[n % 5], outfit: {kind: 'suit', color: n % 2 ? '#2b2b2e' : '#6f7074'}});
export const BAKER: CharacterDef = anon(21, {hair: 'none', beard: 'moustache', glasses: undefined, outfit: {kind: 'tee', color: '#ffffff'}});
export const MECH: CharacterDef = anon(5, {hair: 'short', glasses: undefined, outfit: {kind: 'hoodie', color: '#6f7074'}});

export const G: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, o = 1, children}) => o <= 0.004 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>{children}</g>;
/** Pop from nothing, no overshoot. */
export const pop = (t: number, at: number, d = 0.3) => { const u = clamp((t - at) / d); return 1 - Math.pow(1 - u, 3); };

/** The counter: red to the left, green to the right, never an amount. v -1 … 1. */
export const Counter: React.FC<{x: number; y: number; s?: number; v: number; off?: boolean}> = ({x, y, s = 1, v, off}) => (
  <G x={x} y={y} s={s}>
    <rect x={-104} y={-36} width={208} height={72} rx={12} fill="#2b2d36" {...st(7)} /><rect x={-90} y={-24} width={180} height={48} rx={5} fill="#101218" />
    {Array.from({length: 11}, (_, i) => { const k = (i - 5) / 5, on = !off && (i === 5 ? true : v < 0 ? k < 0 && k >= v - 0.08 : k > 0 && k <= v + 0.08); return <rect key={i} x={-86 + i * 15.8} y={-17} width={12} height={34} rx={2} fill={i === 5 ? (off ? '#2a2d38' : '#e9e6da') : on ? (k < 0 ? '#ff4b41' : '#45e07f') : '#2a2d38'} />; })}
    {!off && <circle cx={0} cy={-50} r={9} fill={v < -0.02 ? '#ff4b41' : v > 0.02 ? '#45e07f' : '#e9e6da'} {...st(4)} />}
  </G>
);
export type EngineProps = {x: number; y: number; r?: number; t: number; spin?: number; look?: [number, number]; mood?: 'worried' | 'happy' | 'proud' | 'sad' | 'angry' | 'wow' | 'sleep' | 'wink'; v?: number; off?: boolean; counter?: boolean; sweat?: boolean; blade?: string; ring?: string; tilt?: number; eyes?: boolean; cradle?: boolean; plate?: string; missing?: number[]; meter?: boolean; pylon?: number; seed?: number; o?: number};
/** The Engine, seen from the front. spin = degrees. (x, y) = centre. Acts with eyes, brows, tilt and shake. */
export const Engine: React.FC<EngineProps> = ({x, y, r = 200, t, spin = 0, look = [0, 0], mood = 'worried', v = -0.6, off, counter = true, sweat, blade = '#8a919d', ring = '#c3c9d1', tilt = 0, eyes = true, cradle, plate, missing = [], meter, pylon, seed = 1, o = 1}) => {
  const k = r / 200, n = 18, b = (t + seed * 1.7) % 4.1, lid = mood === 'sleep' ? 0.06 : b < 0.13 ? 0.1 : 1;
  const br: Record<string, [number, number]> = {worried: [15, 0], sad: [22, 4], happy: [-4, -12], proud: [-8, -8], angry: [-18, 8], wow: [6, -20], sleep: [0, 6], wink: [-4, -10]}, [ba, by] = br[mood];
  const e = mood === 'wow' ? 1.14 : 1, br2 = Math.sin(t * 2.1 + seed) * 1.4;
  return <G x={x} y={y + br2} s={k} o={o}>
    {pylon !== undefined && <path d={`M-46 -190 L-58 ${-pylon / k} H58 L46 -190Z`} fill="#aeb5bf" {...st(8)} />}
    {cradle && <><ellipse cx={0} cy={318 - br2} rx={230} ry={20} fill="#14121c" opacity={0.2} /><path d="M-190 120 L-214 314 M190 120 L214 314 M-240 314 H240 M-196 200 L-60 314 M196 200 L60 314" {...st(24, INK)} fill="none" /><path d="M-190 120 L-214 314 M190 120 L214 314 M-240 314 H240 M-196 200 L-60 314 M196 200 L60 314" {...st(12, GOLD)} fill="none" /></>}
    <g transform={`rotate(${tilt})`}>
      <circle r={212} fill={ring} {...st(10)} /><path d="M-150 -138 A204 204 0 0 1 150 -138" fill="none" {...st(13, '#fff')} opacity={0.75} /><path d="M-128 158 A204 204 0 0 0 128 158" fill="none" {...st(16, '#14121c')} opacity={0.16} />
      {Array.from({length: 16}, (_, i) => <circle key={i} cx={Math.cos(i * Math.PI / 8 + 0.2) * 190} cy={Math.sin(i * Math.PI / 8 + 0.2) * 190} r={5} fill="#6d7480" />)}
      <circle r={170} fill="#2a2e38" {...st(9)} />
      <g transform={`rotate(${spin})`}>{Array.from({length: n}, (_, i) => missing.includes(i) ? null : <g key={i} transform={`rotate(${i * 360 / n})`}><path d="M-12 -44 Q-34 -104 -10 -162 Q14 -166 32 -154 Q10 -100 16 -44Z" fill={blade} {...st(5)} /><path d="M-6 -56 Q-24 -106 -3 -154" fill="none" {...st(4, '#fff')} opacity={0.4} /></g>)}</g>
      <circle r={52} fill="#5d6470" {...st(8)} /><g transform={`rotate(${spin})`}><path d="M0 0 Q20 -4 18 16 Q8 36 -18 26 Q-40 4 -18 -24 Q6 -42 32 -22" fill="none" {...st(8, '#eef1f5')} /></g>
      {eyes && [-1, 1].map((q) => { const l = mood === 'wink' && q === 1 ? 0.08 : lid; return <g key={q} transform={`translate(${q * 62} -62)`}><ellipse rx={43 * e} ry={50 * e * l} fill="#fff" {...st(8)} />{l > 0.3 && <><circle cx={look[0] * 20} cy={6 + look[1] * 22} r={mood === 'wow' ? 13 : 17} fill={INK} /><circle cx={look[0] * 20 - 6} cy={look[1] * 22} r={5} fill="#fff" /></>}
        <g transform={`translate(0 ${-68 + by}) rotate(${q * ba})`}><path d="M-38 5 Q0 -13 38 5" fill="none" {...st(15)} /></g></g>; })}
      {sweat && [0, 1, 2].map((i) => { const u = ((t * 0.8 + i * 0.37) % 1); return <path key={i} d="M0 -16 Q14 4 0 12 Q-14 4 0 -16Z" transform={`translate(${[-150, 152, 118][i]} ${-150 + u * 90}) scale(${1.2 * (1 - u * 0.4)})`} fill="#8fd0f2" {...st(4)} opacity={1 - u} />; })}
      {plate && <g transform="translate(0 128)"><rect x={-74} y={-23} width={148} height={46} rx={6} fill="#f6e7b8" {...st(6)} /><T x={0} y={12} z={34}>{plate}</T></g>}
    </g>
    {meter && <TaxiMeter x={196} y={-168} s={0.62} t={t} on />}
    {counter && <Counter x={0} y={cradle ? 256 : 262} v={v} off={off} s={1.05} />}
  </G>;
};
export const TaxiMeter: React.FC<{x: number; y: number; s?: number; t: number; on?: boolean}> = ({x, y, s = 1, t, on}) => <G x={x} y={y} s={s}>
  <path d="M-30 -58 V-96 H60 V-70 H-14" fill={on ? GREEN : RED} {...st(6)} /><rect x={-86} y={-60} width={172} height={120} rx={14} fill="#f3c22f" {...st(8)} /><path d="M-86 -8 H86" {...st(4)} opacity={0.3} />
  <rect x={-66} y={-44} width={132} height={54} rx={5} fill="#17181c" />{[0, 1, 2].map((i) => { const f = on ? (t * (i === 2 ? 1.6 : i === 1 ? 0.4 : 0.1)) % 1 : 0.2; return <g key={i}><rect x={-60 + i * 42} y={-39} width={36} height={44} rx={3} fill="#fffdf6" /><circle cx={-42 + i * 42} cy={-39 + 44 * f} r={6} fill={INK} /></g>; })}
  {Array.from({length: 7}, (_, i) => <rect key={i} x={-77 + i * 22} y={26} width={11} height={22} fill={INK} />)}
</G>;
export const Coin: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => <G x={x} y={y} s={s} o={o}><circle r={24} fill={GOLD} {...st(6)} /><circle r={14} fill="none" {...st(4, '#b9812a')} /><path d="M-13 -12 A18 18 0 0 1 4 -18" {...st(4, '#fff')} fill="none" /></G>;
/** Coins that jump from a to b, one every `every` seconds between t0 and t1. */
export const Coins: React.FC<{t: number; t0: number; t1: number; every?: number; a: [number, number]; b: [number, number]; h?: number; d?: number; s?: number}> = ({t, t0, t1, every = 0.4, a, b, h = 130, d = 0.6, s = 1}) => <>{Array.from({length: Math.max(0, Math.ceil((t1 - t0) / every))}, (_, i) => { const u = (t - t0 - i * every) / d; if (u <= 0 || u >= 1) return null; return <Coin key={i} s={s} x={lerp(a[0], b[0], u)} y={lerp(a[1], b[1], u) - 4 * h * u * (1 - u)} />; })}</>;
export const Pile: React.FC<{x: number; y: number; n: number; s?: number}> = ({x, y, n, s = 1}) => <G x={x} y={y} s={s}>{Array.from({length: Math.floor(n)}, (_, i) => { const row = Math.floor(i / 6), k = i % 6; return <ellipse key={i} cx={(k - 2.5) * 34 + (row % 2) * 12 + rnd(i) * 6} cy={-row * 13} rx={24} ry={10} fill={GOLD} {...st(4)} />; })}</G>;
export const Hen: React.FC<{x: number; y: number; s?: number; t: number; flip?: boolean; walk?: number}> = ({x, y, s = 1, t, flip, walk = 0}) => { const p = walk ? Math.sin(t * 13) : 0, peck = walk ? Math.sin(t * 13) * 4 : 0; return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
  <ellipse cx={0} cy={3} rx={80} ry={11} fill="#14121c" opacity={0.2} /><path d={`M-14 -50 L${-14 + p * 14} -4 l-14 5 m14 -5 l16 5 M18 -50 L${18 - p * 14} -4 l-14 5 m14 -5 l16 5`} fill="none" {...st(8, '#e8a02c')} />
  <path d="M-104 -150 Q-120 -210 -92 -216 Q-86 -176 -58 -166 Q-20 -150 14 -196 Q16 -262 62 -262 Q104 -258 98 -200 Q104 -140 92 -104 Q74 -44 4 -42 Q-84 -44 -104 -150Z" fill="#fffdf8" {...st(8)} />
  <path d="M-58 -126 Q-30 -82 30 -104 Q6 -146 -30 -142Z" fill="#efe9dc" {...st(6)} />
  <g transform={`translate(${peck} 0)`}><path d="M34 -256 Q28 -294 48 -286 Q54 -312 70 -290 Q90 -300 86 -262Z" fill={RED} {...st(6)} /><path d="M70 -218 L102 -206 L72 -194Z" fill="#f0a52e" {...st(5)} /><path d="M74 -192 Q92 -176 80 -160 Q64 -168 74 -192Z" fill={RED} {...st(5)} /><circle cx={56} cy={-226} r={8} fill={INK} /><circle cx={90} cy={-228} r={7} fill={INK} /></g>
</g>; };
/** Airliner from the side, nose to the right. u = how far its parts have come away; (x, y) = middle of the fuselage. */
export const Plane: React.FC<{x: number; y: number; s?: number; flip?: boolean; u?: number; tail?: string; engine?: boolean; gear?: boolean; o?: number; body?: string; hook?: boolean; children?: React.ReactNode}> = ({x, y, s = 1, flip, u = 0, tail = '#4f8fd0', engine = true, gear = true, o = 1, body = '#f7f8fa', hook, children}) => {
  const q = (dx: number, dy: number, r = 0) => `translate(${dx * u} ${dy * u}) rotate(${r * u})`;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <g transform={q(-60, -170, -10)}><path d="M-560 -60 L-640 -300 H-540 L-400 -70Z" fill={tail} {...st(9)} /><path d="M-600 -230 L-520 -230" {...st(9, '#fff')} opacity={0.6} /></g>
    {gear && <g transform={q(0, 120)}><path d="M-60 90 V176 M390 80 V176" {...st(13)} /><circle cx={-60} cy={184} r={28} fill="#33353d" {...st(7)} /><circle cx={390} cy={186} r={22} fill="#33353d" {...st(7)} /><circle cx={-60} cy={184} r={9} fill="#c3c9d1" /><circle cx={390} cy={186} r={7} fill="#c3c9d1" /></g>}
    <path d="M-610 -34 Q-520 -92 -380 -94 H380 Q520 -90 596 -12 Q616 14 582 40 Q500 86 360 88 H-240 Q-480 66 -610 -34Z" fill={body} {...st(10)} /><path d="M-560 -10 Q-460 60 -240 70 H360 Q490 68 570 34 Q500 86 360 88 H-240 Q-470 66 -560 -10Z" fill="#14121c" opacity={0.13} />
    <path d="M-420 14 H590" {...st(12, tail)} opacity={0.9} />{Array.from({length: 17}, (_, i) => <rect key={i} x={-370 + i * 42} y={-50} width={20} height={28} rx={8} fill="#8ecbee" {...st(4)} />)}<path d="M470 -62 L548 -28 L468 -26Z" fill="#8ecbee" {...st(6)} />
    <g transform={q(150, -190, 12)}><rect x={350} y={-66} width={52} height={104} rx={10} fill={body} {...st(7)} /></g><g transform={q(-110, -210, -14)}><rect x={-440} y={-60} width={44} height={96} rx={10} fill={body} {...st(7)} /></g>
    {u > 0.02 && [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(-160 + i * 120)} ${-60 - (180 + 40 * (i % 2)) * u}) rotate(${(i - 1.5) * 16 * u}) scale(${Math.min(1, u * 3)})`}><path d="M-22 0 V-54 Q0 -66 22 -54 V0 H50 V22 H-22Z" fill="#c8413a" {...st(6)} /></g>)}
    <g transform={q(-40, 150, 8)}><path d="M-10 30 L-250 168 H-150 L190 40Z" fill="#d5dae1" {...st(9)} /><path d="M-190 160 L60 46" {...st(5, '#fff')} opacity={0.6} /></g>
    {engine && <g transform={q(140, 190, 0)}><path d="M-60 92 Q-60 84 -40 82 H70 Q100 84 104 116 Q100 150 70 152 H-40 Q-66 146 -86 124 Q-72 104 -60 92Z" fill="#aeb5bf" {...st(8)} /><ellipse cx={86} cy={117} rx={17} ry={34} fill="#2a2e38" {...st(6)} /></g>}
    {hook && <g><path d="M10 80 V112 q0 22 -20 20 q-16 -3 -12 -18" fill="none" {...st(9, '#6d7480')} /></g>}{children}
  </g>;
};
export const Jet: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <G x={x} y={y} s={s} r={r}><path d="M-190 -6 L-232 -84 H-184 L-128 -24Z" fill="#c8413a" {...st(8)} /><path d="M-200 0 Q-120 -36 60 -36 Q170 -34 216 4 Q170 30 40 32 Q-130 32 -200 0Z" fill="#fffdf6" {...st(8)} /><path d="M-170 6 H200" {...st(7, '#c8413a')} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-20 + i * 36} cy={-12} r={9} fill="#8ecbee" {...st(4)} />)}<path d="M20 14 L-90 78 H-40 L90 18Z" fill="#d5dae1" {...st(7)} /></G>;
/** A single turbine blade standing on its root; (x, y) = its foot, 260 px high. */
export const Blade: React.FC<{x: number; y: number; s?: number; r?: number; hot?: number; holes?: boolean; sad?: boolean; eyes?: boolean; t?: number; c?: string}> = ({x, y, s = 1, r = 0, hot = 0, holes, eyes, t = 0, c = '#b9c0ca'}) => <G x={x} y={y} s={s} r={r}>
  <path d="M-56 0 L-46 -20 L-60 -34 L-50 -52 H50 L60 -34 L46 -20 L56 0Z" fill="#8a919d" {...st(8)} /><path d="M-44 -52 Q-70 -160 -34 -262 Q10 -276 52 -250 Q26 -150 44 -52Z" fill={c} {...st(9)} /><path d="M-26 -66 Q-48 -160 -20 -246" fill="none" {...st(8, '#fff')} opacity={0.55} />
  {hot > 0 && <path d="M-44 -52 Q-70 -160 -34 -262 Q10 -276 52 -250 Q26 -150 44 -52Z" fill="#ff7a2e" opacity={hot} />}
  {holes && Array.from({length: 24}, (_, i) => <circle key={i} cx={-34 + (i % 3) * 30 + Math.floor(i / 3) % 2 * 8 - 6 * Math.sin(i / 7)} cy={-76 - Math.floor(i / 3) * 23} r={4.5} fill={INK} />)}
  {eyes && [-1, 1].map((q) => <g key={q} transform={`translate(${q * 18 - 2} -190)`}><ellipse rx={14} ry={((t * 0.9) % 3.7) < 0.12 ? 2 : 17} fill="#fff" {...st(5)} />{((t * 0.9) % 3.7) >= 0.12 && <circle r={6} cy={2} fill={INK} />}</g>)}
</G>;
export const Ice: React.FC<{x: number; y: number; s?: number; t?: number; o?: number}> = ({x, y, s = 1, t = 0, o = 1}) => <G x={x} y={y} s={s} o={o}><path d="M-62 0 L-66 -92 L-32 -118 H70 L64 -22 L34 0Z" fill="#bfe8fb" {...st(8)} /><path d="M-66 -92 H36 L34 0 M36 -92 L70 -118" fill="none" {...st(6)} /><path d="M-50 -22 V-74 M-46 -10 H-20" {...st(8, '#fff')} />{[-1, 1].map((q) => <g key={q} transform={`translate(${-15 + q * 21} -52)`}><circle r={((t * 0.8) % 3.3) < 0.12 ? 2 : 10} fill={INK} /></g>)}<path d="M-24 -28 Q-14 -18 -4 -28" fill="none" {...st(6)} /></G>;
export const Cake: React.FC<{x: number; y: number; s?: number; n?: number; c?: string}> = ({x, y, s = 1, n = 3, c = '#fff3ea'}) => <G x={x} y={y} s={s}>{Array.from({length: n}, (_, i) => { const bw = 190 - i * 50, yy = -i * 62; return <g key={i}><rect x={-bw / 2} y={yy - 62} width={bw} height={62} rx={9} fill={c} {...st(7)} /><path d={`M${-bw / 2} ${yy - 54} ${Array.from({length: Math.round(bw / 24)}, () => `q12 26 24 0`).join(' ')}`} fill="#f6a5b8" {...st(5)} /></g>; })}<circle cx={0} cy={-n * 62 - 14} r={13} fill={RED} {...st(5)} /></G>;
export const Bday: React.FC<{x: number; y: number; s?: number; t?: number}> = ({x, y, s = 1, t = 0}) => <G x={x} y={y} s={s}><rect x={-48} y={-46} width={96} height={46} rx={8} fill="#8a5a3c" {...st(6)} /><path d="M-48 -38 q12 20 24 0 q12 20 24 0 q12 20 24 0 q12 20 24 0 V-46 H-48Z" fill="#fff3ea" {...st(5)} /><path d="M0 -48 V-80" {...st(9, '#4f8fd0')} /><path d={`M0 -112 Q${13 + Math.sin(t * 9 + x) * 3} -92 0 -84 Q-13 -92 0 -112Z`} fill="#ffb627" {...st(4)} /></G>;
/** A small label of the set: white card on a pin. For names, dates and sources. */
export const Label: React.FC<{x: number; y: number; lines: string[]; z?: number; u?: number; f?: string; c?: string; a?: 'start' | 'middle'}> = ({x, y, lines, z = 28, u = 1, f = '#fffdf6', c = INK}) => { if (u <= 0.01) return null; const bw = Math.max(...lines.map((l) => l.length * (l === l.toUpperCase() ? 0.7 : 0.56))) * z + 48, h = lines.length * z * 1.3 + 26; return <G x={x} y={y} s={u}><rect x={-bw / 2 + 6} y={-h / 2 + 8} width={bw} height={h} rx={8} fill="#14121c" opacity={0.2} /><Box x={-bw / 2} y={-h / 2} w={bw} h={h} f={f} sw={6} j={2} />{lines.map((l, i) => <T key={i} x={0} y={-h / 2 + 13 + z * 1.02 + i * z * 1.3} z={z} f={c} b={i ? 600 : 800}>{l}</T>)}</G>; };
/** Two-pan scale. a -1 … 1: which side is down (1 = right). left/right: what lies on the pans, origin = middle of the pan. */
export const Scale: React.FC<{x: number; y: number; s?: number; a: number; left?: React.ReactNode; right?: React.ReactNode; arm?: number; h?: number}> = ({x, y, s = 1, a, left, right, arm = 330, h = 470}) => { const an = a * 9, rad = an * Math.PI / 180, e = (q: number): [number, number] => [q * arm * Math.cos(rad), -h + q * arm * Math.sin(rad)]; return <G x={x} y={y} s={s}>
  <ellipse cx={0} cy={6} rx={170} ry={18} fill="#14121c" opacity={0.2} /><path d="M-130 0 Q-120 -40 -26 -46 L-16 -470 H16 L26 -46 Q120 -40 130 0Z" fill="#c98d3f" {...st(9)} transform={`scale(1 ${h / 470})`} />
  {[-1, 1].map((q) => { const [ex, ey] = e(q); return <g key={q} transform={`translate(${ex} ${ey})`}><path d="M0 0 L-104 190 M0 0 L104 190" {...st(6)} /><g transform="translate(0 8)">{q < 0 ? left : right}</g><path d="M-134 190 H134 Q110 236 0 238 Q-110 236 -134 190Z" fill="#e9b44c" {...st(8)} /></g>; })}
  <g transform={`translate(0 ${-h}) rotate(${an})`}><path d={`M${-arm} 0 Q0 -36 ${arm} 0 Q0 -8 ${-arm} 0Z`} fill="#e9b44c" {...st(9)} /></g><circle cx={0} cy={-h - 10} r={19} fill="#c8413a" {...st(7)} />
</G>; };
export const Bag: React.FC<{x: number; y: number; s?: number; c?: string; text?: string}> = ({x, y, s = 1, c = '#c9a06b', text}) => <G x={x} y={y} s={s}><path d="M-52 0 Q-78 -60 -34 -104 H34 Q78 -60 52 0Z" fill={c} {...st(8)} /><path d="M-34 -104 L-48 -134 H48 L34 -104Z" fill={c} {...st(7)} /><path d="M-38 -104 H38" {...st(9, '#8a5a3c')} />{text && <T x={0} y={-34} z={40}>{text}</T>}</G>;
/** Receipt paper, l px long, hanging down. */
export const Receipt: React.FC<{x: number; y: number; l: number; w?: number; r?: number; s?: number}> = ({x, y, l, w: bw = 120, r = 0, s = 1}) => l < 4 ? null : <G x={x} y={y} r={r} s={s}><path d={`M${-bw / 2} 0 H${bw / 2} V${l} ${Array.from({length: 6}, (_, i) => `l${-bw / 12} ${i % 1 ? 0 : 9} l${-bw / 12} -9`).join(' ')}Z`} fill="#fffdf6" {...st(6)} />{Array.from({length: Math.floor(l / 26)}, (_, i) => <path key={i} d={`M${-bw / 2 + 16} ${20 + i * 26} H${bw * (0.05 + 0.18 * rnd(i))} M${bw / 2 - 34} ${20 + i * 26} H${bw / 2 - 16}`} {...st(5, '#8b8d95')} />)}</G>;
export const Book: React.FC<{x: number; y: number; s?: number; full?: boolean; u?: number}> = ({x, y, s = 1, full, u = 1}) => <G x={x} y={y} s={s}><path d="M0 0 Q-80 -34 -170 -14 V-150 Q-80 -170 0 -136 Q80 -170 170 -150 V-14 Q80 -34 0 0Z" fill="#fffdf6" {...st(8)} /><path d="M0 0 V-136" {...st(6)} />{full && Array.from({length: 24}, (_, i) => u * 24 > i && <g key={i} transform={`translate(${-146 + (i % 12) * 25 + (i % 12 > 5 ? 16 : 0)} ${-120 + Math.floor(i / 12) * 48})`}><rect x={-9} y={0} width={19} height={13} fill="#f6a5b8" {...st(3)} /><path d="M0 0 V-9" {...st(3)} /></g>)}{!full && <path d="M-140 -112 H-30 M-140 -82 H-30 M-140 -52 H-30 M30 -112 H140 M30 -82 H140 M30 -52 H140" {...st(3, '#cfcabb')} />}</G>;
