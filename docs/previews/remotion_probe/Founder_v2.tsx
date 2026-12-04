import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';

// ---- Palette (Whose Dime probe, close to the reference look) ----
const INK = '#24180f';
const SKIN = '#f2cfa3';
const SKIN_SH = '#dcae80';
const HAIR = '#3e2c1f';
const HAIR_HI = '#5a4130';
const SHIRT = '#64707d';
const SHIRT_SH = '#515b66';
const SHIRT_HI = '#7a8794';
const WALL = '#3b2a1d';
const WOOD = '#4a3322';
const PAPER = '#8e9294';
const PAPER_HI = '#d8d8d2';
const DESK = '#7b5636';
const DESK_HI = '#9a7047';
const PAGE = '#efe7d6';
const LW = 6; // main line width

// Deterministic pseudo-random
const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// Smooth handwriting-like squiggle line
const scribble = (x: number, y: number, w: number, seed: number, amp = 6) => {
  let d = `M ${x} ${y}`;
  let cx = x;
  let i = 0;
  while (cx < x + w - 10) {
    const step = 14 + rnd(seed + i) * 14;
    const up = i % 2 === 0 ? -1 : 1;
    const a = amp * (0.6 + rnd(seed + i * 3) * 0.6);
    d += ` C ${cx + step * 0.3} ${y + up * a}, ${cx + step * 0.7} ${y + up * a}, ${cx + step} ${y}`;
    cx += step;
    i++;
  }
  return d;
};

const TextLines: React.FC<{x: number; y: number; w: number; rows: number; gap: number; seed: number; sw?: number; amp?: number; color?: string}> = ({
  x, y, w, rows, gap, seed, sw = 4, amp = 6, color = INK,
}) => (
  <g stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {Array.from({length: rows}).map((_, i) => (
      <path key={i} d={scribble(x, y + i * gap, w * (i === rows - 1 ? 0.5 : 0.75 + rnd(seed + i) * 0.25), seed + i * 17, amp)} />
    ))}
  </g>
);

// Framed certificate on the wall
const Certificate: React.FC<{x: number; y: number; w: number; h: number; seed: number; seal: 'ribbon' | 'wax' | 'none'; lit: number}> = ({x, y, w, h, seed, seal, lit}) => {
  const m = 26;
  const id = `clip-${seed}`;
  return (
    <g>
      <rect x={x + 8} y={y + 10} width={w} height={h} fill="#000" opacity={0.28} rx={4} />
      <rect x={x} y={y} width={w} height={h} fill={WOOD} stroke={INK} strokeWidth={LW} rx={4} strokeLinejoin="round" />
      <defs>
        <clipPath id={id}>
          <rect x={x + m} y={y + m} width={w - 2 * m} height={h - 2 * m} />
        </clipPath>
      </defs>
      <rect x={x + m} y={y + m} width={w - 2 * m} height={h - 2 * m} fill={PAPER} />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={x + w * 0.85} cy={y + h * 0.15} rx={w * 0.9} ry={h * 0.95} fill={PAPER_HI} opacity={0.2 + lit * 0.55} />
      </g>
      <rect x={x + m} y={y + m} width={w - 2 * m} height={h - 2 * m} fill="none" stroke={INK} strokeWidth={4} />
      <TextLines x={x + m + 30} y={y + m + 50} w={w - 2 * m - 70} rows={Math.max(2, Math.floor((h - 2 * m - 150) / 34))} gap={34} seed={seed} sw={4} />
      {/* signature */}
      <path
        d={`M ${x + m + 30} ${y + h - m - 45} c 10 -30, 25 -30, 18 0 s 12 20, 24 -14 s 14 -6, 22 8`}
        stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round"
      />
      {seal === 'ribbon' && (
        <g transform={`translate(${x + w - m - 60} ${y + h - m - 60})`}>
          <path d="M -12 8 L -22 44 L -8 36 L 0 48 L 4 12 Z" fill="#b8452f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 12 8 L 22 44 L 8 36 L 0 48 L -4 12 Z" fill="#b8452f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <circle r={20} fill="#e0a83f" stroke={INK} strokeWidth={4} />
          <circle r={10} fill="none" stroke="#b07a22" strokeWidth={3} />
        </g>
      )}
      {seal === 'wax' && (
        <g transform={`translate(${x + w - m - 55} ${y + h - m - 55})`}>
          <circle r={24} fill="#7e2a1f" stroke={INK} strokeWidth={4} />
          <circle r={14} fill="#9a3a2b" />
        </g>
      )}
    </g>
  );
};

// Book seen from the front-side, stacked
const Book: React.FC<{x: number; y: number; w: number; h: number; color: string; dark: string}> = ({x, y, w, h, color, dark}) => {
  const depth = 18;
  return (
    <g strokeLinejoin="round">
      {/* top face */}
      <path d={`M ${x} ${y} L ${x + depth} ${y - depth} L ${x + w + depth} ${y - depth} L ${x + w} ${y} Z`} fill={color} stroke={INK} strokeWidth={LW} />
      {/* cover front */}
      <rect x={x} y={y} width={w} height={h} fill={dark} stroke={INK} strokeWidth={LW} rx={3} />
      {/* page block */}
      <rect x={x + w * 0.62} y={y + 8} width={w * 0.36} height={h - 16} fill={PAGE} stroke={INK} strokeWidth={4} />
      {Array.from({length: 4}).map((_, i) => (
        <line key={i} x1={x + w * 0.64} x2={x + w * 0.96} y1={y + 16 + (i * (h - 32)) / 3} y2={y + 16 + (i * (h - 32)) / 3} stroke="#b9ad97" strokeWidth={2} />
      ))}
    </g>
  );
};

export const Founder: React.FC = () => {
  const frame = useCurrentFrame();

  // Animation
  const cam = interpolate(frame, [0, 150], [1, 1.045], {easing: Easing.inOut(Easing.ease)});
  const writeX = Math.sin(frame * 0.55) * 7 + interpolate(frame, [0, 150], [0, 40]);
  const writeY = Math.abs(Math.sin(frame * 0.55)) * -4;
  const headBob = Math.sin(frame * 0.12) * 2;
  const blink = [38, 112].some((b) => frame >= b && frame < b + 4) ? 0.1 : 1;
  const frown = interpolate(frame, [60, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.ease)});
  const flicker = 1 + 0.025 * Math.sin(frame * 0.8) + 0.015 * Math.sin(frame * 2.3);
  const inkProgress = interpolate(frame, [0, 150], [0, 1]);

  // Head geometry
  const HX = 960;
  const HY = 420 + headBob;
  const HR = 150;

  // Curly hair: ring of bumps + top mass
  const bumps: {cx: number; cy: number; r: number}[] = [];
  for (let i = 0; i <= 12; i++) {
    const ang = Math.PI * (1.08 + (i / 12) * 0.84);
    const rr = 34 + rnd(i + 5) * 12;
    bumps.push({cx: HX + Math.cos(ang) * (HR - 6), cy: HY - 10 + Math.sin(ang) * (HR - 6), r: rr});
  }
  bumps.push({cx: HX, cy: HY - 95, r: 95});
  bumps.push({cx: HX - 70, cy: HY - 75, r: 70});
  bumps.push({cx: HX + 70, cy: HY - 75, r: 70});
  // Fringe curls over forehead
  [[-92, -62, 32], [-42, -76, 34], [8, -72, 34], [58, -74, 32], [100, -58, 28]].forEach(([dx, dy, r]) =>
    bumps.push({cx: HX + dx, cy: HY + dy, r}),
  );

  const curls = [[-95, -105], [-30, -150], [40, -120], [95, -95], [-120, -40], [125, -45], [-10, -85], [55, -170]];

  // Arms (noodle)
  const lShoulder = {x: 838, y: 640};
  const rShoulder = {x: 1082, y: 640};
  const lHand = {x: 880, y: 905};
  const rHand = {x: 1040 + writeX, y: 900 + writeY};
  const armPath = (s: {x: number; y: number}, h: {x: number; y: number}, dir: number) =>
    `M ${s.x} ${s.y} C ${s.x + dir * 95} ${s.y + 40}, ${h.x + dir * 120} ${h.y - 120}, ${h.x} ${h.y}`;

  const browL = `M ${872} ${HY + 2 - frown * 2} Q ${905} ${HY - 6} ${936} ${HY + 12 + frown * 5}`;
  const browR = `M ${984} ${HY + 12 + frown * 5} Q ${1015} ${HY - 6} ${1048} ${HY + 2 - frown * 2}`;

  return (
    <AbsoluteFill style={{backgroundColor: '#140d08'}}>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '960px 560px'}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2e2016" />
              <stop offset="1" stopColor={WALL} />
            </linearGradient>
            <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={DESK_HI} />
              <stop offset="1" stopColor={DESK} />
            </linearGradient>
            <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe2a6" stopOpacity={0.30 * flicker} />
              <stop offset="1" stopColor="#ffd890" stopOpacity={0.08 * flicker} />
            </linearGradient>
            <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
            <radialGradient id="vig" cx="0.5" cy="0.5" r="0.72">
              <stop offset="0.55" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={0.55} />
            </radialGradient>
            <clipPath id="headClip">
              <ellipse cx={HX} cy={HY} rx={HR} ry={HR - 4} />
            </clipPath>
            <clipPath id="torsoClip">
              <path d="M 790 1000 C 785 740, 830 560, 960 548 C 1090 560, 1135 740, 1130 1000 Z" />
            </clipPath>
          </defs>

          {/* ---------- Wall ---------- */}
          <rect x={0} y={0} width={1920} height={1080} fill="url(#wall)" />
          <Certificate x={70} y={250} w={330} h={420} seed={11} seal="none" lit={0} />
          <Certificate x={470} y={-30} w={330} h={420} seed={23} seal="ribbon" lit={1} />
          <Certificate x={1140} y={-30} w={330} h={420} seed={37} seal="wax" lit={1} />
          <Certificate x={1560} y={290} w={330} h={420} seed={51} seal="none" lit={0} />

          {/* ---------- Chair ---------- */}
          <path d="M 770 1000 L 770 640 C 770 560, 830 520, 960 520 C 1090 520, 1150 560, 1150 640 L 1150 1000 Z" fill="#4b4736" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M 800 640 C 800 580, 850 550, 960 550" stroke="#5d5843" strokeWidth={10} fill="none" strokeLinecap="round" />

          {/* ---------- Torso ---------- */}
          <path d="M 790 1000 C 785 740, 830 560, 960 548 C 1090 560, 1135 740, 1130 1000 Z" fill={SHIRT} />
          <g clipPath="url(#torsoClip)">
            <ellipse cx={1010} cy={760} rx={170} ry={210} fill={SHIRT_HI} opacity={0.55} />
            <path d="M 790 1000 C 790 820, 815 700, 860 640 C 845 760, 850 880, 880 1000 Z" fill={SHIRT_SH} />
          </g>
          <path d="M 790 1000 C 785 740, 830 560, 960 548 C 1090 560, 1135 740, 1130 1000" fill="none" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />

          {/* ---------- Head ---------- */}
          <ellipse cx={HX} cy={HY} rx={HR} ry={HR - 4} fill={SKIN_SH} />
          <g clipPath="url(#headClip)">
            <ellipse cx={HX + 26} cy={HY - 16} rx={HR} ry={HR - 4} fill={SKIN} />
          </g>
          <ellipse cx={HX} cy={HY} rx={HR} ry={HR - 4} fill="none" stroke={INK} strokeWidth={LW} />

          {/* Hair: outline pass then fill pass for a merged silhouette */}
          <g>
            {bumps.map((b, i) => (
              <circle key={`o${i}`} cx={b.cx} cy={b.cy} r={b.r + LW / 2} fill={INK} />
            ))}
            {bumps.map((b, i) => (
              <circle key={`f${i}`} cx={b.cx} cy={b.cy} r={b.r - LW / 2} fill={HAIR} />
            ))}
            {bumps.slice(13, 16).map((b, i) => (
              <circle key={`h${i}`} cx={b.cx + 18} cy={b.cy - 22} r={b.r * 0.55} fill={HAIR_HI} opacity={0} />
            ))}
            {curls.map(([dx, dy], i) => (
              <path
                key={`c${i}`}
                d={`M ${HX + dx - 10} ${HY + dy + 6} c 2 -14, 20 -14, 18 0 c -1 9, -12 9, -10 0`}
                stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Glasses */}
          <g stroke={INK} strokeWidth={5} fill="#ffffff" fillOpacity={0.12} strokeLinejoin="round">
            <rect x={858} y={HY + 18} width={92} height={56} rx={10} />
            <rect x={970} y={HY + 18} width={92} height={56} rx={10} />
            <path d={`M 950 ${HY + 40} Q 960 ${HY + 32} 970 ${HY + 40}`} fill="none" />
            <path d={`M 858 ${HY + 36} L 816 ${HY + 26}`} fill="none" />
            <path d={`M 1062 ${HY + 36} L 1104 ${HY + 26}`} fill="none" />
          </g>
          {/* Eyes looking down at the page */}
          <ellipse cx={905} cy={HY + 52} rx={9} ry={10 * blink} fill={INK} />
          <ellipse cx={1016} cy={HY + 52} rx={9} ry={10 * blink} fill={INK} />
          {/* Brows */}
          <path d={browL} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />
          <path d={browR} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />
          {/* Mouth */}
          <path d={`M 942 ${HY + 112} Q 960 ${HY + 100 - frown * 4} 978 ${HY + 112}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />

          {/* ---------- Desk ---------- */}
          <path d="M 230 815 L 1690 815 L 1920 1080 L 0 1080 Z" fill="url(#desk)" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M 240 830 L 1680 830" stroke="#a87b50" strokeWidth={6} opacity={0.6} />

          {/* Book stacks */}
          <Book x={250} y={985} w={360} h={95} color="#5f7a52" dark="#4f6b45" />
          <Book x={265} y={900} w={340} h={85} color="#d6a54a" dark="#c4913a" />
          <Book x={285} y={820} w={300} h={80} color="#9c4a3c" dark="#8a3b30" />
          <Book x={1330} y={990} w={360} h={90} color="#5d6c82" dark="#4b5a6e" />
          <Book x={1350} y={905} w={330} h={85} color="#5f7a52" dark="#4f6b45" />

          {/* Calculator */}
          <g transform="rotate(-9 700 860)">
            <rect x={630} y={815} width={150} height={92} rx={10} fill="#2f3337" stroke={INK} strokeWidth={LW} />
            <rect x={645} y={826} width={120} height={20} rx={3} fill="#6f97b6" stroke={INK} strokeWidth={3} />
            {Array.from({length: 12}).map((_, i) => (
              <rect key={i} x={647 + (i % 4) * 30} y={854 + Math.floor(i / 4) * 16} width={22} height={11} rx={2} fill="#1b1e21" />
            ))}
          </g>

          {/* Open book */}
          <path d="M 735 905 L 960 890 L 1185 905 L 1215 1060 L 960 1045 L 705 1060 Z" fill="#6b2f27" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M 750 893 C 830 872, 910 880, 960 898 L 960 1035 C 900 1018, 820 1015, 725 1040 Z" fill={PAGE} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M 1170 893 C 1090 872, 1010 880, 960 898 L 960 1035 C 1020 1018, 1100 1015, 1195 1040 Z" fill={PAGE} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M 960 898 L 960 1035" stroke={INK} strokeWidth={4} />
          <TextLines x={775} y={925} w={160} rows={4} gap={24} seed={71} sw={4} amp={5} />
          <TextLines x={985} y={925} w={160} rows={2} gap={24} seed={83} sw={4} amp={5} />
          {/* line being written */}
          <path
            d={scribble(985, 973, 150, 97, 5)}
            stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - inkProgress}
          />

          {/* Arms on the desk */}
          {[
            {s: lShoulder, h: lHand, dir: -1},
            {s: rShoulder, h: rHand, dir: 1},
          ].map((a, i) => (
            <g key={i}>
              <path d={armPath(a.s, a.h, a.dir)} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />
              <path d={armPath(a.s, a.h, a.dir)} stroke={SHIRT} strokeWidth={7} fill="none" strokeLinecap="round" />
            </g>
          ))}
          {/* Pencil in right hand */}
          <g transform={`translate(${rHand.x} ${rHand.y}) rotate(18)`} strokeLinejoin="round">
            <path d="M -7 -110 L 7 -110 L 7 -12 L 0 6 L -7 -12 Z" fill="#e3b33b" stroke={INK} strokeWidth={4} />
            <path d="M -7 -12 L 7 -12 L 0 6 Z" fill="#f0d6a8" stroke={INK} strokeWidth={3} />
            <rect x={-7} y={-124} width={14} height={14} fill="#d77a7a" stroke={INK} strokeWidth={4} />
          </g>

          {/* ---------- Light ---------- */}
          <g style={{mixBlendMode: 'screen'}} filter="url(#soft)">
            <polygon points="860,-40 1060,-40 1560,1080 360,1080" fill="url(#cone)" />
            <polygon points="560,-40 640,-40 760,420 440,420" fill="#ffe2a6" opacity={0.13 * flicker} />
            <polygon points="1280,-40 1360,-40 1480,420 1160,420" fill="#ffe2a6" opacity={0.13 * flicker} />
          </g>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#vig)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
