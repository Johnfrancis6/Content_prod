// v3.1 thumbnails (D-101: built at stop P, refined in block D). 1280x720, channel characters drawn in code,
// text in the channel fonts (OFL). 004-buffett T1: "RULE #1" card + burning bills.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import '../fonts';
import {Character} from '../characters/Character';
import {byId} from '../characters/cast';

const INK = '#1a1410';
const bill = (x: number, y: number, r: number, k: number) => (
  <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-70} y={-30} width={140} height={60} rx={6} fill="#8fcf8f" stroke={INK} strokeWidth={7} />
    <rect x={-54} y={-18} width={108} height={36} rx={4} fill="none" stroke="#3d7a45" strokeWidth={4} />
    <circle r={13} fill="none" stroke="#3d7a45" strokeWidth={4} />
  </g>
);
const flame = (x: number, y: number, h: number, w: number, k: number) => (
  <g key={k} transform={`translate(${x} ${y})`}>
    <path d={`M0 0 C${-w} ${-h * 0.3} ${-w * 0.4} ${-h * 0.7} 0 ${-h} C${w * 0.15} ${-h * 0.7} ${w * 0.9} ${-h * 0.55} ${w * 0.55} ${-h * 0.25} C${w * 0.7} ${-h * 0.1} ${w * 0.4} 0 0 0Z`} fill="#ff7a1a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d={`M0 -6 C${-w * 0.45} ${-h * 0.25} ${-w * 0.15} ${-h * 0.5} ${w * 0.05} ${-h * 0.68} C${w * 0.2} ${-h * 0.45} ${w * 0.45} ${-h * 0.3} ${w * 0.25} -6Z`} fill="#ffd23f" />
  </g>
);

export const Thumb004T1: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 40%, #ffe066 0%, #ffcc1a 55%, #f4a900 100%)'}}>
    <svg viewBox="0 0 1280 720" width={1280} height={720}>
      {/* burning pile, left */}
      <ellipse cx={300} cy={690} rx={260} ry={30} fill="rgba(0,0,0,0.18)" />
      {[[200, 640, -8], [340, 650, 6], [270, 600, 3], [420, 610, -5], [170, 580, 10], [330, 560, -12], [250, 525, 4], [390, 520, 8]].map(([x, y, r], i) => bill(x, y, r, i))}
      {[[150, 560, 210, 90], [250, 520, 300, 120], [360, 540, 260, 105], [450, 590, 180, 80], [300, 470, 150, 70]].map(([x, y, h, w], i) => flame(x, y, h, w, i))}
      {/* Buffett, big, waist-up */}
      <Character def={byId('warren-buffett')} x={900} y={930} scale={1.5} pose="idle" expr="worried" turn={-0.35} lineK={1.4} prop={null} />
      {/* the card he holds */}
      <g transform="rotate(-7 880 560)">
        <rect x={630} y={470} width={510} height={200} rx={18} fill="#fffdf4" stroke={INK} strokeWidth={12} />
        <text x={885} y={612} textAnchor="middle" fontFamily="Shantell Sans" fontWeight={800} fontSize={100} fill="#d62828" stroke={INK} strokeWidth={5} paintOrder="stroke">RULE #1</text>
      </g>
      <ellipse cx={628} cy={612} rx={30} ry={26} fill={INK} />
      <ellipse cx={1146} cy={548} rx={30} ry={26} fill={INK} />
    </svg>
  </AbsoluteFill>
);
