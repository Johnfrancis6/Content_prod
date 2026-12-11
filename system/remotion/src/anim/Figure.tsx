import React from 'react';
import {useStyle, StyleCtx, Style} from '../lib/style';
import {ellipsePath, smoothClosed, smoothOpen} from '../lib/geom';
import {Ink} from '../components/Ink';
import {CHARACTER_LINE, headPath, HairStyle, Outfit, HeadShape, PROPORTIONS} from '../components/Character';
import {Pose, Joints, Build, L, lerp, clamp} from './rig';

// Rig v2 drawing: the cast v2 look of rig v1 (same line, body egg, head shapes, hair, clothes; D-30, D-41, D-50),
// drawn from solved joints so the limbs bend, the torso leans and twists, the head turns and the face acts.

export type FigLook = {
  outfit: Outfit; wardrobe: string; wardrobeShade: string; hair: string; hairStyle: HairStyle;
  glasses?: boolean | 'round' | 'rect'; faceless?: boolean; head?: HeadShape; bodyW: number;
  silhouette?: string; // flat dark silhouette (D-48 unnamed real people, 002 CH30): face and hands in this colour
  hands?: number; // hand size factor (rig v3 default 1.3 via HANDS_V3; 001 keeps 1)
  mark?: string; // the silhouette mark, in words (hair shape, colour block, prop); shown on the model sheet
};

// Set light on characters (rig v3, U5; L3b C2): the side the light comes from, a shade on the far side
// and a warm rim on the near side, both clipped to the body and the head. Absent = rig v2 look (001).
export type FigLight = {side: -1 | 1; shade: number; rim: string; rimA: number};
export const LIGHT_LAMP: FigLight = {side: -1, shade: 0.34, rim: '#ffd9a0', rimA: 0.55};
export const LIGHT_DAY: FigLight = {side: 1, shade: 0.14, rim: '#ffffff', rimA: 0.3};
export const HANDS_V3 = 1.3;
const LightOverlay: React.FC<{id: string; light: FigLight; x0: number; x1: number; y0: number; y1: number}> = ({id, light, x0, x1, y0, y1}) => {
  const g = `lg-${id}`;
  const lit = light.side < 0 ? 0 : 1;
  return (
    <>
      <defs>
        <linearGradient id={g} x1={lit} y1={0} x2={1 - lit} y2={0}>
          <stop offset={0} stopColor={light.rim} stopOpacity={light.rimA} />
          <stop offset={0.14} stopColor={light.rim} stopOpacity={0} />
          <stop offset={0.55} stopColor="#1b1020" stopOpacity={0} />
          <stop offset={1} stopColor="#1b1020" stopOpacity={light.shade} />
        </linearGradient>
      </defs>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${g})`} />
    </>
  );
};

export const headRY = (h?: HeadShape) => (PROPORTIONS.headH / 2) * (h?.h ?? 1);

// curly crown (002, CH20): a ring of bumps over the top of the head, from ear to ear
const curlyPath = (RX: number, RY: number, dx: number) => {
  const n = 9;
  const a0 = Math.PI * 1.02;
  const a1 = Math.PI * 1.98;
  const pt = (a: number, k: number) => [dx + Math.cos(a) * RX * k, -12 + Math.sin(a) * RY * k] as const;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const [x, y] = pt(a, 1.1);
    if (i === 0) d += `M ${x} ${y}`;
    else d += ` A ${RX * 0.2} ${RX * 0.2} 0 0 1 ${x} ${y}`;
  }
  for (let i = n; i >= 0; i--) {
    const a = a0 + ((a1 - a0) * i) / n;
    const [x, y] = pt(a, 0.86);
    d += ` L ${x} ${y - (i > 0 && i < n ? 6 : 0)}`;
  }
  return d + ' Z';
};

const eggPath = (top: number, bot: number, w: number) => {
  const h = bot - top;
  const cy = top + h / 2;
  const pts: [number, number][] = [];
  const n = 40;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const c = Math.cos(a);
    const kx = 0.88 + 0.12 * ((1 - c) / 2);
    let y = cy - (h / 2) * c;
    if (c < -0.6) y = Math.min(y, bot - 4 * (1 + c));
    pts.push([(w / 2) * Math.sin(a) * kx, y]);
  }
  return smoothClosed(pts);
};

export const Hand: React.FC<{at: [number, number]; from: [number, number]; shape: string; s: number; ink: string; skin: string}> = ({at, from, shape, s, ink, skin}) => {
  const a = Math.atan2(at[1] - from[1], at[0] - from[0]);
  const deg = (a * 180) / Math.PI;
  const lw = 7 * s;
  const r = 16 * s;
  const g = (c: React.ReactNode) => <g transform={`translate(${at[0]} ${at[1]}) rotate(${deg})`}>{c}</g>;
  switch (shape) {
    case 'point':
      return g(<>
        <path d={`M ${r * 0.6} ${-r * 0.2} L ${r * 2.4} ${-r * 0.2}`} stroke={ink} strokeWidth={lw * 1.9} strokeLinecap="round" />
        <path d={`M ${r * 0.6} ${-r * 0.2} L ${r * 2.4} ${-r * 0.2}`} stroke={skin} strokeWidth={lw * 0.5} strokeLinecap="round" />
        <ellipse cx={0} cy={0} rx={r} ry={r * 0.95} fill={skin} stroke={ink} strokeWidth={lw} />
      </>);
    case 'open':
      return g(<>
        <ellipse cx={r * 0.5} cy={0} rx={r * 1.25} ry={r * 0.95} fill={skin} stroke={ink} strokeWidth={lw} />
        <ellipse cx={r * 0.1} cy={-r * 1.0} rx={r * 0.45} ry={r * 0.3} transform={`rotate(-30 ${r * 0.1} ${-r})`} fill={skin} stroke={ink} strokeWidth={lw * 0.8} />
      </>);
    case 'fist':
      return g(<>
        <ellipse cx={0} cy={0} rx={r * 1.05} ry={r} fill={skin} stroke={ink} strokeWidth={lw} />
        <path d={`M ${r * 0.2} ${-r * 0.6} Q ${r * 0.7} 0 ${r * 0.2} ${r * 0.6}`} fill="none" stroke={ink} strokeWidth={lw * 0.6} strokeLinecap="round" />
      </>);
    case 'hold':
      return g(<ellipse cx={0} cy={0} rx={r * 1.05} ry={r * 0.9} fill={skin} stroke={ink} strokeWidth={lw} />);
    default:
      return g(<ellipse cx={0} cy={0} rx={r * 0.9} ry={r * 0.9} fill={skin} stroke={ink} strokeWidth={lw} />);
  }
};

export const Figure: React.FC<{id: string; pose: Pose; j: Joints; b: Build; look: FigLook; back?: boolean; hairLag?: number; light?: FigLight}> = (props) => {
  const base = useStyle();
  const s: Style = {...base, ...CHARACTER_LINE};
  return (
    <StyleCtx.Provider value={s}>
      <FigureInner {...props} />
    </StyleCtx.Provider>
  );
};

const FigureInner: React.FC<{id: string; pose: Pose; j: Joints; b: Build; look: FigLook; back?: boolean; hairLag?: number; light?: FigLight}> = ({id, pose: p, j, b, look, back, hairLag = 0, light}) => {
  const s0 = useStyle();
  const s = look.silhouette ? {...s0, face: look.silhouette, faceShade: look.silhouette} : s0; // 002 N0162
  const S = b.scale;
  const lw = s.lineW * S;
  const dw = s.detailW * S;
  const prof = Math.abs(p.tw);
  const dir = p.tw >= 0 ? 1 : -1;
  const hs = look.head ?? {};
  const RX = (PROPORTIONS.head / 2) * (hs.w ?? 1);
  const RY = headRY(look.head);
  const bodyW = PROPORTIONS.head * PROPORTIONS.bodyW * look.bodyW * (1 - 0.16 * prof);
  const bodyH = L.torso;
  const fx = clamp(p.tw * 0.75 + p.turn, -1, 1) * 30; // features shift with the turn
  const hair = look.hair;
  const hairStyle = look.hairStyle;
  const clip = `h2-${id}`;
  const bclip = `b2-${id}`;
  const legs = (side: 'L' | 'R') => {
    const [hip, knee, ank, toe] = side === 'L' ? [j.hipL, j.kneeL, j.ankleL, j.toeL] : [j.hipR, j.kneeR, j.ankleR, j.toeR];
    return <path key={side} d={smoothOpen([hip, knee, ank], 0, 1) + ` L ${toe[0]} ${toe[1]}`} stroke={s.ink} strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
  };
  const arm = (side: 'L' | 'R') => {
    const [sh, el, ha] = side === 'L' ? [j.shL, j.elL, j.haL] : [j.shR, j.elR, j.haR];
    return (
      <g key={side}>
        <path d={smoothOpen([sh, el, ha], 0, 1)} stroke={s.ink} strokeWidth={dw + S} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Hand at={ha} from={el} shape={side === 'L' ? p.handL : p.handR} s={S * (look.hands ?? 1)} ink={s.ink} skin={s.face} />
      </g>
    );
  };
  // far limbs (profile) go behind the body
  const far: 'L' | 'R' = dir > 0 ? 'L' : 'R';
  const near: 'L' | 'R' = far === 'L' ? 'R' : 'L';
  const farBehind = prof > 0.45;

  // body (torso frame: origin at the pelvis, y up negative, rotated by lean)
  const body = eggPath(-bodyH, 0, bodyW);
  const tx = p.tw * 40; // front details slide with the twist
  const outfit = look.outfit;
  const torso = (
    <g transform={`translate(${j.pelvis[0]} ${j.pelvis[1]}) rotate(${p.lean}) scale(${S})`}>
      <defs>
        <clipPath id={bclip}>
          <path d={body} />
        </clipPath>
      </defs>
      <Ink d={body} fill={look.wardrobe} line={false} />
      <g clipPath={`url(#${bclip})`}>
        <ellipse cx={-bodyW * 0.68 + tx * 0.5} cy={-bodyH * 0.4} rx={bodyW * 0.36} ry={bodyH * 0.8} fill={look.wardrobeShade} />
        {!back && outfit === 'hoodie' && <path d={`M ${-96 + tx} ${-bodyH + 6} L ${-60 + tx} ${-bodyH + 70} Q ${tx} ${-bodyH + 98} ${60 + tx} ${-bodyH + 70} L ${96 + tx} ${-bodyH + 6} Z`} fill={look.wardrobeShade} />}
        {!back && outfit === 'jacket' && <path d={`M ${-56 + tx} ${-bodyH - 6} L ${tx} ${-bodyH + 130} L ${56 + tx} ${-bodyH - 6} Z`} fill={s.face} />}
        {!back && outfit === 'leather' && <path d={`M ${-56 + tx} ${-bodyH - 6} L ${tx} ${-bodyH + 130} L ${56 + tx} ${-bodyH - 6} Z`} fill="#3a3a3f" />}
      </g>
      {/* front details (neckline, strings, pocket, lapels) are hidden on back views (U5 fix) */}
      {!back && outfit === 'hoodie' && (
        <g>
          <path d={`M ${-64 + tx} ${-bodyH + 70} Q ${tx} ${-bodyH + 100} ${64 + tx} ${-bodyH + 70}`} fill="none" stroke={s.ink} strokeWidth={s.detailW} strokeLinecap="round" />
          <path d={`M ${-22 + tx} ${-bodyH + 88} L ${-28 + tx} ${-bodyH + 160} M ${22 + tx} ${-bodyH + 88} L ${28 + tx} ${-bodyH + 160}`} stroke={s.ink} strokeWidth={s.detailW * 0.8} strokeLinecap="round" />
          <g clipPath={`url(#${bclip})`}>
            <Ink d={`M ${-64 + tx} -120 L ${64 + tx} -120 L ${78 + tx} -56 L ${-78 + tx} -56 Z`} fill={look.wardrobeShade} w={s.detailW} />
          </g>
        </g>
      )}
      {!back && (outfit === 'jacket' || outfit === 'leather') && (
        <g fill="none" stroke={s.ink} strokeWidth={s.detailW} strokeLinejoin="round" strokeLinecap="round" clipPath={`url(#${bclip})`}>
          <path d={`M ${-42 + tx} ${-bodyH + 4} L ${-82 + tx} ${-bodyH + 62} L ${-62 + tx} ${-bodyH + 80} L ${-76 + tx} ${-bodyH + 104} L ${tx} ${-bodyH + 130}`} />
          <path d={`M ${42 + tx} ${-bodyH + 4} L ${82 + tx} ${-bodyH + 62} L ${62 + tx} ${-bodyH + 80} L ${76 + tx} ${-bodyH + 104} L ${tx} ${-bodyH + 130}`} />
        </g>
      )}
      {light && (
        <g clipPath={`url(#${bclip})`}>
          <LightOverlay id={bclip} light={light} x0={-bodyW - 10} x1={bodyW + 10} y0={-bodyH - 10} y1={10} />
        </g>
      )}
      <Ink d={body} />
    </g>
  );

  // ---------- head (local: centre 0,0; rotated by headRot) ----------
  const headD = headPath(0, 0, RX, RY, hs.square ?? 2, hs.taper ?? 0);
  const pup = p.pupil ?? 1;
  const eyeRY = lerp(17 * pup, 2.5, p.blink);
  const lid = clamp(p.lid ?? 0, 0, 1);
  const ex = fx + p.ex * 10;
  const ey = p.ey * 6 + p.nod * 0.6;
  const brow = (side: number, [lift, inner, outer]: [number, number, number]) => {
    const o = side * 72 + fx;
    const m = side * 48 + fx;
    const i = side * 24 + fx;
    const by = p.nod * 0.5;
    return `M ${o} ${-34 + lift + outer + by} Q ${m} ${-46 + lift + (inner + outer) / 2 + by} ${i} ${-36 + lift + inner + by}`;
  };
  const my = 66 + p.nod * 0.7;
  const mw = 42 * (1 - 0.45 * p.round) * (1 + 0.08 * p.smile) * (1 - 0.25 * prof);
  const mx = fx * 1.15;
  const sk = (p.skew ?? 0) * 10;
  const corner = my - p.smile * 9;
  const mouth = p.open < 0.06 ? (
    <path d={`M ${mx - mw} ${corner + sk} Q ${mx} ${my + p.smile * 16} ${mx + mw} ${corner - sk}`} fill="none" stroke={s.ink} strokeWidth={s.detailW} strokeLinecap="round" />
  ) : (
    <path d={`M ${mx - mw} ${corner + sk} Q ${mx} ${my - 4 + p.smile * 8} ${mx + mw} ${corner - sk} Q ${mx} ${my + 6 + p.open * 44 + p.smile * 6} ${mx - mw} ${corner + sk} Z`} fill={s.ink} stroke={s.ink} strokeWidth={s.detailW * 0.6} strokeLinejoin="round" />
  );
  const hairShift = clamp(hairLag, -14, 14);
  const head = (
    <g transform={`translate(${j.head[0]} ${j.head[1]}) rotate(${j.headRot}) scale(${S})`}>
      <defs>
        <clipPath id={clip}>
          <path d={headD} />
        </clipPath>
      </defs>
      {hairStyle === 'long' && (
        <g transform={`translate(${-hairShift} 0)`}>
          <Ink d={`M ${-RX - 6} -10 C ${-RX - 26} 80, ${-RX - 10} ${RY + 40}, ${-RX + 30} ${RY + 46} L ${RX - 30} ${RY + 46} C ${RX + 10} ${RY + 40}, ${RX + 26} 80, ${RX + 6} -10 Z`} fill={hair} w={s.detailW} />
        </g>
      )}
      {hairStyle === 'bun' && <Ink d={ellipsePath(-10 - fx * 0.8 - hairShift, -RY - 22, 46, 38, 0, 11)} fill={hair} w={s.detailW} />}
      <Ink d={headD} fill={back ? hair : s.faceShade} line={false} />
      {!back && (
        <g clipPath={`url(#${clip})`}>
          <ellipse cx={30 + fx * 0.6} cy={-6} rx={RX} ry={RY + 6} fill={s.face} />
          {(hairStyle === 'side' || hairStyle === 'bun' || hairStyle === 'long') && (
            <path transform={`translate(${fx * 0.5} 0)`} d={`M -260 -200 L 260 -200 L 260 -52 C 120 -40, 60 -78, 10 -70 C -40 -62, -70 -40, -105 -50 C -130 -30, -145 10, -260 20 Z`} fill={hair} />
          )}
          {hairStyle === 'short' && <path d={`M -200 -200 L 200 -200 L 200 -58 C 120 -70, -120 -70, -200 -58 Z`} fill={hair} />}
          {hairStyle === 'curly' && <path d={`M -200 -200 L 200 -200 L 200 -46 C 120 -62, -120 -62, -200 -46 Z`} fill={hair} />}
          {hairStyle === 'bald' && (
            <g fill={hair}>
              <ellipse cx={-RX + 14 + Math.max(0, fx)} cy={-8} rx={22} ry={46} />
              <ellipse cx={RX - 14 + Math.min(0, fx)} cy={-8} rx={22} ry={46} />
            </g>
          )}
        </g>
      )}
      {!back && (hairStyle === 'side' || hairStyle === 'bun' || hairStyle === 'long') && (
        <g transform={`translate(${fx * 0.5} 0) scale(${hs.w ?? 1} 1)`} clipPath={undefined}>
          <path d={`M 148 -40 C 120 -40, 60 -78, 10 -70 C -40 -62, -70 -40, -105 -50 C -125 -34, -138 -10, -148 4`} stroke={s.ink} strokeWidth={s.detailW} fill="none" strokeLinecap="round" />
          <Ink d={`M 5 ${-RY + 2} C 8 ${-RY - 40}, 45 ${-RY - 46}, 60 ${-RY - 30} C 40 ${-RY - 28}, 34 ${-RY - 10}, 38 ${-RY + 4}`} fill={hair} w={s.detailW} />
        </g>
      )}
      {!back && hairStyle === 'short' && <path d={`M ${-RX + 4} -58 C -120 -70, 120 -70, ${RX - 4} -58`} stroke={s.ink} strokeWidth={s.detailW} fill="none" strokeLinecap="round" />}
      <Ink d={headD} />
      {hairStyle === 'curly' && <Ink d={curlyPath(RX, RY, fx * 0.4 - hairShift * 0.4)} fill={hair} w={s.detailW} />}
      {hairStyle === 'swept' && (
        <g transform={`translate(${fx * 0.4 - hairShift * 0.4} 0)`}>
          <Ink d={`M ${-RX + 2} -44 C ${-RX - 24} ${-RY - 34}, ${-RX * 0.72} ${-RY - 96}, ${-RX * 0.16} ${-RY - 90} C ${RX * 0.36} ${-RY - 84}, ${RX + 4} ${-RY - 40}, ${RX - 4} -40 C ${RX * 0.62} -92, ${RX * 0.25} -86, ${-RX * 0.05} -84 C ${-RX * 0.4} -82, ${-RX * 0.72} -74, ${-RX + 4} -40 Z`} fill={hair} w={s.detailW} />
          <g fill={hair} stroke={s.ink} strokeWidth={s.detailW * 0.7}>
            <path d={`M ${-RX + 4} -42 C ${-RX - 4} -20, ${-RX + 2} 4, ${-RX + 14} 8 L ${-RX + 22} -50 Z`} />
            <path d={`M ${RX - 4} -42 C ${RX + 4} -20, ${RX - 2} 4, ${RX - 14} 8 L ${RX - 22} -50 Z`} />
          </g>
          <g fill="none" stroke={s.ink} strokeWidth={s.detailW * 0.5} strokeLinecap="round" opacity={0.7}>
            <path d={`M ${-RX * 0.5} -82 C ${-RX * 0.56} ${-RY - 40}, ${-RX * 0.2} ${-RY - 80}, ${RX * 0.28} ${-RY - 66}`} />
            <path d={`M ${RX * 0.05} -86 C ${RX * 0.06} ${-RY - 30}, ${RX * 0.4} ${-RY - 52}, ${RX * 0.74} ${-RY - 26}`} />
          </g>
        </g>
      )}
      {light && (
        <g clipPath={`url(#${clip})`}>
          <LightOverlay id={clip} light={light} x0={-RX - 10} x1={RX + 10} y0={-RY - 10} y1={RY + 10} />
        </g>
      )}
      {!back && !look.faceless && (
        <>
          <ellipse cx={-46 + ex} cy={6 + ey} rx={9 * pup * (1 - 0.2 * prof)} ry={eyeRY} fill={s.ink} />
          <ellipse cx={46 + ex} cy={6 + ey} rx={9 * pup * (1 - 0.2 * prof)} ry={eyeRY} fill={s.ink} />
          {lid > 0.02 && p.blink < 0.5 && [-46, 46].map((cx) => (
            <g key={cx}>
              <path d={`M ${cx + ex - 16} ${6 + ey - 18 * pup + lid * 22} Q ${cx + ex} ${6 + ey - 22 * pup + lid * 20} ${cx + ex + 16} ${6 + ey - 18 * pup + lid * 22} L ${cx + ex + 16} ${-16 + ey - 18 * pup} L ${cx + ex - 16} ${-16 + ey - 18 * pup} Z`} fill={s.face} />
              <path d={`M ${cx + ex - 16} ${6 + ey - 18 * pup + lid * 22} Q ${cx + ex} ${6 + ey - 22 * pup + lid * 20} ${cx + ex + 16} ${6 + ey - 18 * pup + lid * 22}`} fill="none" stroke={s.ink} strokeWidth={s.detailW * 0.8} strokeLinecap="round" />
            </g>
          ))}
          {p.blink < 0.5 && (
            <>
              <circle cx={-43 + ex} cy={-2 + ey} r={3} fill="#fff" />
              <circle cx={49 + ex} cy={-2 + ey} r={3} fill="#fff" />
            </>
          )}
          <g stroke={s.ink} strokeWidth={s.detailW + 1} fill="none" strokeLinecap="round">
            <path d={brow(-1, p.bL)} />
            <path d={brow(1, p.bR)} />
          </g>
          {mouth}
          {look.glasses === 'rect' && (
            <g fill="none" stroke={s.ink} strokeWidth={s.detailW * 0.7} transform={`translate(${fx} ${p.nod * 0.5})`}>
              <rect x={-82} y={-16} width={70} height={44} rx={12} />
              <rect x={12} y={-16} width={70} height={44} rx={12} />
              <path d={`M -12 2 Q 0 -6 12 2`} />
            </g>
          )}
          {(look.glasses === true || look.glasses === 'round') && (
            <g fill="none" stroke={s.ink} strokeWidth={s.detailW * 0.75} transform={`translate(${fx} ${p.nod * 0.5})`}>
              <circle cx={-46} cy={6} r={30} />
              <circle cx={46} cy={6} r={30} />
              <path d={`M -16 2 Q 0 -8 16 2`} />
            </g>
          )}
        </>
      )}
    </g>
  );

  return (
    <g opacity={p.alpha}>
      <ellipse cx={(j.ankleL[0] + j.ankleR[0]) / 2} cy={b.ground + 2 * S} rx={150 * S} ry={22 * S} fill={s.shadow} opacity={0.7} />
      {farBehind && arm(far)}
      {farBehind ? [legs(far), legs(near)] : [legs('L'), legs('R')]}
      {torso}
      {!farBehind && arm('L')}
      {!farBehind && arm('R')}
      {farBehind && arm(near)}
      {head}
    </g>
  );
};
