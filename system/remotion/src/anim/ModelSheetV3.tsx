import React from 'react';
import {AbsoluteFill} from 'remotion';
import {StyleCtx, STYLES} from '../lib/style';
import {Figure, FigLook, FigLight, Hand, HANDS_V3, LIGHT_DAY, LIGHT_LAMP, headRY} from './Figure';
import {lookOf} from './actor';
import {Build, EXPRESSIONS, EXPRESSION_IDS, HandShape, Pose, solve, standPose} from './rig';
import {CAST as CAST001} from '../cast/nvidia001';
import {CAST002} from '../cast/anthropic002';

const CAST = [...CAST001, ...CAST002];

// Model sheet v3 (session 12, U5; L3b C1–C3; D-84 Q11): one sheet per key character, validated by Franco
// before animation (card 04). Turnaround, silhouette test, set light (Lamp / Daylight), 16 expressions, hands.
// Render: npx remotion still src/index.ts SheetV3-CH05 out.png

const PAPER = '#efe7da';
const INK = '#2b1a12';
const LAMP_BG = '#5b4636'; // ≥ LAMP_FLOOR luma (look v2)
const DAY_BG = '#c9d4d8';
const HANDS: HandShape[] = ['relax', 'open', 'fist', 'point', 'hold'];

const fig = (id: string, look: FigLook, x: number, ground: number, scale: number, over: Partial<Pose> = {}, light?: FigLight, back = false) => {
  const b: Build = {scale, ground, bodyW: look.bodyW, headRY: headRY(look.head)};
  const p: Pose = {...standPose(x, over.tw ?? 0), ...over};
  const j = solve(p, b);
  return {b, p, j, el: <Figure id={id} pose={p} j={j} b={b} look={look} light={light} back={back} />};
};

const Label: React.FC<{x: number; y: number; t: string; size?: number; bold?: boolean; fill?: string}> = ({x, y, t, size = 22, bold, fill = INK}) => (
  <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 400} fill={fill} textAnchor="middle" fontFamily="sans-serif">{t}</text>
);

export const ModelSheetV3: React.FC<{id: string}> = ({id}) => {
  const c = CAST.find((x) => x.id === id) ?? CAST[0];
  const look: FigLook = {...lookOf(c.id, c.looks[0].label), hands: HANDS_V3};
  const S = 0.36;
  const G = 470;
  const turns: [string, number, boolean][] = [['front', 0, false], ['3/4', 0.5, false], ['profile', 1, false], ['3/4 back', -0.5, true], ['back', 0, true]];
  return (
    <StyleCtx.Provider value={STYLES.B}>
      <AbsoluteFill style={{background: PAPER}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <filter id="sil">
              <feFlood floodColor={INK} />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
          </defs>
          <text x={40} y={52} fontSize={34} fontWeight={700} fill={INK} fontFamily="sans-serif">{`${c.id} · ${c.name} · ${c.looks[0].label}`}</text>
          <text x={40} y={84} fontSize={20} fill={INK} fontFamily="sans-serif">{`silhouette mark: ${look.mark ?? `${look.hairStyle} hair, ${look.outfit} ${look.wardrobe}${look.glasses ? ', glasses' : ''}`} · model sheet v3 (rig v3)`}</text>
          {/* turnaround */}
          {turns.map(([name, tw, back], i) => {
            const x = 120 + i * 175;
            return (
              <g key={name}>
                {fig(`${id}-t${i}`, look, x, G, S, {tw}, undefined, back).el}
                <Label x={x} y={G + 34} t={name} />
              </g>
            );
          })}
          {/* silhouette test */}
          <g filter="url(#sil)">
            {fig(`${id}-s0`, look, 1010, G, S, {tw: 0.5, hR: [60, 120], handR: 'point'}).el}
          </g>
          <Label x={1010} y={G + 34} t="silhouette" />
          {/* set light */}
          <rect x={1110} y={110} width={380} height={432} fill={LAMP_BG} />
          <rect x={1500} y={110} width={380} height={432} fill={DAY_BG} />
          <circle cx={1170} cy={170} r={60} fill="#ffd9a0" opacity={0.35} />
          {fig(`${id}-l0`, look, 1300, G, S, {tw: 0.3}, LIGHT_LAMP).el}
          {fig(`${id}-l1`, look, 1690, G, S, {tw: -0.3}, LIGHT_DAY).el}
          <Label x={1300} y={G + 56} t="Lamp (light from the lamp side)" fill="#f4e6d2" />
          <Label x={1690} y={G + 56} t="Daylight" />
          {/* expressions */}
          {EXPRESSION_IDS.map((e, i) => {
            const col = i % 8;
            const row = Math.floor(i / 8);
            const cx = 110 + col * 200;
            const cy = 660 + row * 200;
            const f = fig(`${id}-e${i}`, look, 0, 0, 0.4, {...EXPRESSIONS[e], tw: 0.15});
            const [hx, hy] = f.j.head;
            return (
              <g key={e}>
                <clipPath id={`ec-${id}-${i}`}>
                  <rect x={cx - 92} y={cy - 110} width={184} height={170} rx={10} />
                </clipPath>
                <rect x={cx - 92} y={cy - 110} width={184} height={170} rx={10} fill="#e4dccd" />
                <g clipPath={`url(#ec-${id}-${i})`}>
                  <g transform={`translate(${cx - hx} ${cy - hy - 30})`}>{f.el}</g>
                </g>
                <Label x={cx} y={cy + 86} t={e} size={20} />
              </g>
            );
          })}
          {/* hands */}
          <text x={1800} y={570} fontSize={20} fill={INK} textAnchor="middle" fontFamily="sans-serif">hands ×{HANDS_V3}</text>
          {HANDS.map((h, i) => (
            <g key={h}>
              <Hand at={[1780, 610 + i * 92]} from={[1700, 610 + i * 92]} shape={h} s={1.25 * HANDS_V3} ink={INK} skin={'#f2d3b8'} />
              <text x={1700} y={616 + i * 92} fontSize={18} fill={INK} textAnchor="end" fontFamily="sans-serif">{h}</text>
            </g>
          ))}
        </svg>
      </AbsoluteFill>
    </StyleCtx.Provider>
  );
};
// 001: key characters only (as rendered in U5); 002: key and tertiary new characters (card 04, CA4)
export const SHEET_V3_IDS = [...CAST001.filter((c) => c.tier === 'key').map((c) => c.id), ...CAST002.map((c) => c.id)];
