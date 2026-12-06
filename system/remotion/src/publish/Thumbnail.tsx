// Stage 10 (A5): thumbnail options for 001-nvidia, 1280x720. Text set by code in the
// channel fonts (D-41); backgrounds are frames of the locked picture (StoryReelV2,
// rendered to public/thumb/). No real person, no logo (bible §9.2, D-55).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import '../fonts';

const AMBER = '#ffb627';
const INK = '#141414';

const Big: React.FC<{x: number; y: number; size: number; color?: string; children: React.ReactNode; rotate?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, size, color = '#fff', children, rotate = 0, anchor = 'start'}) => (
  <text x={x} y={y} fontFamily="Caveat Brush" fontSize={size} fill={color} stroke={INK} strokeWidth={size / 9}
    paintOrder="stroke" strokeLinejoin="round" textAnchor={anchor} transform={`rotate(${rotate} ${x} ${y})`}>{children}</text>
);

// frame cropped: show the 1920x1080 frame scaled by s, its point (cx, cy) at the centre
const Frame: React.FC<{file: string; s: number; cx: number; cy: number; dim?: number}> = ({file, s, cx, cy, dim = 0}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#1a1410'}}>
    <Img src={staticFile(`thumb/${file}`)} style={{position: 'absolute', width: 1920 * s, height: 1080 * s,
      left: 640 - cx * s, top: 360 - cy * s}} />
    {dim > 0 && <AbsoluteFill style={{background: `rgba(10,8,6,${dim})`}} />}
  </AbsoluteFill>
);

const coin = (x: number, y: number, r: number, squash: number) => (
  <g transform={`translate(${x} ${y}) rotate(-18) scale(${squash} 1)`}>
    <circle r={r} fill={AMBER} stroke={INK} strokeWidth={10} />
    <circle r={r * 0.68} fill="none" stroke={INK} strokeWidth={5} opacity={0.55} />
    <path d={`M ${-r * 0.5} ${-r * 0.55} Q ${-r * 0.2} ${-r * 0.8} ${r * 0.25} ${-r * 0.7}`} stroke="#fff3c4" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

// A: the two dates (documented losses vs fiscal 2026 revenue)
const A: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 0, width: 640, height: 720, overflow: 'hidden'}}>
      <Img src={staticFile('thumb/bg_7.png')} style={{position: 'absolute', width: 1920 * 0.75, height: 1080 * 0.75, left: 320 - 930 * 0.75, top: 360 - 480 * 0.75}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(20,14,10,0.25)'}} />
    </div>
    <div style={{position: 'absolute', left: 640, top: 0, width: 640, height: 720, background: 'radial-gradient(circle at 55% 45%, #2a2f38 0%, #11141a 75%)'}} />
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      <path d="M 30 350 L 605 344 M 30 390 L 565 386" stroke={AMBER} strokeWidth={30} opacity={0.45} strokeLinecap="round" />
      <path d="M 640 0 L 652 720" stroke={INK} strokeWidth={12} />
      <path d="M 720 560 C 860 545, 930 470, 1000 360 S 1130 170, 1220 140" stroke={AMBER} strokeWidth={14} fill="none" strokeLinecap="round" />
      <circle cx={1220} cy={140} r={18} fill={AMBER} stroke={INK} strokeWidth={6} />
      <Big x={40} y={130} size={120}>1997</Big>
      <Big x={40} y={650} size={92} color={AMBER}>LOSSES</Big>
      <Big x={1240} y={130} size={120} anchor="end">2026</Big>
      <Big x={960} y={650} size={128} color={AMBER} anchor="middle">$215.9B</Big>
    </svg>
  </AbsoluteFill>
);

// B: the wrong bet (the plan's thumbnail idea: the dime spinning on the workbench)
const B: React.FC = () => (
  <AbsoluteFill>
    <Frame file="bg_684.png" s={0.95} cx={980} cy={700} />
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      <ellipse cx={622} cy={300} rx={80} ry={10} fill="#000" opacity={0.35} />
      {coin(622, 175, 105, 0.45)}
      <path d="M 520 120 q -28 -28 -8 -64 M 724 120 q 28 -28 8 -64" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
      <Big x={640} y={640} size={150} anchor="middle" rotate={-2}>THE WRONG BET</Big>
    </svg>
  </AbsoluteFill>
);

// C: two gaming cards (the AlexNet paper's sentence, F029)
const C: React.FC = () => (
  <AbsoluteFill>
    <Frame file="bg_385.png" s={1.3} cx={950} cy={490} />
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      <Big x={640} y={150} size={130} anchor="middle" rotate={-2}>TWO GAMING CARDS</Big>
      <path d="M 700 330 L 1125 322 M 100 398 L 205 398" stroke={AMBER} strokeWidth={34} opacity={0.45} strokeLinecap="round" />
      <Big x={1220} y={680} size={150} color={AMBER} anchor="end" rotate={-3}>→ AI</Big>
    </svg>
  </AbsoluteFill>
);

export const Thumbnail: React.FC<{variant: 'A' | 'B' | 'C'}> = ({variant}) =>
  variant === 'A' ? <A /> : variant === 'B' ? <B /> : <C />;
