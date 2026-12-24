// Block C (003, session 3): the v3 animatic kit. Stations (a place drawn in world px, 1920×1080 each) and
// elements (text, cards, posts, front pages, chart lines, notes, strings, chips…) placed by the direction file
// (videos/<id>/05_production/direction/Snn.json → animatic.json, system/v3/make_shots.py). Sticker style: thick ink,
// flat bright fills. Everything is a pure function of time t (seconds on the voice timeline).
import React, {createContext, useContext} from 'react';
import {INK} from '../characters/style';
import {EXT as EXT6, SETS as SETS6} from './ext006';
import {EXT7, SETS7} from './ext007';
import {DROP6, FIN6, Finish6, fit6} from './fin006';
import {DROP7, FIN7, Finish7} from './fin007';

// 006's names always win: a set or object added for 007 can never change 006.
const EXT = {...EXT7, ...EXT6}, SETS = {...SETS7, ...SETS6};
export const SW = 1920, SH = 1080;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (u: number) => { const v = clamp(u); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const FONT = {chalk: 'Caveat Brush, cursive', hand: 'Kalam, cursive', sans: 'Shantell Sans, sans-serif', serif: 'Georgia, serif'} as const;
export type FontName = keyof typeof FONT;
/** Block D: the final look (richer sets, sticker shadows, cards that fit their text). Off = the animatic as validated at V3. */
export const FinalLook = createContext(false);
const useFinal = () => useContext(FinalLook);
/** Rough text width in px (Shantell Sans 800 ≈ 0.58 em per glyph, serif/hand narrower). */
export const textW = (s: string | undefined, size: number, font: FontName = 'sans') =>
  Math.max(0, ...(s ?? '').split('\n').map((l) => l.length)) * size * (font === 'sans' ? 0.58 : 0.5);
const fitW = (w: number, text: string | undefined, size: number, pad = 64) => Math.max(w, textW(text, size) + pad);

// ---------------------------------------------------------------- stations
export type Station = {id: string; kind: string; x: number; y?: number; wall?: string; floor?: string; dark?: boolean; deco?: string[]; label?: string; panels?: string[]};
const ink = (w: number) => ({stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

const Window: React.FC<{x: number; y: number; w: number; h: number; sky?: string; rain?: boolean; t: number}> = ({x, y, w, h, sky = '#bfe3f5', rain, t}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={sky} {...ink(9)} />
    {rain && Array.from({length: 18}, (_, i) => { const yy = y + ((i * 97 + t * 420) % h); const xx = x + 20 + ((i * 131) % (w - 40)); return <path key={i} d={`M${xx} ${yy} l-8 26`} stroke="#e8f4ff" strokeWidth={4} strokeLinecap="round" />; })}
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} {...ink(6)} fill="none" />
  </g>
);

const Deco: React.FC<{d: string; t: number; dark?: boolean}> = ({d, t, dark}) => {
  switch (d) {
    case 'window': return <Window x={1240} y={170} w={480} h={340} t={t} sky={dark ? '#26324a' : undefined} />;
    case 'window-rain': return <Window x={1240} y={170} w={480} h={340} t={t} sky="#5a6f8f" rain />;
    case 'neon': return <g><rect x={1300} y={110} width={360} height={110} rx={20} fill="#2b2140" {...ink(8)} /><text x={1480} y={186} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={60} fill="#ffcf3f">DINER</text></g>;
    case 'screens': return <g>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={150 + i * 420} y={140} width={360} height={220} rx={10} fill="#102030" {...ink(8)} /><path d={`M${180 + i * 420} ${320 - (i % 2) * 40} L${260 + i * 420} 290 L${340 + i * 420} ${300 - i * 10} L${480 + i * 420} 200`} stroke={i % 2 ? '#e63946' : '#76b900'} strokeWidth={8} fill="none" /></g>)}</g>;
    case 'racks': return <g>{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={120 + i * 360} y={180} width={260} height={640} fill="#2d3340" {...ink(8)} />{Array.from({length: 9}, (_, j) => <circle key={j} cx={160 + i * 360} cy={230 + j * 64} r={7} fill={(j + i + Math.floor(t * 3)) % 3 ? '#76b900' : '#2f3a2a'} />)}</g>)}</g>;
    case 'sinks': return <g>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={260 + i * 360} y={520} width={240} height={70} rx={14} fill="#fff" {...ink(8)} /><rect x={300 + i * 360} y={260} width={160} height={200} rx={8} fill="#d8eef7" {...ink(7)} /></g>)}</g>;
    case 'hills': return <g><path d="M-200 760 Q300 520 760 720 Q1200 560 1600 700 Q1900 600 2200 720 V900 H-200Z" fill="#7cc576" {...ink(8)} /><g transform="translate(820 470)"><rect x={0} y={80} width={300} height={200} fill="#e9c46a" {...ink(8)} /><path d="M-30 90 L150 -20 L330 90Z" fill="#c8552d" {...ink(8)} /><rect x={120} y={190} width={60} height={90} fill="#7b4b2a" {...ink(6)} /></g></g>;
    case 'lamp': return <g><ellipse cx={960} cy={560} rx={760} ry={560} fill="#ffe9a8" opacity={0.16} /><path d="M900 0 V90 M840 140 L960 90 L1080 140Z" {...ink(8)} fill="#333" /></g>;
    case 'table': return <g><rect x={300} y={760} width={1320} height={200} fill="#6b4329" {...ink(8)} /><rect x={260} y={700} width={1400} height={60} rx={10} fill="#8a5a3b" {...ink(9)} /><rect x={320} y={760} width={40} height={180} fill="#6b4329" {...ink(7)} /><rect x={1560} y={760} width={40} height={180} fill="#6b4329" {...ink(7)} /></g>;
    case 'booth': return <g><rect x={240} y={560} width={220} height={380} rx={20} fill="#c0392b" {...ink(9)} /><rect x={1460} y={560} width={220} height={380} rx={20} fill="#c0392b" {...ink(9)} /><rect x={540} y={764} width={840} height={200} fill="#7a3a2a" {...ink(8)} /><rect x={520} y={720} width={880} height={44} rx={8} fill="#e8e0d0" {...ink(9)} /></g>;
    case 'atrium': return <g>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={100 + i * 320} y={60} width={200} height={700} fill="#d8ecf5" {...ink(6)} />)}<path d="M0 60 H1920" {...ink(10)} /></g>;
    case 'bench': return <g><rect x={260} y={420} width={1400} height={180} fill="#7b4b2a" {...ink(10)} /><rect x={860} y={240} width={200} height={140} rx={10} fill="#fff" {...ink(8)} /><circle cx={960} cy={310} r={46} fill="#d6b25e" {...ink(6)} /></g>;
    case 'fridge': return <g><rect x={1500} y={300} width={260} height={580} rx={18} fill="#eef3f7" {...ink(9)} /><path d="M1500 520 H1760" {...ink(7)} /><rect x={120} y={360} width={600} height={60} fill="#c9b79c" {...ink(8)} /></g>;
    case 'lift': return <g><rect x={560} y={120} width={800} height={780} fill="#c9ccd1" {...ink(10)} /><path d="M960 120 V900" {...ink(8)} /><rect x={1400} y={420} width={60} height={120} rx={8} fill="#eee" {...ink(6)} /></g>;
    case 'desk': return <g><rect x={420} y={640} width={1080} height={60} fill="#8a5a3b" {...ink(9)} /><rect x={470} y={700} width={980} height={240} fill="#7a4d30" {...ink(8)} /></g>;
    case 'flags': return null;
    default: return null;
  }
};

/** Final look: wall light + wainscot (behind the deco, indoor only), then skirting and floor boards (over the floor). */
type Big = {x: number; y: number; w: number; h: number};
const WallFinish: React.FC<{dark: boolean; big: Big}> = ({dark, big}) => (
  <g>
    <ellipse cx={960} cy={300} rx={1250} ry={620} fill={dark ? '#ffe9a8' : '#ffffff'} opacity={dark ? 0.06 : 0.22} />
    <rect x={big.x} y={560} width={big.w} height={320} fill={dark ? '#000' : '#5a3d22'} opacity={dark ? 0.16 : 0.07} />
    <path d={`M${big.x} 560 H${big.x + big.w}`} stroke={INK} strokeWidth={5} opacity={0.35} />
    {Array.from({length: 22}, (_, i) => <path key={i} d={`M${-1300 + i * 220} 580 V860`} stroke={INK} strokeWidth={3} opacity={0.08} />)}
  </g>
);
const FloorFinish: React.FC<{dark: boolean; big: Big; outdoor: boolean}> = ({dark, big, outdoor}) => (
  <g>
    {!outdoor && <rect x={big.x} y={846} width={big.w} height={34} fill={dark ? '#26223a' : '#ffffff'} opacity={dark ? 0.7 : 0.55} />}
    {[912, 952, 1004, 1070, 1150].map((y, i) => <path key={y} d={`M${big.x} ${y} H${big.x + big.w}`} stroke={INK} strokeWidth={3 + i} opacity={0.07} />)}
    {!outdoor && Array.from({length: 16}, (_, i) => <path key={i} d={`M${-1100 + i * 300 + ((i % 3) * 70)} ${[912, 952, 1004, 1070][i % 4]} v${[40, 52, 66, 80][i % 4]}`} stroke={INK} strokeWidth={3} opacity={0.07} />)}
  </g>
);

export const StationBack: React.FC<{s: Station; t: number}> = ({s, t}) => {
  const fin = useFinal(), f6 = useContext(Finish6), f7 = useContext(Finish7);
  const ox = s.x, oy = s.y ?? 0;
  const g = (c: React.ReactNode) => <g transform={`translate(${ox} ${oy})`}>{c}</g>;
  const big = {x: -1400, y: -900, w: SW + 2800, h: SH + 1800};
  if (f6 && s.kind === 'void') return g(FIN6.void(s, t));
  if (s.kind in SETS) return g(<>{SETS[s.kind](s, t)}{f6 && FIN6[s.kind]?.(s, t)}{f7 && FIN7[s.kind]?.(s, t)}</>);
  switch (s.kind) {
    case 'chalk': return g(<>
      <rect x={big.x} y={big.y} width={big.w} height={big.h} fill="#6b4a2f" />
      <rect x={40} y={30} width={SW - 80} height={SH - 60} rx={16} fill="#24483b" {...ink(12)} />
      <rect x={70} y={60} width={SW - 140} height={SH - 120} fill="none" stroke="#2f5a4a" strokeWidth={6} />
      <path d={`M60 ${SH - 70} H${SW - 60}`} stroke="#8a6a4a" strokeWidth={22} />
      {fin && <g>
        {[[380, 260, 260, 70, -8], [1450, 820, 320, 60, 6], [900, 520, 520, 120, -3], [1600, 240, 180, 50, 12]].map(([x, y, rx, ry, r], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${r} ${x} ${y})`} fill="#ffffff" opacity={0.045} />)}
        <rect x={1380} y={SH - 86} width={70} height={16} rx={6} fill="#f4f1e8" {...ink(3)} /><rect x={1480} y={SH - 86} width={46} height={16} rx={6} fill="#ffd166" {...ink(3)} />
        <rect x={360} y={SH - 96} width={130} height={30} rx={6} fill="#5b4a3a" {...ink(4)} /><rect x={360} y={SH - 78} width={130} height={12} fill="#d8d2c4" />
      </g>}
    </>);
    case 'board': return g(<>
      <rect x={big.x} y={big.y} width={big.w} height={big.h} fill={s.dark === false ? '#4a4038' : '#221c18'} />
      <rect x={110} y={70} width={SW - 220} height={SH - 140} rx={10} fill="#c8955f" {...ink(12)} />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={150 + ((i * 373) % (SW - 300))} cy={110 + ((i * 211) % (SH - 220))} r={3} fill="#a87645" />)}
      <ellipse cx={SW / 2} cy={SH / 2} rx={1100} ry={700} fill="#ffe9a8" opacity={0.13} />
    </>);
    case 'news': { // a TV newscast set: coloured studio, big screen with a globe, channel bug (label)
      const c = s.wall ?? '#1f3b7a';
      return g(<>
        <rect x={big.x} y={big.y} width={big.w} height={big.h} fill={c} />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-200 + i * 320} -200 L${200 + i * 320} 1300`} stroke="#ffffff" strokeOpacity={0.07} strokeWidth={60} />)}
        <rect x={1060} y={150} width={720} height={420} rx={16} fill="#0d1b33" {...ink(9)} />
        <circle cx={1420} cy={360} r={150} fill="none" stroke="#7fd3ff" strokeWidth={8} /><path d="M1270 360 H1570 M1420 210 V510 M1300 280 Q1420 330 1540 280 M1300 440 Q1420 390 1540 440" stroke="#7fd3ff" strokeWidth={6} fill="none" />
        <rect x={1640} y={40} width={240} height={80} rx={10} fill="#ffffff" {...ink(6)} />
        <text x={1760} y={96} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={40} fill={c}>{s.label ?? 'NEWS'}</text>
        <rect x={big.x} y={880} width={big.w} height={1200} fill="#16213a" />
      </>);
    }
    case 'tvwall': { // a wall of TV screens, every one on the same story; the centre one shows the phone feed
      const scr: [number, number, string][] = [[360, 200, '#c1121f'], [960, 200, '#1f3b7a'], [1560, 200, '#1b7a4a'], [360, 540, '#7a1f6b'], [1560, 540, '#b8650f'], [360, 880, '#1f3b7a'], [960, 880, '#c1121f'], [1560, 880, '#1b7a4a']];
      return g(<>
        <rect x={big.x} y={big.y} width={big.w} height={big.h} fill="#15151d" />
        {scr.map(([x, y, col], i) => <g key={i}>
          <rect x={x - 280} y={y - 157} width={560} height={315} rx={10} fill={col} {...ink(9)} />
          <circle cx={x - 40} cy={y - 30} r={60} fill="#f3c9a2" {...ink(5)} /><rect x={x - 110} y={y + 30} width={140} height={110} rx={30} fill="#222" />
          <rect x={x - 260} y={y + 70} width={520} height={60} fill="#ffffff" {...ink(4)} /><rect x={x - 260} y={y + 70} width={130} height={60} fill="#e63946" />
          <text x={x - 195} y={y + 110} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={24} fill="#fff">LIVE</text>
          <text x={x + 60} y={y + 114} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={36} fill={INK}>JENSEN HUANG</text>
        </g>)}
        <rect x={960 - 280} y={540 - 157.5} width={560} height={315} fill="#2a2f45" {...ink(9)} />
        <rect x={960 - 96} y={540 - 157.5 + 3} width={192} height={340} rx={20} fill="#111" />
        <rect x={960 - 87} y={540 - 157.5 + 19} width={174} height={320} rx={9} fill="#f6f7fb" />
        {[0, 1, 2].map((i) => <rect key={i} x={960 - 76} y={540 - 157.5 + 60 + i * 56} width={152} height={42} rx={6} fill="#fff" {...ink(2)} />)}
      </>);
    }
    case 'phone': return g(<>
      <rect x={big.x} y={big.y} width={big.w} height={big.h} fill={s.wall ?? '#2a2f45'} />
      <rect x={SW / 2 - 330} y={20} width={660} height={1220} rx={70} fill="#111" {...ink(10)} />
      <rect x={SW / 2 - 300} y={70} width={600} height={1120} rx={30} fill="#f6f7fb" />
      {fin && <g><rect x={SW / 2 - 300} y={70} width={600} height={64} rx={30} fill="#e9ecf4" /><rect x={SW / 2 - 70} y={82} width={140} height={34} rx={17} fill="#111" />
        <text x={SW / 2 - 250} y={114} fontFamily={FONT.sans} fontWeight={800} fontSize={26} fill={INK}>9:41</text>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={SW / 2 + 190 + i * 14} y={110 - i * 6} width={9} height={8 + i * 6} rx={2} fill={INK} />)}</g>}
    </>);
    case 'paper': return g(<>
      <rect x={big.x} y={big.y} width={big.w} height={big.h} fill={s.wall ?? '#8a5a3b'} />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M-1400 ${i * 110 - 100} H3400`} stroke="#7a4d30" strokeWidth={5} />)}
    </>);
    case 'chart': return g(<>
      <rect x={big.x} y={big.y} width={big.w} height={big.h} fill={s.wall ?? '#14202e'} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M120 ${140 + i * 100} H${SW - 120}`} stroke="#22344a" strokeWidth={3} />)}
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${140 + i * 140} 120 V${SH - 120}`} stroke="#1c2b3d" strokeWidth={3} />)}
      <path d={`M140 ${SH - 140} H${SW - 120} M140 ${SH - 140} V120`} stroke="#8aa0b8" strokeWidth={5} />
    </>);
    case 'black': return g(<rect x={big.x} y={big.y} width={big.w} height={big.h} fill="#0b0b0b" />);
    case 'white': return g(<>
      <rect x={big.x} y={big.y} width={big.w} height={big.h} fill="#fbf7ef" />
      {fin && <g opacity={0.5}>{Array.from({length: 11}, (_, j) => <path key={j} d={`M-1300 ${-20 + j * 110} H3300`} stroke="#d9e6f2" strokeWidth={3} />)}<path d="M150 -900 V2000" stroke="#f2b8b8" strokeWidth={4} /></g>}
    </>);
    case 'split': {
      const cols = s.panels ?? ['#3a2f5b', '#1f3b4d', '#e8f1f5'];
      return g(<>{cols.map((c, i) => <rect key={i} x={i * SW / 3} y={-200} width={SW / 3} height={SH + 400} fill={c} />)}
        {[1, 2].map((i) => <path key={i} d={`M${i * SW / 3} -200 V${SH + 200}`} {...ink(14)} />)}</>);
    }
    default: { // 'room'
      const dark = !!s.dark;
      const outdoor = (s.deco ?? []).some((d) => d === 'hills' || d === 'atrium');
      return g(<>
        <rect x={big.x} y={big.y} width={big.w} height={big.h} fill={s.wall ?? (dark ? '#2b3047' : '#fbf3e4')} />
        {fin && !outdoor && <WallFinish dark={dark} big={big} />}
        {(s.deco ?? []).filter((d) => d !== 'table' && d !== 'booth' && d !== 'desk').map((d) => <Deco key={d} d={d} t={t} dark={dark} />)}
        <rect x={big.x} y={880} width={big.w} height={1200} fill={s.floor ?? (dark ? '#3a3550' : '#efe2c8')} />
        <path d={`M${big.x} 880 H${big.x + big.w}`} {...ink(7)} />
        {fin && <FloorFinish dark={dark} big={big} outdoor={outdoor} />}
      </>);
    }
  }
};
/** Furniture drawn in front of the characters (tables, booths, desks hide legs). */
export const StationFront: React.FC<{s: Station; t: number}> = ({s, t}) => (
  <g transform={`translate(${s.x} ${s.y ?? 0})`}>{(s.deco ?? []).filter((d) => d === 'table' || d === 'booth' || d === 'desk').map((d) => <Deco key={d} d={d} t={t} />)}</g>
);

// ---------------------------------------------------------------- elements
export type El = {
  t: string; st?: string; at: number; until?: number; x?: number; y?: number; w?: number; h?: number;
  text?: string; sub?: string; size?: number; color?: string; fill?: string; font?: FontName; anchor?: 'start' | 'middle' | 'end';
  rot?: number; anim?: 'pop' | 'fade' | 'slide' | 'draw' | 'write' | 'none'; dur?: number; pts?: [number, number][]; d?: string;
  mv?: [number, number, number, number?, number?][]; // keyframes [t, dx, dy, rot?, scale?]
  to?: [number, number]; dash?: boolean; front?: boolean; flip?: boolean; n?: number;
  val?: [number, number][]; val2?: [number, number][]; // from 006: numeric keyframes [t, value] (radius, fill, height, counter…)
  on?: number; // from 006: index of the actor this element follows (x, y relative to the feet)
};

const kf = (t: number, mv?: El['mv']) => {
  if (!mv || !mv.length) return {dx: 0, dy: 0, r: 0, s: 1};
  const f = (k: El['mv'][number]) => ({dx: k[1], dy: k[2], r: k[3] ?? 0, s: k[4] ?? 1});
  if (t <= mv[0][0]) return f(mv[0]);
  for (let i = 1; i < mv.length; i++) if (t <= mv[i][0]) {
    const a = f(mv[i - 1]), b = f(mv[i]), u = ease((t - mv[i - 1][0]) / (mv[i][0] - mv[i - 1][0]));
    return {dx: a.dx + (b.dx - a.dx) * u, dy: a.dy + (b.dy - a.dy) * u, r: a.r + (b.r - a.r) * u, s: a.s + (b.s - a.s) * u};
  }
  return f(mv[mv.length - 1]);
};
const num = (t: number, v?: [number, number][], d = 0) => {
  if (!v || !v.length) return d;
  if (t <= v[0][0]) return v[0][1];
  for (let i = 1; i < v.length; i++) if (t <= v[i][0]) return v[i - 1][1] + (v[i][1] - v[i - 1][1]) * ease((t - v[i - 1][0]) / Math.max(1e-6, v[i][0] - v[i - 1][0]));
  return v[v.length - 1][1];
};
const popS = (u: number) => (u < 0.18 ? (u / 0.18) * 1.12 : u < 0.3 ? 1.12 - ((u - 0.18) / 0.12) * 0.12 : 1);

/** Write-on text: characters appear one by one over dur. */
const shown = (s: string, k: number) => s.slice(0, Math.ceil(s.length * clamp(k)));

const Txt: React.FC<{e: El; k: number}> = ({e, k}) => {
  const font = FONT[e.font ?? 'sans'];
  const lines = (e.anim === 'write' ? shown(e.text ?? '', k) : e.text ?? '').split('\n');
  const size = e.size ?? 60;
  return <text x={0} y={0} textAnchor={e.anchor ?? 'middle'} fontFamily={font} fontWeight={e.font === 'sans' || !e.font ? 800 : 400} fontSize={size} fill={e.color ?? (e.font === 'chalk' ? '#f4f1e8' : INK)}>
    {lines.map((l, i) => <tspan key={i} x={0} dy={i ? size * 1.15 : 0}>{l}</tspan>)}
  </text>;
};

const Body: React.FC<{e: El; t: number; k: number}> = ({e, t, k}) => {
  const fin = useFinal(), f6 = useContext(Finish6);
  const w = e.w ?? 420, h = e.h ?? 120, sz = e.size ?? 44;
  if (e.t in EXT) return EXT[e.t](f6 ? fit6(e) : e, t, k, num(t, e.val), num(t, e.val2));
  switch (e.t) {
    case 'text': return <Txt e={e} k={k} />;
    case 'card': { const cw = fin ? Math.max(fitW(w, e.text, sz), fitW(w, e.sub, sz * 0.7, 80)) : w; return <g>
      <rect x={-cw / 2} y={-h / 2} width={cw} height={h} rx={14} fill={e.fill ?? '#fffdf6'} {...ink(7)} />
      <text x={0} y={(e.sub ? -6 : sz * 0.35)} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={sz} fill={e.color ?? INK}>{e.text}</text>
      {e.sub && <text x={0} y={sz * 0.95} textAnchor="middle" fontFamily={FONT.sans} fontWeight={500} fontSize={sz * 0.6} fill="#555">{e.sub}</text>}
    </g>; }
    case 'note': return <g transform={`rotate(${e.rot ?? 0})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={e.fill ?? '#fff8c6'} {...ink(6)} />
      <circle cx={0} cy={-h / 2 + 14} r={11} fill="#e63946" {...ink(4)} />
      <Txt e={{...e, font: e.font ?? 'hand', size: sz, y: 0, anim: 'none'}} k={1} />
    </g>;
    case 'qmark': return <g><circle cx={0} cy={-46} r={10} fill="#e63946" {...ink(4)} /><text x={0} y={40} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={e.size ?? 120} fill="#e63946" stroke={INK} strokeWidth={4}>?</text></g>;
    case 'post': return <g>
      <rect x={-260} y={-70} width={520} height={140} rx={18} fill="#fff" {...ink(5)} />
      <circle cx={-205} cy={-18} r={30} fill={e.fill ?? '#76b900'} {...ink(4)} />
      <rect x={-160} y={-40} width={140} height={14} rx={7} fill="#b9bfcc" />
      <text x={-160} y={30} fontFamily={FONT.sans} fontWeight={800} fontSize={sz} fill={e.color ?? INK}>{e.text}</text>
    </g>;
    case 'notif': return <g>
      <rect x={-280} y={-60} width={560} height={120} rx={26} fill="#ffffff" {...ink(5)} />
      <rect x={-255} y={-35} width={70} height={70} rx={16} fill="#76b900" {...ink(4)} />
      <text x={-165} y={-8} fontFamily={FONT.sans} fontWeight={800} fontSize={26} fill="#555">{e.sub ?? 'NEWS · now'}</text>
      <text x={-165} y={30} fontFamily={FONT.sans} fontWeight={800} fontSize={sz * 0.7} fill={INK}>{e.text}</text>
    </g>;
    case 'front': return <g transform={`rotate(${e.rot ?? 0})`}>
      <rect x={-300} y={-400} width={600} height={800} fill="#f5f1e6" {...ink(7)} />
      <text x={0} y={-320} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={e.sub ? 48 : 40} fill={INK}>{e.sub ?? 'THE DAILY'}</text>
      <path d="M-260 -290 H260 M-260 -280 H260" stroke={INK} strokeWidth={3} />
      <text x={0} y={-180} textAnchor="middle" fontFamily={FONT.serif} fontWeight={900} fontSize={e.size ?? 86} fill={INK}>{e.text}</text>
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-260 + (i % 2) * 270} y={-90 + Math.floor(i / 2) * 70} width={250} height={14} fill="#c9c3b3" />)}
      {e.color && <rect x={-270} y={-230} width={540} height={70} fill={e.color} opacity={0.45} />}
    </g>;
    case 'line': { // chart line drawn progressively from at over dur
      const pts = e.pts ?? [];
      const n = Math.max(2, Math.ceil(pts.length * (e.anim === 'none' ? 1 : k)));
      let d = '';
      const part = pts.slice(0, n);
      const frac = e.anim === 'none' ? 1 : pts.length * k - (n - 1);
      part.forEach(([x, y], i) => {
        if (i === part.length - 1 && i > 0 && frac < 1) { const [px, py] = part[i - 1]; d += ` L${px + (x - px) * frac} ${py + (y - py) * frac}`; } else d += `${i ? ' L' : 'M'}${x} ${y}`;
      });
      return <g><path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" /><path d={d} fill="none" stroke={e.color ?? '#76b900'} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" /></g>;
    }
    case 'string': { const [x2, y2] = e.to ?? [0, 0]; const L = Math.hypot(x2, y2) * (e.anim === 'draw' ? k : 1); const a = Math.atan2(y2, x2); return <path d={`M0 0 L${Math.cos(a) * L} ${Math.sin(a) * L}`} stroke={e.color ?? '#d62828'} strokeWidth={7} strokeLinecap="round" />; }
    case 'arrow': { const [x2, y2] = e.to ?? [200, 0]; const a = Math.atan2(y2, x2); const c = e.color ?? '#f4f1e8';
      return <g><path d={`M0 0 L${x2 * k} ${y2 * k}`} stroke={c} strokeWidth={9} strokeLinecap="round" />
        {k > 0.95 && <path d={`M${x2 - 34 * Math.cos(a - 0.45)} ${y2 - 34 * Math.sin(a - 0.45)} L${x2} ${y2} L${x2 - 34 * Math.cos(a + 0.45)} ${y2 - 34 * Math.sin(a + 0.45)}`} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" />}
        {e.text && <text x={-20 * Math.cos(a)} y={-20 * Math.sin(a) + 14} textAnchor={x2 >= 0 ? 'end' : 'start'} fontFamily={FONT.chalk} fontSize={e.size ?? 56} fill={c}>{e.text}</text>}</g>; }
    case 'chip': return <g><rect x={-60} y={-60} width={120} height={120} rx={12} fill={e.fill ?? '#76b900'} {...ink(7)} /><rect x={-30} y={-30} width={60} height={60} rx={6} fill="#2b3a1a" />
      {[-36, 0, 36].map((v) => <path key={v} d={`M${v} -60 v-18 M${v} 60 v18 M-60 ${v} h-18 M60 ${v} h18`} {...ink(6)} />)}</g>;
    case 'bill': return <g><rect x={-230} y={-100} width={460} height={200} rx={10} fill="#bfe3b0" {...ink(7)} /><circle cx={0} cy={0} r={60} fill="#e3f2d8" {...ink(5)} /><text x={0} y={22} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={64} fill="#2d6a2d">$</text><text x={-190} y={-55} fontFamily={FONT.sans} fontWeight={800} fontSize={36} fill="#2d6a2d">100</text></g>;
    case 'calendar': return <g><rect x={-130} y={-150} width={260} height={300} rx={14} fill="#fff" {...ink(7)} /><rect x={-130} y={-150} width={260} height={80} rx={14} fill="#e63946" {...ink(7)} /><text x={0} y={-95} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={38} fill="#fff">{e.sub ?? 'NOV'}</text><text x={0} y={80} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={120} fill={INK}>{e.text}</text></g>;
    case 'hand': return <g transform={`rotate(${e.rot ?? -20})`}><path d="M-40 0 Q-60 -70 -10 -90 Q40 -100 50 -40 Q60 10 30 40 L30 260 L-30 260 L-30 40 Q-50 30 -40 0Z" fill="#f3c9a2" {...ink(8)} /><path d="M-40 -10 Q-80 -30 -70 -70" fill="#f3c9a2" {...ink(7)} /></g>;
    case 'gauge': { const v = clamp(e.n ?? 1); return <g><rect x={-34} y={-220} width={68} height={400} rx={34} fill="#fff" {...ink(7)} /><rect x={-20} y={-206 + 372 * (1 - v)} width={40} height={372 * v} rx={20} fill={v > 0.6 ? '#76b900' : v > 0.3 ? '#f4a261' : '#e63946'} /><circle cx={0} cy={210} r={56} fill={v > 0.6 ? '#76b900' : v > 0.3 ? '#f4a261' : '#e63946'} {...ink(7)} />{e.text && <text x={0} y={-250} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={44} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">{e.text}</text>}</g>; }  // white with a dark halo: readable on light and dark sets (E3, D 3)
    case 'rect': return <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={e.rot ? 0 : 10} fill={e.fill ?? '#fff'} {...ink(7)} />;
    case 'circle': return <circle r={w / 2} fill={e.fill ?? '#fff'} {...ink(7)} />;
    case 'path': return <path d={e.d} fill={e.fill ?? 'none'} stroke={e.color ?? INK} strokeWidth={e.size ?? 8} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={e.dash ? '24 18' : undefined} pathLength={e.anim === 'draw' ? 1 : undefined} strokeDashoffset={e.anim === 'draw' ? 1 - k : undefined} {...(e.anim === 'draw' ? {strokeDasharray: '1 1'} : {})} />;
    case 'lower': return <g><rect x={-560} y={-50} width={1120} height={100} fill="#ffffff" {...ink(6)} /><rect x={-560} y={-50} width={300} height={100} fill={e.fill ?? '#e63946'} {...ink(6)} />
      <text x={-410} y={16} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={40} fill="#fff">{e.sub ?? 'BREAKING'}</text>
      <text x={150} y={20} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={e.size ?? 60} fill={INK}>{e.text}</text></g>;
    case 'desk': return <g><path d="M-520 0 H520 L460 220 H-460Z" fill={e.fill ?? '#d9dee8'} {...ink(9)} /><rect x={-520} y={-24} width={1040} height={30} fill="#9aa4b5" {...ink(7)} /></g>;
    case 'bar': return <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={INK} />;
    case 'cup': return <g><path d="M-40 -50 H40 L30 50 H-30Z" fill="#fff" {...ink(6)} /><path d="M40 -25 Q70 -20 60 10 Q55 25 34 22" fill="none" {...ink(6)} /></g>;
    case 'splash': return <g>{[[-60, -40, 28], [10, -80, 36], [70, -30, 24], [30, 30, 20], [-40, 40, 18]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#7a4d30" {...ink(4)} />)}</g>;
    case 'hourglass': return <g><path d="M-50 -80 H50 L0 0 L50 80 H-50 L0 0Z" fill="#fff" {...ink(7)} /><path d={`M${-40 * (1 - k)} ${-70 + 60 * k} H${40 * (1 - k)} L0 0Z M-40 70 H40 L${40 * (1 - k)} ${70 - 60 * k} H${-40 * (1 - k)}Z`} fill="#e9c46a" /></g>;
    case 'box': return <g><path d="M-120 -60 H120 V90 H-120Z" fill="#c8955f" {...ink(8)} /><path d="M-120 -60 L-150 -100 M120 -60 L150 -100" {...ink(8)} /></g>;
    case 'chair': return <g><rect x={-90} y={-180} width={180} height={190} rx={30} fill="#3a3f58" {...ink(8)} /><rect x={-110} y={0} width={220} height={50} rx={14} fill="#4a5070" {...ink(8)} /><path d="M0 50 V170 M-70 190 L0 170 L70 190" {...ink(9)} fill="none" /></g>;
    case 'spot': return <ellipse cx={0} cy={0} rx={w / 2} ry={h / 2} fill="#fff6c8" opacity={0.25} />;
    case 'rope': return <path d={`M${-w / 2} 0 Q0 ${18 * Math.sin(t * 9)} ${w / 2} 0`} stroke="#c8955f" strokeWidth={22} fill="none" strokeLinecap="round" />;
    case 'boat': return <g><path d="M-120 0 H120 L80 60 H-80Z" fill="#fff" {...ink(7)} /><path d="M0 0 V-130 L80 -20Z" fill="#fff" {...ink(6)} /><text x={0} y={42} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={30} fill={INK}>{e.text ?? 'NVIDIA'}</text></g>;
    case 'wave': return <path d={`M-300 60 Q-150 ${-60 + 20 * Math.sin(t * 3)} 0 40 Q150 ${-80 + 20 * Math.cos(t * 3)} 300 60`} fill="none" stroke="#f4f1e8" strokeWidth={9} />;
    case 'pie': { const v = clamp(e.n ?? 0.28) * k; const a = v * 2 * Math.PI; return <g><circle r={w / 2} fill="#b8d8f0" {...ink(7)} /><path d={`M0 0 L0 ${-w / 2} A${w / 2} ${w / 2} 0 ${v > 0.5 ? 1 : 0} 1 ${(w / 2) * Math.sin(a)} ${(-w / 2) * Math.cos(a)}Z`} fill="#e63946" {...ink(6)} /></g>; }
    case 'badge': return <g transform={`scale(${Math.abs(Math.cos(t * 0))} 1)`}><rect x={-(fin ? fitW(220, e.text, sz, 40) : 220) / 2} y={-70} width={fin ? fitW(220, e.text, sz, 40) : 220} height={140} rx={14} fill="#fff" {...ink(7)} /><text x={0} y={18} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={sz} fill={INK}>{e.text}</text></g>;
    default: return null;
  }
};

/** One element: placement, appearance (pop / fade / slide / draw / write) and keyframed motion. */
const SHADOWED = new Set(['card', 'note', 'post', 'notif', 'front', 'calendar', 'badge', 'lower', 'chip', 'bill', 'box', 'rect', 'circle', 'qmark', 'cup', 'chair', 'boat']);
/** SVG defs used by the final look (put once in each <svg>). */
export const FinalDefs: React.FC = () => <defs><filter id="wd-drop" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx={7} dy={9} stdDeviation={0} floodColor="#14121c" floodOpacity={0.22} /></filter></defs>;
export const Element: React.FC<{e: El; t: number; ox: number; oy?: number}> = ({e, t, ox, oy = 0}) => {
  const fin = useFinal(), f6 = useContext(Finish6), f7 = useContext(Finish7);
  if (t < e.at || (e.until !== undefined && t > e.until + 0.25)) return null;
  const u = t - e.at;
  const dur = e.dur ?? (e.anim === 'write' ? 1.2 : e.anim === 'draw' ? 1.0 : 0.3);
  const k = clamp(u / dur);
  const out = e.until !== undefined ? 1 - clamp((t - e.until) / 0.25) : 1;
  const m = kf(t, e.mv);
  let s = m.s, op = out, dy = 0;
  const anim = e.anim ?? 'pop';
  if (anim === 'pop') s *= popS(u);
  if (anim === 'fade') op *= ease(k);
  if (anim === 'slide') { dy = (1 - ease(k)) * 140; op *= ease(k); }
  const dflt = e.t === 'line' ? 0 : undefined;
  const x = ox + (e.x ?? dflt ?? SW / 2) + m.dx, y = oy + (e.y ?? dflt ?? SH / 2) + m.dy + dy;
  return <g opacity={op} filter={fin && (SHADOWED.has(e.t) || (f6 && DROP6.has(e.t)) || (f7 && DROP7.has(e.t))) ? 'url(#wd-drop)' : undefined} transform={`translate(${x} ${y}) rotate(${m.r}) scale(${s})${e.flip ? ' scale(-1 1)' : ''}`}><Body e={e} t={t} k={anim === 'draw' || anim === 'write' || e.t === 'line' || e.t === 'pie' || e.t === 'hourglass' || e.t === 'arrow' || e.t === 'ribbon' || e.t === 'phone2' ? k : 1} /></g>;
};
