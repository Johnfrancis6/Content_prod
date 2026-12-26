// 008 sets drawn in code: stand-ins for the illustrated sets of 02_story/places.md (D-126). When an image exists, IMG[set] = its file in
// public/v3/008-tesla-spacex/ and it replaces the walls and floor; the objects that act (calendar, frames, screen, table, chairs) stay in code.
import React from 'react';
import {staticFile} from 'remotion';
import {Box, Calendar, Frame, Glow, INK, T, box, lerp, rnd, st} from './lib';

export const IMG: Partial<Record<'room' | 'court' | 'office' | 'stage' | 'theatre' | 'parking' | 'exchange' | 'corridor', string>> = {};
export const Img: React.FC<{k: keyof typeof IMG}> = ({k}) => <image href={staticFile(`v3/008-tesla-spacex/${IMG[k]}`)} x={-150} y={-84} width={2220} height={1249} />;

export const Plant: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} {...st(6)}><path d="M-4 -70 Q-70 -110 -84 -190 Q-30 -180 -4 -110 Q-30 -200 4 -260 Q38 -200 12 -110 Q40 -180 92 -182 Q74 -104 10 -70Z" fill="#5fa65a" /><path d="M-44 -76 H48 L36 0 H-32Z" fill="#e07a4f" /></g>;
const Lamp: React.FC<{x: number; y: number}> = ({x, y}) => <g><path d={`M${x} -400 V${y}`} {...st(6)} /><path d={`M${x - 70} ${y + 44} Q${x - 60} ${y} ${x} ${y - 6} Q${x + 60} ${y} ${x + 70} ${y + 44}Z`} fill="#f0b63f" {...st(6)} /><Glow x={x} y={y + 60} r={210} o={0.32} /></g>;

export type Era = 2016 | 2025 | 2026;
const PAL: Record<Era, {wall: string; low: string; floor: string; trim: string}> = {
  2016: {wall: '#e8cf9f', low: '#b9854f', floor: '#c9a06b', trim: '#8a5a3c'},
  2025: {wall: '#9ccbd3', low: '#4f8a96', floor: '#cfd3cd', trim: '#33616c'},
  2026: {wall: '#8fb4d9', low: '#41658f', floor: '#d8cfc0', trim: '#2d486b'},
};
export const Skyline: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#b3cfe0'}) => <g fill={c}>{Array.from({length: Math.ceil(w / 62)}, (_, i) => { const q = 0.35 + 0.6 * rnd(i + x * 0.1); return <rect key={i} x={x + i * 62} y={y + h - h * q * 0.7} width={52} height={h * q * 0.7} />; })}</g>;
export const Rocket: React.FC<{x: number; y: number; s?: number; tower?: boolean}> = ({x, y, s = 1, tower = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {tower && <g><path d="M58 0 V-250 M96 0 V-250 M58 -30 L96 -70 L58 -110 L96 -150 L58 -190 L96 -230 M58 -200 H34" fill="none" {...st(7, '#5a5d68')} /></g>}
    <path d="M-30 -30 L-54 4 H-24Z M30 -30 L54 4 H24Z" fill="#8f97a5" {...st(6)} />
    <path d="M-30 0 V-190 Q-28 -250 0 -276 Q28 -250 30 -190 V0Z" fill="#e8edf2" {...st(7)} /><path d="M8 -8 V-190 Q8 -236 0 -262 Q24 -242 24 -190 V-8Z" fill="#b9c4d0" /><circle cx={0} cy={-178} r={12} fill="#8fd6ff" {...st(5)} />
  </g>
);
/** The window of the room: what is outside depends on the year. sky: [top, bottom]. */
const Window: React.FC<{era: Era; sky: [string, string]; children?: React.ReactNode}> = ({era, sky, children}) => (
  <g>
    <defs><linearGradient id={`wsky${era}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient><clipPath id="wclip"><path d={box(330, 150, 470, 380, 3, 5)} /></clipPath></defs>
    <path d={box(312, 132, 506, 416, 3, 5)} fill="#fffdf6" {...st(7)} /><path d={box(330, 150, 470, 380, 3, 5)} fill={`url(#wsky${era})`} {...st(5)} />
    <g clipPath="url(#wclip)">
      {era === 2016 ? <><path d="M300 470 Q460 400 620 450 Q740 480 840 430 V560 H300Z" fill="#a9c78a" {...st(5)} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${380 + i * 140} ${488 - (i % 2) * 14})`}><path d="M-46 0 L-26 -56 H64 L44 0Z" fill="#2f5fa8" {...st(5)} /><path d="M-36 -28 H54 M-4 0 L16 -56 M20 0 L40 -56" {...st(3, '#9cc4f2')} /><path d="M0 0 V34" {...st(6)} /></g>)}</> : <><Skyline x={320} y={150} w={490} h={380} />{<Rocket x={600} y={520} s={era === 2025 ? 0.8 : 1} />}</>}
      {children}
    </g>
    <path d="M565 148 L567 534 M330 338 L800 336" {...st(11, '#fffdf6')} /><path d="M560 150 V530 M571 150 V530" {...st(3)} /><path d={box(296, 540, 540, 26, 4, 4)} fill="#fffdf6" {...st(6)} />
  </g>
);
/** Meeting room, 2600 px wide (-340 … 2260). Floor line 690. photos = handshakes already on the wall. */
export const Room: React.FC<{era?: Era; photos?: number; cal?: React.ReactNode; screen?: React.ReactNode; sky?: [string, string]; view?: React.ReactNode; glass?: React.ReactNode; door?: number; frames?: boolean}> = ({era = 2026, photos = 3, cal, screen, sky, view, glass, door = 0, frames = true}) => {
  const p = PAL[era];
  return (
    <g>
      <defs><linearGradient id={`wall${era}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.wall} /><stop offset="1" stopColor="#ffffff" stopOpacity={0.0} /></linearGradient></defs>
      <rect x={-900} y={-700} width={3800} height={1400} fill={p.wall} /><rect x={-900} y={-700} width={3800} height={1400} fill="#fff" opacity={0.12} />
      <path d="M-900 570 L2900 566 V700 H-900Z" fill={p.low} {...st(7)} />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${-860 + i * 172 + 8 * rnd(i)} 590 V676 h132 V590Z`} fill="none" {...st(4, p.trim)} opacity={0.6} />)}
      <path d="M-900 690 L2900 686 V1900 H-900Z" fill={p.floor} {...st(7)} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${960 + (i - 7) * 190} 690 L${960 + (i - 7) * 520} 1600`} {...st(4, '#000')} opacity={0.09} />)}<path d="M-900 760 H2900 M-900 870 H2900 M-900 1040 H2900" {...st(4, '#000')} opacity={0.08} />
      <ellipse cx={960} cy={965} rx={900} ry={120} fill={era === 2016 ? '#a8553f' : era === 2025 ? '#5d7f97' : '#7a4f6b'} opacity={0.4} />
      {screen}
      <Window era={era} sky={sky ?? (era === 2016 ? ['#8ecbee', '#fdf1dc'] : ['#a9d8f2', '#f4efe2'])}>{view}</Window>
      {cal}
      {frames && [0, 1, 2, 3].map((i) => (i < photos || photos === 3) && <Frame key={i} x={1096 + i * 134} y={300 + (i % 2) * 6} n={i < photos ? i + 1 : 0} col={([['#e4574c', '#f0b63f'], ['#55565b', '#8a6bd1'], ['#8a6bd1', '#4f8fd0']] as [string, string][])[i]} />)}
      {/* right: glass wall, the corridor behind it, the door */}
      <g><path d={box(1590, 40, 800, 652, 7, 5)} fill="#dfeef5" {...st(7)} /><path d="M1600 560 L2380 556 V688 H1600Z" fill="#b9c9d4" {...st(4)} /><path d="M1600 60 H2380 V120 H1600Z" fill="#c4d6e0" />{glass}
        <path d="M1640 60 L1900 60 L1700 680 H1610 L1610 160Z M2010 60 L2080 60 L1880 680 H1810Z" fill="#fff" opacity={0.28} />
        <path d="M1590 40 V692 M1930 40 V692 M2390 40 V692 M1590 44 H2390" {...st(16, p.trim)} />
        {door >= 0 && <g><path d={`M1930 60 L${lerp(2150, 1990, door)} ${lerp(60, 90, door)} V${lerp(690, 730, door)} L1930 690Z`} fill="#fffdf6" opacity={0.75} {...st(8)} /><circle cx={lerp(2118, 1980, door)} cy={400} r={12} fill="#f0b63f" {...st(5)} /></g>}</g>
      {era === 2026 && <><Lamp x={690} y={-10} /><Lamp x={1230} y={-20} /></>}
      <Plant x={250} y={712} s={0.95} />
    </g>
  );
};
export const cal7Dec = <Calendar x={922} y={200} s={0.88} top="DECEMBER" big="7" low="2026" />;

/** The corridor outside the room: door in the middle right, the room's light under it. closed 1 … 0 open. */
export const Corridor: React.FC<{light?: number; children?: React.ReactNode}> = ({light = 1, children}) => (
  <g>
    <rect x={-900} y={-700} width={3800} height={1400} fill="#6f87a8" /><path d="M-900 540 L2900 536 V700 H-900Z" fill="#3e5475" {...st(7)} />
    <path d="M-900 700 L2900 696 V1900 H-900Z" fill="#a9a2a0" {...st(7)} /><path d="M-900 800 L2900 790 V990 L-900 1010Z" fill="#8c3f4d" {...st(5)} opacity={0.75} />
    {[-260, 420, 1900].map((x) => <g key={x}><path d={box(x - 40, 130, 80, 110, x, 4)} fill="#fff1c9" {...st(6)} /><Glow x={x} y={190} r={300} o={0.4} /></g>)}
    {[90, 760].map((x, i) => <g key={x}><path d={box(x - 100, 200, 200, 150, x, 4)} fill="#caa36a" {...st(6)} /><path d={box(x - 82, 218, 164, 114, x + 1, 3)} fill={i ? '#e7c9b0' : '#b7d3c0'} {...st(4)} />{i ? <path d={`M${x - 70} 320 Q${x - 20} 240 ${x + 20} 300 Q${x + 50} 260 ${x + 74} 322Z`} fill="#8a6bd1" {...st(4)} /> : <Rocket x={x} y={328} s={0.33} tower={false} />}</g>)}
    <g><path d={box(1200, 90, 360, 606, 3, 4)} fill="#2d3a52" {...st(9)} /><path d={box(1222, 112, 316, 582, 4, 3)} fill="#a5683d" {...st(7)} /><path d={box(1262, 420, 236, 230, 6, 3)} fill="none" {...st(5, '#6f4226')} />
      <path d={box(1290, 170, 180, 190, 8, 3)} fill="#ffe9ad" {...st(6)} opacity={1} /><path d={box(1290, 170, 180, 190, 8, 3)} fill="#20314e" opacity={1 - light} />{children}
      <path d="M1380 168 V362" {...st(5)} /><circle cx={1502} cy={430} r={14} fill="#f0b63f" {...st(5)} />{light > 0 && <><path d="M1226 696 H1536 L1590 760 H1170Z" fill="#ffe08a" opacity={0.55 * light} /></>}</g>
    <Plant x={1700} y={716} s={1.05} />
  </g>
);
/** Courtroom: judge's bench at the right, one tall window at the left. */
export const Court: React.FC = () => (
  <g>
    <rect x={-900} y={-700} width={3800} height={1420} fill="#7b4a2c" />{Array.from({length: 16}, (_, i) => <path key={i} d={box(-820 + i * 236, -40, 190, 660, i, 4)} fill="#8f5835" {...st(5, '#54301b')} />)}
    <path d="M-900 -60 L2900 -66 V-20 H-900Z" fill="#a86a40" {...st(6)} /><path d="M-900 720 L2900 716 V1900 H-900Z" fill="#c9b79a" {...st(7)} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 210} 720 L${960 + (i - 6) * 560} 1600`} {...st(4, '#000')} opacity={0.1} />)}
    <g><path d="M170 640 V170 Q170 20 300 20 Q430 20 430 170 V640Z" fill="#fff3cf" {...st(12, '#4a2a17')} /><path d="M300 24 V640 M172 240 H428 M172 440 H428" {...st(9, '#4a2a17')} /><path d="M190 640 L420 640 L900 1180 H420Z" fill="#fff3cf" opacity={0.32} /></g>
    {[620, 1780].map((x) => <g key={x}><path d={box(x - 42, 0, 84, 720, x, 3)} fill="#e6d8bd" {...st(7)} /><path d={box(x - 60, -40, 120, 46, x + 2, 3)} fill="#f3e8d0" {...st(7)} /><path d={`M${x - 14} 30 V700 M${x + 14} 30 V700`} {...st(4, '#b6a27f')} /></g>)}
    <g transform="translate(1230 150)"><circle r={92} fill="#e9b44c" {...st(8)} /><path d="M0 -58 V44 M-56 -30 H56 M-30 46 H30" {...st(8)} /><path d="M-56 -30 L-78 14 H-34Z M56 -30 L34 14 H78Z" fill="#fff3cf" {...st(6)} /></g>
  </g>
);
export const Bench: React.FC = () => <g><path d={box(930, 470, 620, 60, 2, 4)} fill="#a86a40" {...st(8)} /><path d={box(960, 526, 560, 330, 3, 4)} fill="#8a5230" {...st(8)} />{[1000, 1180, 1360].map((x) => <path key={x} d={box(x, 566, 130, 240, x, 3)} fill="#9c6239" {...st(5, '#54301b')} />)}</g>;
/** Musk's office in the evening; through the open door, far away, the lit meeting room. shut 0..1: that door closes. */
export const Office: React.FC<{shut: number; far?: React.ReactNode; snow?: number}> = ({shut, far, snow = 0}) => (
  <g>
    <rect x={-900} y={-700} width={3800} height={1400} fill="#3f4a72" /><path d="M-900 590 L2900 586 V700 H-900Z" fill="#2c3556" {...st(7)} /><path d="M-900 696 L2900 692 V1900 H-900Z" fill="#6d5a58" {...st(7)} />
    <g><path d={box(90, 110, 560, 420, 5, 5)} fill="#1c2550" {...st(12, '#c7b48a')} /><Skyline x={104} y={120} w={530} h={400} c="#2c396e" />{Array.from({length: 26}, (_, i) => <rect key={i} x={112 + rnd(i) * 520} y={330 + rnd(i + 50) * 180} width={9} height={12} fill="#ffd95e" opacity={0.85} />)}{Array.from({length: 14}, (_, i) => <circle key={i} cx={110 + rnd(i + 7) * 520} cy={130 + rnd(i + 77) * 130} r={3} fill="#fff" />)}{snow > 0 && Array.from({length: 40}, (_, i) => <circle key={i} cx={100 + rnd(i + 3) * 545} cy={120 + ((rnd(i + 31) * 400 + snow * 900) % 400)} r={5} fill="#fff" />)}<path d="M370 112 V530 M92 320 H650" {...st(9, '#c7b48a')} /></g>
    {/* bookshelf */}<g><path d={box(-420, 90, 380, 606, 9, 4)} fill="#7c5236" {...st(8)} />{[0, 1, 2, 3].map((r) => <g key={r}><path d={`M-412 ${232 + r * 140} H-48`} {...st(8)} />{Array.from({length: 9}, (_, i) => <path key={i} d={box(-400 + i * 38, 226 + r * 140 - 70 - rnd(i + r * 9) * 34, 30, 70 + rnd(i + r * 9) * 34, i + r, 2)} fill={['#c8413a', '#4f8fd0', '#e9b44c', '#5fa65a', '#8a6bd1'][(i * 3 + r) % 5]} {...st(4)} />)}</g>)}</g>
    {/* the open door and, far away, the room */}
    <g><path d={box(1400, 70, 420, 624, 4, 4)} fill="#232c4c" {...st(12, '#c7b48a')} /><path d="M1408 700 L1560 520 H1690 L1812 700Z" fill="#8f7f78" {...st(5)} /><path d="M1408 76 L1560 250 V520 L1408 694Z M1812 76 L1690 250 V520 L1812 694Z" fill="#4a5684" {...st(5)} />
      <path d={box(1560, 250, 130, 270, 2, 2)} fill="#ffe9ad" {...st(6)} />{far}{shut > 0 && <path d={`M1560 250 H${1560 + 130 * shut} V520 H1560Z`} fill="#8a5230" {...st(6)} />}{shut > 0.98 && <circle cx={1676} cy={392} r={5} fill="#f0b63f" />}
      {shut < 1 && <><Glow x={1625} y={400} r={230} o={0.5 * (1 - shut)} /><path d="M1560 520 H1690 L1790 700 H1440Z" fill="#ffe08a" opacity={0.35 * (1 - shut)} /></>}</g>
  </g>
);
export const Car: React.FC<{x: number; y: number; s?: number; plate?: string}> = ({x, y, s = 1, plate}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={330} ry={24} fill="#14121c" opacity={0.22} />
    <path d="M-310 -40 Q-326 -118 -250 -130 L-168 -142 Q-110 -226 -20 -230 H60 Q140 -226 196 -142 L262 -128 Q318 -116 312 -44 Q310 -28 290 -28 H-290 Q-308 -28 -310 -40Z" fill="#dd3b33" {...st(9)} />
    <path d="M-140 -144 Q-92 -204 -18 -206 H8 V-142Z M30 -206 H58 Q116 -202 160 -140 L30 -142Z" fill="#bfe3f3" {...st(6)} /><path d="M18 -140 V-34 M-20 -112 H-50" fill="none" {...st(5)} /><path d="M-240 -106 Q-60 -124 200 -112" fill="none" {...st(6, 'rgba(255,255,255,0.45)')} />
    <path d="M-306 -96 h34 v24 h-36Z" fill="#ffe08a" {...st(5)} /><path d="M308 -98 h-28 v26 h30Z" fill="#ffb09a" {...st(5)} />
    {[-196, 200].map((q) => <g key={q}><circle cx={q} cy={-32} r={52} fill="#2b2d36" {...st(8)} /><circle cx={q} cy={-32} r={24} fill="#c9ced6" {...st(5)} /></g>)}
    {plate && <g transform="translate(92 -74)"><rect x={-74} y={-22} width={148} height={44} rx={6} fill="#fffdf6" {...st(5)} /><T x={0} y={13} z={34} f="#d8362f">{plate}</T></g>}
  </g>
);
const Tree: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = '#79b665'}) => <g transform={`translate(${x} ${y}) scale(${s})`} {...st(7)}><path d="M-9 0 L-6 -90 H8 L10 0Z" fill="#8a5a3c" /><path d="M-70 -110 Q-96 -170 -44 -196 Q-20 -256 36 -226 Q92 -210 74 -150 Q80 -96 20 -88 Q-40 -78 -70 -110Z" fill={c} /></g>;
export const Parking: React.FC<{sign: string; signCol?: string; blank?: boolean}> = ({sign, signCol = INK}) => (
  <g>
    <defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4ee" /><stop offset="1" stopColor="#fdf1dc" /></linearGradient></defs>
    <rect x={-900} y={-700} width={3800} height={1500} fill="url(#psky)" /><circle cx={420} cy={90} r={64} fill="#ffd95e" {...st(6)} /><Glow x={420} y={90} r={260} o={0.5} />
    {[[700, 160, 1], [1180, 70, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M-110 30 Q-130 -10 -80 -22 Q-60 -70 0 -52 Q50 -84 80 -34 Q130 -26 112 30Z" fill="#fff" {...st(5)} />)}
    <path d="M-900 600 Q0 520 900 590 Q1700 540 2900 600 V760 H-900Z" fill="#a9c78a" {...st(6)} />{[-520, -200, 60, 330, 760, 960].map((x, i) => <Tree key={x} x={x} y={690} s={0.8 + 0.3 * rnd(i)} c={i % 2 ? '#79b665' : '#93c46f'} />)}
    <path d="M-900 690 L2900 684 V1900 H-900Z" fill="#9b9ea8" {...st(7)} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-360 + i * 260} 1000 L${-420 + i * 262} 1130`} {...st(10, '#fff')} />)}
    {/* the garage */}
    <g><path d={box(1270, 230, 800, 470, 4, 5)} fill="#e6d3b1" {...st(9)} /><path d="M1240 236 L1296 170 H2044 L2100 236Z" fill="#c8413a" {...st(8)} />{[1320, 1700].map((x) => <g key={x}><path d={box(x, 400, 310, 300, x, 4)} fill="#5a5d68" {...st(8)} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x + 6} ${450 + i * 40} H${x + 304}`} {...st(4, '#3c3f49')} />)}</g>)}
      <rect x={1390} y={258} width={560} height={104} rx={10} fill="#fffdf6" {...st(8)} /><T x={1670} y={338} z={78} f={signCol}>{sign}</T></g>
  </g>
);
/** Shareholder meeting stage: curtain, side drapes, floor. */
export const Stage: React.FC = () => (
  <g>
    <rect x={-900} y={-700} width={3800} height={1500} fill="#2b3557" />{Array.from({length: 34}, (_, i) => <path key={i} d={`M${-880 + i * 112} -700 Q${-850 + i * 112} 0 ${-880 + i * 112} 690 H${-800 + i * 112} Q${-770 + i * 112} 0 ${-800 + i * 112} -700Z`} fill="#38467a" {...st(4, '#1f2747')} />)}
    <path d="M-900 690 L2900 686 V880 H-900Z" fill="#b98352" {...st(8)} /><path d="M-900 880 H2900 V1900 H-900Z" fill="#3a2a2c" {...st(8)} />{[-300, 300, 960, 1620, 2220].map((x) => <path key={x} d={`M${x} 694 L${x * 1.12 - 115} 876`} {...st(4, '#7f5433')} />)}
    <g><path d="M520 -700 L300 690 H1620 L1400 -700Z" fill="#fff3cf" opacity={0.13} /><ellipse cx={960} cy={790} rx={560} ry={70} fill="#fff3cf" opacity={0.28} /></g>
    <Plant x={330} y={730} s={1.1} /><Plant x={1610} y={730} s={1.1} />
  </g>
);
/** Exchange floor: balcony with the bell, big doors at the back (open 0..1). */
export const Exchange: React.FC<{open: number; children?: React.ReactNode}> = ({open, children}) => (
  <g>
    <rect x={-900} y={-700} width={3800} height={1420} fill="#efe2c6" />{[-420, 60, 540, 1380, 1860, 2340].map((x) => <g key={x}><path d={box(x - 46, -60, 92, 770, x, 3)} fill="#fffaf0" {...st(7)} /><path d={`M${x - 16} -30 V690 M${x + 16} -30 V690`} {...st(4, '#d2c3a0')} /></g>)}
    <path d="M-900 -80 L2900 -84 V-20 H-900Z" fill="#d9b66e" {...st(7)} />{[-190, 1620, 2100].map((x, k) => <g key={x}><path d={box(x - 150, 60, 300, 170, x, 3)} fill="#14243c" {...st(7)} /><path d={`M${x - 130} 190 L${x - 70} 150 L${x - 20} 170 L${x + 50} 110 L${x + 130} 84`} fill="none" {...st(7, k % 2 ? '#6fd08c' : '#8fd6ff')} /></g>)}
    {/* doors */}<g><path d={box(720, 120, 480, 590, 2, 3)} fill="#a86a40" {...st(10)} /><rect x={744} y={146} width={432} height={564} fill="#fff6da" {...st(5)} /><g clipPath="url(#exd)">{children}</g><defs><clipPath id="exd"><rect x={744} y={146} width={432} height={564} /></clipPath></defs>
      <path d={`M744 146 H${lerp(960, 770, open)} V${lerp(710, 735, open)} L744 710Z`} fill="#8a5230" {...st(7)} /><path d={`M1176 146 H${lerp(960, 1150, open)} V${lerp(710, 735, open)} L1176 710Z`} fill="#8a5230" {...st(7)} />{open < 0.1 && <path d="M940 440 V500 M980 440 V500" {...st(9, '#f0b63f')} />}</g>
    <path d="M-900 712 L2900 708 V1900 H-900Z" fill="#c8a877" {...st(7)} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 210} 712 L${960 + (i - 6) * 560} 1600`} {...st(4, '#000')} opacity={0.1} />)}
  </g>
);
