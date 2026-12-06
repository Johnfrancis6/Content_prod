// Channel banner (Franco, 2026-12-06): name only, plain Lamp background + the student (D-78).
// Canvas 2560x1440 (recommended); text and character inside the centre band 1546x423
// (YouTube's 1235x338 safe area at 2048x1152, scaled x1.25), which phones and desktops show.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AvatarArt} from './Avatar';
import '../fonts';

const AMBER = '#ffb627';
const INK = '#141414';
export const SAFE = {x: (2560 - 1546) / 2, y: (1440 - 423) / 2, w: 1546, h: 423};

export const Banner: React.FC<{guides?: boolean}> = ({guides = false}) => (
  <AbsoluteFill style={{background: '#120e0b'}}>
    <svg viewBox="0 0 2560 1440" width={2560} height={1440}>
      <defs>
        <radialGradient id="bglamp" cx="50%" cy="50%" r="55%">
          <stop offset="0" stopColor={AMBER} stopOpacity={0.5} />
          <stop offset="0.45" stopColor="#6b4413" stopOpacity={0.45} />
          <stop offset="1" stopColor="#120e0b" />
        </radialGradient>
      </defs>
      <rect width={2560} height={1440} fill="url(#bglamp)" />
      {/* the student: bust sitting on the bottom edge of the safe band, left */}
      <g transform={`translate(${SAFE.x + 40} ${SAFE.y + SAFE.h - 800 * 0.62 + 4}) scale(0.62)`}>
        <AvatarArt bg={false} />
      </g>
      {/* the name */}
      <g transform={`rotate(-2 ${SAFE.x + 1020} ${SAFE.y + 230})`}>
        <text x={SAFE.x + 1025} y={SAFE.y + 282} textAnchor="middle" fontFamily="Caveat Brush" fontSize={190}
          fill="#fff" stroke={INK} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">WHOSE DIME</text>
      </g>
      {guides && <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} fill="none" stroke="#00e0ff" strokeWidth={6} strokeDasharray="20 14" />}
    </svg>
  </AbsoluteFill>
);
