import React from 'react';
import {AbsoluteFill} from 'remotion';
import {StyleCtx, STYLES} from '../lib/style';
import {Figure, FigLook, FigLight, HANDS_V3, LIGHT_LAMP, LIGHT_DAY, headRY} from './Figure';
import {Build, Pose, solve, standPose} from './rig';
import {EXTRAS002} from '../cast/anthropic002';

// 002 extras sheet (A3, card 04, block B session 8, 2026-12-11): CH30 five co-founders as flat dark silhouettes in
// folding chairs (S05 park, no faces, no caption, D-48); CH31 floor and desk staff (dark suits, lanyards, dot eyes, no logos);
// CH40 the 1990s teacher (FS1: grey bob, cardigan, chalk on her fingers, reading glasses on a cord). Extras never speak.
// Render: npx remotion still src/index.ts Extras002 out.png

const PAPER = '#efe7da';
const INK = '#2b1a12';
const look = (i: number): FigLook => ({...EXTRAS002[i], bodyW: 1, hands: HANDS_V3});
const fig = (id: string, l: FigLook, x: number, ground: number, scale: number, over: Partial<Pose> = {}, light?: FigLight) => {
  const b: Build = {scale, ground, bodyW: l.bodyW, headRY: headRY(l.head)};
  const p: Pose = {...standPose(x, over.tw ?? 0), ...over};
  const j = solve(p, b);
  return {j, el: <Figure id={id} pose={p} j={j} b={b} look={l} light={light} />};
};
const SEAT = (dir: number): Partial<Pose> => ({tw: dir * 0.4, pelvis: 112, px: -dir * 8, lean: dir * 3, fL: [dir * 58, 0], fR: [dir * 74, 0], hL: [dir * 70, 120], hR: [dir * 84, 124]} as Partial<Pose>);
const T: React.FC<{x: number; y: number; t: string; size?: number; bold?: boolean; anchor?: 'middle' | 'start'}> = ({x, y, t, size = 22, bold, anchor = 'middle'}) => (
  <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 400} fill={INK} textAnchor={anchor} fontFamily="sans-serif">{t}</text>
);
// folding chair: seat at the pelvis height of a seated figure, X legs
const Chair: React.FC<{x: number; ground: number; s: number; dir: number}> = ({x, ground, s, dir}) => {
  const sy = ground - 112 * s;
  const bx = x - dir * 95 * s;
  return (
    <g stroke="#a89886" strokeWidth={8} strokeLinecap="round" fill="none">
      <line x1={bx} y1={sy} x2={x + dir * 70 * s} y2={sy} />
      <line x1={bx} y1={sy} x2={x + dir * 62 * s} y2={ground} />
      <line x1={x + dir * 62 * s} y1={sy} x2={bx} y2={ground} />
      <line x1={bx} y1={sy} x2={bx - dir * 12 * s} y2={sy - 330 * s} />
      <line x1={bx - dir * 4 * s} y1={sy - 220 * s} x2={bx - dir * 11 * s} y2={sy - 300 * s} strokeWidth={14} />
    </g>
  );
};

export const ExtrasSheet002: React.FC = () => {
  const G1 = 520;
  const S = 0.42;
  const staff = [5, 6];
  const teach = look(7);
  const tf = fig('x7', teach, 1700, G1, S, {tw: 0.2, hR: [60, 120]} as Partial<Pose>, LIGHT_LAMP);
  return (
    <StyleCtx.Provider value={STYLES.B}>
      <AbsoluteFill style={{background: PAPER}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <filter id="x-sil"><feFlood floodColor="#24201f" /><feComposite in2="SourceAlpha" operator="in" /></filter>
          </defs>
          <text x={40} y={52} fontSize={34} fontWeight={700} fill={INK} fontFamily="sans-serif">Extras · CH30 · CH31 · CH40 · 002-anthropic</text>
          <text x={40} y={84} fontSize={20} fill={INK} fontFamily="sans-serif">never speak · CH30 faceless, unnamed, no caption (D-48) · no logos · model sheet v3 (rig v3)</text>
          {/* CH30: five seated silhouettes in folding chairs */}
          <T x={40} y={140} t="CH30 the other co-founders · S05 park lunches · flat silhouettes" bold anchor="start" />
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 120 + i * 175;
            const s = S * (EXTRAS002[i].scale ?? 1);
            return (
              <g key={i}>
                <g filter="url(#x-sil)">{fig(`x${i}`, look(i), x, G1, s, SEAT(i % 2 ? -1 : 1)).el}</g>
                <Chair x={x} ground={G1} s={s} dir={i % 2 ? -1 : 1} />
              </g>
            );
          })}
          {/* CH31: staff, standing */}
          <T x={1010} y={140} t="CH31 floor / desk staff" bold anchor="start" />
          {staff.map((k, i) => {
            const x = 1080 + i * 180;
            const f = fig(`x${k}`, look(k), x, G1, S, {tw: i ? -0.3 : 0.3} as Partial<Pose>);
            const [nx, ny] = f.j.neck;
            return (
              <g key={k}>
                {f.el}
                {/* lanyard: plain cord and blank card, no logo */}
                <path d={`M ${nx - 12} ${ny + 6} L ${nx} ${ny + 70} L ${nx + 12} ${ny + 6}`} stroke="#c9b27a" strokeWidth={4} fill="none" />
                <rect x={nx - 12} y={ny + 68} width={24} height={30} rx={3} fill="#f4efe4" stroke={INK} strokeWidth={3} />
                <T x={x} y={G1 + 34} t={EXTRAS002[k].label.replace('CH31 ', '')} />
              </g>
            );
          })}
          {/* CH40: teacher, in Lamp light, chalk on her fingers */}
          <rect x={1500} y={110} width={400} height={450} fill="#5b4636" />
          {tf.el}
          {<g>{[0, 1, 2].map((d) => <circle key={d} cx={tf.j.haR[0] - 8 + d * 8} cy={tf.j.haR[1] - 4 + (d % 2) * 6} r={4} fill="#ffffff" opacity={0.9} />)}</g>}
          <text x={1700} y={G1 + 30} fontSize={22} fill="#f4e6d2" textAnchor="middle" fontFamily="sans-serif">CH40 teacher · 1990s · FS1</text>
          {/* lineup in Daylight, all normal colour (scale check) */}
          <rect x={0} y={600} width={1920} height={330} fill="#c9d4d8" />
          <T x={40} y={630} t="lineup · Daylight · scale check (CH30 shown in colour only here)" bold anchor="start" />
          {[0, 2, 5, 6, 7].map((k, i) => (
            <g key={`l${k}`}>
              {fig(`lu${k}`, look(k), 260 + i * 330, 885, 0.27 * (EXTRAS002[k].scale ?? 1), {tw: 0.15} as Partial<Pose>, LIGHT_DAY).el}
              <T x={260 + i * 330} y={912} t={EXTRAS002[k].label} size={18} />
            </g>
          ))}
          <text x={40} y={1000} fontSize={20} fill={INK} fontFamily="sans-serif">A3, 2026-12-11 · base D-30 · Print / Lamp per colour_script until Franco picks the look at G1 (D-43) · muted wardrobe, no accent colour, no brand clay/orange</text>
          <text x={40} y={1034} fontSize={20} fill={INK} fontFamily="sans-serif">CH40 reading glasses on a cord and chalk dust: props in scene · CH31 badges blank · Franco validates this sheet at G1 (CA1)</text>
        </svg>
      </AbsoluteFill>
    </StyleCtx.Provider>
  );
};
