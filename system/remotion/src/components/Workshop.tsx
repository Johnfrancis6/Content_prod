import React from 'react';
import {useStyle} from '../lib/style';
import {ellipsePath, handLine, handRect} from '../lib/geom';
import {Ink} from './Ink';

// Code stand-in for the Gemini background of the boards (a small workshop).
// In production this layer is a Gemini image made by Franco from the prompt in the style guide;
// only the floor line, lamp cone and coin stay in code so they can move.
export const Workshop: React.FC<{lamp: number; lampX: number}> = ({lamp, lampX}) => {
  const s = useStyle();
  const W = s.wobble;
  const floorY = 860;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={s.wall} />
      {/* wall shade towards the corners */}
      <rect x={0} y={0} width={1920} height={120} fill={s.wallShade} opacity={0.6} />
      {/* window */}
      <Ink d={handRect(120, 170, 300, 270, W, 11)} fill={s.window} w={s.detailW} />
      <path d={handLine(270, 170, 270, 440, W, 12)} stroke={s.ink} strokeWidth={s.detailW} />
      <path d={handLine(120, 305, 420, 305, W, 13)} stroke={s.ink} strokeWidth={s.detailW} />
      {/* shelf with boxes */}
      <path d={handLine(520, 300, 900, 300, W, 14)} stroke={s.ink} strokeWidth={s.detailW} />
      <Ink d={handRect(545, 222, 90, 78, W, 15)} fill={s.propShade} w={s.detailW} />
      <Ink d={handRect(650, 244, 120, 56, W, 16)} fill={s.prop} w={s.detailW} />
      <Ink d={handRect(790, 200, 70, 100, W, 17)} fill={s.wallShade} w={s.detailW} />
      {/* floor */}
      <rect x={0} y={floorY} width={1920} height={220} fill={s.floor} />
      <rect x={0} y={floorY} width={1920} height={18} fill={s.floorShade} />
      <path d={handLine(0, floorY, 1920, floorY, W, 18)} stroke={s.ink} strokeWidth={s.lineW} />
      {/* workbench */}
      <Ink d={handRect(80, 640, 400, 40, W, 19)} fill={s.prop} />
      <Ink d={handRect(100, 680, 34, 180, W, 20)} fill={s.propShade} w={s.detailW} />
      <Ink d={handRect(426, 680, 34, 180, W, 21)} fill={s.propShade} w={s.detailW} />
      {/* toolbox */}
      <Ink d={handRect(130, 572, 150, 68, W, 22)} fill={s.propShade} w={s.detailW} />
      <path d="M 175 572 Q 205 540 235 572" fill="none" stroke={s.ink} strokeWidth={s.detailW} />
      {/* the dime: recurring object (bible §6) */}
      <Ink d={ellipsePath(380, 628, 34, 12, W * 0.4, 23)} fill="#b8bcc0" w={s.detailW} />
      <Ink d={ellipsePath(380, 622, 34, 12, W * 0.4, 24)} fill="#dfe2e4" w={s.detailW} />
      {/* hanging lamp */}
      <path d={handLine(lampX, 0, lampX, 150, W, 25)} stroke={s.ink} strokeWidth={s.detailW} />
      <Ink d={`M ${lampX - 60} 205 L ${lampX - 26} 150 L ${lampX + 26} 150 L ${lampX + 60} 205 Z`} fill={s.propShade} />
      {/* warm cone (D-11 tool), only in lamp-lit styles */}
      {s.light && (
        <>
          <defs>
            <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={s.light} stopOpacity={0.55 * lamp} />
              <stop offset="1" stopColor={s.light} stopOpacity={0.12 * lamp} />
            </linearGradient>
          </defs>
          <path d={`M ${lampX - 56} 205 L ${lampX + 56} 205 L ${lampX + 330} ${floorY + 60} L ${lampX - 330} ${floorY + 60} Z`} fill="url(#cone)" />
          <ellipse cx={lampX} cy={floorY + 50} rx={330} ry={40} fill={s.light} opacity={0.22 * lamp} />
        </>
      )}
      <ellipse cx={lampX} cy={208} rx={50} ry={8} fill={s.light ?? '#fff6d8'} opacity={0.9 * Math.max(lamp, 0.3)} />
    </g>
  );
};

// Dark veil used for light changes (silence moments, D-40)
export const Veil: React.FC<{amount: number}> = ({amount}) => <rect x={0} y={0} width={1920} height={1080} fill="#0b0f12" opacity={amount} />;
