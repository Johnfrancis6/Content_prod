// Stand-in sets and simple objects shared by the Shorts (generated sets replace them later, D-113).
import React from 'react';
import {Character} from '../characters/Character';
import {PROPS} from '../characters/parts';
import {rnd} from '../characters/anim';
import {anon} from '../characters/plain';
import {INK} from '../characters/style';
import {FONT} from './kit';
import {T} from './lang';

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
/** Foreground heads; they jump on `hits` (the public reacts to each impact). */
export const Audience: React.FC<{t: number; hits?: number[]}> = ({t, hits = []}) => <>{[[70, 2216, 1], [470, 2262, 2], [872, 2206, 3], [1180, 2250, 4]].map(([x, y, i]) => <Character key={i} def={anon(60 + i, {dim: true, hair: (['none', 'bob', 'none', 'bun'] as const)[i - 1]})} view="back" x={x} y={y + 5 * Math.sin(t * 1.7 + i * 2) - hits.reduce((a, h) => { const u = (t - h - 0.06 * i) / 0.42; return u > 0 && u < 1 ? Math.max(a, 46 * Math.sin(Math.PI * u)) : a; }, 0)} scale={1.62} tilt={2.5 * Math.sin(t * 0.8 + i * 1.7)} shadow={false} />)}</>;
export const Crate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} {...st} strokeWidth={6}><path d="M-34 -44 h14 v-22 h12 v22 M10 -44 q-8 -30 10 -34 q18 6 6 34" fill="#7cc47f" /><path d="M-52 -44 H52 L48 34 H-48Z" fill="#d6a76a" /><path d="M-14 -12 H14" /></g>;
export const Sign: React.FC<{x: number; y: number; w: number; text: string; fill?: string; ink?: string; size?: number; r?: number}> = ({x, y, w, text, fill = '#fff8e6', ink = INK, size = 46, r = -1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M${-w / 2} -46 L${w / 2} -50 L${w / 2 - 4} 48 L${-w / 2 + 3} 44Z`} fill={fill} {...st} /><T y={size * 0.33} textAnchor="middle" fill={ink} style={label(size)}>{text}</T></g>
);
export const Burst: React.FC<{t: number; t0: number; x: number; y: number}> = ({t, t0, x, y}) => <>{Array.from({length: 10}, (_, i) => { const u = (t - t0) / (0.9 + 0.4 * rnd(i)), a = (i / 10) * 6.28; return u > 0 && u < 1 ? <Note key={i} x={x + Math.cos(a) * 330 * u} y={y - 260 * u + 520 * u * u + Math.sin(a) * 90 * u} r={i * 50 + 260 * u} s={1} /> : null; })}</>;
/** The dollar as a coin-like token: one yellow disc, `cut` = share already spent (pie). */
export const Dollar: React.FC<{x: number; y: number; r: number; cut?: number}> = ({x, y, r, cut = 0}) => {
  const a = -Math.PI / 2 + cut * 2 * Math.PI, big = cut > 0.5 ? 1 : 0;
  return <g transform={`translate(${x} ${y})`}><circle r={r} fill="#ffd23f" {...st} strokeWidth={10} /><circle r={r * 0.8} fill="none" stroke="#c98a1b" strokeWidth={6} /><T y={r * 0.4} textAnchor="middle" fill={INK} style={label(r * 1.1)}>$1</T>
    {cut > 0.005 && cut < 0.995 && <path d={`M0 0 L0 ${-r} A${r} ${r} 0 ${big} 1 ${r * Math.cos(a)} ${r * Math.sin(a)}Z`} fill="#9ad1ff" opacity={0.93} {...st} strokeWidth={7} />}</g>;
};
/** Big phone, centred on x, y (340 × 600 at s = 1); children drawn on the screen, origin at its centre. */
export const BigPhone: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-170} y={-300} width={340} height={600} rx={42} fill="#1f1f22" {...st} /><rect x={-150} y={-264} width={300} height={528} rx={18} fill="#f7f7f4" /><rect x={-40} y={-288} width={80} height={12} rx={6} fill="#55565b" />{children}</g>
);
/** Chat bubble with text lines or grey strokes. */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; fill?: string; ink?: string; text?: string[]; size?: number; strokes?: number}> = ({x, y, w, h, fill = '#e3e6ea', ink = INK, text, size = 34, strokes = 0}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} stroke={INK} strokeWidth={5} />
    {text?.map((l, i) => <T key={i} y={(i - (text.length - 1) / 2) * size * 1.12 + size * 0.34} textAnchor="middle" fill={ink} style={label(size)}>{l}</T>)}
    {Array.from({length: strokes}, (_, i) => <path key={i} d={`M${-w / 2 + 24} ${-h / 2 + 30 + i * 30} H${w / 2 - 24 - (i % 3) * 40}`} stroke="#9aa1a9" strokeWidth={9} strokeLinecap="round" />)}</g>
);
/** TV set on legs, screen 620 × 400 centred on x, y. */
export const TV: React.FC<{x: number; y: number; s?: number; screen?: string; children?: React.ReactNode}> = ({x, y, s = 1, screen = '#fdf3e3', children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-190 226 L-230 300 M190 226 L230 300 M-60 -232 L-110 -282 M60 -232 L110 -282" {...st} strokeWidth={14} /><rect x={-340} y={-232} width={680} height={464} rx={34} fill="#3a3f4a" {...st} /><rect x={-310} y={-200} width={620} height={400} rx={18} fill={screen} {...st} /><clipPath id="tvclip"><rect x={-306} y={-196} width={612} height={392} rx={15} /></clipPath><g clipPath="url(#tvclip)">{children}</g></g>
);
/** Bar with a value plate; height in px, standing on the floor line. */
export const Bar: React.FC<{x: number; h: number; w?: number; color: string; text?: string}> = ({x, h, w = 210, color, text}) => (
  <g>{h > 3 && <rect x={x - w / 2} y={F - h} width={w} height={h} rx={6} fill={color} {...st} />}{text && h > 90 && <T x={x} y={F - h + 74} textAnchor="middle" fill="#fff" style={{...label(text.length > 3 ? 54 : 66), paintOrder: 'stroke', stroke: INK, strokeWidth: 13, strokeLinejoin: 'round'}}>{text}</T>}</g>
);
