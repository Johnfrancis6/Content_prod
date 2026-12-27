// Drawn parts of a character, in local units (400 × 600, see style.ts). Pure SVG, no raster.
import React, {useContext} from 'react';
import {CharacterLook, RETOUCH, isRetouch} from './look';
import {FACE3, armReach, FaceUnder, Lashes, Nose, cariOf} from './caricature';
import {ARM, FACE, HIP, INK, LEG, LIMB, LW, NECK, SHOULDER, shade} from './style';
import {ArmPose, BrowKind, CharacterDef, EyeKind, HairStyle, HandKind, HeadShape, MouthKind, PropName} from './types';

export const P = (d: string, fill: string, sw = 0, extra: React.SVGProps<SVGPathElement> = {}) => (
  <path d={d} fill={fill} stroke={sw ? INK : 'none'} style={{strokeWidth: lw(sw)}} strokeLinejoin="round" strokeLinecap="round" {...extra} />
);
export const L = (d: string, w = 5, color = INK) => <path d={d} fill="none" stroke={color} style={{strokeWidth: lw(w)}} strokeLinecap="round" strokeLinejoin="round" />;
const rad = (d: number) => (d * Math.PI) / 180;
// line weight: every stroke is n × --lk (set on the character's root from scale × camera zoom), so lines keep
// the same thickness on screen in a wide shot and in a close-up
export const lw = (n: number) => `calc(${n}px * var(--lk, 1))`;

// ---------- head ----------
const HEADS: Record<HeadShape, string> = {
  round: 'M78 172 A122 110 0 1 1 322 172 A122 110 0 1 1 78 172 Z',
  wide: 'M70 172 A130 104 0 1 1 330 172 A130 104 0 1 1 70 172 Z',
  long: 'M84 168 Q82 58 200 56 Q318 58 316 168 Q318 236 288 276 Q252 308 200 308 Q148 308 112 276 Q82 236 84 168 Z',
};
export const Head: React.FC<{shape: HeadShape; skin: string}> = ({shape, skin}) => P(HEADS[shape], skin, LW);

// ---------- hair: back layer (behind the head) and front layer ----------
export const hairLayers = (style: HairStyle, c: string, accent = '#e63946'): {back?: React.ReactNode; front?: React.ReactNode} => {
  switch (style) {
    case 'spiky':
      return {front: <>{P('M66 176 L46 160 L80 128 L58 112 L100 92 L88 70 L140 66 Q200 40 255 56 Q322 78 322 165 Q324 214 300 250 Q290 196 266 154 L246 126 L228 146 L210 120 L190 140 L172 116 L152 136 L132 112 L114 146 L96 132 Z', c)}{L('M270 80 Q306 110 310 170', 6, shade(c === INK ? '#4a4a4a' : c, 1.25))}</>};
    case 'ponytail':
      return {
        back: P('M300 110 Q356 96 352 168 Q346 214 322 226 Q338 170 300 150Z', c, 6),
        front: <>{P('M80 168 Q72 60 200 54 Q330 52 322 168 Q300 112 236 104 Q244 120 230 128 Q200 100 150 108 Q104 118 80 168Z', c, 6)}<circle cx={314} cy={118} r={12} fill={accent} stroke={INK} style={{strokeWidth: lw(4)}} /></>,
      };
    case 'slick':
      return {front: <>{P('M84 150 Q90 54 210 50 Q318 54 318 150 Q296 98 238 92 Q170 86 128 104 Q100 120 84 150Z', c, 6)}{L('M130 82 Q200 64 270 80 M118 100 Q200 80 290 96', 4, shade(c, 0.8))}</>};
    case 'bald':
      return {front: L('M118 92 Q150 74 182 76', 9, 'rgba(255,255,255,0.5)')};
    case 'curly': {
      const b: [number, number, number][] = [[96, 118, 30], [126, 84, 32], [166, 66, 32], [208, 60, 33], [250, 68, 32], [288, 92, 30], [306, 128, 26], [80, 152, 22], [146, 96, 24], [230, 92, 24]];
      return {front: <g fill={c}>{b.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>};
    }
    case 'bob':
      return {
        back: P('M66 190 Q50 46 200 50 Q350 46 334 190 L338 262 L280 262 L276 190 L124 190 L120 262 L62 262 Z', c, 6),
        front: P('M80 176 Q74 62 200 58 Q326 62 320 176 Q302 120 250 110 Q236 134 214 112 Q160 106 120 130 Q94 148 80 176Z', c, 6),
      };
    case 'swept':
      return {front: <>{P('M96 150 Q88 104 108 74 Q132 34 196 22 Q264 14 300 56 Q322 86 308 150 Q302 118 284 106 Q276 92 262 86 Q244 80 228 96 Q214 104 200 104 Q186 104 172 96 Q156 80 138 86 Q124 92 116 106 Q100 118 96 150 Z', c, 6)}{L('M150 70 Q196 36 262 52 M134 90 Q180 56 236 62 M210 84 Q250 60 290 82', 4.5, shade(c, 1.6))}</>};
    case 'short':
      return {front: P('M82 160 Q80 56 200 52 Q320 56 318 160 Q300 104 240 98 Q200 108 160 98 Q100 104 82 160Z', c, 6)};
    case 'bun':
      return {back: <circle cx={200} cy={44} r={36} fill={c} stroke={INK} style={{strokeWidth: lw(6)}} />, front: P('M80 168 Q76 58 200 54 Q324 58 320 168 Q300 110 200 104 Q100 110 80 168Z', c, 6)};
    case 'sidepart': // thin hair combed back, side part on the viewer's left, high temples (Buffett)
      return {front: <>{P('M100 136 Q98 62 196 54 Q306 58 304 136 Q292 104 262 94 Q222 82 172 88 Q150 92 140 82 Q128 100 112 112 Q104 122 100 136Z', c, 6)}{P('M100 138 Q92 160 98 186 Q108 176 112 156 Q110 144 100 138Z M304 136 Q312 160 304 188 Q294 176 290 156 Q292 142 304 136Z', c, 5)}{L('M146 62 Q136 76 140 88', 6, shade(c, 0.6))}{L('M170 70 Q230 58 284 86 M162 80 Q226 70 292 108', 3.5, shade(c, 0.8))}</>};
    case 'swoop': // big golden wave combed forward over the brow, swept to the viewer's right (Trump, look sticker3)
      return {front: <>{P('M78 182 Q56 104 98 64 Q150 16 250 28 Q352 40 346 112 Q344 128 326 134 Q332 160 320 184 Q312 150 298 130 Q256 134 210 122 Q156 110 110 126 Q86 144 78 182Z', c, 7)}{L('M92 112 Q140 58 242 64 Q306 68 334 104 M124 110 Q190 82 288 108 M116 66 Q184 32 280 50', 5, shade(c, 0.74))}</>};
    case 'tousled': // messy, wavy, fringe in uneven locks (Sam Altman)
      return {front: <>{P('M82 180 Q64 122 84 86 Q80 62 108 62 Q110 34 146 44 Q164 18 196 34 Q222 12 250 36 Q286 26 294 58 Q324 62 318 94 Q338 124 318 180 Q312 148 302 126 Q292 136 280 114 Q266 134 248 110 Q236 132 216 108 Q198 132 178 108 Q162 134 142 112 Q132 138 116 120 Q94 142 82 180Z', c, 6)}{L('M112 98 Q124 66 158 64 M150 92 Q170 54 206 56 M206 88 Q222 54 256 62 M256 92 Q278 70 298 88 M98 124 Q98 104 108 92', 4.5, shade(c, 1.7))}</>};
    case 'receding': // very short hair on the sides, almost bare on top (Ilya Sutskever)
      return {front: <>{P('M124 90 Q150 56 200 54 Q250 56 276 90 Q240 72 200 80 Q160 72 124 90Z', c, 0, {opacity: 0.38})}{P('M82 194 Q74 122 104 88 Q116 74 134 70 Q116 98 114 126 Q108 142 104 158 Q100 180 92 196Z M318 194 Q326 122 296 88 Q284 74 266 70 Q284 98 286 126 Q292 142 296 158 Q300 180 308 196Z', c, 5)}{L('M168 96 Q196 86 222 92', 7, 'rgba(255,255,255,0.45)')}</>};
    case 'long': // past the shoulders, side part (Sarah Friar)
      return {
        back: P('M74 176 Q54 40 200 44 Q346 40 326 176 Q350 250 338 322 Q310 344 280 318 L276 190 L124 190 L120 318 Q90 344 62 322 Q50 250 74 176Z', c, 6),
        front: <>{P('M76 196 Q66 54 206 50 Q334 54 324 196 Q318 146 288 122 Q246 104 222 76 Q188 116 132 126 Q92 146 76 196Z', c, 6)}{L('M222 76 Q216 62 206 54 M108 122 Q132 84 184 76 M250 84 Q290 96 306 132', 4.5, shade(c, 1.5))}</>,
      };
    case 'curtains': // thick straight hair, middle part, falling on both sides (Satoru Iwata, 012)
      return {front: <>{P('M78 206 Q56 92 116 58 Q156 34 200 48 Q246 32 288 60 Q344 96 322 206 Q312 200 308 176 Q304 132 268 108 Q226 92 204 64 Q178 98 134 112 Q98 132 94 178 Q90 200 78 206Z', c, 6)}{L('M202 64 Q200 54 200 48 M112 104 Q138 74 184 68 M222 68 Q268 80 294 116 M96 140 Q104 118 122 106', 4.5, shade(c, 1.7))}</>};
    case 'crop': // short hair, fringe in small uneven locks (Kinoshita, Fouquet; 007)
      return {front: <>{P('M82 176 Q70 96 112 68 Q150 38 214 46 Q300 46 318 108 Q324 140 318 176 Q308 160 304 134 Q290 128 280 106 Q264 122 246 102 Q232 120 212 100 Q196 118 176 100 Q160 120 142 104 Q128 126 106 122 Q98 150 82 176Z', c, 6)}{L('M130 84 Q172 58 222 64 M196 82 Q244 64 288 88', 4.5, shade(c, 1.6))}</>};
    case 'pixie': // short, full on top, fringe swept to the viewer's left over the brow (Robyn Denholm, 008)
      return {
        back: P('M72 200 Q46 60 196 44 Q352 40 328 194 Q324 220 304 228 L96 228 Q78 222 72 200Z', c, 6),
        front: <>{P('M76 192 Q54 94 120 58 Q190 22 270 48 Q338 76 324 186 Q312 178 306 152 Q298 116 262 88 Q246 112 204 122 Q156 132 126 132 Q106 150 100 184 Q90 200 76 192Z', c, 6)}{L('M262 88 Q238 74 206 74 M244 98 Q190 98 130 120 M216 58 Q148 60 104 112 M278 72 Q304 96 312 136', 4.5, shade(c, 0.8))}</>,
      };
    case 'buzz':
      return {front: P('M84 150 Q90 60 200 58 Q310 60 316 150 Q290 104 200 100 Q110 104 84 150Z', c, 0, {opacity: 0.85})};
  }
};

// ---------- face ----------
export type FaceState = {eyes: EyeKind; brows: BrowKind; mouth: MouthKind; blink: number; talk: number; turn: number; look: number; lip?: LipShape; flip?: boolean};
const eyePos = (turn: number, look = 0, gap = FACE.eyeGap): [[number, number], [number, number]] => {
  const g = gap * (1 - 0.22 * Math.abs(turn));
  const cx = FACE.cx + 24 * turn + 5 * look;
  return [[cx - g, FACE.eyeY + 1], [cx + g, FACE.eyeY - 2]];
};

export const Eye: React.FC<{k: EyeKind; at: [number, number]; open: number; flip?: boolean; look?: number; size?: number}> = ({k, at: [x, y], open, flip, look = 0, size = 1}) => {
  const style = useContext(CharacterLook);
  if (isRetouch(style) && k !== 'closed' && open >= 0.18 && k !== 'happy' && k !== 'dollar') {
    // D-113 retouch: big white eye + black pupil (looks toward `look`); lids cut the white from the top
    const R = RETOUCH.eye, E = size === 1 ? R : {...R, rx: R.rx * size, ry: R.ry * size, pupil: R.pupil * size, look: R.look * size}, ry = E.ry * open;
    const frac = k === 'lid' ? 0.55 : k === 'smug' ? 0.45 : k === 'squint' ? (style === 'sticker3' ? 0.42 : 0.32) : 1;
    const pr = k === 'wide' ? E.pupil * 0.7 : k === 'worried' ? E.pupil * 0.85 : E.pupil;
    const px = x + look * E.look, py = y + (k === 'worried' ? -6 : frac < 1 ? ry * (1 - frac) * 0.9 : 3);
    const top = y + ry - 2 * ry * frac;
    const white = frac < 1
      ? `M${x - E.rx} ${top} L${x + E.rx} ${top} A${E.rx} ${ry} 0 0 1 ${x - E.rx} ${top}Z`
      : `M${x - E.rx} ${y} A${E.rx} ${ry * (k === 'wide' ? 1.15 : 1)} 0 1 1 ${x + E.rx} ${y} A${E.rx} ${ry * (k === 'wide' ? 1.15 : 1)} 0 1 1 ${x - E.rx} ${y}Z`;
    return <>
      {frac < 1 ? <path d={`M${x - E.rx} ${top} A${E.rx} ${ry} 0 0 0 ${x + E.rx} ${top}Z`} fill="#fff" stroke={INK} style={{strokeWidth: lw(7.5)}} strokeLinejoin="round" /> : <path d={white} fill="#fff" stroke={INK} style={{strokeWidth: lw(7.5)}} />}
      <ellipse cx={px} cy={Math.max(py, frac < 1 ? top + pr * 0.9 : py)} rx={pr} ry={pr * 1.1} fill={INK} />
      {frac < 1 && L(`M${x - E.rx - 3} ${top} L${x + E.rx + 3} ${top}`, 7)}
    </>;
  }
  if (k === 'closed' || open < 0.18) return L(`M${x - 15} ${y} Q${x} ${y + 6} ${x + 15} ${y}`, 6);
  const lid = (h: number) => <>{L(`M${x - 19} ${y} Q${x} ${y - 5} ${x + 19} ${y}`, 5.5)}{P(`M${x - 15} ${y - 1} A15 ${h * open} 0 0 0 ${x + 15} ${y - 1} Z`, INK)}</>;
  const dot = (r0: number) => dotAt(style === 'plain' ? r0 * 1.25 : r0);
  const dotAt = (r: number) => <ellipse cx={x} cy={y} rx={r} ry={r * 1.3 * open} fill={INK} />;
  switch (k) {
    case 'open': return dot(8);
    case 'wide': return <><ellipse cx={x} cy={y} rx={15} ry={18 * open} fill="#fff" stroke={INK} style={{strokeWidth: lw(5)}} /><ellipse cx={x} cy={y + 2} rx={6} ry={8 * open} fill={INK} /></>;
    case 'lid': return lid(10);
    case 'smug': return lid(7);
    case 'squint': return lid(5);
    case 'worried': return dot(7);
    case 'happy': return L(`M${x - 14} ${y + 4} Q${x} ${y - 14} ${x + 14} ${y + 4}`, 7);
    case 'dollar': return <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>{L(`M${x + 11} ${y - 12} Q${x - 14} ${y - 20} ${x - 11} ${y - 5} Q${x - 8} ${y + 2} ${x + 7} ${y + 3} Q${x + 15} ${y + 9} ${x + 9} ${y + 13} Q${x - 4} ${y + 21} ${x - 13} ${y + 12}`, 7.5, '#1f8a46')}{L(`M${x - 1} ${y - 24 * open} L${x - 1} ${y + 24 * open}`, 5.5, '#1f8a46')}</g>;
  }
  return null;
};

export const Brows: React.FC<{k: BrowKind; at: [[number, number], [number, number]]; weight: number; color: string; only?: 0 | 1; amp?: number}> = ({k, at, weight, color, only, amp = 1}) => {
  if (k === 'none') return null;
  // light (white) brows get an ink outline so they read on light skin
  const ol = color !== INK;
  const stroke = (d: string, w: number) => ol ? <>{L(d, w + 5)}{L(d, w, color)}</> : L(d, w, color);
  const one = ([x, y]: [number, number], tilt: number, lift: number) =>
    k === 'flat'
      ? stroke(`M${x - 22} ${y - 30 - lift + tilt} L${x + 22} ${y - 30 - lift - tilt}`, weight + 2)
      : stroke(`M${x - 17} ${y - 26 - lift + tilt} Q${x} ${y - 32 - lift} ${x + 17} ${y - 26 - lift - tilt}`, weight);
  const t: Record<Exclude<BrowKind, 'none'>, [number, number, number, number]> = {
    neutral: [0, 0, 0, 0], flat: [0, -2, 0, -2], raised: [0, 10, 0, 10], worried: [-7, 4, 7, 4], angry: [8, -6, -8, -6], skeptic: [4, -6, -3, 10],
  };
  const [tl, ll, tr, lr] = t[k].map((v) => v * amp);
  // mirrored tilt so "angry" and "worried" point the right way on both sides
  if (only === 1) return one(at[1], -tr, lr);
  // amp ≠ 1 (look sticker3): the left brow really mirrors the right one; the older looks keep their drawing
  const tl3 = amp !== 1 && (k === 'angry' || k === 'worried') ? -tl : tl;
  return <>{one(at[0], tl3, ll)}{one(at[1], -tr, lr)}</>;
};

export type LipShape = 'o' | 'w' | 'r' | 'c';
export const Mouth: React.FC<{k: MouthKind; talk: number; x: number; y: number; shape?: LipShape}> = ({k, talk, x, y, shape = 'o'}) => {
  const tongue = (w: number, yy: number) => P(`M${x - w} ${yy} Q${x} ${yy - 7} ${x + w} ${yy} Q${x} ${yy + 6} ${x - w} ${yy}Z`, '#e0606a');
  if (talk > 0.04 || k === 'talk') {
    const o = k === 'talk' ? Math.max(talk, 0.6) : talk;
    if (shape === 'c') return L(`M${x - 18} ${y} L${x + 18} ${y}`); // lips pressed (m, b, p)
    if (shape === 'r') return <ellipse cx={x} cy={y + 4} rx={9 + 3 * o} ry={6 + 12 * o} fill={INK} />; // o, u
    if (shape === 'w') { // e, i: wide, teeth showing
      const ww = 26 + 4 * o, hh = 3 + 13 * o;
      return <>{P(`M${x - ww} ${y - 4} Q${x} ${y - 7} ${x + ww} ${y - 4} Q${x + ww * 0.8} ${y - 4 + hh} ${x} ${y - 4 + hh} Q${x - ww * 0.8} ${y - 4 + hh} ${x - ww} ${y - 4}Z`, INK)}{hh > 7 ? P(`M${x - ww * 0.8} ${y - 3} Q${x} ${y - 5} ${x + ww * 0.8} ${y - 3} L${x + ww * 0.75} ${y + 1} Q${x} ${y} ${x - ww * 0.75} ${y + 1}Z`, '#fff') : null}</>;
    }
    const w = 22 - 6 * o, h = 4 + 24 * o;
    return <>{P(`M${x - w} ${y - 6} Q${x} ${y - 9} ${x + w} ${y - 6} Q${x + w * 0.9} ${y - 6 + h} ${x} ${y - 6 + h} Q${x - w * 0.9} ${y - 6 + h} ${x - w} ${y - 6}Z`, INK)}{o > 0.45 ? tongue(w * 0.5, y - 6 + h * 0.75) : null}</>;
  }
  switch (k) {
    case 'line': return L(`M${x - 22} ${y} L${x + 22} ${y}`);
    case 'smirk': return L(`M${x - 28} ${y} Q${x} ${y + 5} ${x + 26} ${y - 7}`);
    case 'smile': return L(`M${x - 26} ${y - 4} Q${x} ${y + 16} ${x + 26} ${y - 4}`);
    case 'frown': return L(`M${x - 22} ${y + 6} Q${x} ${y - 8} ${x + 22} ${y + 6}`);
    case 'wavy': return L(`M${x - 24} ${y + 2} q8 -7 16 0 t16 0 t16 0`);
    case 'o': return <ellipse cx={x} cy={y + 4} rx={11} ry={14} fill={INK} />;
    case 'grin':
      return <>{P(`M${x - 34} ${y - 8} Q${x} ${y - 4} ${x + 34} ${y - 8} Q${x + 26} ${y + 28} ${x} ${y + 28} Q${x - 26} ${y + 28} ${x - 34} ${y - 8} Z`, INK)}{P(`M${x - 28} ${y - 5} Q${x} ${y - 1} ${x + 28} ${y - 5} L${x + 25} ${y + 2} Q${x} ${y + 5} ${x - 25} ${y + 2}Z`, '#fff')}{tongue(14, y + 20)}</>;
    case 'shout':
      return <>{P(`M${x - 26} ${y - 10} Q${x} ${y - 16} ${x + 26} ${y - 10} Q${x + 22} ${y + 34} ${x} ${y + 34} Q${x - 22} ${y + 34} ${x - 26} ${y - 10}Z`, INK)}{tongue(13, y + 26)}</>;
  }
  return null;
};

export const Face: React.FC<{def: CharacterDef; s: FaceState}> = ({def, s}) => {
  const style = useContext(CharacterLook);
  if (style === 'sticker3') return <CariFace def={def} s={s} />;
  const at = eyePos(s.turn, s.look, style === 'sticker2' && !def.glasses ? RETOUCH.eye.gap : FACE.eyeGap);
  const mx = FACE.cx + 2 + 27 * s.turn;
  return (
    <>
      {def.beard === 'full' && P(`M96 206 Q120 300 200 300 Q280 300 304 206 Q284 246 238 250 Q200 236 162 250 Q116 246 96 206Z`, def.hair.color === '#a3a8ae' ? '#f1f1f1' : def.hair.color, 6, {transform: `translate(${20 * s.turn} 0)`})}
      {def.beard === 'stubble' && P(`M110 220 Q130 290 200 292 Q270 290 290 220 Q270 262 200 266 Q130 262 110 220Z`, shade(def.skin, 0.82), 0, {transform: `translate(${20 * s.turn} 0)`})}
      {def.beard === 'moustache' && P(`M${mx - 30} ${FACE.mouthY - 8} Q${mx} ${FACE.mouthY - 26} ${mx + 30} ${FACE.mouthY - 8} Q${mx} ${FACE.mouthY - 14} ${mx - 30} ${FACE.mouthY - 8}Z`, def.hair.color, 4)}
      {(def.head === 'long' || def.real_person) && L(`M${mx + 2} ${FACE.mouthY - 32} Q${mx - 4} ${FACE.mouthY - 14} ${mx + 8} ${FACE.mouthY - 14}`, 4, shade(def.skin, 0.78))}
      {def.head === 'long' && L(`M${194 + 20 * s.turn} 296 Q${200 + 20 * s.turn} 288 ${206 + 20 * s.turn} 296`, 4)}
      <Eye k={s.eyes} at={at[0]} open={s.blink} flip={s.flip} look={Math.max(-1, Math.min(1, s.look + 0.6 * s.turn))} />
      <Eye k={s.eyes} at={at[1]} open={s.blink} flip={s.flip} look={Math.max(-1, Math.min(1, s.look + 0.6 * s.turn))} />
      <Brows k={def.brows?.weight && s.brows === 'neutral' ? 'flat' : s.brows} at={at} weight={(def.brows?.weight ?? 5) * (def.browScale ?? 1)} color={def.brows?.color ?? INK} />
      {def.glasses === 'round' && <>{at.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={31} fill="rgba(255,255,255,0.2)" stroke={INK} style={{strokeWidth: lw(6)}} />)}{L(`M${at[0][0] + 31} ${at[0][1]} L${at[1][0] - 31} ${at[1][1]}`, 6)}</>}
      {def.glasses === 'square' && <>{at.map(([x, y], i) => <rect key={i} x={x - 30} y={y - 22} width={60} height={42} rx={8} fill="rgba(255,255,255,0.2)" stroke={INK} style={{strokeWidth: lw(6)}} />)}{L(`M${at[0][0] + 30} ${at[0][1]} L${at[1][0] - 30} ${at[1][1]}`, 6)}</>}
      {def.glasses === 'thick' && <>{at.map(([x, y], i) => <rect key={i} x={x - 34} y={y - 25} width={68} height={48} rx={13} fill="rgba(255,255,255,0.18)" stroke={INK} style={{strokeWidth: lw(11)}} />)}{L(`M${at[0][0] + 34} ${at[0][1] - 6} L${at[1][0] - 34} ${at[1][1] - 6}`, 9)}{L(`M${at[0][0] - 34} ${at[0][1] - 8} L${at[0][0] - 56} ${at[0][1] - 12} M${at[1][0] + 34} ${at[1][1] - 8} L${at[1][0] + 56} ${at[1][1] - 12}`, 7)}</>}
      <Mouth k={s.mouth} talk={s.talk} shape={s.lip} x={mx} y={FACE.mouthY + (def.beard === 'full' ? 22 : 0)} />
    </>
  );
};

// Glasses sized to hold the big sticker2/3 eyes (look sticker3); used by the front and profile faces
export const Glasses3: React.FC<{kind: 'round' | 'square' | 'thick'; at: [number, number][]; k: number}> = ({kind, at, k}) => {
  const hw = (kind === 'thick' ? 41 : 38) * k, hh = (kind === 'thick' ? 39 : kind === 'square' ? 37 : 39) * k, w = kind === 'thick' ? 12 : 7;
  return <>
    {at.map(([x, y], i) => <rect key={i} x={x - hw} y={y - hh} width={2 * hw} height={2 * hh} rx={kind === 'round' ? hw : kind === 'thick' ? 19 : 15} fill="rgba(255,255,255,0.16)" stroke={INK} style={{strokeWidth: lw(w)}} />)}
    {at.length > 1 && L(`M${at[0][0] + hw} ${at[0][1] - 5} L${at[1][0] - hw} ${at[1][1] - 5}`, w)}
  </>;
};

// look sticker3: the same expressions, pushed, with the person's own traits (caricature.tsx)
const CariFace: React.FC<{def: CharacterDef; s: FaceState}> = ({def, s}) => {
  const c = cariOf(def);
  const t = Math.abs(s.turn);
  // glasses keep their width when the head turns, so the two frames never overlap
  const at = eyePos(s.turn, s.look, def.glasses ? (FACE3.gapGlasses * Math.max(1, c.glasses * 0.96) * (1 - 0.06 * t)) / (1 - 0.22 * t) : FACE3.gap);
  const mx = FACE.cx + 2 + 27 * s.turn, my = FACE.mouthY + FACE3.mouthDy;
  const look = Math.max(-1, Math.min(1, s.look + 0.6 * s.turn));
  const beard = def.hair.color === '#a3a8ae' ? '#f1f1f1' : def.hair.color;
  const shift = {transform: `translate(${20 * s.turn} 0)`};
  const yMouth = my + (def.beard === 'full' ? 14 : 0);
  return (
    <>
      <FaceUnder c={c} skin={def.skin} mx={mx} my={my} at={at} happy={s.mouth === 'smile' || s.mouth === 'grin'} />
      {def.beard === 'full' && P('M80 196 Q74 262 104 300 Q120 318 134 312 Q150 340 172 328 Q200 352 228 328 Q252 340 266 312 Q284 318 298 298 Q326 260 320 196 Q300 236 246 234 Q200 220 154 234 Q100 236 80 196Z', beard, 7, shift)}
      {def.beard === 'stubble' && P('M104 220 Q124 300 200 302 Q276 300 296 220 Q270 270 200 272 Q130 270 104 220Z', shade(def.skin, 0.82), 0, shift)}
      {at.map((p, i) => <Eye key={i} k={s.eyes} at={p} open={s.blink} flip={s.flip} look={look} size={c.eye} />)}
      {c.lashes && s.blink > 0.4 && <Lashes at={at} k={c.eye} />}
      {def.glasses && <Glasses3 kind={def.glasses} at={at} k={c.glasses} />}
      <g transform={`translate(0 ${def.glasses ? FACE3.browDy - 7 : FACE3.browDy})`}>
        <Brows k={def.brows?.weight && s.brows === 'neutral' ? 'flat' : s.brows} at={at} weight={(def.brows?.weight ?? 5) * c.brow} color={def.brows?.color ?? INK} amp={FACE3.amp} />
      </g>
      <Nose c={c} skin={def.skin} x={mx} y={my - 24} turn={s.turn} />
      {def.beard === 'moustache' && P(`M${mx - 34} ${my - 4} Q${mx} ${my - 26} ${mx + 34} ${my - 4} Q${mx} ${my - 11} ${mx - 34} ${my - 4}Z`, def.hair.color, 4)}
      <g transform={`translate(${mx} ${yMouth}) scale(${c.mouth}) translate(${-mx} ${-yMouth})`}><Mouth k={s.mouth} talk={s.talk} shape={s.lip} x={mx} y={yMouth} /></g>
    </>
  );
};

// ---------- body / outfit ----------
const BODY = 'M146 270 Q200 258 256 270 Q268 352 262 444 Q200 454 140 444 Q134 352 146 270 Z';
// belly 0…1 (build.belly): rounder, wider lower body; in profile the belly pushes forward (+x) only
const bodyPath = (b: number, profile: boolean) => {
  if (!b) return BODY;
  const r = 52 * b, l = profile ? 0 : 52 * b;
  return `M146 270 Q200 258 256 270 Q${268 + r * 1.5} ${370} ${262 + r * 0.35} 444 Q200 ${454 + 8 * b} ${140 - l * 0.35} 444 Q${134 - l * 1.5} ${370} 146 270 Z`;
};
const lapels = (c: string) => <>{P('M160 268 L198 352 L176 300 Z M240 268 L202 352 L224 300 Z', shade(c, 0.72), 4.5)}{L('M200 352 L200 446', 4)}</>;
const DRESS = 'M146 270 Q200 258 256 270 Q284 352 290 448 Q200 460 110 448 Q118 352 146 270 Z';
const GOWN = 'M150 270 Q200 258 252 270 Q268 340 262 400 Q300 470 312 548 Q200 566 88 548 Q100 470 138 400 Q132 340 150 270 Z';
export const Outfit: React.FC<{o: CharacterDef['outfit']; accent?: string; view?: 'front' | 'profile' | 'back'; belly?: number}> = ({o, accent = '#d62828', view = 'front', belly = 0}) => {
  const c = o.color;
  const shape = o.kind === 'dress' ? DRESS : o.kind === 'gown' ? GOWN : bodyPath(belly, view === 'profile');
  if (view !== 'front') {
    // profile (narrowed by the caller) and back: the silhouette, a collar, no front details
    return <>{P(shape, c, LW)}{view === 'profile'
      ? (o.kind === 'suit' || o.kind === 'tux' ? <>{P('M236 266 L262 300 L246 330 Q232 300 236 266Z', o.kind === 'tux' ? '#fff' : (o.shirt ?? '#fff'), 4)}{P('M228 268 L252 318 L236 300Z', shade(c, 0.72), 4)}</> : L('M222 268 Q240 284 254 272', 4.5))
      : L('M160 274 Q200 290 240 274', 4.5)}</>;
  }
  return (
    <>
      {P(shape, c, LW)}
      {o.kind === 'tux' && <>
        {P('M168 266 L200 352 L232 266 Q200 260 168 266Z', '#ffffff', 4.5)}
        {P('M178 284 L200 294 L222 284 L222 306 L200 296 L178 306Z', o.tie ?? INK, 3.5)}
        <circle cx={200} cy={320} r={3.5} fill={INK} /><circle cx={200} cy={338} r={3.5} fill={INK} />
        {lapels(c)}
      </>}
      {o.kind === 'gown' && <>{L('M164 272 Q200 300 236 272', 4.5)}{L('M150 400 Q200 412 252 400', 4, shade(c, 0.7))}</>}
      {o.kind === 'suit' && <>
        {P('M168 266 L200 340 L232 266 Q200 260 168 266Z', o.shirt ?? '#ffffff', 4.5)}
        {o.tie && P('M193 282 L207 282 L213 360 L200 376 L187 360Z', o.tie, 4)}
        {lapels(c)}
      </>}
      {o.kind === 'hoodie' && <>
        {P('M160 270 Q200 300 240 270', shade(c, 0.75), 4.5)}
        {L('M188 290 L186 324 M212 290 L214 324', 4, '#fff')}
        {P('M160 390 L240 390 L236 426 L164 426Z', shade(c, 0.82), 4)}
      </>}
      {o.kind === 'tee' && L('M170 266 Q200 290 230 266', 4.5)}
      {o.kind === 'trench' && <>
        {P('M156 268 L200 316 L244 268', shade(c, 0.8), 4.5)}
        {P('M140 380 L262 380 L262 398 L140 398Z', shade(c, 0.7), 4)}
        <rect x={192} y={378} width={18} height={22} fill="none" stroke={INK} style={{strokeWidth: lw(4)}} />
        <circle cx={182} cy={340} r={4} fill={INK} /><circle cx={218} cy={340} r={4} fill={INK} />
      </>}
      {o.kind === 'dress' && L('M168 268 Q200 296 232 268', 4.5)}
      {o.detail === 'chip' && <><rect x={182} y={330} width={36} height={36} rx={3} fill="#b8f2c9" stroke={INK} style={{strokeWidth: lw(4)}} />{L('M190 330 v-8 M200 330 v-8 M210 330 v-8 M190 366 v8 M200 366 v8 M210 366 v8', 3)}</>}
      {o.detail === 'badge' && <g transform="rotate(-8 200 300)"><rect x={186} y={292} width={40} height={22} rx={3} fill="#fff" stroke={INK} style={{strokeWidth: lw(3.5)}} /><rect x={192} y={300} width={28} height={6} fill={accent} /></g>}
      {o.detail === 'pocket' && P('M218 300 L246 300 L244 322 L220 322Z', shade(c, 0.8), 3.5)}
    </>
  );
};
export const CrossedArms: React.FC<{color: string}> = ({color}) => (
  <>
    {P('M138 352 Q200 330 262 352 L262 384 Q200 366 138 384 Z', shade(color, 1.15), 6)}
    {L('M150 380 Q200 360 250 380', 4)}
    {hand(140, 366, 180, 'fist', false)}
    {hand(262, 366, 0, 'fist', false)}
  </>
);

// ---------- arms and hands ----------
export function hand(x: number, y: number, deg: number, kind: HandKind, mirror: boolean, k = 1) {
  if (kind === 'none') return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg}) scale(${k} ${mirror ? -k : k})`}>
      <ellipse cx={0} cy={0} rx={13} ry={11} fill={INK} />
      {kind === 'point' && <rect x={6} y={-4.5} width={20} height={9} rx={4.5} fill={INK} />}
      {kind === 'open' && <><ellipse cx={4} cy={-12} rx={5} ry={9} transform="rotate(25 4 -12)" fill={INK} /><ellipse cx={14} cy={2} rx={9} ry={9} fill={INK} /></>}
      {kind === 'fist' && <ellipse cx={2} cy={-10} rx={4.5} ry={7} transform="rotate(30 2 -10)" fill={INK} />}
      {kind === 'thumb' && <rect x={-4} y={-26} width={9} height={18} rx={4.5} fill={INK} transform={`rotate(${-deg} 0 0)`} />}
    </g>
  );
}
// forward kinematics; returns the path, the hand point and the forearm direction (screen degrees)
export const armGeom = (side: 'L' | 'R', p: ArmPose, lift = 0, shoulder?: [number, number], sign?: number, reach = 1) => {
  const [sx, sy0] = shoulder ?? SHOULDER[side];
  const sy = sy0 + lift;
  const sgn = sign ?? (side === 'L' ? -1 : 1);
  const dir = (a: number): [number, number] => [sgn * Math.sin(rad(a)), Math.cos(rad(a))];
  const [ux, uy] = dir(p.a);
  const ex = sx + ARM.upper * reach * ux, ey = sy + ARM.upper * reach * uy;
  const [fx, fy] = dir(p.a + p.b);
  const hx = ex + ARM.fore * reach * fx, hy = ey + ARM.fore * reach * fy;
  // quadratic through the elbow: control = 2E − (S+H)/2
  const cx = 2 * ex - (sx + hx) / 2, cy = 2 * ey - (sy + hy) / 2;
  return {d: `M${sx} ${sy} Q${cx} ${cy} ${hx} ${hy}`, hand: [hx, hy] as [number, number], deg: (Math.atan2(fy, fx) * 180) / Math.PI};
};
export const Arm: React.FC<{side: 'L' | 'R'; p: ArmPose; lift?: number; shoulder?: [number, number]; sign?: number}> = ({side, p, lift = 0, shoulder, sign}) => {
  const style = useContext(CharacterLook);
  const g = armGeom(side, p, lift, shoulder, sign, style === 'sticker3' ? armReach(p.a) : 1);
  return <>{L(g.d, LIMB)}{hand(g.hand[0], g.hand[1], g.deg, p.hand ?? 'fist', side === 'L', isRetouch(style) || style === 'plain' ? RETOUCH.hand : 1)}</>;
};

// ---------- legs: two segments (thigh, shin) solved by IK, knee forward (+x), small feet ----------
export const REST_FEET = {L: [170, 552] as [number, number], R: [230, 552] as [number, number]};
export type FeetState = {L: [number, number]; R: [number, number]}; // [dx from rest, lift above ground]
const solveKnee = (hx: number, hy: number, fx: number, fy: number): [number, number] => {
  const dx = fx - hx, dy = fy - hy, d = Math.hypot(dx, dy), seg = LEG / 2 + 1.5;
  const mx = (hx + fx) / 2, my = (hy + fy) / 2;
  if (d >= 2 * seg - 0.01) return [mx, my];
  const h = Math.sqrt(seg * seg - (d / 2) * (d / 2));
  return [mx + (h * dy) / d, my - (h * dx) / d]; // perpendicular on the +x side: knee points forward
};
export const Legs: React.FC<{lift?: number; feet?: FeetState; angles?: [number, number]; showFeet?: boolean; narrow?: number}> = ({lift = 0, feet, angles, showFeet = true, narrow = 0}) => {
  // narrow 0…1: hips and feet close in while walking (near-profile legs that pass cleanly, no X)
  const nx = (x: number) => 200 + (x - 200) * (1 - 0.75 * narrow);
  const leg = (side: 'L' | 'R') => {
    const hx = nx(HIP[side][0]), hy0 = HIP[side][1];
    const hy = hy0 + lift;
    let fx: number, fy: number, up = 0;
    if (feet) {
      fx = nx(REST_FEET[side][0]) + feet[side][0];
      up = feet[side][1];
      fy = REST_FEET[side][1] - up;
    } else {
      const a = angles ? angles[side === 'L' ? 0 : 1] : side === 'L' ? 4 : 5;
      const s = side === 'L' ? -1 : 1;
      fx = hx + s * LEG * Math.sin(rad(a));
      fy = hy0 + LEG * Math.cos(rad(a));
    }
    const [kx, ky] = solveKnee(hx, hy, fx, fy);
    const cx = 2 * kx - (hx + fx) / 2, cy = 2 * ky - (hy + fy) / 2;
    return (
      <g key={side}>
        {L(`M${hx} ${hy} Q${cx} ${cy} ${fx} ${fy}`, LIMB)}
        {showFeet && <ellipse cx={fx + 7} cy={fy - 2} rx={13} ry={6.5} fill={INK} transform={`rotate(${-Math.min(18, up * 0.9)} ${fx} ${fy})`} />}
      </g>
    );
  };
  return <>{leg('L')}{leg('R')}</>;
};

// ---------- props: drawn with the grip point at the origin ----------
export const PROPS: Record<PropName, React.ReactNode> = {
  cocktail: <g transform="translate(-20 -8)"><path d="M0 0 L42 0 L24 34 L18 34 Z" fill="#ff8c42" stroke={INK} style={{strokeWidth: lw(4)}} strokeLinejoin="round" /><path d="M4 0 L38 0 L33 9 L9 9Z" fill="#ffd166" /><path d="M21 34 L21 50 M10 52 L32 52" stroke={INK} style={{strokeWidth: lw(4)}} strokeLinecap="round" /><circle cx={40} cy={-2} r={9} fill="#ffd166" stroke={INK} style={{strokeWidth: lw(3)}} /><path d="M30 0 L44 -24" stroke="#d62828" style={{strokeWidth: lw(4)}} /></g>,
  laptop: <g transform="translate(-44 -20) rotate(-12 43 28)"><rect x={0} y={0} width={86} height={56} rx={6} fill="#c9d1d9" stroke={INK} style={{strokeWidth: lw(5)}} /><circle cx={43} cy={28} r={7} fill="#fff" /></g>,
  cheque: <g transform="translate(-10 -46) rotate(-14 46 22)"><rect x={0} y={0} width={92} height={44} fill="#e8f5e0" stroke={INK} style={{strokeWidth: lw(4.5)}} /><path d="M10 14 H50 M10 28 H72" stroke="#6a8f5c" style={{strokeWidth: lw(3.5)}} /><circle cx={74} cy={14} r={6} fill="#2d6a4f" /></g>,
  mug: <g transform="translate(-18 -28)"><path d="M0 0 L44 0 L40 48 L4 48 Z" fill="#fff" stroke={INK} style={{strokeWidth: lw(5)}} strokeLinejoin="round" /><path d="M44 10 q16 2 12 16 q-4 10 -14 8" stroke={INK} style={{strokeWidth: lw(5)}} fill="none" /><path d="M14 -12 q-6 -10 0 -18 M28 -12 q-6 -10 0 -18" stroke="#999" style={{strokeWidth: lw(3)}} fill="none" /></g>,
  notepad: <g transform="translate(-28 -60) rotate(-6 28 37)"><rect x={0} y={0} width={56} height={74} rx={3} fill="#fffdf2" stroke={INK} style={{strokeWidth: lw(5)}} /><path d="M10 20 H46 M10 34 H46 M10 48 H34" stroke="#9aa" style={{strokeWidth: lw(3)}} /></g>,
  pen: <path d="M-14 14 L28 -30" stroke="#1d3557" style={{strokeWidth: lw(8)}} strokeLinecap="round" />,
  phone: <g transform="translate(-14 -50)"><rect x={0} y={0} width={30} height={54} rx={6} fill="#2b2d42" stroke={INK} style={{strokeWidth: lw(4)}} /><rect x={5} y={7} width={20} height={36} rx={2} fill="#8ecae6" /></g>,
  mic: <g transform="translate(-6 -64)"><rect x={2} y={22} width={10} height={50} rx={4} fill="#333" stroke={INK} style={{strokeWidth: lw(3)}} /><circle cx={7} cy={14} r={16} fill="#888" stroke={INK} style={{strokeWidth: lw(4)}} /></g>,
  briefcase: <g transform="translate(-40 6)"><rect x={0} y={10} width={80} height={56} rx={6} fill="#7b4b2a" stroke={INK} style={{strokeWidth: lw(5)}} /><path d="M28 10 V0 H52 V10" fill="none" stroke={INK} style={{strokeWidth: lw(5)}} /></g>,
  paper: <g transform="translate(-30 -70) rotate(4 30 40)"><rect x={0} y={0} width={60} height={80} fill="#fff" stroke={INK} style={{strokeWidth: lw(4.5)}} /><path d="M10 16 H50 M10 28 H50 M10 40 H50 M10 52 H38" stroke="#bbb" style={{strokeWidth: lw(3)}} /></g>,
  note: <g transform="translate(-8 -20) rotate(-20 30 9)"><rect x={0} y={0} width={60} height={22} fill="#b7e4b7" stroke={INK} style={{strokeWidth: lw(3.5)}} /><circle cx={30} cy={11} r={6} fill="none" stroke="#2d6a4f" style={{strokeWidth: lw(2.5)}} /></g>,
  soda: <g transform="translate(-15 -44)"><rect x={0} y={4} width={30} height={52} rx={5} fill="#a4161a" stroke={INK} style={{strokeWidth: lw(4.5)}} /><ellipse cx={15} cy={5} rx={15} ry={5} fill="#c9ced4" stroke={INK} style={{strokeWidth: lw(3.5)}} /><path d="M7 14 V48" stroke="#e5383b" style={{strokeWidth: lw(5)}} strokeLinecap="round" /><path d="M3 22 Q15 28 27 22" fill="none" stroke="#f5f3f4" style={{strokeWidth: lw(3)}} /></g>,
  banknotes: <g transform="translate(-36 -30) rotate(-10 36 18)"><rect x={0} y={0} width={72} height={36} fill="#9bd29b" stroke={INK} style={{strokeWidth: lw(4)}} /><rect x={6} y={-8} width={72} height={36} fill="#b7e4b7" stroke={INK} style={{strokeWidth: lw(4)}} /><circle cx={42} cy={10} r={8} fill="none" stroke="#2d6a4f" style={{strokeWidth: lw(3)}} /></g>,
};
