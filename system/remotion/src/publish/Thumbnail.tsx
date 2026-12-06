// Stage 10 (A5): thumbnail options for 001-nvidia, 1280x720. Text set by code in the
// channel fonts (D-41); backgrounds are frames of the locked picture (StoryReelV2,
// rendered to public/thumb/). No real person, no logo (bible §9.2, D-55).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import '../fonts';
import {StyleCtx, STYLES} from '../lib/style';
import {makeActor, poseOf, Voice} from '../anim/actor';
import {Figure} from '../anim/Figure';
import {solve, evaluate, standPose} from '../anim/rig';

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

// D/E (Franco's reference, 2026-12-06: a central figure in a night city, lines to the
// companies around it). Our own take: Lamp palette, hand line, names written (no third-party
// logo), only parties the video names (F017 Microsoft, F071 Sega, F037/F041 Washington and
// Beijing: the ties the story follows). E adds CH05 exactly as drawn in the video.
const TOWERS: {x: number; w: number; h: number; label: string; ax: number; ay: number}[] = [
  {x: 20, w: 230, h: 620, label: 'MICROSOFT', ax: 135, ay: 520},
  {x: 270, w: 200, h: 430, label: 'SEGA', ax: 370, ay: 700},
  {x: 1420, w: 240, h: 450, label: 'WASHINGTON', ax: 1550, ay: 680},
  {x: 1670, w: 230, h: 640, label: 'BEIJING', ax: 1785, ay: 500},
];
const City: React.FC<{hub: [number, number]}> = ({hub}) => (
  <g>
    <defs>
      <radialGradient id="sky" cx="50%" cy="40%" r="75%"><stop offset="0" stopColor="#2c3440" /><stop offset="1" stopColor="#0e1116" /></radialGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={AMBER} stopOpacity={0.55} /><stop offset="1" stopColor={AMBER} stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#sky)" />
    {[[500, 300, 520], [1150, 280, 560], [760, 160, 380], [1000, 170, 420]].map(([x, w, h], i) => (
      <path key={i} d={`M ${x} 1080 L ${x + 4} ${1080 - h} L ${x + w} ${1080 - h - 6} L ${x + w - 3} 1080 Z`} fill="#161b22" stroke={INK} strokeWidth={8} />
    ))}
    <ellipse cx={hub[0]} cy={hub[1]} rx={520} ry={420} fill="url(#glow)" />
    {TOWERS.map((t) => (
      <path key={t.label} d={`M ${hub[0]} ${hub[1]} Q ${(hub[0] + t.ax) / 2} ${Math.min(hub[1], t.ay) - 260} ${t.ax} ${t.ay}`} stroke={AMBER} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />
    ))}
    {TOWERS.map((t) => (
      <g key={'t' + t.label}>
        <path d={`M ${t.x} 1080 L ${t.x + 6} ${1080 - t.h} L ${t.x + t.w} ${1080 - t.h - 8} L ${t.x + t.w - 4} 1080 Z`} fill="#1d242d" stroke={INK} strokeWidth={10} />
        {Array.from({length: 12}).map((_, k) => (
          <rect key={k} x={t.x + 30 + (k % 3) * ((t.w - 60) / 3)} y={1080 - t.h + 150 + Math.floor(k / 3) * 90} width={28} height={40} fill={AMBER} opacity={(k * 7) % 5 === 0 ? 0.55 : 0.12} />
        ))}
        <circle cx={t.ax} cy={t.ay} r={14} fill={AMBER} stroke={INK} strokeWidth={5} />
        <g transform={`rotate(-3 ${t.x + t.w / 2} ${1080 - t.h + 70})`}>
          <rect x={t.x + 10} y={1080 - t.h + 30} width={t.w - 20} height={70} rx={10} fill="#f6f0e2" stroke={INK} strokeWidth={6} />
          <text x={t.x + t.w / 2} y={1080 - t.h + 82} textAnchor="middle" fontFamily="Caveat Brush" fontSize={t.label.length > 9 ? 38 : t.label.length > 7 ? 44 : 52} fill={INK}>{t.label}</text>
        </g>
      </g>
    ))}
  </g>
);

const Chip: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(-4)`}>
    {Array.from({length: 7}).map((_, k) => {
      const o = -r * 0.75 + (k * r * 1.5) / 6;
      return <g key={k} stroke={INK} strokeWidth={9} strokeLinecap="round">
        <path d={`M ${o} ${-r} L ${o} ${-r - 40} M ${o} ${r} L ${o} ${r + 40} M ${-r} ${o} L ${-r - 40} ${o} M ${r} ${o} L ${r + 40} ${o}`} />
      </g>;
    })}
    <rect x={-r} y={-r} width={2 * r} height={2 * r} rx={22} fill="#2a2f37" stroke={INK} strokeWidth={12} />
    <rect x={-r * 0.62} y={-r * 0.62} width={r * 1.24} height={r * 1.24} rx={12} fill={AMBER} stroke={INK} strokeWidth={9} />
    <text x={0} y={r * 0.2} textAnchor="middle" fontFamily="Caveat Brush" fontSize={r * 0.55} fill={INK}>GPU</text>
  </g>
);

const Title: React.FC = () => (
  <g transform="rotate(-2 960 150)">
    <text x={960} y={200} textAnchor="middle" fontFamily="Caveat Brush" fontSize={220} fill="#fff" stroke={INK} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round">NVIDIA</text>
  </g>
);

const D: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1280} height={720}>
      <City hub={[960, 620]} />
      <Chip x={960} y={640} r={190} />
      <Title />
      <text x={960} y={1040} textAnchor="middle" fontFamily="Caveat Brush" fontSize={110} fill={AMBER} stroke={INK} strokeWidth={16} paintOrder="stroke">AI DEPENDS ON IT</text>
    </svg>
  </AbsoluteFill>
);

const HUANG = makeActor({id: 'CH05', cast: 'CH05', look: '2024–26', x: 960, ground: 1500, scale: 1.25, tw: 0, actions: []});
const voice: Voice = {fps: 30, amp: [], lines: []};
const E: React.FC = () => {
  const positions: Record<string, [number, number]> = {CH05: solve(evaluate(standPose(HUANG.spec.x, HUANG.spec.tw), HUANG.clips, 0, HUANG.build), HUANG.build).head};
  const {pose, joints, hairLag} = poseOf(HUANG, 0, {voice, positions, tones: {}});
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1280} height={720}>
        <City hub={[960, 560]} />
        <StyleCtx.Provider value={STYLES.A}>
          <Figure id="CH05" pose={pose} j={joints} b={HUANG.build} look={HUANG.look} hairLag={hairLag} />
        </StyleCtx.Provider>
        <Title />
      </svg>
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC<{variant: 'A' | 'B' | 'C' | 'D' | 'E'}> = ({variant}) =>
  variant === 'A' ? <A /> : variant === 'B' ? <B /> : variant === 'C' ? <C /> : variant === 'D' ? <D /> : <E />;
