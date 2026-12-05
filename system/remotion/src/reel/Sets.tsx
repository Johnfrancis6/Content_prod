import React from 'react';
import {useStyle} from '../lib/style';
import {mix} from '../lib/look';
import {ellipsePath, handLine, handRect} from '../lib/geom';
import {Ink} from '../components/Ink';
import {Workshop} from '../components/Workshop';

// Story-reel sets (stage 06): rough stand-ins drawn in code, one per kind of place named in a block's
// `where`. They only carry the light and the layout; stage 08 replaces them with Gemini images.
export type SetKind = 'hook' | 'workshop' | 'room' | 'lowtable' | 'longtable' | 'diner' | 'bedroom' | 'counter' | 'stage' | 'street'
  | 'document' | 'curve' | 'figure' | 'bars' | 'flow' | 'map';

export const FLOOR_Y = 860;

const Pool: React.FC<{x: number; y: number; rx: number; top?: number; lamp?: number}> = ({x, y, rx, top = 150, lamp = 1}) => {
  const s = useStyle();
  if (!s.light) return null;
  const id = `pool${x}${y}`;
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.light} stopOpacity={0.5 * lamp} />
          <stop offset="1" stopColor={s.light} stopOpacity={0.1 * lamp} />
        </linearGradient>
      </defs>
      <path d={`M ${x - 40} ${top} L ${x + 40} ${top} L ${x + rx} ${y} L ${x - rx} ${y} Z`} fill={`url(#${id})`} />
      <ellipse cx={x} cy={y} rx={rx} ry={36} fill={s.light} opacity={0.2 * lamp} />
    </>
  );
};

const Room: React.FC<{window?: [number, number, number, number]; door?: number}> = ({window: win = [1380, 170, 360, 300], door}) => {
  const s = useStyle();
  const W = s.wobble;
  const [wx, wy, ww, wh] = win;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={s.wall} />
      <rect x={0} y={0} width={1920} height={110} fill={s.wallShade} opacity={0.6} />
      <Ink d={handRect(wx, wy, ww, wh, W, 31)} fill={s.window} w={s.detailW} />
      <path d={handLine(wx + ww / 2, wy, wx + ww / 2, wy + wh, W, 32)} stroke={s.ink} strokeWidth={s.detailW} />
      {door !== undefined && <Ink d={handRect(door, 380, 220, FLOOR_Y - 380, W, 33)} fill={s.propShade} w={s.detailW} />}
      <rect x={0} y={FLOOR_Y} width={1920} height={220} fill={s.floor} />
      <rect x={0} y={FLOOR_Y} width={1920} height={18} fill={s.floorShade} />
      <path d={handLine(0, FLOOR_Y, 1920, FLOOR_Y, W, 34)} stroke={s.ink} strokeWidth={s.lineW} />
    </g>
  );
};

const Cup: React.FC<{x: number; y: number}> = ({x, y}) => {
  const s = useStyle();
  return (
    <g>
      <Ink d={handRect(x - 22, y - 38, 44, 38, s.wobble * 0.5, x)} fill="#f3ede4" w={s.detailW * 0.7} />
      <Ink d={ellipsePath(x, y - 38, 22, 6, 0.5, x + 1)} fill="#8a5a3a" w={s.detailW * 0.5} />
    </g>
  );
};

// below: the floor in front of a stage (the stage set back, two speaker cabinets), for 'below the stage'
export const SetLayer: React.FC<{kind: SetKind; lamp?: number; below?: boolean}> = ({kind, lamp = 1, below = false}) => {
  const s = useStyle();
  const W = s.wobble;
  switch (kind) {
    case 'hook':
    case 'workshop':
    case 'document':
    case 'curve':
    case 'figure':
    case 'bars':
    case 'flow':
    case 'map':
      return <Workshop lamp={lamp} lampX={kind === 'workshop' || kind === 'hook' ? 960 : 330} />;
    case 'lowtable':
      return (
        <g>
          <Room window={[1300, 160, 420, 330]} />
          {s.light && <path d="M 1300 490 L 1720 490 L 1500 980 L 900 980 Z" fill={s.light} opacity={0.14 * lamp} />}
          {/* low table, two cups */}
          <Ink d={handRect(700, 800, 520, 34, W, 41)} fill={s.prop} />
          <Ink d={handRect(730, 834, 26, 60, W, 42)} fill={s.propShade} w={s.detailW} />
          <Ink d={handRect(1164, 834, 26, 60, W, 43)} fill={s.propShade} w={s.detailW} />
          <Cup x={860} y={800} />
          <Cup x={1060} y={800} />
        </g>
      );
    case 'longtable':
      return (
        <g>
          <Room window={[760, 150, 400, 280]} />
          <rect x={0} y={0} width={960} height={1080} fill={mix(s.light ?? '#ffffff', s.wall, 0.6)} opacity={0.12} />
          <rect x={960} y={0} width={960} height={1080} fill="#7fa3b5" opacity={0.12} />
          <Ink d={handRect(160, 820, 1600, 40, W, 44)} fill={s.prop} />
          {[200, 940, 1700].map((x, i) => <Ink key={x} d={handRect(x, 860, 30, 120, W, 45 + i)} fill={s.propShade} w={s.detailW} />)}
        </g>
      );
    case 'diner':
      return (
        <g>
          <Room window={[120, 160, 560, 300]} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={handLine(150 + i * 120, 190 + i * 40, 130 + i * 120, 250 + i * 40, W, 50 + i)} stroke="#9fb6c4" strokeWidth={4} opacity={0.5} />)}
          <path d={handLine(960, 0, 960, 230, W, 52)} stroke={s.ink} strokeWidth={s.detailW} />
          <Ink d={`M 900 290 Q 960 220 1020 290 Z`} fill={s.propShade} />
          <Pool x={960} y={930} rx={420} top={290} lamp={lamp} />
          <Ink d={handRect(560, 560, 120, 330, W, 53)} fill="#7a2e2e" />
          <Ink d={handRect(1240, 560, 120, 330, W, 54)} fill="#7a2e2e" />
          <Ink d={handRect(700, 760, 520, 34, W, 55)} fill={s.prop} />
          <Cup x={830} y={760} />
          <Cup x={1100} y={760} />
        </g>
      );
    case 'bedroom':
      return (
        <g>
          <Room window={[150, 150, 300, 260]} />
          <Ink d={handRect(1120, 740, 640, 34, W, 61)} fill={s.prop} />
          <Ink d={handRect(1150, 774, 30, 100, W, 62)} fill={s.propShade} w={s.detailW} />
          <Ink d={handRect(1700, 774, 30, 100, W, 63)} fill={s.propShade} w={s.detailW} />
          <Ink d={handRect(1260, 520, 300, 200, W, 64)} fill="#16222b" />
          <rect x={1280} y={540} width={260} height={160} fill={s.light ?? '#7fd1c7'} opacity={0.35 * lamp} />
          <Ink d={handRect(1590, 560, 130, 180, W, 65)} fill="#2a2f36" />
          {[610, 680].map((y) => <Ink key={y} d={ellipsePath(1655, y, 26, 26, 1, y)} fill="#3a4048" w={s.detailW * 0.6} />)}
          <Pool x={1410} y={930} rx={360} top={560} lamp={lamp * 0.7} />
        </g>
      );
    case 'counter':
      return (
        <g>
          <Room window={[120, 160, 280, 260]} />
          <path d={handLine(1040, 300, 1820, 300, W, 71)} stroke={s.ink} strokeWidth={s.detailW} />
          <path d={handLine(1040, 470, 1820, 470, W, 72)} stroke={s.ink} strokeWidth={s.detailW} />
          {[0, 1, 2, 3, 4, 5].map((i) => <Ink key={i} d={handRect(1070 + i * 125, 220 + (i % 2) * 14, 100, 80 - (i % 2) * 14, W, 73 + i)} fill={i % 2 ? s.prop : s.propShade} w={s.detailW * 0.7} />)}
          {[0, 1, 2, 3].map((i) => <Ink key={i} d={handRect(1090 + i * 180, 400, 150, 70, W, 80 + i)} fill={s.prop} w={s.detailW * 0.7} />)}
          <Ink d={handRect(620, 700, 760, 60, W, 85)} fill={s.prop} />
          <Ink d={handRect(640, 760, 720, 120, W, 86)} fill={s.propShade} />
        </g>
      );
    case 'stage':
      if (below)
        return (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill={mix(s.wall, '#000000', 0.35)} />
            <Ink d={handRect(660, 70, 600, 300, W, 93)} fill={mix(s.light ?? s.window, s.wall, 0.4)} />
            <Ink d={handRect(240, 520, 1440, 50, W, 94)} fill={s.prop} />
            <rect x={240} y={570} width={1440} height={290} fill={mix(s.propShade, '#000000', 0.25)} />
            {[150, 1630].map((x, i) => (
              <g key={x}>
                <Ink d={handRect(x, 500, 150, 360, W, 95 + i)} fill={mix(s.ink, s.wall, 0.15)} />
                <Ink d={ellipsePath(x + 75, 620, 44, 44, 1.5, 97 + i)} fill={mix(s.wallShade, '#000000', 0.5)} w={s.detailW * 0.6} />
                <Ink d={ellipsePath(x + 75, 770, 56, 56, 1.5, 99 + i)} fill={mix(s.wallShade, '#000000', 0.5)} w={s.detailW * 0.6} />
              </g>
            ))}
            <rect x={0} y={FLOOR_Y} width={1920} height={220} fill={s.floor} />
            <path d={handLine(0, FLOOR_Y, 1920, FLOOR_Y, W, 35)} stroke={s.ink} strokeWidth={s.lineW} />
          </g>
        );
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={mix(s.wall, '#000000', 0.35)} />
          <Ink d={handRect(560, 110, 800, 420, W, 91)} fill={mix(s.light ?? s.window, s.wall, 0.4)} />
          <Ink d={handRect(160, 720, 1600, 70, W, 92)} fill={s.prop} />
          <rect x={160} y={790} width={1600} height={290} fill={s.propShade} />
          <Pool x={960} y={740} rx={360} top={0} lamp={lamp} />
          {Array.from({length: 13}).map((_, i) => (
            <Ink key={i} d={ellipsePath(80 + i * 150, 1040 + (i % 2) * 18, 62, 70, 1.5, i + 100)} fill={mix(s.wallShade, '#000000', 0.3)} w={s.detailW * 0.6} />
          ))}
        </g>
      );
    case 'street':
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={mix(s.wall, '#000000', 0.2)} />
          {[[80, 260, 300], [420, 180, 260], [720, 300, 220], [1000, 140, 320], [1360, 240, 260], [1640, 200, 280]].map(([x, y, w], i) => (
            <Ink key={i} d={handRect(x, y, w, 700, W, 110 + i)} fill={i % 2 ? s.wallShade : mix(s.wall, s.prop, 0.3)} w={s.detailW} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={120 + i * 220} y={360 + (i % 3) * 90} width={46} height={60} fill={s.light ?? s.window} opacity={0.55 * lamp} />
          ))}
          <rect x={0} y={FLOOR_Y} width={1920} height={220} fill={s.floor} />
          <path d={handLine(0, FLOOR_Y, 1920, FLOOR_Y, W, 120)} stroke={s.ink} strokeWidth={s.lineW} />
        </g>
      );
    case 'room':
    default:
      return (
        <g>
          <Room window={[1320, 160, 380, 300]} door={260} />
          <Pool x={1100} y={930} rx={380} top={0} lamp={lamp * 0.6} />
        </g>
      );
  }
};
