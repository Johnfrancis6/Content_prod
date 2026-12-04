import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';

const INK = '#24180f';
const SKIN = '#f2cfa3';
const SKIN_SH = '#dcae80';
const HAIR = '#2f241d';
const HOODIE = '#d9a22a';
const HOODIE_SH = '#b8841b';
const HOODIE_HI = '#e9bb4e';
const PANTS = '#3d4a5c';
const PANTS_SH = '#323d4c';
const SHOE = '#2a2a2c';
const MONEY = '#19a463';
const LW = 6;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Standing: React.FC = () => {
  const frame = useCurrentFrame();

  // Idle breathing and slight sway
  const breath = Math.sin(frame * 0.12);
  const bob = breath * 3;
  // Coin toss between frames 30 and 72
  const t = interpolate(frame, [30, 72], [0, 1], clamp);
  const toss = Math.sin(Math.PI * t);
  const coinLift = toss * 230;
  const coinSpin = Math.cos(t * Math.PI * 6);
  const look = interpolate(toss, [0, 1], [0, -14]);
  const browLift = interpolate(toss, [0, 1], [0, -10]);
  const blink = [18, 96].some((b) => frame >= b && frame < b + 4) ? 0.1 : 1;
  const catchSquash = frame >= 72 && frame < 78 ? 1 - Math.sin(((frame - 72) / 6) * Math.PI) * 0.06 : 1;
  const cam = interpolate(frame, [0, 120], [1, 1.03], {easing: Easing.inOut(Easing.ease)});

  // Geometry
  const HX = 960;
  const HY = 392 + bob;
  const HR = 128;
  const torsoTop = 512 + bob * 0.6;

  // Arms
  const lS = {x: 850, y: torsoTop + 62};
  const lH = {x: 852, y: 742};
  const rS = {x: 1070, y: torsoTop + 62};
  const rH = {x: 1150, y: 560 + bob * 0.5 - toss * 18};
  const leftArm = `M ${lS.x} ${lS.y} C ${lS.x - 85} ${lS.y + 40}, ${lH.x - 95} ${lH.y - 40}, ${lH.x} ${lH.y}`;
  const rightArm = `M ${rS.x} ${rS.y} C ${rS.x + 70} ${rS.y + 50}, ${rH.x + 40} ${rH.y + 90}, ${rH.x} ${rH.y}`;

  const coin = {x: rH.x + 4, y: rH.y - 42 - coinLift};

  const torsoPath = `M 832 795 C 818 650, 858 ${torsoTop + 14}, 960 ${torsoTop} C 1062 ${torsoTop + 14}, 1102 650, 1088 795 Q 960 822 832 795 Z`;

  return (
    <AbsoluteFill style={{backgroundColor: '#140d08'}}>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '960px 600px'}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <linearGradient id="wall2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2c1f15" />
              <stop offset="1" stopColor="#45311f" />
            </linearGradient>
            <linearGradient id="floor2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a3f28" />
              <stop offset="1" stopColor="#3a2818" />
            </linearGradient>
            <linearGradient id="cone2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe2a6" stopOpacity={0.34} />
              <stop offset="1" stopColor="#ffd890" stopOpacity={0.1} />
            </linearGradient>
            <filter id="soft2" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
            <filter id="shadowBlur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <radialGradient id="vig2" cx="0.5" cy="0.5" r="0.72">
              <stop offset="0.5" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={0.6} />
            </radialGradient>
            <radialGradient id="coin2" cx="0.35" cy="0.3" r="0.85">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.55" stopColor="#c9ccd1" />
              <stop offset="1" stopColor="#8d9299" />
            </radialGradient>
            <clipPath id="head2"><ellipse cx={HX} cy={HY} rx={HR} ry={HR - 4} /></clipPath>
            <clipPath id="torso2"><path d={torsoPath} /></clipPath>
          </defs>

          {/* Room */}
          <rect x={0} y={0} width={1920} height={1080} fill="url(#wall2)" />
          <path d="M 0 870 L 1920 870 L 1920 1080 L 0 1080 Z" fill="url(#floor2)" />
          <path d="M 0 870 L 1920 870" stroke={INK} strokeWidth={LW} />
          <path d="M 0 885 L 1920 885" stroke="#6b4b30" strokeWidth={4} opacity={0.6} />

          {/* Floor shadow */}
          <ellipse cx={960} cy={940} rx={190} ry={26} fill="#000" opacity={0.45} filter="url(#shadowBlur)" />

          {/* Legs */}
          {[
            {x1: 915, x2: 905},
            {x1: 1005, x2: 1015},
          ].map((l, i) => (
            <g key={i}>
              <path d={`M ${l.x1} 770 L ${l.x2} 905`} stroke={INK} strokeWidth={44} strokeLinecap="round" />
              <path d={`M ${l.x1} 770 L ${l.x2} 905`} stroke={i === 0 ? PANTS_SH : PANTS} strokeWidth={32} strokeLinecap="round" />
            </g>
          ))}
          {/* Shoes */}
          <path d="M 860 930 C 858 895, 905 885, 925 905 C 940 918, 940 935, 925 938 L 868 940 Q 858 938 860 930 Z" fill={SHOE} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M 1060 930 C 1062 895, 1015 885, 995 905 C 980 918, 980 935, 995 938 L 1052 940 Q 1062 938 1060 930 Z" fill={SHOE} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M 872 930 L 922 930 M 998 930 L 1048 930" stroke="#d9d4c8" strokeWidth={5} strokeLinecap="round" />

          {/* Torso (hoodie) */}
          <g transform={`translate(960 795) scale(1 ${1 + breath * 0.008}) translate(-960 -795)`}>
            <path d={torsoPath} fill={HOODIE} />
            <g clipPath="url(#torso2)">
              <ellipse cx={1010} cy={650} rx={150} ry={170} fill={HOODIE_HI} opacity={0.55} />
              <path d={`M 832 795 C 822 690, 840 600, 880 ${torsoTop + 40} C 862 640, 868 730, 900 800 Z`} fill={HOODIE_SH} />
              {/* pocket */}
              <path d="M 880 700 L 1040 700 L 1060 770 L 860 770 Z" fill={HOODIE_SH} opacity={0.5} />
            </g>
            <path d="M 880 700 L 1040 700 L 1060 770 L 860 770 Z" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d={torsoPath} fill="none" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
            {/* hood rim & strings */}
            <path d={`M 880 ${torsoTop + 22} C 905 ${torsoTop + 60}, 1015 ${torsoTop + 60}, 1040 ${torsoTop + 22}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M 935 ${torsoTop + 48} L 930 ${torsoTop + 110} M 985 ${torsoTop + 48} L 990 ${torsoTop + 110}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <circle cx={930} cy={torsoTop + 114} r={5} fill="#e8e2d4" stroke={INK} strokeWidth={3} />
            <circle cx={990} cy={torsoTop + 114} r={5} fill="#e8e2d4" stroke={INK} strokeWidth={3} />
          </g>

          {/* Left arm: hand on hip */}
          <path d={leftArm} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />
          <path d={leftArm} stroke={HOODIE} strokeWidth={7} fill="none" strokeLinecap="round" />
          <circle cx={lH.x} cy={lH.y} r={12} fill={SKIN} stroke={INK} strokeWidth={5} />

          {/* Head */}
          <ellipse cx={HX} cy={HY} rx={HR} ry={HR - 4} fill={SKIN_SH} />
          <g clipPath="url(#head2)">
            <ellipse cx={HX + 24} cy={HY - 16} rx={HR} ry={HR - 4} fill={SKIN} />
          </g>
          <ellipse cx={HX} cy={HY} rx={HR} ry={HR - 4} fill="none" stroke={INK} strokeWidth={LW} />

          {/* Hair: short, swept to the side with a quiff */}
          <path
            d={`M ${HX - 128} ${HY - 4}
                C ${HX - 140} ${HY - 110}, ${HX - 60} ${HY - 160}, ${HX + 10} ${HY - 150}
                C ${HX + 70} ${HY - 175}, ${HX + 150} ${HY - 140}, ${HX + 128} ${HY - 20}
                C ${HX + 118} ${HY - 60}, ${HX + 95} ${HY - 85}, ${HX + 60} ${HY - 92}
                C ${HX + 30} ${HY - 70}, ${HX - 30} ${HY - 62}, ${HX - 80} ${HY - 74}
                C ${HX - 100} ${HY - 60}, ${HX - 118} ${HY - 35}, ${HX - 128} ${HY - 4} Z`}
            fill={HAIR} stroke={INK} strokeWidth={LW} strokeLinejoin="round"
          />
          <path d={`M ${HX - 40} ${HY - 120} C ${HX + 10} ${HY - 140}, ${HX + 60} ${HY - 130}, ${HX + 95} ${HY - 105}`} stroke="#4a3a2e" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M ${HX - 70} ${HY - 95} C ${HX - 30} ${HY - 112}, ${HX + 20} ${HY - 110}, ${HX + 50} ${HY - 95}`} stroke="#4a3a2e" strokeWidth={5} fill="none" strokeLinecap="round" />

          {/* Face */}
          <ellipse cx={HX - 45 + toss * 12} cy={HY + 20 + look * 0.9} rx={10} ry={12 * blink} fill={INK} />
          <ellipse cx={HX + 45 + toss * 12} cy={HY + 20 + look * 0.9} rx={10} ry={12 * blink} fill={INK} />
          <path d={`M ${HX - 78} ${HY - 22 + browLift} Q ${HX - 48} ${HY - 38 + browLift} ${HX - 20} ${HY - 26 + browLift}`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />
          <path d={`M ${HX + 20} ${HY - 30 + browLift * 1.4} Q ${HX + 50} ${HY - 46 + browLift * 1.4} ${HX + 80} ${HY - 30 + browLift * 1.4}`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />
          {/* confident smirk */}
          <path d={`M ${HX - 26} ${HY + 72} Q ${HX + 4} ${HY + 88} ${HX + 34} ${HY + 66}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <circle cx={HX - 78} cy={HY + 58} r={12} fill="#e79a86" opacity={0.35} />
          <circle cx={HX + 78} cy={HY + 58} r={12} fill="#e79a86" opacity={0.35} />

          {/* Right arm raised, tossing the coin */}
          <path d={rightArm} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />
          <path d={rightArm} stroke={HOODIE} strokeWidth={7} fill="none" strokeLinecap="round" />
          <circle cx={rH.x} cy={rH.y} r={12} fill={SKIN} stroke={INK} strokeWidth={5} />

          {/* Coin */}
          <g transform={`translate(${coin.x} ${coin.y}) scale(${Math.max(0.08, Math.abs(coinSpin)) * catchSquash} 1)`}>
            <circle r={36} fill="url(#coin2)" stroke={MONEY} strokeWidth={6} />
            <circle r={25} fill="none" stroke="#9aa0a7" strokeWidth={3} />
          </g>

          {/* Light */}
          <g style={{mixBlendMode: 'screen'}} filter="url(#soft2)">
            <polygon points="860,-40 1060,-40 1480,1000 440,1000" fill="url(#cone2)" />
          </g>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#vig2)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
