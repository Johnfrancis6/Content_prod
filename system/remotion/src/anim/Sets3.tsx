import React from 'react';
import {useStyle} from '../lib/style';
import {mix} from '../lib/look';
import {ellipsePath, handLine, handRect, rand} from '../lib/geom';
import {Ink} from '../components/Ink';
import {Wall, Window, Lamp, Shelf, Door, FLOOR} from './Sets2';
import {clamp, ease} from './rig';

// Sets, props and inserts added for story reel v2 (session 06e), same line and depths as Sets2 (D-30, D-41, D-50,
// D-53 slight deformation). Coded stand-ins for stage 08 backgrounds. Light is steady (D-62): a glow never pulses;
// only things that really move (rain, a mop, a coin) move.

const BIG = {x: -500, y: -300, w: 2920, h: 1680};

// a cardboard box of the first chip (no text, no logo: S01 shows the unsold stock)
const Box: React.FC<{x: number; y: number; w?: number; h?: number; seed: number}> = ({x, y, w = 150, h = 110, seed}) => {
  const s = useStyle();
  return (
    <g>
      <Ink d={handRect(x, y - h, w, h, s.wobble, seed)} fill={mix('#b08a5a', s.wall, 0.25)} w={s.detailW} />
      <path d={handLine(x + 6, y - h + 18, x + w - 6, y - h + 18, 1, seed + 1)} stroke={mix('#7a5a34', s.ink, 0.3)} strokeWidth={4} />
      <path d={handLine(x + w / 2, y - h, x + w / 2, y - h + 18, 1, seed + 2)} stroke={mix('#7a5a34', s.ink, 0.3)} strokeWidth={4} />
    </g>
  );
};

// a tree in the line (road set): trunk + three blobs
const Tree: React.FC<{x: number; y: number; k: number; c: string}> = ({x, y, k, c}) => {
  const s = useStyle();
  return (
    <g>
      <path d={handLine(x, y, x, y - 120 * k, 1, x)} stroke={s.ink} strokeWidth={10 * k} />
      {[0, 1, 2].map((i) => <Ink key={i} d={ellipsePath(x + (i - 1) * 40 * k, y - (150 + (i % 2) * 50) * k, 70 * k, 80 * k, 2, x + i)} fill={c} w={s.detailW * 0.7} />)}
    </g>
  );
};

export const SET3 = ['shelf', 'road', 'school', 'dinersign', 'diner', 'keynote'];
export const NO_FLOOR3 = ['road', 'dinersign'];

export const SetBack3: React.FC<{kind: string; f: number; lamp: number; day: boolean}> = ({kind, f, lamp, day}) => {
  const s = useStyle();
  const W = s.wobble;
  switch (kind) {
    case 'shelf':
      // the stockroom: tall metal shelves full of the same unsold box
      return (
        <g>
          <Wall />
          {[180, 760, 1340].map((x0, k) => (
            <g key={x0}>
              {[330, 560, 790].map((y, j) => (
                <g key={y}>
                  {[0, 1, 2].map((i) => <Box key={i} x={x0 + 20 + i * 140} y={y} w={128} h={96 + ((i + j + k) % 2) * 14} seed={k * 30 + j * 7 + i} />)}
                  <Ink d={handRect(x0, y, 460, 16, W, 900 + k * 9 + j)} fill="#6d737a" w={s.detailW} />
                </g>
              ))}
              <path d={handLine(x0 + 6, 160, x0 + 6, FLOOR, W, 910 + k)} stroke={s.ink} strokeWidth={10} />
              <path d={handLine(x0 + 454, 160, x0 + 454, FLOOR, W, 920 + k)} stroke={s.ink} strokeWidth={10} />
            </g>
          ))}
          <Lamp x={960} lamp={lamp} low={150} reach={420} />
        </g>
      );
    case 'road': {
      // early morning: a road climbing into wooded mountains (no people, no vehicle)
      const sky = day ? '#cfe0e4' : '#8fa3ad';
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={sky} />
          <circle cx={1450} cy={300} r={70} fill="#fff3d6" opacity={0.75} />
          <Ink d={`M -500 640 Q 200 330 700 520 Q 1100 300 1500 470 Q 1900 320 2420 560 L 2420 1400 L -500 1400 Z`} fill={mix('#6d8a8a', sky, 0.45)} w={s.detailW * 0.7} />
          <Ink d={`M -500 760 Q 300 520 900 690 Q 1400 560 2420 720 L 2420 1400 L -500 1400 Z`} fill={mix('#4f7a5a', sky, 0.2)} w={s.detailW * 0.8} />
          {Array.from({length: 14}).map((_, i) => <Tree key={i} x={-120 + i * 170 + rand(i) * 60} y={760 + rand(i + 9) * 60} k={0.55 + rand(i + 3) * 0.2} c={mix('#2f5a3a', sky, 0.15)} />)}
          <Ink d={`M 700 1180 Q 980 900 1010 700 Q 1030 640 1060 620 L 1080 620 Q 1070 660 1080 700 Q 1160 900 1500 1180 Z`} fill="#7d7a72" w={s.detailW} />
          <path d={`M 1070 640 Q 1060 820 1090 1180`} stroke="#e9e3d6" strokeWidth={6} strokeDasharray="30 30" fill="none" />
        </g>
      );
    }
    case 'school':
      // a boarding-school corridor, grey morning: lockers, two doors, windows of flat light
      return (
        <g>
          <Wall />
          <Window x={120} y={180} w={260} h={300} light="#e6ecef" lightK={0.12} to={700} />
          <Window x={1560} y={180} w={260} h={300} light="#e6ecef" lightK={0.12} to={1300} />
          <Door x={470} w={200} />
          <Door x={1270} w={200} />
          {Array.from({length: 7}).map((_, i) => <Ink key={i} d={handRect(700 + i * 78, 360, 74, 470, W, 930 + i)} fill={mix('#6f8a95', s.wall, 0.3)} w={s.detailW * 0.8} />)}
          {Array.from({length: 7}).map((_, i) => <path key={i} d={handLine(716 + i * 78, 400, 758 + i * 78, 400, 1, 940 + i)} stroke={s.ink} strokeWidth={4} />)}
          <Ink d={handRect(1500, 760, 60, 100, W, 950)} fill="#8a8f94" w={s.detailW * 0.8} />
        </g>
      );
    case 'dinersign': {
      // night, light rain, a roadside diner sign that glows steadily (D-62: no flicker)
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill="#1c2630" />
          <rect x={BIG.x} y={760} width={BIG.w} height={900} fill="#232a2f" />
          <ellipse cx={960} cy={980} rx={520} ry={60} fill="#ffcf7a" opacity={0.16} />
          <path d={handLine(960, 1000, 960, 560, W, 960)} stroke={s.ink} strokeWidth={18} />
          <ellipse cx={960} cy={390} rx={430} ry={230} fill="#ffcf7a" opacity={0.12} />
          <Ink d={handRect(640, 250, 640, 280, W, 961)} fill="#f1d9a2" w={s.lineW} />
          <Ink d={handRect(670, 280, 580, 220, W, 962)} fill="#c4493a" w={s.detailW} />
          <text x={960} y={420} textAnchor="middle" fontFamily="Caveat Brush" fontSize={120} fill="#fff1cf">DINER</text>
          <text x={960} y={480} textAnchor="middle" fontFamily="Caveat Brush" fontSize={44} fill="#fff1cf">open all night</text>
        </g>
      );
    }
    case 'diner':
      // the booth: tiled wall, a window on the night, one warm lamp over the table
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix('#7a3b30', s.wall, 0.55)} />
          <rect x={BIG.x} y={560} width={BIG.w} height={400} fill={mix('#e9e0cc', s.wall, 0.4)} />
          {Array.from({length: 30}).map((_, i) => <path key={i} d={handLine(-100 + i * 80, 560, -100 + i * 80, FLOOR, 1, 970 + i)} stroke={s.wallShade} strokeWidth={3} opacity={0.5} />)}
          <Ink d={handRect(520, 140, 880, 330, W, 980)} fill="#1c2630" w={s.lineW} />
          <path d={handLine(960, 140, 960, 470, W, 981)} stroke={s.ink} strokeWidth={s.detailW} />
          <circle cx={700} cy={260} r={8} fill="#ffcf7a" opacity={0.6} />
          <circle cx={1210} cy={330} r={6} fill="#c4493a" opacity={0.6} />
          <Lamp x={960} lamp={lamp} low={250} reach={330} />
        </g>
      );
    case 'keynote':
      // today: a large stage, a wall-sized screen of green-lit chips, the crowd in the dark
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill="#0d1114" />
          <Ink d={handRect(260, 90, 1400, 560, W, 990)} fill="#11281d" w={s.detailW} />
          {Array.from({length: 48}).map((_, i) => {
            const c = i % 12;
            const r = Math.floor(i / 12);
            return <Ink key={i} d={handRect(320 + c * 108, 140 + r * 120, 84, 84, 1.5, 991 + i)} fill={mix('#76b900', '#11281d', 0.35 + 0.25 * rand(i))} w={2} />;
          })}
          <rect x={BIG.x} y={700} width={BIG.w} height={60} fill="#1b1f23" />
          <path d={handLine(BIG.x, 700, BIG.x + BIG.w, 700, W, 1040)} stroke="#3a4047" strokeWidth={4} />
          <path d={`M 760 -100 L 1160 -100 L 1300 760 L 620 760 Z`} fill="#fff8e6" opacity={0.1} />
        </g>
      );
  }
  return <Wall />;
};

export const SetFront3: React.FC<{kind: string; f: number}> = ({kind, f}) => {
  const s = useStyle();
  switch (kind) {
    case 'dinersign':
    case 'road': {
      if (kind === 'road') return null;
      // rain: thin streaks falling (motion, not light), seeded so it never strobes
      return (
        <g opacity={0.45}>
          {Array.from({length: 70}).map((_, i) => {
            const x = rand(i) * 2100 - 90;
            const sp = 22 + rand(i + 5) * 10;
            const y = ((rand(i + 11) * 1300 + f * sp) % 1300) - 120;
            return <path key={i} d={`M ${x} ${y} l -8 46`} stroke="#c9d6df" strokeWidth={2.5} strokeLinecap="round" />;
          })}
        </g>
      );
    }
    case 'keynote':
      // the audience: rows of heads in silhouette (no faces)
      return (
        <g>
          {Array.from({length: 26}).map((_, i) => (
            <g key={i}>
              <ellipse cx={-40 + i * 80 + (i % 2) * 20} cy={1010 + (i % 3) * 14} rx={46} ry={56} fill="#05080a" />
              <rect x={-90 + i * 80 + (i % 2) * 20} y={1050 + (i % 3) * 14} width={100} height={120} rx={30} fill="#05080a" />
            </g>
          ))}
        </g>
      );
    case 'diner':
      return <Ink d={handRect(-60, 900, 420, 260, s.wobble, 1050)} fill={mix('#7a3b30', '#000000', 0.35)} />;
  }
  return null;
};

// furniture of the new sets (mid plane): booth benches, the boxes of the shelf scene on the floor
export const Furniture3: React.FC<{kind: string; front?: boolean}> = ({kind, front}) => {
  const s = useStyle();
  const W = s.wobble;
  if (kind === 'diner') {
    if (!front)
      return (
        <g>
          {[560, 1360].map((x, i) => <Ink key={x} d={handRect(x - 110, 470, 220, 300, W, 1060 + i)} fill="#8a2f2a" w={s.detailW} />)}
        </g>
      );
    return (
      <g>
        <Ink d={handRect(700, 728, 520, 28, W, 1065)} fill={mix('#d9cdb4', s.prop, 0.3)} />
        <path d={handLine(960, 756, 960, FLOOR, W, 1066)} stroke={s.ink} strokeWidth={14} />
        {[0, 1].map((i) => <Ink key={i} d={ellipsePath(800 + i * 300, 722, 30, 10, 1, 1067 + i)} fill="#f3ede4" w={3} />)}
      </g>
    );
  }
  return null;
};

// props of the new scenes; drawn at (x, y) = where they rest or the hand that holds them
export const Prop3: React.FC<{kind: string; x: number; y: number; rot?: number}> = ({kind, x, y, rot = 0}) => {
  const s = useStyle();
  switch (kind) {
    case 'mop':
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot})`}>
          <path d="M 0 -40 L 18 210" stroke="#8a6a44" strokeWidth={8} strokeLinecap="round" />
          <Ink d={`M -10 205 Q 18 190 46 205 L 52 235 Q 20 250 -14 236 Z`} fill="#d9d2c0" w={4} />
        </g>
      );
    case 'bucket':
      return <Ink d={handRect(x - 34, y - 60, 68, 60, s.wobble, 1080)} fill="#6f7f8a" w={s.detailW} />;
    case 'napkin':
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot})`}>
          <Ink d={handRect(-50, -8, 100, 16, 1.5, 1081)} fill="#f6f0e2" w={3} />
        </g>
      );
    case 'box':
      return <Box x={x - 64} y={y} w={128} h={96} seed={1090} />;
  }
  return null;
};

// ---------- inserts ----------
// the customer-share bar: one buyer's share of a year's revenue fills in amber (F011)
export const ShareBar: React.FC<{t: number; t0: number; t1: number; pct: number; who: string; label: string}> = ({t, t0, t1, pct, who, label}) => {
  const s = useStyle();
  const k = ease((t - t0) / Math.max(t1 - t0, 0.5));
  const x = 360;
  const w = 1200;
  return (
    <g>
      <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix(s.wall, '#000000', 0.25)} />
      <Ink d={handRect(x, 470, w, 140, s.wobble, 1100)} fill="#d9d2c0" w={s.lineW} />
      <path d={`M ${x + 6} 476 L ${x + 6 + (w - 12) * (pct / 100) * k} 476 L ${x + 6 + (w - 12) * (pct / 100) * k} 604 L ${x + 6} 604 Z`} fill="#ffb627" />
      <text x={x + 30} y={560} fontFamily="Shantell Sans" fontWeight={800} fontSize={54} fill="#000" opacity={clamp(k * 2)}>{who} {k >= 1 ? pct : Math.round(pct * k)}%</text>
      <text x={x + w - 20} y={560} textAnchor="end" fontFamily="Shantell Sans" fontWeight={500} fontSize={40} fill="#3a3a3a" opacity={clamp((k - 0.8) * 5)}>everyone else</text>
      <text x={960} y={690} textAnchor="middle" fontFamily="Shantell Sans" fontWeight={500} fontSize={34} fill="#f3ede4">{label}</text>
    </g>
  );
};

// a coin tossed over the ledger (B03.01 beat): rises, spins (flat scale), lands
export const Coin: React.FC<{t: number; t0: number; x: number; y: number}> = ({t, t0, x, y}) => {
  const u = clamp((t - t0) / 1.6);
  if (t < t0) return null;
  const h = Math.sin(Math.PI * u) * 300;
  const spin = Math.cos(u * Math.PI * 5);
  return (
    <g transform={`translate(${x} ${y - h}) scale(${Math.max(0.08, Math.abs(spin))} 1)`}>
      <circle r={54} fill={spin > 0 ? '#ffb627' : '#d9961a'} stroke="#141414" strokeWidth={6} />
      <circle r={36} fill="none" stroke="#141414" strokeWidth={3} opacity={0.6} />
    </g>
  );
};

// a paper card in the middle of the frame (B01.02 "This story stops in July 2026.")
export const TextCard: React.FC<{t: number; t0: number; t1?: number; text: string; y?: number}> = ({t, t0, t1 = 1e9, text, y = 470}) => {
  const k = ease((t - t0) / 0.6) * (1 - ease((t - t1) / 0.6));
  if (k <= 0) return null;
  const w = Math.min(1300, text.length * 30 + 160);
  return (
    <g opacity={k} transform={`translate(0 ${(1 - k) * 20})`}>
      <path d={handRect(960 - w / 2, y, w, 140, 2, 1110)} fill="#f6f0e2" stroke="#2b1a12" strokeWidth={5} />
      <text x={960} y={y + 92} textAnchor="middle" fontFamily="Caveat Brush" fontSize={64} fill="#2b1a12">{text}</text>
    </g>
  );
};
