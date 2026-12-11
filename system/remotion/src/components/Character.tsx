import React from 'react';
import {useStyle, StyleCtx, Style} from '../lib/style';
import {ellipsePath, smoothClosed, smoothOpen, rand} from '../lib/geom';
import {Ink} from './Ink';

// Base character rig (bible §6, D-30): standing_reference_02 + cast v2 proportions.
// Units: head width = 1 → 300 px at scale 1. Body 0.92 × 1.18, legs 0.64, head–body gap 0.06.
export const PROPORTIONS = {head: 300, headH: 280, bodyW: 0.92, bodyH: 1.18, legs: 0.64, gap: 0.06};

export type Mouth = 'smile' | 'grin' | 'o' | 'flat' | 'frown' | 'talk';
export type Brows = 'neutral' | 'raised' | 'worried' | 'angry' | 'skeptic';
export type Pose = 'idle' | 'point' | 'shrug' | 'hips' | 'think';
export type Outfit = 'hoodie' | 'jacket' | 'leather';
export type HairStyle = 'side' | 'bun' | 'long' | 'short' | 'bald' | 'swept' | 'curly';
// Head shape (D-50): w, h scale the head; square 2 = ellipse, higher = squarer; taper > 0 widens the top, < 0 the jaw.
export type HeadShape = {w?: number; h?: number; square?: number; taper?: number};

// Superellipse head outline with an optional taper; same shape for fill, clip and line.
export const headPath = (cx: number, cy: number, rx: number, ry: number, square = 2, taper = 0) => {
  const n = 64;
  const pts: [number, number][] = [];
  const e = 2 / square;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const kx = 1 - taper * s; // s = -1 at the top (SVG y down)
    pts.push([cx + Math.sign(c) * Math.pow(Math.abs(c), e) * rx * kx, cy + Math.sign(s) * Math.pow(Math.abs(s), e) * ry]);
  }
  return smoothClosed(pts);
};

export type CharacterProps = {
  id: string;
  x: number; // centre x
  ground: number; // y of the feet
  scale?: number;
  pose?: Pose;
  mouth?: Mouth;
  brows?: Brows;
  look?: number; // pupils offset, -1 (left) … 1 (right)
  blink?: boolean;
  tilt?: number; // head tilt, degrees
  bob?: number; // vertical breathing offset, px
  outfit?: Outfit;
  wardrobe?: string; // overrides the style's demo colours (casting sets these per video, D-15)
  wardrobeShade?: string;
  hair?: string;
  // casting additions (stage 04, 2026-12-05); defaults keep the style-session rig unchanged
  hairStyle?: HairStyle;
  glasses?: boolean | 'round' | 'rect';
  head?: HeadShape;
  faceless?: boolean; // unnamed real people and crowds (D-48): no eyes, brows or mouth
  bodyW?: number; // body width multiplier from cast.json look.build.body_w / 0.92
};

const eggPath = (cx: number, top: number, bot: number, w: number, wobble: number, seed: number) => {
  const h = bot - top;
  const cy = top + h / 2;
  const pts: [number, number][] = [];
  const n = 40;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const c = Math.cos(a);
    // narrower at the shoulders, fuller and flatter at the bottom
    const kx = 0.88 + 0.12 * ((1 - c) / 2);
    let y = cy - (h / 2) * c;
    if (c < -0.6) y = Math.min(y, bot - 4 * (1 + c));
    const d = wobble ? (rand(seed * 31 + k) * 2 - 1) * wobble * 0.6 : 0;
    pts.push([cx + (w / 2) * Math.sin(a) * kx + d, y + d]);
  }
  return smoothClosed(pts);
};

// Arm paths relative to the shoulder; x is mirrored for the left arm (side = -1)
const ARMS: Record<Pose, {L: [number, number][]; R: [number, number][]; handsL?: boolean; handsR?: boolean}> = {
  idle: {L: [[-4, 16], [-22, 90], [-6, 170]], R: [[4, 16], [22, 90], [6, 170]]},
  point: {L: [[-4, 16], [-22, 90], [-6, 170]], R: [[0, 0], [100, -24], [205, -92]], handsR: true},
  shrug: {L: [[0, 0], [-80, 30], [-120, -60]], R: [[0, 0], [80, 30], [120, -60]], handsL: true, handsR: true},
  hips: {L: [[0, 0], [-80, 70], [-20, 140]], R: [[0, 0], [80, 70], [20, 140]]},
  think: {L: [[-4, 16], [-22, 90], [-6, 170]], R: [[0, 0], [74, 40], [-40, -128]], handsR: true},
};

// Characters keep the cast v2 line in every direction (D-30, Franco 2026-12-04):
// clean black 10 px line, no wobble, no print offset, white face. Only colours of clothes/hair vary.
export const CHARACTER_LINE = {ink: '#141414', lineW: 10, detailW: 8, wobble: 0, misreg: [0, 0] as [number, number], face: '#ffffff', faceShade: '#c4c4c4'};

export const Character: React.FC<CharacterProps> = (p) => {
  const base = useStyle();
  const s: Style = {...base, ...CHARACTER_LINE};
  return (
    <StyleCtx.Provider value={s}>
      <CharacterInner {...p} />
    </StyleCtx.Provider>
  );
};

const CharacterInner: React.FC<CharacterProps> = (p) => {
  const s = useStyle();
  const {x: cx, ground, scale = 1, pose = 'idle', mouth = 'smile', brows = 'neutral', look = 0, blink = false, tilt = 0, bob = 0, outfit = 'hoodie'} = p;
  const wardrobe = p.wardrobe ?? s.wardrobe;
  const wardrobeShade = p.wardrobeShade ?? s.wardrobeShade;
  const hair = p.hair ?? s.hair;
  const hairStyle = p.hairStyle ?? 'side';
  const W = s.wobble;
  const seed = p.id.length * 7 + 3;

  const head = PROPORTIONS.head;
  const hs = p.head ?? {};
  const RX = (head / 2) * (hs.w ?? 1);
  const RY = (PROPORTIONS.headH / 2) * (hs.h ?? 1);
  const plain = !p.head; // default rig: keep the style-session ellipse exactly
  const headD = (wob: number, sd: number) => (plain ? ellipsePath(0, HY, RX, RY, wob, sd) : headPath(0, HY, RX, RY, hs.square ?? 2, hs.taper ?? 0));
  const legH = head * PROPORTIONS.legs;
  const bodyW = head * PROPORTIONS.bodyW * (p.bodyW ?? 1);
  const bodyH = head * PROPORTIONS.bodyH;
  // local frame: x = 0 at centre, y = 0 at the feet
  const bodyBot = -legH + 10;
  const bodyTop = bodyBot - bodyH + bob * 0.4;
  const HY = bodyTop - head * PROPORTIONS.gap - RY + bob;
  const clip = `head-${p.id}`;
  const lw = s.lineW;
  const dw = s.detailW;

  const body = eggPath(0, bodyTop, bodyBot, bodyW, W, seed);
  const shoulder = (side: 1 | -1): [number, number] => [side * 104, bodyTop + 74];
  const arm = (side: 1 | -1) => {
    const rel = side === 1 ? ARMS[pose].R : ARMS[pose].L;
    const [sx, sy] = shoulder(side);
    const onBody = rel[0][1] !== 0; // idle arms are drawn on the body edge
    const pts = rel.map(([ax, ay]) => [sx + ax * (side === 1 ? 1 : 1), sy + ay] as [number, number]);
    return {d: smoothOpen(pts, W, seed + side), end: pts[pts.length - 1], onBody};
  };
  const armR = arm(1);
  const armL = arm(-1);
  const hands = ARMS[pose];

  // eyes
  const ex = look * 10;
  const eyeRY = blink ? 2.5 : 17;

  const browPaths: Record<Brows, [string, string]> = {
    neutral: [`M -72 ${HY - 34} Q -48 ${HY - 46} -24 ${HY - 36}`, `M 24 ${HY - 36} Q 48 ${HY - 46} 72 ${HY - 34}`],
    raised: [`M -74 ${HY - 50} Q -50 ${HY - 66} -24 ${HY - 54}`, `M 24 ${HY - 54} Q 50 ${HY - 66} 74 ${HY - 50}`],
    worried: [`M -72 ${HY - 32} Q -50 ${HY - 38} -26 ${HY - 56}`, `M 26 ${HY - 56} Q 50 ${HY - 38} 72 ${HY - 32}`],
    angry: [`M -72 ${HY - 50} Q -48 ${HY - 44} -22 ${HY - 28}`, `M 22 ${HY - 28} Q 48 ${HY - 44} 72 ${HY - 50}`],
    skeptic: [`M -72 ${HY - 32} Q -48 ${HY - 36} -24 ${HY - 32}`, `M 24 ${HY - 52} Q 50 ${HY - 70} 74 ${HY - 48}`],
  };

  const my = HY + 66;
  const mouthEl = (() => {
    switch (mouth) {
      case 'smile':
        return <path d={`M -44 ${my - 6} C -20 ${my + 16}, 26 ${my + 14}, 50 ${my - 10}`} fill="none" stroke={s.ink} strokeWidth={dw} strokeLinecap="round" />;
      case 'grin':
        return <path d={`M -48 ${my - 10} C -30 ${my + 34}, 34 ${my + 34}, 52 ${my - 12} Q 2 ${my + 2} -48 ${my - 10} Z`} fill={s.ink} stroke={s.ink} strokeWidth={dw * 0.7} strokeLinejoin="round" />;
      case 'o':
        return <ellipse cx={4} cy={my + 4} rx={14} ry={18} fill={s.ink} />;
      case 'flat':
        return <path d={`M -30 ${my + 2} L 34 ${my}`} stroke={s.ink} strokeWidth={dw} strokeLinecap="round" />;
      case 'frown':
        return <path d={`M -38 ${my + 12} Q 2 ${my - 14} 42 ${my + 10}`} fill="none" stroke={s.ink} strokeWidth={dw} strokeLinecap="round" />;
      case 'talk':
        return <path d={`M -34 ${my - 4} Q 2 ${my + 30} 38 ${my - 4} Q 2 ${my + 4} -34 ${my - 4} Z`} fill={s.ink} stroke={s.ink} strokeWidth={dw * 0.6} strokeLinejoin="round" />;
    }
  })();

  const hand = (pt: [number, number]) => <Ink d={ellipsePath(pt[0], pt[1], 17, 17, W * 0.5, seed + 9)} fill={s.face} w={dw} />;

  return (
    <g transform={`translate(${cx} ${ground}) scale(${scale})`}>
      {/* cast shadow: the sticker sits on the floor */}
      <ellipse cx={0} cy={2} rx={150} ry={24} fill={s.shadow} opacity={0.8} />

      {/* stick legs */}
      <g stroke={s.ink} strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={smoothOpen([[-38, bodyBot - 8], [-40, -legH / 2], [-40, -14]], W, seed + 1) + ' L -64 0'} />
        <path d={smoothOpen([[38, bodyBot - 8], [40, -legH / 2], [40, -14]], W, seed + 2) + ' L 64 0'} />
      </g>

      {/* arms behind the body when they leave it */}
      {!armL.onBody && <path d={armL.d} stroke={s.ink} strokeWidth={dw + 1} fill="none" strokeLinecap="round" />}
      {!armR.onBody && <path d={armR.d} stroke={s.ink} strokeWidth={dw + 1} fill="none" strokeLinecap="round" />}

      {/* body */}
      <defs>
        <clipPath id={`body-${p.id}`}>
          <path d={body} />
        </clipPath>
        <clipPath id={clip}>
          <path d={headD(0, 0)} />
        </clipPath>
      </defs>
      <Ink d={body} fill={wardrobe} line={false} />
      <g clipPath={`url(#body-${p.id})`}>
        <ellipse cx={-bodyW * 0.68} cy={bodyTop + bodyH * 0.6} rx={bodyW * 0.36} ry={bodyH * 0.8} fill={wardrobeShade} />
        {outfit === 'hoodie' && (
          <path d={`M -96 ${bodyTop + 6} L -60 ${bodyH * 0 + bodyTop + 70} Q 0 ${bodyTop + 98} 60 ${bodyTop + 70} L 96 ${bodyTop + 6} Z`} fill={wardrobeShade} />
        )}
        {outfit === 'jacket' && <path d={`M -56 ${bodyTop - 6} L 0 ${bodyTop + 130} L 56 ${bodyTop - 6} Z`} fill={s.face} />}
        {outfit === 'leather' && <path d={`M -56 ${bodyTop - 6} L 0 ${bodyTop + 130} L 56 ${bodyTop - 6} Z`} fill="#3a3a3f" />}
        {outfit === 'leather' && <path d={`M ${-bodyW * 0.3} ${bodyTop + 150} Q ${-bodyW * 0.26} ${bodyTop + 220} ${-bodyW * 0.18} ${bodyTop + 270}`} fill="none" stroke="#6a6a72" strokeWidth={7} strokeLinecap="round" />}
      </g>
      {outfit === 'hoodie' && (
        <g>
          <path d={`M -64 ${bodyTop + 70} Q 0 ${bodyTop + 100} 64 ${bodyTop + 70}`} fill="none" stroke={s.ink} strokeWidth={dw} strokeLinecap="round" />
          <path d={`M -22 ${bodyTop + 88} L -28 ${bodyTop + 160} M 22 ${bodyTop + 88} L 28 ${bodyTop + 160}`} stroke={s.ink} strokeWidth={dw * 0.8} strokeLinecap="round" />
          <Ink d={`M -64 ${bodyBot - 120} L 64 ${bodyBot - 120} L 78 ${bodyBot - 56} L -78 ${bodyBot - 56} Z`} fill={wardrobeShade} w={dw} />
        </g>
      )}
      {(outfit === 'jacket' || outfit === 'leather') && (
        <g fill="none" stroke={s.ink} strokeWidth={dw} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M -42 ${bodyTop + 4} L -82 ${bodyTop + 62} L -62 ${bodyTop + 80} L -76 ${bodyTop + 104} L 0 ${bodyTop + 130}`} />
          <path d={`M 42 ${bodyTop + 4} L 82 ${bodyTop + 62} L 62 ${bodyTop + 80} L 76 ${bodyTop + 104} L 0 ${bodyTop + 130}`} />
        </g>
      )}
      <Ink d={body} />

      {/* arms on the body edge, or in front once they leave it */}
      <path d={armL.d} stroke={s.ink} strokeWidth={dw + 1} fill="none" strokeLinecap="round" />
      <path d={armR.d} stroke={s.ink} strokeWidth={dw + 1} fill="none" strokeLinecap="round" />

      {/* floating head */}
      <g transform={`rotate(${tilt} 0 ${HY + 110})`}>
        {hairStyle === 'long' && (
          <Ink d={`M ${-RX - 6} ${HY - 10} C ${-RX - 26} ${HY + 80}, ${-RX - 10} ${HY + RY + 40}, ${-RX + 30} ${HY + RY + 46} L ${RX - 30} ${HY + RY + 46} C ${RX + 10} ${HY + RY + 40}, ${RX + 26} ${HY + 80}, ${RX + 6} ${HY - 10} Z`} fill={hair} w={dw} />
        )}
        {hairStyle === 'bun' && <Ink d={ellipsePath(-10, HY - RY - 22, 46, 38, W * 0.5, seed + 11)} fill={hair} w={dw} />}
        <Ink d={headD(W, seed + 4)} fill={s.faceShade} line={false} />
        <g clipPath={`url(#${clip})`}>
          <ellipse cx={30} cy={HY - 6} rx={RX} ry={RY + 6} fill={s.face} />
          {(hairStyle === 'side' || hairStyle === 'bun' || hairStyle === 'long') && (
          <path
              d={`M -200 ${HY - 200} L 200 ${HY - 200} L 200 ${HY - 52}
                  C 120 ${HY - 40}, 60 ${HY - 78}, 10 ${HY - 70}
                  C -40 ${HY - 62}, -70 ${HY - 40}, -105 ${HY - 50}
                  C -130 ${HY - 30}, -145 ${HY + 10}, -200 ${HY + 20} Z`}
              fill={hair}
              transform={s.misreg[0] ? `translate(${s.misreg[0]} ${s.misreg[1]})` : undefined}
            />
          )}
          {hairStyle === 'short' && <path d={`M -200 ${HY - 200} L 200 ${HY - 200} L 200 ${HY - 58} C 120 ${HY - 70}, -120 ${HY - 70}, -200 ${HY - 58} Z`} fill={hair} />}
          {hairStyle === 'bald' && (
            <g fill={hair}>
              <ellipse cx={-RX + 14} cy={HY - 8} rx={22} ry={46} />
              <ellipse cx={RX - 14} cy={HY - 8} rx={22} ry={46} />
            </g>
          )}
        </g>
        {(hairStyle === 'side' || hairStyle === 'bun' || hairStyle === 'long') && (
          <g transform={`translate(0 ${HY}) scale(${hs.w ?? 1} 1) translate(0 ${-HY})`}>
        <path
              d={`M 148 ${HY - 40} C 120 ${HY - 40}, 60 ${HY - 78}, 10 ${HY - 70} C -40 ${HY - 62}, -70 ${HY - 40}, -105 ${HY - 50} C -125 ${HY - 34}, -138 ${HY - 10}, -148 ${HY + 4}`}
              stroke={s.ink}
              strokeWidth={dw}
              fill="none"
              strokeLinecap="round"
            />
            <Ink d={`M 5 ${HY - RY + 2} C 8 ${HY - RY - 40}, 45 ${HY - RY - 46}, 60 ${HY - RY - 30} C 40 ${HY - RY - 28}, 34 ${HY - RY - 10}, 38 ${HY - RY + 4}`} fill={hair} w={dw} />
          </g>
        )}
        {hairStyle === 'short' && <path d={`M ${-RX + 4} ${HY - 58} C -120 ${HY - 70}, 120 ${HY - 70}, ${RX - 4} ${HY - 58}`} stroke={s.ink} strokeWidth={dw} fill="none" strokeLinecap="round" />}
        <Ink d={headD(W, seed + 4)} />
        {hairStyle === 'swept' && (
          <g>
            {/* volume swept up and back: highest at the front left, falling to the back right */}
            <Ink d={`M ${-RX + 2} ${HY - 44} C ${-RX - 24} ${HY - RY - 34}, ${-RX * 0.72} ${HY - RY - 96}, ${-RX * 0.16} ${HY - RY - 90} C ${RX * 0.36} ${HY - RY - 84}, ${RX + 4} ${HY - RY - 40}, ${RX - 4} ${HY - 40} C ${RX * 0.62} ${HY - 92}, ${RX * 0.25} ${HY - 86}, ${-RX * 0.05} ${HY - 84} C ${-RX * 0.4} ${HY - 82}, ${-RX * 0.72} ${HY - 74}, ${-RX + 4} ${HY - 40} Z`} fill={hair} w={dw} />
            {/* short sides down to the ears */}
            <g fill={hair} stroke={s.ink} strokeWidth={dw * 0.7}>
              <path d={`M ${-RX + 4} ${HY - 42} C ${-RX - 4} ${HY - 20}, ${-RX + 2} ${HY + 4}, ${-RX + 14} ${HY + 8} L ${-RX + 22} ${HY - 50} Z`} />
              <path d={`M ${RX - 4} ${HY - 42} C ${RX + 4} ${HY - 20}, ${RX - 2} ${HY + 4}, ${RX - 14} ${HY + 8} L ${RX - 22} ${HY - 50} Z`} />
            </g>
            {/* strands swept back */}
            <g fill="none" stroke={s.ink} strokeWidth={dw * 0.5} strokeLinecap="round" opacity={0.7}>
              <path d={`M ${-RX * 0.5} ${HY - 82} C ${-RX * 0.56} ${HY - RY - 40}, ${-RX * 0.2} ${HY - RY - 80}, ${RX * 0.28} ${HY - RY - 66}`} />
              <path d={`M ${RX * 0.05} ${HY - 86} C ${RX * 0.06} ${HY - RY - 30}, ${RX * 0.4} ${HY - RY - 52}, ${RX * 0.74} ${HY - RY - 26}`} />
            </g>
          </g>
        )}

        {!p.faceless && (<>
        <ellipse cx={-46 + ex} cy={HY + 6} rx={9} ry={eyeRY} fill={s.ink} />
        <ellipse cx={46 + ex} cy={HY + 6} rx={9} ry={eyeRY} fill={s.ink} />
        {!blink && (
          <>
            <circle cx={-43 + ex} cy={HY - 2} r={3} fill="#fff" />
            <circle cx={49 + ex} cy={HY - 2} r={3} fill="#fff" />
          </>
        )}
        <g stroke={s.ink} strokeWidth={dw + 1} fill="none" strokeLinecap="round">
          <path d={browPaths[brows][0]} />
          <path d={browPaths[brows][1]} />
        </g>
        {mouthEl}
        {p.glasses === 'rect' && (
          <g fill="none" stroke={s.ink} strokeWidth={dw * 0.7}>
            <rect x={-82} y={HY - 16} width={70} height={44} rx={12} />
            <rect x={12} y={HY - 16} width={70} height={44} rx={12} />
            <path d={`M -12 ${HY + 2} Q 0 ${HY - 6} 12 ${HY + 2}`} />
          </g>
        )}
        {(p.glasses === true || p.glasses === 'round') && (
          <g fill="none" stroke={s.ink} strokeWidth={dw * 0.75}>
            <circle cx={-46} cy={HY + 6} r={30} />
            <circle cx={46} cy={HY + 6} r={30} />
            <path d={`M -16 ${HY + 2} Q 0 ${HY - 8} 16 ${HY + 2}`} />
          </g>
        )}
        </>)}
      </g>
      {hands.handsL && hand(armL.end)}
      {hands.handsR && hand(armR.end)}
    </g>
  );
};
