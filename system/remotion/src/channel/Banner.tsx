// Channel banner v2 (Franco, 2026-12-06): black background, the word "SUBSCRIBE", nothing else.
// Canvas 2560x1440; the word sits inside the centre 1546x423 band (YouTube's 1235x338 safe
// area at 2048x1152, x1.25), which phones and desktops show.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import '../fonts';

export const SAFE = {x: (2560 - 1546) / 2, y: (1440 - 423) / 2, w: 1546, h: 423};

export const Banner: React.FC<{guides?: boolean}> = ({guides = false}) => (
  <AbsoluteFill style={{background: '#000000'}}>
    <svg viewBox="0 0 2560 1440" width={2560} height={1440}>
      <rect width={2560} height={1440} fill="#000000" />
      <text x={1280} y={SAFE.y + 285} textAnchor="middle" fontFamily="Caveat Brush" fontSize={230} fill="#ffffff">SUBSCRIBE</text>
      {guides && <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} fill="none" stroke="#00e0ff" strokeWidth={6} strokeDasharray="20 14" />}
    </svg>
  </AbsoluteFill>
);
