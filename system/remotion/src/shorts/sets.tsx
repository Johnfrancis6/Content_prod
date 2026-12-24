// Stand-in sets and simple objects shared by the Shorts (generated sets replace them later, D-113).
import React from 'react';
import {Character} from '../characters/Character';
import {PROPS} from '../characters/parts';
import {anon} from '../characters/plain';
import {INK} from '../characters/style';
import {FONT} from './kit';

export const F = 1110; // floor under the feet
export const st = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const label = (size: number): React.CSSProperties => ({fontFamily: FONT, fontWeight: 800, fontSize: size});
export const Room: React.FC<{wall: string; floor: string; dark?: string; children?: React.ReactNode}> = ({wall, floor, dark = '#00000022', children}) => (
  <>
    <rect x={-600} y={-700} width={2400} height={1760} fill={wall} />
    <rect x={-600} y={1050} width={2400} height={1700} fill={floor} />
    <path d="M-600 1050 H1800" {...st} />
    <path d="M-40 1330 L330 1322 M560 1420 L1010 1428 M80 1560 L520 1552 M690 1680 L1120 1690 M-20 1790 L400 1782 M260 1150 L120 1152 M760 1180 L930 1176" stroke={dark} strokeWidth={9} strokeLinecap="round" />
    {children}
  </>
);
export const Window: React.FC<{x: number; y: number; sky: string}> = ({x, y, sky}) => (
  <g transform={`translate(${x} ${y})`} {...st}><path d="M0 0 L236 -6 L240 280 L-4 286Z" fill={sky} /><path d="M118 -3 V283 M-2 140 H238" /></g>
);
export const Note: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1.2}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} style={{['--lk' as any]: 0.9}}>{PROPS.note}</g>;
export const Stack: React.FC<{x: number; y: number; w: number; n: number; h?: number}> = ({x, y, w, n, h = 22}) => (
  <g stroke={INK} strokeWidth={5}>{Array.from({length: Math.max(0, Math.floor(n))}, (_, i) => <g key={i}><rect x={x - w / 2 + ((i * 7) % 5) * 2 - 4} y={y - (i + 1) * h} width={w} height={h} rx={3} fill={i % 2 ? '#8fcf97' : '#b7e4b7'} /><rect x={x - 14 + ((i * 7) % 5) * 2 - 4} y={y - (i + 1) * h} width={28} height={h} fill="#fdf3d7" /></g>)}</g>
);
export const Stool: React.FC<{x: number; top: number}> = ({x, top}) => (
  <g {...st}><path d={`M${x - 78} ${top + 20} L${x - 92} ${F + 4} M${x + 78} ${top + 20} L${x + 92} ${F + 4}`} strokeWidth={18} /><rect x={x - 112} y={top} width={224} height={26} rx={6} fill="#7b4b2a" /></g>
);
export const Audience: React.FC<{t: number}> = ({t}) => <>{[[70, 2216, 1], [470, 2262, 2], [872, 2206, 3], [1180, 2250, 4]].map(([x, y, i]) => <Character key={i} def={anon(60 + i, {dim: true, hair: (['none', 'bob', 'none', 'bun'] as const)[i - 1]})} view="back" x={x} y={y + 5 * Math.sin(t * 1.7 + i * 2)} scale={1.62} tilt={2.5 * Math.sin(t * 0.8 + i * 1.7)} shadow={false} />)}</>;
