import React from 'react';
import {useStyle} from '../lib/style';
import {mix} from '../lib/look';
import {ellipsePath, handLine, handRect, rand} from '../lib/geom';
import {Ink} from '../components/Ink';

// Sets of the animation test (session 06d), coded in the channel's line with slight deformation (D-53).
// Three depths: `back` (walls, windows, shelves; moves less with the camera), `mid` (furniture the actors use,
// same plane as the actors), `front` (things that pass in front of the actors: counter, bench front, plants).
// Stand-ins for stage 08's Gemini backgrounds (Franco decides if those are used; never a person or a logo in them).

export type Furniture = {kind: string; x?: number; x0?: number; x1?: number; top?: number; seat?: number; facing?: number};
export type SetProps = {kind: string; f: number; lamp: number; day: boolean; furniture: Furniture[]; benchFront?: boolean};

export const FLOOR = 860;
const BIG = {x: -500, y: -300, w: 2920, h: 1680};

export const Floor: React.FC<{y?: number}> = ({y = FLOOR}) => {
  const s = useStyle();
  return (
    <g>
      <rect x={BIG.x} y={y} width={BIG.w} height={BIG.h} fill={s.floor} />
      <rect x={BIG.x} y={y} width={BIG.w} height={16} fill={s.floorShade} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={handLine(BIG.x, y + 50 + i * i * 34, BIG.x + BIG.w, y + 50 + i * i * 34, 1.5, 300 + i)} stroke={s.floorShade} strokeWidth={3} opacity={0.6} />)}
      <path d={handLine(BIG.x, y, BIG.x + BIG.w, y, s.wobble, 34)} stroke={s.ink} strokeWidth={s.lineW} />
    </g>
  );
};

const Wall: React.FC = () => {
  const s = useStyle();
  return (
    <g>
      <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={s.wall} />
      <rect x={BIG.x} y={BIG.y} width={BIG.w} height={410} fill={s.wallShade} opacity={0.55} />
      <path d={handLine(BIG.x, 700, BIG.x + BIG.w, 700, 1, 301)} stroke={s.wallShade} strokeWidth={6} opacity={0.6} />
    </g>
  );
};

const Window: React.FC<{x: number; y: number; w: number; h: number; light?: string; lightK?: number; to?: number}> = ({x, y, w, h, light, lightK = 0.18, to = 1400}) => {
  const s = useStyle();
  const W = s.wobble;
  return (
    <g>
      {light && <path d={`M ${x} ${y + h} L ${x + w} ${y + h} L ${x + w + (to - x) * 0.5} ${FLOOR + 160} L ${x + (to - x) * 0.35} ${FLOOR + 160} Z`} fill={light} opacity={lightK} />}
      <Ink d={handRect(x - 14, y - 14, w + 28, h + 28, W, x + 1)} fill={s.wallShade} w={s.detailW} />
      <Ink d={handRect(x, y, w, h, W, x + 2)} fill={s.window} w={s.detailW} />
      {light && <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} fill={light} opacity={0.35} />}
      <path d={handLine(x + w / 2, y, x + w / 2, y + h, W, x + 3)} stroke={s.ink} strokeWidth={s.detailW} />
      <path d={handLine(x, y + h / 2, x + w, y + h / 2, W, x + 4)} stroke={s.ink} strokeWidth={s.detailW} />
      <Ink d={handRect(x - 24, y + h + 4, w + 48, 18, W, x + 5)} fill={s.prop} w={s.detailW * 0.8} />
    </g>
  );
};

const Clock: React.FC<{x: number; y: number; f: number; r?: number}> = ({x, y, f, r = 46}) => {
  const s = useStyle();
  const sec = (f / 30) * 6;
  const min = 312 + f / 300;
  return (
    <g>
      <Ink d={ellipsePath(x, y, r, r, s.wobble * 0.5, x)} fill="#f3ede4" w={s.detailW} />
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={x + Math.cos(a) * r * 0.78} cy={y + Math.sin(a) * r * 0.78} r={2.5} fill={s.ink} />;
      })}
      <path d={`M ${x} ${y} L ${x + Math.sin((min * Math.PI) / 180) * r * 0.6} ${y - Math.cos((min * Math.PI) / 180) * r * 0.6}`} stroke={s.ink} strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${x} ${y} L ${x + Math.sin((150 * Math.PI) / 180) * r * 0.45} ${y - Math.cos((150 * Math.PI) / 180) * r * 0.45}`} stroke={s.ink} strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${x} ${y} L ${x + Math.sin(((Math.floor(sec / 6) * 6) * Math.PI) / 180) * r * 0.8} ${y - Math.cos(((Math.floor(sec / 6) * 6) * Math.PI) / 180) * r * 0.8}`} stroke="#b0392b" strokeWidth={2.5} />
    </g>
  );
};

const Door: React.FC<{x: number; w?: number; open?: number}> = ({x, w = 230, open = 0}) => {
  const s = useStyle();
  const W = s.wobble;
  const top = 360;
  return (
    <g>
      <Ink d={handRect(x - 16, top - 16, w + 32, FLOOR - top + 16, W, x + 7)} fill={s.wallShade} w={s.detailW} />
      <rect x={x} y={top} width={w} height={FLOOR - top} fill={mix(s.wall, '#000000', 0.5)} />
      <Ink d={handRect(x + (open * w) * 0.6, top, w * (1 - open * 0.6), FLOOR - top, W, x + 8)} fill={s.propShade} w={s.detailW} />
      <Ink d={handRect(x + 30 + open * w * 0.5, top + 40, w * (1 - open * 0.6) - 60, 180, W, x + 9)} fill={s.prop} w={s.detailW * 0.6} />
      <Ink d={ellipsePath(x + w * (1 - open * 0.6) - 30 + open * w * 0.6, top + 270, 12, 12, 0.5, x + 10)} fill="#c9a24a" w={s.detailW * 0.6} />
    </g>
  );
};

const Shelf: React.FC<{x: number; y: number; w: number; seed: number; items?: number}> = ({x, y, w, seed, items = 5}) => {
  const s = useStyle();
  const W = s.wobble;
  return (
    <g>
      {Array.from({length: items}).map((_, i) => {
        const bw = 50 + rand(seed + i) * 60;
        const bh = 40 + rand(seed + i + 9) * 70;
        const bx = x + 12 + (i * (w - 24)) / items;
        return <Ink key={i} d={handRect(bx, y - bh, Math.min(bw, (w - 24) / items - 8), bh, W, seed + i * 3)} fill={i % 3 === 0 ? s.prop : i % 3 === 1 ? s.propShade : mix(s.wallShade, s.prop, 0.4)} w={s.detailW * 0.7} />;
      })}
      <Ink d={handRect(x, y, w, 16, W, seed + 40)} fill={s.propShade} w={s.detailW * 0.8} />
    </g>
  );
};

const Lamp: React.FC<{x: number; lamp: number; low?: number; reach?: number}> = ({x, lamp, low = 220, reach = 360}) => {
  const s = useStyle();
  const id = `lampcone${x}`;
  return (
    <g>
      <path d={handLine(x, -300, x, low - 55, s.wobble, 25)} stroke={s.ink} strokeWidth={s.detailW} />
      <Ink d={`M ${x - 64} ${low} L ${x - 28} ${low - 55} L ${x + 28} ${low - 55} L ${x + 64} ${low} Z`} fill={s.propShade} />
      {s.light && lamp > 0.02 && (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={s.light} stopOpacity={0.5 * lamp} />
              <stop offset="1" stopColor={s.light} stopOpacity={0.08 * lamp} />
            </linearGradient>
          </defs>
          <path d={`M ${x - 60} ${low} L ${x + 60} ${low} L ${x + reach} ${FLOOR + 70} L ${x - reach} ${FLOOR + 70} Z`} fill={`url(#${id})`} />
          <ellipse cx={x} cy={FLOOR + 50} rx={reach} ry={42} fill={s.light} opacity={0.2 * lamp} />
        </>
      )}
      <ellipse cx={x} cy={low + 3} rx={54} ry={9} fill={s.light ?? '#fff6d8'} opacity={0.25 + 0.7 * lamp} />
    </g>
  );
};

// ---------- furniture (mid layer) ----------
export const FurnitureBack: React.FC<{items: Furniture[]}> = ({items}) => {
  const s = useStyle();
  const W = s.wobble;
  return (
    <g>
      {items.map((it, i) => {
        const k = 500 + i * 13;
        switch (it.kind) {
          case 'table':
            return (
              <g key={i}>
                <Ink d={handRect(it.x0! + 30, it.top! + 24, 22, FLOOR + 14 - it.top! - 24, W, k)} fill={s.propShade} w={s.detailW} />
                <Ink d={handRect(it.x1! - 52, it.top! + 24, 22, FLOOR + 14 - it.top! - 24, W, k + 1)} fill={s.propShade} w={s.detailW} />
                <Ink d={handRect(it.x0!, it.top!, it.x1! - it.x0!, 28, W, k + 2)} fill={s.prop} />
              </g>
            );
          case 'bench':
            return (
              <g key={i}>
                <Ink d={handRect(670, 734, 30, 140, W, 46)} fill={s.propShade} w={s.detailW} />
                <Ink d={handRect(1220, 734, 30, 140, W, 47)} fill={s.propShade} w={s.detailW} />
                <Ink d={handRect(640, 700, 640, 34, W, 45)} fill={s.prop} />
                <Ink d={handRect(700, 650, 120, 50, W, 48)} fill={s.propShade} w={s.detailW * 0.8} />
                <path d="M 740 650 Q 760 625 780 650" fill="none" stroke={s.ink} strokeWidth={s.detailW * 0.8} />
                <Ink d={ellipsePath(1236, 692, 22, 8, 0.4, 49)} fill="#dfe2e4" w={s.detailW * 0.7} />
              </g>
            );
          case 'lowtable':
            return (
              <g key={i}>
                <Ink d={handRect(it.x0! + 30, it.top! + 22, 20, FLOOR + 14 - it.top! - 22, W, k)} fill={s.propShade} w={s.detailW} />
                <Ink d={handRect(it.x1! - 50, it.top! + 22, 20, FLOOR + 14 - it.top! - 22, W, k + 1)} fill={s.propShade} w={s.detailW} />
                <Ink d={handRect(it.x0!, it.top!, it.x1! - it.x0!, 24, W, k + 2)} fill={s.prop} />
              </g>
            );
          case 'chair':
          case 'stool':
          case 'armchair': {
            const x = it.x!;
            const seat = it.seat!;
            const back = -(it.facing ?? 1);
            const arm = it.kind === 'armchair';
            const col = arm ? mix(s.propShade, '#6b2f2a', 0.45) : s.propShade;
            return (
              <g key={i}>
                {it.kind !== 'stool' && <Ink d={handRect(x + back * 62 - 14, seat - (arm ? 190 : 230), 30, (arm ? 190 : 230) + 12, W, k + 3)} fill={col} w={s.detailW} />}
                <Ink d={handRect(x - 70, seat + 8, 24, FLOOR + 14 - seat - 8, W, k + 4)} fill={s.propShade} w={s.detailW * 0.8} />
                <Ink d={handRect(x + 46, seat + 8, 24, FLOOR + 14 - seat - 8, W, k + 5)} fill={s.propShade} w={s.detailW * 0.8} />
                <Ink d={handRect(x - 84, seat, 168, arm ? 34 : 22, W, k + 6)} fill={col} />
              </g>
            );
          }
        }
        return null;
      })}
    </g>
  );
};

export const FurnitureFront: React.FC<{items: Furniture[]}> = ({items}) => {
  const s = useStyle();
  const W = s.wobble;
  return (
    <g>
      {items.map((it, i) => {
        const k = 700 + i * 13;
        if (it.kind === 'counter')
          return (
            <g key={i}>
              <Ink d={handRect(it.x0! + 16, it.top! + 30, it.x1! - it.x0! - 32, FLOOR + 20 - it.top! - 30, W, k)} fill={s.propShade} />
              {[0, 1, 2].map((j) => <path key={j} d={handLine(it.x0! + 40 + j * ((it.x1! - it.x0! - 80) / 3) + 20, it.top! + 60, it.x0! + 40 + j * ((it.x1! - it.x0! - 80) / 3) + 20, FLOOR - 20, W, k + j)} stroke={s.ink} strokeWidth={s.detailW * 0.6} opacity={0.5} />)}
              <Ink d={handRect(it.x0!, it.top!, it.x1! - it.x0!, 34, W, k + 5)} fill={s.prop} />
            </g>
          );
        return null;
      })}
    </g>
  );
};

// ---------- props ----------
export const Prop: React.FC<{kind: string; x: number; y: number; rot?: number; f: number}> = ({kind, x, y, rot = 0, f}) => {
  const s = useStyle();
  const W = s.wobble * 0.5;
  const g = (c: React.ReactNode) => <g transform={`translate(${x} ${y}) rotate(${rot})`}>{c}</g>;
  switch (kind) {
    case 'sheet':
      return g(<>
        <Ink d={handRect(-34, -10, 68, 12, W, 901)} fill="#fbfaf6" w={s.detailW * 0.6} />
        <path d="M -24 -5 L 18 -5" stroke="#9a948a" strokeWidth={2} />
      </>);
    case 'cup':
      return g(<>
        <Ink d={handRect(-17, -32, 34, 32, W, 902)} fill="#f3ede4" w={s.detailW * 0.6} />
        <path d="M 17 -24 Q 30 -18 17 -8" fill="none" stroke={s.ink} strokeWidth={s.detailW * 0.5} />
        <ellipse cx={0} cy={-32} rx={16} ry={4} fill="#8a5a3a" />
        {[0, 1].map((i) => <path key={i} d={`M ${-6 + i * 10} -40 q ${6 * Math.sin(f / 9 + i)} -12 0 -24`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.35} />)}
      </>);
    case 'board':
      return g(<>
        <Ink d={handRect(-48, -14, 96, 14, W, 903)} fill="#2f6b4f" w={s.detailW * 0.6} />
        <Ink d={handRect(-16, -24, 32, 12, W, 904)} fill="#222" w={s.detailW * 0.5} />
        <path d="M -40 -2 L -40 4 M -30 -2 L -30 4 M -20 -2 L -20 4 M -10 -2 L -10 4" stroke="#c9a24a" strokeWidth={3} />
      </>);
    case 'card':
      return g(<>
        <Ink d={handRect(-110, -26, 220, 24, W, 905)} fill="#2f5b7a" w={s.detailW * 0.7} />
        <Ink d={handRect(-34, -48, 68, 24, W, 906)} fill="#1d1d1f" w={s.detailW * 0.6} />
        <path d="M -98 0 L -98 8 M -84 0 L -84 8 M -70 0 L -70 8 M -56 0 L -56 8 M -42 0 L -42 8" stroke="#c9a24a" strokeWidth={4} />
        <Ink d={handRect(80, -60, 30, 60, W, 907)} fill="#b8bcc0" w={s.detailW * 0.5} />
      </>);
    case 'box':
      return g(<>
        <Ink d={handRect(-38, -50, 76, 50, W, 908)} fill="#3c5e8a" w={s.detailW * 0.7} />
        <path d="M -38 -34 L 38 -34" stroke="#ffffff" strokeWidth={4} opacity={0.6} />
        <Ink d={handRect(-20, -26, 40, 18, W, 909)} fill="#9fb6c4" w={s.detailW * 0.4} />
      </>);
    case 'ledger-closed':
      return g(<>
        <Ink d={handRect(-70, -22, 140, 22, W, 910)} fill="#5c2e22" w={s.detailW * 0.7} />
        <path d="M -62 -11 L 62 -11" stroke="#e9e0cc" strokeWidth={5} opacity={0.8} />
      </>);
  }
  return null;
};

// ---------- the sets ----------
export const SetBack: React.FC<SetProps> = ({kind, f, lamp, day, furniture}) => {
  const s = useStyle();
  const W = s.wobble;
  switch (kind) {
    case 'meeting':
      return (
        <g>
          <Wall />
          <Window x={1380} y={170} w={380} h={330} light={day ? undefined : '#7fb4c2'} lightK={0.16} to={1000} />
          <Door x={180} />
          <Clock x={560} y={260} f={f} />
          <Ink d={handRect(700, 190, 300, 190, W, 41)} fill="#e9e3d6" w={s.detailW * 0.8} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={handLine(730, 230 + i * 36, 960 - (i % 2) * 60, 230 + i * 36, 1.5, 42 + i)} stroke="#9a948a" strokeWidth={4} />)}
          <Lamp x={1030} lamp={lamp} low={250} reach={340} />
        </g>
      );
    case 'workshop':
      return (
        <g>
          <Wall />
          <Window x={150} y={170} w={320} h={290} light={day ? '#fff8e6' : undefined} lightK={0.22} to={900} />
          <Shelf x={560} y={300} w={420} seed={11} />
          <Shelf x={1240} y={260} w={460} seed={23} items={6} />
          <Shelf x={1240} y={430} w={460} seed={37} items={4} />
          <Ink d={handRect(1500, 520, 150, 110, W, 44)} fill="#2a3036" />
          <rect x={1514} y={534} width={122} height={82} fill={day ? '#9fd3c9' : '#3d6b66'} opacity={0.8} />
          <path d={`M 1520 ${575 + 10 * Math.sin(f / 4)} ${Array.from({length: 10}).map((_, i) => `L ${1520 + i * 12} ${575 + 16 * Math.sin(i * 1.3 + f / 4)}`).join(' ')}`} stroke="#d8fff4" strokeWidth={3} fill="none" opacity={day ? 0.4 : 0.8} />
          <Lamp x={960} lamp={lamp} low={230} reach={380} />
        </g>
      );
    case 'corridor':
      return (
        <g>
          <Wall />
          <path d={`M 1300 140 L 1700 140 L 1520 ${FLOOR + 160} L 860 ${FLOOR + 160} Z`} fill="#ffd9a0" opacity={0.13} />
          <Door x={860} w={240} />
          <Ink d={handRect(940, 300, 80, 30, W, 51)} fill="#e9e3d6" w={s.detailW * 0.6} />
          <Clock x={1330} y={260} f={f} />
          <Ink d={handRect(260, 740, 420, 30, W, 52)} fill={s.prop} />
          <Ink d={handRect(290, 770, 24, 100, W, 53)} fill={s.propShade} w={s.detailW} />
          <Ink d={handRect(626, 770, 24, 100, W, 54)} fill={s.propShade} w={s.detailW} />
          <path d={`M 1240 ${FLOOR + 10} L 1640 ${FLOOR + 10} L 1760 ${FLOOR + 150} L 1100 ${FLOOR + 150} Z`} fill="#ffd9a0" opacity={0.2} />
        </g>
      );
    case 'lowtable':
      return (
        <g>
          <Wall />
          <Window x={1440} y={170} w={340} h={360} light="#f2e3c4" lightK={0.15} to={1000} />
          <Ink d={handRect(260, 240, 300, 200, W, 61)} fill="#d9cdb4" w={s.detailW * 0.8} />
          <path d={`M 290 400 Q 360 300 420 360 T 530 300`} fill="none" stroke="#8a7a5a" strokeWidth={5} />
          <Shelf x={720} y={330} w={420} seed={67} items={5} />
        </g>
      );
    case 'stage':
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix(s.wall, '#000000', 0.55)} />
          <Ink d={handRect(560, 90, 800, 420, W, 91)} fill={mix(s.window, s.wall, 0.55)} />
          <Ink d={handRect(160, 700, 1600, 60, W, 92)} fill={s.prop} />
          <rect x={160} y={760} width={1600} height={400} fill={mix(s.propShade, '#000000', 0.2)} />
          {[260, 1660].map((x, i) => <Ink key={x} d={handRect(x - 20, 380, 40, 320, W, 93 + i)} fill={mix(s.ink, s.wall, 0.3)} />)}
        </g>
      );
    case 'below':
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix(s.wall, '#000000', 0.3)} />
          <Ink d={handRect(560, 60, 800, 330, W, 93)} fill={mix(s.window, s.wall, 0.45)} />
          <path d={`M 860 60 L 1060 60 L 1180 520 L 740 520 Z`} fill="#fff8e6" opacity={0.18} />
          <Ink d={handRect(200, 500, 1520, 50, W, 94)} fill={s.prop} />
          <rect x={200} y={550} width={1520} height={310} fill={mix(s.propShade, '#000000', 0.2)} />
          {[120, 1640].map((x, i) => (
            <g key={x}>
              <Ink d={handRect(x, 480, 160, 380, W, 95 + i)} fill={mix(s.ink, s.wall, 0.15)} />
              <Ink d={ellipsePath(x + 80, 610, 46, 46, 1.5, 97 + i)} fill={mix(s.wallShade, '#000000', 0.5)} w={s.detailW * 0.6} />
              <Ink d={ellipsePath(x + 80, 765, 60, 60, 1.5, 99 + i)} fill={mix(s.wallShade, '#000000', 0.5)} w={s.detailW * 0.6} />
              <circle cx={x + 80} cy={765} r={20 + 3 * Math.abs(Math.sin(f / 3.1 + i))} fill={mix(s.wallShade, '#000000', 0.7)} />
            </g>
          ))}
        </g>
      );
    case 'counter':
      return (
        <g>
          <Wall />
          <Window x={140} y={180} w={300} h={300} light="#fff8e6" lightK={0.18} to={800} />
          <Shelf x={980} y={300} w={760} seed={71} items={7} />
          <Shelf x={980} y={470} w={760} seed={83} items={6} />
          <Door x={500} w={200} />
        </g>
      );
  }
  return <Wall />;
};

// things in front of everything, moving more with the camera (depth)
export const SetFront: React.FC<{kind: string; f: number; benchFront?: boolean}> = ({kind, f, benchFront}) => {
  const s = useStyle();
  const W = s.wobble;
  const plant = (x: number, y: number, k: number) => (
    <g>
      {[-1, -0.4, 0.2, 0.8].map((a, i) => (
        <path key={i} d={`M ${x} ${y} Q ${x + a * 90 + 10 * Math.sin(f / 40 + i)} ${y - 150} ${x + a * 150} ${y - 230 - i * 20}`} stroke={mix(s.ink, '#2f5a3a', 0.6)} strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.95} />
      ))}
      <Ink d={handRect(x - 70, y - 20, 140, 150, W, k)} fill={mix(s.propShade, '#000000', 0.2)} />
    </g>
  );
  switch (kind) {
    case 'meeting':
      return plant(110, 1010, 801);
    case 'lowtable':
      return plant(1830, 1000, 802);
    case 'workshop':
      return benchFront ? (
        <g>
          <Ink d={handRect(400, 760, 760, 40, W, 803)} fill={s.prop} />
          <Ink d={handRect(430, 800, 30, 120, W, 804)} fill={s.propShade} w={s.detailW} />
          <Ink d={handRect(1100, 800, 30, 120, W, 805)} fill={s.propShade} w={s.detailW} />
        </g>
      ) : (
        <Ink d={handRect(1700, 940, 340, 200, W, 806)} fill={mix(s.propShade, '#000000', 0.35)} />
      );
    case 'counter':
      return <Ink d={handRect(-60, 930, 380, 220, W, 807)} fill={mix(s.propShade, '#000000', 0.3)} />;
  }
  return null;
};
