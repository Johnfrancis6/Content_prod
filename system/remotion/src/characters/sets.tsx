// Session 15: simple set pieces in the sticker style (same ink and line weight), drawn in scene px.
// x = centre, y = floor line; scale like the characters (1 = a 600 px tall person). Use inside a scene <svg>.
import React from 'react';
import {INK, shade} from './style';

const S = (w: number) => ({strokeWidth: w, stroke: INK, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
type At = {x: number; y: number; scale?: number; color?: string; lw?: number};
const T = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

/** Desk seen from the front: hides the legs of a seated character; the top (98 units, just under seated hands) is where seated hands rest. */
export const Desk: React.FC<At & {laptop?: boolean; papers?: boolean}> = ({x, y, scale = 1, color = '#b07d4f', lw = 8, laptop, papers}) => (
  <g transform={T(x, y, scale)}>
    <rect x={-260} y={-98} width={520} height={24} rx={6} fill={shade(color, 1.12)} style={S(lw)} />
    <rect x={-240} y={-74} width={480} height={74} fill={color} style={S(lw)} />
    <path d="M-200 -46 H200" style={S(lw * 0.5)} opacity={0.4} />
    {papers && <g transform="translate(-10 -100) rotate(-3)"><rect x={-50} y={-8} width={100} height={10} fill="#fff" style={S(lw * 0.55)} /></g>}
    {laptop && <g transform="translate(0 -98)"><path d="M-70 0 L70 0 L60 -10 L-60 -10Z" fill="#9aa5b1" style={S(lw * 0.7)} /><rect x={-58} y={-92} width={116} height={80} rx={6} fill="#c9d1d9" style={S(lw * 0.7)} /><circle cx={0} cy={-52} r={9} fill="#fff" /></g>}
  </g>
);
/** Office chair (profile or front), seat top at seatHeight(scale) for a seated character. */
export const Chair: React.FC<At & {seat: number; facing?: 1 | -1}> = ({x, y, scale = 1, color = '#3a3f58', lw = 8, seat, facing = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
    <rect x={-80} y={-seat / scale - 4} width={150} height={22} rx={8} fill={color} style={S(lw)} />
    <rect x={-96} y={-seat / scale - 190} width={26} height={196} rx={10} fill={shade(color, 1.2)} style={S(lw)} />
    <path d={`M0 ${-seat / scale + 18} V-20 M-60 0 L60 0`} fill="none" style={S(lw)} />
    <circle cx={-60} cy={-4} r={8} fill={INK} /><circle cx={60} cy={-4} r={8} fill={INK} />
  </g>
);
/** Lectern with a gooseneck mic; the top reaches a standing character's chest (≈ 230 units). */
export const Lectern: React.FC<At & {mic?: boolean; label?: string}> = ({x, y, scale = 1, color = '#7b4b2a', lw = 8, mic = true}) => (
  <g transform={T(x, y, scale)}>
    <path d="M-110 -236 L110 -236 L84 0 L-84 0Z" fill={color} style={S(lw)} />
    <rect x={-128} y={-262} width={256} height={30} rx={6} fill={shade(color, 1.2)} style={S(lw)} />
    <path d="M-50 -150 H50" style={S(lw * 0.6)} opacity={0.5} />
    {mic && <><path d="M70 -262 Q86 -318 62 -334" fill="none" style={S(lw * 0.8)} /><rect x={46} y={-360} width={22} height={34} rx={10} fill="#555" style={S(lw * 0.7)} transform="rotate(-40 57 -343)" /></>}
  </g>
);
