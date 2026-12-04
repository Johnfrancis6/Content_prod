import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

const INK = '#3b2414';
const SKIN = '#eccaa0';
const HOODIE = '#d9a22a';
const HOODIE_SHADE = '#b9851c';
const HAIR = '#2b2724';
const MONEY = '#19a463';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Noodle arm: thin outlined bezier from shoulder to hand
const Arm: React.FC<{sx: number; sy: number; hx: number; hy: number; bend: number}> = ({sx, sy, hx, hy, bend}) => {
  const d = `M ${sx} ${sy} C ${sx + bend} ${sy + 140}, ${hx + bend * 0.6} ${hy + 90}, ${hx} ${hy}`;
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={d} stroke={HOODIE} strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={13} fill={SKIN} stroke={INK} strokeWidth={5} />
    </g>
  );
};

const Squiggle: React.FC<{x: number; y: number; w: number; rows: number; gap?: number}> = ({x, y, w, rows, gap = 16}) => (
  <g stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.75}>
    {Array.from({length: rows}).map((_, i) => {
      const yy = y + i * gap;
      const ww = w * (i === rows - 1 ? 0.55 : 0.9 - (i % 2) * 0.12);
      let d = `M ${x} ${yy}`;
      for (let k = 0; k < 6; k++) {
        const x1 = x + (ww / 6) * (k + 0.5);
        const x2 = x + (ww / 6) * (k + 1);
        d += ` Q ${x1} ${yy + (k % 2 ? 5 : -5)} ${x2} ${yy}`;
      }
      return <path key={i} d={d} />;
    })}
  </g>
);

const Paper: React.FC<{x: number; y: number; w: number; h: number; rot: number}> = ({x, y, w, h, rot}) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x} y={y} width={w} height={h} fill="#ebe3cf" stroke={INK} strokeWidth={4} rx={3} />
    <Squiggle x={x + 18} y={y + 24} w={w - 36} rows={Math.floor((h - 40) / 18)} gap={18} />
  </g>
);

export const Founder: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Arm raising the coin (spring), worry building up
  const raise = spring({frame: frame - 18, fps, config: {damping: 14, stiffness: 80}});
  const worry = interpolate(frame, [55, 85], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.ease)});
  const blink = [42, 118].some((b) => frame >= b && frame < b + 4) ? 0.12 : 1;
  const lookUp = interpolate(raise, [0, 1], [0, -8]);
  const lookSide = interpolate(raise, [0, 1], [0, 10]);
  const cam = interpolate(frame, [0, 150], [1, 1.07]);
  const flicker = 0.22 + 0.02 * Math.sin(frame * 0.9) + (frame % 37 === 0 ? -0.04 : 0);
  const glint = interpolate(frame, [70, 90], [-40, 40], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const boilSeed = Math.floor(frame / 4);

  // Right hand path: from desk to in front of the face
  const hx = lerp(1095, 1135, raise);
  const hy = lerp(770, 545, raise);

  const browL = `M 880 ${lerp(418, 426, worry)} Q 906 ${lerp(410, 404, worry)} 938 ${lerp(414, 396, worry)}`;
  const browR = `M 982 ${lerp(414, 396, worry)} Q 1014 ${lerp(410, 404, worry)} 1040 ${lerp(418, 426, worry)}`;
  const mouthCurve = lerp(6, -12, worry);

  return (
    <AbsoluteFill style={{backgroundColor: '#1c140e'}}>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '960px 470px'}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <filter id="boil">
              <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={boilSeed} />
              <feDisplacementMap in="SourceGraphic" scale={4} />
            </filter>
            <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffd98a" stopOpacity={flicker + 0.1} />
              <stop offset="1" stopColor="#ffd98a" stopOpacity={0.04} />
            </linearGradient>
            <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75">
              <stop offset="0.45" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={0.6} />
            </radialGradient>
            <radialGradient id="coin" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.5" stopColor="#c9ccd1" />
              <stop offset="1" stopColor="#8d9299" />
            </radialGradient>
            <clipPath id="coinClip"><circle cx={hx + 6} cy={hy - 58} r={52} /></clipPath>
          </defs>

          {/* Wall */}
          <rect x={0} y={0} width={1920} height={1080} fill="#4a3423" />
          <g filter="url(#boil)">
            {/* Corkboards with notes */}
            <rect x={110} y={110} width={470} height={330} fill="#7a5638" stroke={INK} strokeWidth={6} rx={6} />
            {[[140, 140, -4], [300, 135, 3], [440, 150, -2], [160, 290, 2], [320, 280, -3]].map(([x, y, r], i) => (
              <g key={i} transform={`rotate(${r} ${x + 55} ${y + 55})`}>
                <rect x={x} y={y} width={110} height={110} fill={i % 2 ? '#c9d3dc' : '#e8dcb8'} stroke={INK} strokeWidth={3} />
                <Squiggle x={x + 14} y={y + 30} w={82} rows={3} gap={22} />
              </g>
            ))}
            <rect x={1340} y={110} width={470} height={330} fill="#7a5638" stroke={INK} strokeWidth={6} rx={6} />
            {[[1370, 140, 3], [1530, 150, -3], [1680, 135, 2], [1400, 285, -2], [1580, 290, 4]].map(([x, y, r], i) => (
              <g key={i} transform={`rotate(${r} ${x + 55} ${y + 55})`}>
                <rect x={x} y={y} width={110} height={110} fill={i % 2 ? '#e8dcb8' : '#c9d3dc'} stroke={INK} strokeWidth={3} />
                <Squiggle x={x + 14} y={y + 30} w={82} rows={3} gap={22} />
              </g>
            ))}

            {/* Chair back */}
            <rect x={790} y={520} width={340} height={300} rx={40} fill="#5e4a3a" stroke={INK} strokeWidth={6} />

            {/* Torso (hoodie) */}
            <path d="M 815 830 C 815 650, 860 572, 960 572 C 1060 572, 1105 650, 1105 830 Z" fill={HOODIE} stroke={INK} strokeWidth={6} />
            <path d="M 870 640 C 900 700, 1020 700, 1050 640" fill="none" stroke={HOODIE_SHADE} strokeWidth={8} />
            <path d="M 940 600 L 936 660 M 980 600 L 984 660" stroke={INK} strokeWidth={4} />


            {/* Head */}
            <g transform={`translate(${lookSide * 0.4} ${lookUp * 0.5})`}>
              <circle cx={842} cy={462} r={20} fill={SKIN} stroke={INK} strokeWidth={5} />
              <circle cx={1078} cy={462} r={20} fill={SKIN} stroke={INK} strokeWidth={5} />
              <circle cx={960} cy={450} r={122} fill={SKIN} stroke={INK} strokeWidth={6} />
              {/* Bowl-cut hair */}
              <path d="M 836 440 C 826 280, 1094 280, 1084 440 L 1066 380 L 1044 398 L 1022 368 L 1000 392 L 978 364 L 956 390 L 934 364 L 912 392 L 890 368 L 868 396 L 850 378 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              {/* Eyes */}
              <ellipse cx={915 + lookSide} cy={452 + lookUp} rx={9} ry={12 * blink} fill={INK} />
              <ellipse cx={1005 + lookSide} cy={452 + lookUp} rx={9} ry={12 * blink} fill={INK} />
              {/* Brows */}
              <path d={browL} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d={browR} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
              {/* Mouth */}
              <path d={`M 938 512 Q 960 ${512 + mouthCurve} 982 512`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>

            {/* Desk */}
            <path d="M 180 760 L 1740 760 L 1920 1080 L 0 1080 Z" fill="#6e4a2d" stroke={INK} strokeWidth={6} />
            <path d="M 180 760 L 1740 760" stroke="#8a6040" strokeWidth={10} />
            <Paper x={560} y={830} w={260} h={170} rot={-8} />
            <Paper x={1040} y={850} w={240} h={160} rot={6} />
            <Paper x={820} y={900} w={280} h={150} rot={-2} />
            {/* Mug */}
            <rect x={1380} y={700} width={90} height={100} rx={10} fill="#c8b8a0" stroke={INK} strokeWidth={5} />
            <path d="M 1470 720 C 1510 720, 1510 780, 1470 780" fill="none" stroke={INK} strokeWidth={6} />
            {/* Calculator */}
            <g transform="rotate(-10 460 790)">
              <rect x={400} y={750} width={130} height={80} rx={8} fill="#2f3438" stroke={INK} strokeWidth={5} />
              <rect x={412} y={760} width={106} height={20} fill="#6d8fa8" />
            </g>

            {/* Left arm resting on desk */}
            <Arm sx={872} sy={620} hx={880} hy={800} bend={-70} />
            {/* Right arm raising the coin */}
            <Arm sx={1048} sy={620} hx={hx} hy={hy} bend={60} />
            {/* Coin */}
            <circle cx={hx + 6} cy={hy - 58} r={52} fill="url(#coin)" stroke={MONEY} strokeWidth={7} />
            <circle cx={hx + 6} cy={hy - 58} r={38} fill="none" stroke="#9aa0a7" strokeWidth={3} />
            <g clipPath="url(#coinClip)">
              <rect x={hx + 6 + glint - 8} y={hy - 100} width={12} height={110} fill="#fff" opacity={0.7} transform={`rotate(25 ${hx + 6} ${hy - 58})`} />
            </g>
          </g>

          {/* Spotlight cone + vignette */}
          <polygon points="860,0 1060,0 1520,1080 400,1080" fill="url(#cone)" />
          <rect x={0} y={0} width={1920} height={1080} fill="url(#vignette)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
