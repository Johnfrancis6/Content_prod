// Sets and objects added for 006 (from its animatic). Stand-in sets: block D replaces them by generated ones (D-113).
// Same contract as kit.tsx: everything is a pure function of time. `v` / `v2` are the element's numeric keyframes
// (`val`, `val2`). Objects that stand on the floor have their origin at the base centre; `gum` at the mouth; `needle` at the tip.
import React from 'react';
import {INK} from '../characters/style';
import type {El, Station} from './kit';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const F = 'Shantell Sans, sans-serif';
const st = (w = 8) => ({stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
const T: React.FC<{x?: number; y?: number; s: number; c?: string; o?: number; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x = 0, y = 0, s, c = INK, o, a = 'middle', children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F} fontWeight={800} fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: o, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {stroke: 'none'})}>{children}</text>
);
/** Lines of text centred on y = 0. */
const Lines: React.FC<{text?: string; s: number; c?: string; o?: number; y?: number}> = ({text = '', s, c, o, y = 0}) => {
  const l = text.split('\n');
  return <>{l.map((x, i) => <T key={i} s={s} c={c} o={o} y={y + s * 0.35 + (i - (l.length - 1) / 2) * s * 1.12}>{x}</T>)}</>;
};
const Note: React.FC<{x?: number; y?: number; r?: number; s?: number}> = ({x = 0, y = 0, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...st(5)}><rect x={-42} y={-19} width={84} height={38} rx={4} fill="#a9deb0" /><circle r={11} fill="#e6f7e4" strokeWidth={4} /></g>
);
const Book: React.FC<{c: string}> = ({c}) => <g {...st(6)}><path d="M-44 -32 H40 V32 H-44Z" fill={c} /><path d="M-44 20 H40 V32 H-44Z" fill="#fff" strokeWidth={4} /><path d="M-24 -14 H20" strokeWidth={5} /></g>;
const Pic: React.FC = () => <g {...st(5)}><rect x={-40} y={-36} width={80} height={72} fill="#fff" /><path d="M-30 18 L-8 -12 L8 6 L18 -4 L30 18Z" fill="#3a7f5c" strokeWidth={4} /><circle cx={16} cy={-20} r={7} fill="#ffd23f" strokeWidth={3} /></g>;
const rn = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const fmt = (v: number, n = 0) => v.toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ---------------------------------------------------------------- sets
const X0 = -1400, WW = 4720;
const Base: React.FC<{wall: string; floor: string; h?: number}> = ({wall, floor, h = 800}) => (
  <><rect x={X0} y={-1000} width={WW} height={h + 1000} fill={wall} /><rect x={X0} y={h} width={WW} height={1800} fill={floor} />
    <path d={`M${X0} ${h} H${X0 + WW}`} {...st(8)} />
    {[[-300, 860, 420], [620, 1010, 380], [1500, 870, 460], [1150, 950, 260], [160, 960, 240]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y} l${w} -6`} stroke="#00000026" strokeWidth={8} strokeLinecap="round" />)}</>
);
const Win: React.FC<{x: number; y: number; w?: number; h?: number; sky?: string}> = ({x, y, w = 340, h = 330, sky = '#bfe3f5'}) => (
  <g transform={`translate(${x} ${y})`} {...st(8)}><path d={`M0 6 L${w} 0 L${w + 5} ${h} L-4 ${h + 6}Z`} fill={sky} /><path d={`M${w / 2} 3 V${h + 2} M-2 ${h / 2} H${w + 2}`} /><path d={`M-22 ${h + 8} H${w + 22}`} strokeWidth={16} /></g>
);
const Lamp: React.FC<{x: number; c?: string; on?: boolean}> = ({x, c = '#e2574c', on = true}) => <g {...st(7)}>{on && <path d={`M${x - 60} 170 L${x - 210} 640 H${x + 210} L${x + 60} 170Z`} fill="#fff3b0" opacity={0.22} stroke="none" />}<path d={`M${x} -900 V96`} /><path d={`M${x - 66} 168 Q${x - 54} 92 ${x} 92 Q${x + 56} 92 ${x + 68} 164Z`} fill={c} /></g>;
const Cloud: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-120 30 Q-150 -20 -90 -30 Q-70 -80 -10 -62 Q40 -92 70 -40 Q130 -44 124 10 Q124 34 96 34Z" fill="#fff" {...st(7)} />;

export const SETS: Record<string, (s: Station, t: number) => React.ReactNode> = {
  resto: (s) => <>
    <Base wall={s.dark ? '#3a4a63' : '#f7c56b'} floor={s.dark ? '#5a4a48' : '#c9774a'} />
    <path d={`M${X0} 610 H${X0 + WW}`} {...st(6)} /><rect x={X0} y={612} width={WW} height={186} fill={s.dark ? '#33405a' : '#e2574c'} />
    {Array.from({length: 24}, (_, i) => <path key={i} d={`M${X0 + i * 200} 616 V796`} {...st(4)} opacity={0.35} />)}
    {!s.deco?.includes('nowin') && <Win x={1330} y={150} sky={s.dark ? '#22304a' : undefined} />}<Win x={-760} y={150} sky={s.dark ? '#22304a' : undefined} />
    <Lamp x={520} on={!s.dark} c="#3aa17e" /><Lamp x={1080} on={!s.dark} c="#3aa17e" /><Lamp x={1840} on={!s.dark} c="#3aa17e" />
  </>,
  kitchen: () => <>
    <Base wall="#d9ece8" floor="#8fa7ad" />
    {Array.from({length: 24}, (_, i) => <path key={i} d={`M${X0 + i * 200} -300 V800`} stroke="#9fc4bd" strokeWidth={5} />)}{[80, 260, 440, 620].map((y) => <path key={y} d={`M${X0} ${y} H${X0 + WW}`} stroke="#9fc4bd" strokeWidth={5} />)}
    <path d="M160 190 H820" {...st(12)} />{[230, 370, 520, 680].map((x, i) => <g key={x} {...st(7)}><path d={`M${x} 190 V250`} /><path d={`M${x - 44} 250 H${x + 44} L${x + 34} 312 H${x - 34}Z`} fill={i % 2 ? '#e2574c' : '#8a95a5'} /></g>)}
  </>,
  office: (s) => <>
    <Base wall={s.dark ? '#56508a' : '#8fc9b9'} floor="#b98a5e" />
    <Win x={250} y={150} sky={s.dark ? '#27305a' : '#cfeaf5'} />
    <g {...st(7)}><path d="M1290 250 L1690 244 L1692 262 L1290 268Z" fill="#7b4b2a" /><rect x={1320} y={150} width={40} height={98} fill="#e2574c" /><rect x={1364} y={136} width={34} height={112} fill="#f7c56b" /><rect x={1402} y={162} width={46} height={86} fill="#4d7fb8" /><path d="M1560 246 q-34 -50 -6 -96 q34 34 22 96Z M1590 246 q0 -60 44 -84 q10 56 -26 84Z" fill="#4d9a57" /><path d="M1540 246 h84 l-10 -30 h-64Z" fill="#d97757" /></g>
  </>,
  meeting: () => <>
    <Base wall="#3f5c78" floor="#7d6a5a" />
    {[180, 620, 1060, 1500].map((x) => <g key={x} {...st(7)}><rect x={x} y={70} width={260} height={470} fill="#a9cfe0" /><path d={`M${x} 330 l60 -70 v-60 h50 v90 h40 v-140 h60 v110 l50 30 v250 h-260Z`} fill="#6f93ab" strokeWidth={5} /></g>)}
  </>,
  corridor: () => <>
    <Base wall="#cfd8c0" floor="#8a93a8" />
    {[-900, -200, 500, 1200, 1900].map((x, i) => <g key={x} {...st(7)}><path d={`M${x} 800 V230 L${x + 260} 226 V800`} fill={i % 2 ? '#5f8a80' : '#d08b5b'} /><circle cx={x + 222} cy={530} r={13} fill="#ffd23f" /></g>)}
  </>,
  street: () => <>
    <Base wall="#a8dcf0" floor="#9aa0ab" />
    {[[-1100, 420, '#d08b5b'], [-620, 560, '#8d86b8'], [-120, 380, '#e8b04a'], [340, 520, '#6fa88f'], [1420, 460, '#c9695c'], [1900, 560, '#7f9fc9'], [2420, 400, '#d08b5b']].map(([x, h, c], i) => <g key={i} {...st(7)}><path d={`M${x} 800 V${800 - +h} L${+x + 420} ${794 - +h} V800Z`} fill={c as string} />{[0, 1, 2].map((q) => <rect key={q} x={+x + 50 + q * 120} y={850 - +h} width={74} height={90} fill="#fff3c4" strokeWidth={5} />)}</g>)}
    <Cloud x={980} y={130} /><path d={`M${X0} 905 H${X0 + WW}`} stroke="#d9dde4" strokeWidth={16} />
  </>,
  plain: (s) => <><Base wall={s.wall ?? '#f0dfb8'} floor={s.floor ?? '#b7a37e'} />{!s.deco?.includes('nowin') && <Win x={1420} y={140} w={360} h={420} />}</>,
  fair: () => <>
    <Base wall="#4b3f86" floor="#7fae5a" />
    {Array.from({length: 26}, (_, i) => <circle key={i} cx={X0 + i * 190} cy={-60 + 120 * rn(i)} r={6} fill="#fff3b0" />)}
    <path d={`M${X0} 40 ${Array.from({length: 12}, (_, i) => `q200 110 400 0`).join(' ')}`} fill="none" {...st(6)} />
    {Array.from({length: 48}, (_, i) => { const u = (i % 4) / 4 + 0.12; return <path key={i} d={`M${X0 + i * 100 - 26} ${40 + 220 * u * (1 - u)} h52 l-26 62Z`} fill={['#ffd23f', '#e2574c', '#6fd0c0'][i % 3]} {...st(5)} />; })}
  </>,
  summit: () => <>
    <rect x={X0} y={-2400} width={WW} height={5000} fill="#8fd0ee" /><Cloud x={260} y={250} /><Cloud x={1650} y={170} s={1.3} /><Cloud x={1100} y={-520} s={1.2} /><Cloud x={180} y={-900} /><Cloud x={1700} y={-1200} s={1.1} />
    <path d="M-1400 1000 L-500 520 L-160 760 L420 360 L820 700 L1500 420 L2100 820 L3300 600 V2600 H-1400Z" fill="#b8d4e6" {...st(6)} />
    <path d="M-1400 1500 L200 880 Q960 850 1720 880 L3300 1500 V2600 H-1400Z" fill="#8fcf97" {...st(8)} />
    {Array.from({length: 46}, (_, i) => { const x = -700 + ((i * 397) % 3300), top = 930 + Math.max(0, Math.abs(x - 960) - 760) * 0.4; return <Note key={i} x={x} y={top + ((i * 131) % 420)} r={((i * 47) % 50) - 25} s={1.15} />; })}
  </>,
  cross: () => <>
    <Base wall="#f9d9a0" floor="#a7c46a" h={760} />
    <circle cx={1560} cy={230} r={96} fill="#ffd23f" {...st(7)} />
    <path d="M700 1300 Q880 960 460 800 L300 760 H470 Q900 790 1010 900 Q1120 700 1700 520 L1790 560 Q1300 760 1290 1300Z" fill="#e6d5ae" {...st(7)} />
    <path d="M1240 762 Q1500 620 1700 520 L1800 560 Q1900 640 2100 762Z" fill="#a7c46a" {...st(6)} />
  </>,
  living: () => <>
    <Base wall="#d98b7a" floor="#7a5a4a" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${X0 + i * 300} -900 V800`} stroke="#c97a69" strokeWidth={50} />)}
    <Win x={180} y={140} /><g {...st(7)}><path d="M1640 800 V330" strokeWidth={14} /><path d="M1550 340 L1590 200 H1696 L1736 340Z" fill="#ffe08a" /></g><path d="M-100 930 H2020 L2140 1040 H-240Z" fill="#4d7fb8" {...st(7)} />
  </>,
  court: () => <>
    <Base wall="#cbb58d" floor="#8c7b66" />{[120, 480, 1360, 1720].map((x) => <g key={x} {...st(7)}><rect x={x} y={-60} width={110} height={850} fill="#efe3c6" /><path d={`M${x + 36} -60 V790 M${x + 74} -60 V790`} strokeWidth={4} opacity={0.4} /></g>)}
  </>,
};

// ---------------------------------------------------------------- objects
const PINK = '#f79ab9', PINKD = '#c2406f';
const Box: React.FC<{v: number; text?: string; s?: number}> = ({v, text = 'DONATIONS', s = 1}) => (
  <g transform={`scale(${s})`} {...st(8)}>
    <path d="M-120 -196 L122 -200 L118 0 L-116 2Z" fill="#dba463" /><path d="M86 -198 L122 -200 L118 0 L84 1Z" fill="#b97f42" stroke="none" /><path d="M-120 -196 L122 -200 L118 0 L-116 2Z" fill="none" />
    {v > 0 && Array.from({length: Math.round(v * 14)}, (_, i) => <Note key={i} x={-78 + ((i * 61) % 156)} y={-206 - Math.floor(i / 5) * 24} r={((i * 53) % 60) - 30} s={0.8} />)}
    <path d="M-62 -188 H64" strokeWidth={15} />
    <path d="M-98 -140 L100 -144 L97 -58 L-96 -56Z" fill="#fff8e6" strokeWidth={5} /><T s={30} y={-88}>{text}</T>
  </g>
);
const Vault: React.FC<{text?: string}> = ({text}) => <g {...st(8)}><path d="M-146 0 L-132 -54 H134 L148 0Z" fill="#8a95a5" /><path d="M-40 -54 V-84 H42 V-54" fill="#6d7788" /><path d="M-74 -92 H76" strokeWidth={16} /><T s={34} y={-14} c="#fff" o={8}>{text}</T></g>;
const Suit: React.FC<{e: El}> = ({e}) => { const w = e.w ?? 260, h = e.h ?? 180; return <g {...st(8)}><path d={`M-40 ${-h} V${-h - 34} H42 V${-h}`} fill="none" strokeWidth={14} /><path d={`M${-w / 2} ${-h + 3} L${w / 2} ${-h - 2} L${w / 2 - 3} 0 L${-w / 2 + 4} 2Z`} fill={e.fill ?? '#7b4b2a'} /><path d={`M${-w / 2 + 34} ${-h} V0 M${w / 2 - 34} ${-h} V0`} strokeWidth={5} /><Lines text={e.text} s={e.size ?? 46} c="#fff" o={10} y={-h / 2} /></g>; };
const Person: React.FC = () => <g {...st(6)}><circle cy={-60} r={26} fill="#fff" /><path d="M-24 0 Q-24 -34 0 -34 Q24 -34 24 0Z" fill="#6f7074" /></g>;

export const EXT: Record<string, (e: El, t: number, k: number, v: number, v2: number) => React.ReactNode> = {
  boots: () => <g {...st(8)}>{[0, 64].map((x) => <path key={x} d={`M${x - 26} 0 V-70 Q${x - 26} -104 ${x + 4} -104 Q${x + 28} -104 ${x + 26} -70 V0Z`} fill="#3a2a20" />)}</g>,
  bread: () => <path d="M-100 20 Q-120 -14 -70 -24 L70 -40 Q120 -40 112 -6 Q104 14 60 18Z M-50 -22 l18 30 M-6 -28 l18 32 M40 -32 l18 32" fill="#e0a458" {...st(7)} />,
  cord: (e) => <g fill="none" strokeLinecap="round"><path d={e.d} stroke={INK} strokeWidth={20} /><path d={e.d} stroke={e.color ?? '#ff9f1c'} strokeWidth={9} /></g>,
  rack: (_e, t) => <g {...st(8)}><rect x={-120} y={-520} width={240} height={520} fill="#2d3340" />{Array.from({length: 7}, (_, j) => <g key={j}><path d={`M-96 ${-484 + j * 70} H96 v44 H-96Z`} fill="#454f63" strokeWidth={5} /><rect x={-80} y={-474 + j * 70} width={34} height={24} fill="#76b900" strokeWidth={3} />{[0, 1, 2].map((q) => <circle key={q} cx={20 + q * 26} cy={-462 + j * 70} r={7} fill={(j + q + Math.floor(t * 5)) % 3 ? '#76b900' : '#26301c'} stroke="none" />)}</g>)}</g>,
  // the two images of the video: box = cash, gum = value
  dbox: (e, _t, _k, v) => <Box v={v} text={e.text} s={e.size} />,
  lid: (e) => <Vault text={e.text} />,
  gum: (e, t, _k, r) => { if (r < 3) return null; const q = 1 + 0.015 * Math.sin(t * 6), nk = Math.min(e.w ?? 90, r * 0.55), cx = r + nk, cy = -r * 0.12; return (
    <g><path d={`M0 -5 Q${nk * 0.8} ${-r * 0.06 - 4} ${cx - r * 0.86} ${cy - r * 0.5} V${cy + r * 0.5} Q${nk * 0.8} ${r * 0.06 + 4} 0 6Z`} fill={PINK} stroke={PINKD} strokeWidth={Math.min(12, 4 + r * 0.03)} />
      <g transform={`translate(${cx} ${cy}) scale(${q} ${2 - q})${e.flip ? ' scale(-1 1)' : ''}`}><circle r={r} fill={PINK} stroke={PINKD} strokeWidth={Math.min(14, 5 + r * 0.03)} />
        <ellipse cx={-r * 0.42} cy={-r * 0.55} rx={r * 0.2} ry={r * 0.1} fill="#fff" opacity={0.85} transform={`rotate(-32 ${-r * 0.42} ${-r * 0.55})`} />
        {r > 34 && e.text !== '' && <T s={r * 0.8} y={r * 0.24} c="#fff" o={r * 0.09}>{e.text ?? 'AI'}</T>}
        {e.sub === 'box' && <g transform={`translate(${r * 0.02} ${r * 0.82}) scale(${r / 640})`} opacity={cl((t - e.at - (e.n ?? 0)) / 0.6) * 0.92}><Box v={0} /></g>}</g></g>); },
  pop: (e, t) => { const u = (t - e.at) / 0.4; return u > 1 ? null : <g {...st(8)} stroke={PINKD}>{Array.from({length: 9}, (_, i) => { const a = i * 0.7; return <path key={i} d={`M${Math.cos(a) * (30 + 60 * u)} ${Math.sin(a) * (30 + 60 * u)} L${Math.cos(a) * (60 + 90 * u)} ${Math.sin(a) * (60 + 90 * u)}`} />; })}</g>; },
  needle: (e) => <g transform={`rotate(${e.rot ?? -14})`}><path d="M0 0 L300 -13 Q330 0 300 13Z" fill="#d5dbe3" {...st(7)} /><ellipse cx={288} cy={0} rx={16} ry={5} fill={INK} />
    {e.sub !== 'bare' && <g {...st(9)}><path d="M330 -120 L900 -150 V170 L330 120Z" fill="#23252d" /><path d="M296 -96 L346 -104 V112 L296 98Z" fill="#fff" /><path d="M300 -84 Q216 -100 176 -52 Q150 -30 178 -16 L236 -12 Q170 0 176 24 Q184 44 240 36 Q210 60 232 78 Q262 96 302 84Z" fill="#f3c9a2" /></g>}</g>,
  // money
  coin: (e) => <g {...st(7)}><circle r={(e.w ?? 60) / 2} fill="#ffd23f" /><circle r={(e.w ?? 60) / 2 - 10} fill="none" strokeWidth={3} opacity={0.5} /><T s={(e.w ?? 60) * 0.55} y={(e.w ?? 60) * 0.19}>{e.text ?? '$'}</T></g>,
  notes: (e, t) => { // n notes fly from here to `to`, one after the other over dur (loop if dash)
    const [x2, y2] = e.to ?? [600, -200], n = e.n ?? 8, D = e.dur ?? 2; return <>{Array.from({length: n}, (_, i) => { let u = (t - e.at - (i / n) * D) / 0.9; if (e.dash) u = ((u % (D / 0.9)) + D / 0.9) % (D / 0.9); if (u < 0 || u > 1) return null; const sp = (rn(i) - 0.5) * 120; const kd = e.sub === 'mix' ? ['book', 'pic', 'note'][i % 3] : e.sub, X = x2 * u, Y = y2 * u - 220 * u * (1 - u) + sp * u; return kd === 'book' || kd === 'pic' ? <g key={i} transform={`translate(${X} ${Y}) rotate(${i * 40 + 160 * u}) scale(${e.size ?? 1})`}>{kd === 'book' ? <Book c={['#e2574c', '#4d7fb8', '#3aa17e', '#f7c56b'][i % 4]} /> : <Pic />}</g> : <Note key={i} x={X} y={Y} r={i * 40 + 200 * u} s={e.size ?? 1} />; })}</>; },
  bigbill: (e) => { const w = e.w ?? 300, h = w * 0.48; return <g {...st(8)}><path d={`M${-w / 2} ${-h / 2 + 4} L${w / 2} ${-h / 2} L${w / 2 - 3} ${h / 2} L${-w / 2 + 3} ${h / 2 + 3}Z`} fill={e.fill ?? '#a9deb0'} /><path d={`M${-w / 2 + 16} ${-h / 2 + 18} H${w / 2 - 16} V${h / 2 - 14} H${-w / 2 + 16}Z`} fill="none" strokeWidth={4} opacity={0.5} /><Lines text={e.text ?? '$1'} s={e.size ?? h * 0.55} /></g>; },
  cheque: (e) => <g {...st(9)}><path d="M-330 -136 L332 -142 L328 138 L-326 142Z" fill="#f3fbe9" /><path d="M-290 -92 H-60 M-290 70 H-120 M90 84 q30 -40 56 -4 q24 30 50 -14 q20 -20 60 10" fill="none" strokeWidth={6} opacity={0.6} /><T s={104} y={34}>{e.text}</T></g>,
  counter: (e, _t, _k, v) => { const s = e.size ?? 120, tx = (e.text ?? '$#').replace('#', fmt(v, e.n ?? 0)), w = e.w ?? 900; return <g {...st(10)}><path d={`M${-w / 2} ${-s * 0.85} L${w / 2} ${-s * 0.9} L${w / 2 - 4} ${s * 0.85} L${-w / 2 + 4} ${s * 0.88}Z`} fill="#1d2433" /><T s={s} y={s * 0.36} c="#ff5a4d">{tx}</T>{e.sub && <T s={s * 0.36} y={s * 1.4} c="#fff" o={9}>{e.sub}</T>}</g>; },
  fig: (e) => <g><Lines text={e.text} s={e.size ?? 130} c={e.color ?? '#ffd23f'} o={22} />{e.sub && <T s={44} y={(e.size ?? 130) * 0.62 + 44} c="#fff" o={12}>{e.sub}</T>}</g>,
  till: (_e, _t, _k, v) => <g {...st(8)}><path d="M-130 -150 L-100 -270 H100 L130 -150Z" fill="#6d7788" /><rect x={-74} y={-330} width={148} height={64} fill="#1d2433" /><rect x={-150} y={-152} width={300} height={152} fill="#8a95a5" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-62 + (i % 3) * 62} cy={-226 + Math.floor(i / 3) * 42} r={12} fill="#fff8e6" strokeWidth={5} />)}<g transform={`translate(0 ${v * 44})`}><rect x={-168} y={-104} width={336} height={84} fill="#5a6474" /><path d="M-34 -62 H34" strokeWidth={14} /></g></g>,
  // signs and labels
  label: (e) => { const s = e.size ?? 30, w = Math.max(...(e.text ?? '').split('\n').map((l) => l.length)) * s * 0.56 + 44, n = (e.text ?? '').split('\n').length; return <g><path d={`M${-w / 2} ${-n * s * 0.72 - 4} L${w / 2} ${-n * s * 0.72 - 8} L${w / 2 - 3} ${n * s * 0.72 + 6} L${-w / 2 + 3} ${n * s * 0.72 + 3}Z`} fill={e.fill ?? '#fffaf0'} {...st(5)} /><Lines text={e.text} s={s} /></g>; },
  sign: (e) => { const w = e.w ?? 420, h = e.h ?? 130; return <g transform={`rotate(${e.rot ?? -1.5})`} {...st(8)}><path d={`M${-w / 2} ${-h / 2 + 4} L${w / 2} ${-h / 2} L${w / 2 - 4} ${h / 2} L${-w / 2 + 4} ${h / 2 - 3}Z`} fill={e.fill ?? '#fff8e6'} /><Lines text={e.text} s={e.size ?? 48} c={e.color} y={e.sub ? -h * 0.13 : 0} />{e.sub && <T s={(e.size ?? 48) * 0.62} y={h * 0.36} c={e.color}>{e.sub}</T>}</g>; },
  post2: (e) => { const w = e.w ?? 380, y = -(e.h ?? 420); return <g {...st(8)}><path d={`M-14 0 V${y - 40} H14 V0Z`} fill="#8a5a34" /><path d={`M${w / 2} ${y - 60} H${-w / 2} L${-w / 2 - 60} ${y} L${-w / 2} ${y + 60} H${w / 2}Z`} fill={e.fill ?? '#fff8e6'} /><g transform={e.flip ? 'scale(-1 1)' : undefined}><Lines text={e.text} s={e.size ?? 44} y={y} /></g></g>; },
  day: (e) => <g {...st(8)}><rect x={-170} y={-120} width={340} height={270} fill="#fff" /><path d="M-170 -120 H170 V-44 H-170Z" fill="#e2574c" />{[-90, 90].map((x) => <path key={x} d={`M${x} -146 V-98`} strokeWidth={14} />)}<T s={34} y={-68} c="#fff">{e.sub ?? 'NOVEMBER 2023'}</T><T s={e.size ?? 66} y={74}>{e.text}</T></g>,
  tag: (e) => { const s = e.size ?? 54, w = (e.text ?? '').length * s * 0.62 + 70; return <g {...st(7)}><path d={`M0 0 Q14 -36 44 -34`} fill="none" /><g transform="translate(40 -34) rotate(8)"><path d={`M0 0 L34 ${-s * 0.75} H${w} V${s * 0.75} H34Z`} fill={e.fill ?? '#ffd23f'} /><circle cx={30} cy={0} r={8} fill="#fff" strokeWidth={5} /><T s={s} x={w / 2 + 20} y={s * 0.35}>{e.text}</T></g></g>; },
  // restaurant
  buffet: (e, t, _k, v) => { const w = e.w ?? 760; return <g {...st(8)}><path d={`M${-w / 2} -170 H${w / 2} L${w / 2 - 14} 0 H${-w / 2 + 14}Z`} fill="#fff8e6" /><path d={`M${-w / 2 - 20} -196 H${w / 2 + 20} V-160 H${-w / 2 - 20}Z`} fill="#8a5a34" />
    {Array.from({length: 5}, (_, i) => { const x = -w / 2 + 90 + i * ((w - 180) / 4), a = 1 - cl(v * 5 - i), b = cl(v * 5 - i); return <g key={i} transform={`translate(${x} -198)`}>{a > 0 && <g transform={`scale(${a})`}><path d="M-58 0 H58 L44 14 H-44Z" fill="#d5dbe3" />{[<path key="0" d="M-40 0 Q-30 -56 4 -52 Q46 -50 42 0Z" fill="#c8552d" />, <g key="1"><circle cx={-20} cy={-20} r={20} fill="#e2574c" /><circle cx={20} cy={-20} r={20} fill="#e2574c" /><circle cx={0} cy={-46} r={20} fill="#e2574c" /></g>, <path key="2" d="M-44 0 L-6 -62 L46 0Z" fill="#ffd23f" />, <path key="3" d="M-46 0 Q-46 -40 0 -40 Q46 -40 46 0Z" fill="#7cc47f" />, <g key="4"><rect x={-36} y={-44} width={72} height={44} fill="#f79ab9" /><path d="M0 -44 V-66" /></g>][i]}</g>}
      {b > 0 && <g transform={`translate(0 ${-14 + 5 * Math.sin(t * 4 + i)}) scale(${b})`}><path d="M-62 -96 Q-62 -118 -40 -118 H44 Q66 -118 66 -96 V-52 Q66 -30 44 -30 H-14 L-38 0 L-36 -30 H-40 Q-62 -30 -62 -52Z" fill={i % 2 ? '#10a37f' : '#fff'} />{[-28, 2, 32].map((q) => <circle key={q} cx={q} cy={-74} r={8} fill={i % 2 ? '#fff' : INK} stroke="none" />)}</g>}</g>; })}</g>; },
  plates: (e, t, _k, v, v2) => <g transform={`rotate(${v})`}>{Array.from({length: Math.round((e.n ?? 16) * v2)}, (_, i) => { const x = i * i * v * 0.09 + ((i * 7) % 5) * 3 - 6; return <g key={i} {...st(6)}><path d={`M${x - 74} ${-i * 25 - 22} H${x + 74} Q${x + 52} ${-i * 25} ${x + 30} ${-i * 25} H${x - 30} Q${x - 52} ${-i * 25} ${x - 74} ${-i * 25 - 22}Z`} fill={i % 4 === 1 ? '#bfe0ee' : '#fff'} />{i % 5 === 2 && <circle cx={x + 40} cy={-i * 25 - 26} r={6} fill="#c8552d" strokeWidth={3} />}</g>; })}</g>,
  table: (e) => { const w = e.w ?? 300, h = e.h ?? 170; return <g {...st(8)}><path d={`M${-w / 2 + 30} ${-h} L${-w / 2 + 20} 0 M${w / 2 - 30} ${-h} L${w / 2 - 20} 0`} strokeWidth={18} />{e.sub === 'cloth' && <path d={`M${-w / 2} ${-h} H${w / 2} L${w / 2 + 6} ${-h + 90} q-30 24 -60 0 t-60 0 t-60 0 H${-w / 2 - 6}Z`} fill="#fff" />}<path d={`M${-w / 2 - 14} ${-h - 22} H${w / 2 + 14} L${w / 2 + 10} ${-h + 8} H${-w / 2 - 10}Z`} fill={e.fill ?? '#8a5a34'} /></g>; },
  velvet: (e) => { const w = e.w ?? 420; return <g {...st(8)}>{[-w / 2, w / 2].map((x) => <g key={x}><path d={`M${x} 0 V-170`} strokeWidth={14} stroke="#b8860b" /><circle cx={x} cy={-178} r={16} fill="#ffd23f" /><path d={`M${x - 34} 0 h68`} strokeWidth={14} /></g>)}<path d={`M${-w / 2} -160 Q0 -70 ${w / 2} -160`} fill="none" stroke={INK} strokeWidth={30} /><path d={`M${-w / 2} -160 Q0 -70 ${w / 2} -160`} fill="none" stroke="#c1121f" strokeWidth={18} /></g>; },
  oven: (e, t, _k, v) => <g {...st(8)}><path d="M-110 -240 H110 V0 H-110Z" fill="#8a95a5" /><rect x={-82} y={-164} width={164} height={122} rx={10} fill={v > 0.5 ? '#ffb03a' : '#2b303c'} />{v > 0.5 && <path d={`M-50 -48 q10 -50 ${26 + 5 * Math.sin(t * 13)} -78 q10 34 26 12 q30 30 20 66Z`} fill="#e63917" />}{[-60, -20, 20, 60].map((x) => <circle key={x} cx={x} cy={-204} r={11} fill={v > 0.5 ? '#e63946' : '#fff8e6'} strokeWidth={5} />)}{e.text && <Lines text={e.text} s={26} c="#fff" o={7} y={-20} />}</g>,
  slip: (e) => <g transform={`rotate(${e.rot ?? -3})`} {...st(6)}><path d="M-130 -90 L130 -94 L126 84 l-22 14 l-22 -14 l-22 14 l-22 -14 l-22 14 l-22 -14 l-22 14 l-22 -14 l-22 14 l-22 -14 L-128 84Z" fill="#fff" /><T s={26} y={-52} c="#999">{e.sub ?? 'ORDER'}</T><Lines text={e.text} s={e.size ?? 38} y={14} /></g>,
  poster: (e) => <g {...st(8)}><rect x={-130} y={-180} width={260} height={360} fill="#5fb3c9" /><path d="M-130 120 L-40 0 L30 80 L80 30 L130 90 V180 H-130Z" fill="#3a7f5c" strokeWidth={6} /><circle cx={60} cy={-90} r={36} fill="#ffd23f" strokeWidth={6} /><Lines text={e.text} s={36} c="#fff" o={9} y={-140} /></g>,
  hatch: () => <g {...st(9)}><rect x={-260} y={-200} width={520} height={300} fill="#ffe9b0" /><path d="M-300 100 H300 V146 H-300Z" fill="#8a5a34" /></g>,
  receipt: (e, _t, _k, v) => { const w = e.w ?? 120; return v < 4 ? null : <g {...st(6)}><path d={`M${-w / 2} 0 H${w / 2} V${v} l${-w / 6} 12 l${-w / 6} -12 l${-w / 6} 12 l${-w / 6} -12 l${-w / 6} 12 l${-w / 6} -12Z`} fill="#fff" />{Array.from({length: Math.max(0, Math.floor((v - 10) / 26))}, (_, i) => <path key={i} d={`M${-w / 2 + 14} ${v - 22 - i * 26} h${w * 0.36} M${w / 2 - 14 - w * 0.2} ${v - 22 - i * 26} h${w * 0.2}`} stroke={i % 3 ? '#a9a9a9' : '#c1121f'} strokeWidth={6} />)}</g>; },
  ribbon: (e, _t, k) => <g fill="none" strokeLinecap="butt" strokeLinejoin="round">{[[INK, 78], ['#fff', 64]].map(([c, w]) => <path key={c} d={e.d} pathLength={1} stroke={c as string} strokeWidth={w as number} strokeDasharray="1 1" strokeDashoffset={1 - k} />)}<path d={e.d} stroke="#c9c9c9" strokeWidth={34} strokeDasharray="6 26" opacity={k > 0.98 ? 1 : 0} /></g>,
  clap: (_e, _t, _k, v) => <g {...st(8)}><path d="M-190 -90 H190 V140 H-190Z" fill="#23252d" /><g transform={`rotate(${-28 * v} -190 -90)`}><path d="M-190 -146 H190 V-94 H-190Z" fill="#fff" />{[-150, -60, 30, 120].map((x) => <path key={x} d={`M${x} -146 h44 l-30 52 h-44Z`} fill={INK} stroke="none" />)}</g><T s={60} y={22} c="#fff">ACTED</T><T s={60} y={92} c="#fff">SCENE</T></g>,
  // office, board, corridor
  pc: (e, t, _k, v, v2) => { const o = v * 74; return <g transform={`rotate(${1.5 * Math.sin(t * 9) * v2})`} {...st(9)}><path d="M-70 -30 H72 L104 0 H-100Z" fill="#6d7788" /><path d="M-180 -330 L182 -336 L178 -28 L-176 -26Z" fill="#dfe5ea" /><path d="M-150 -304 L152 -308 L148 -62 L-146 -58Z" fill="#233a52" />
    {[-62, 62].map((x) => <g key={x}><circle cx={x} cy={-236} r={32} fill="#fff" strokeWidth={6} /><circle cx={x + 7 * Math.sin(t * 1.3)} cy={-234 + v * 8} r={13} fill={INK} stroke="none" /><path d={`M${x - 34} ${-276 + v2 * 10} L${x + 34} ${-276 - (x < 0 ? -1 : 1) * v2 * 10}`} strokeWidth={9} stroke="#fff" /></g>)}
    <path d={`M-92 -150 Q0 ${-168 - o * 0.3} 92 -150 Q${80 + o * 0.2} ${-118 + o} 0 ${-116 + o} Q${-80 - o * 0.2} ${-118 + o} -92 -150Z`} fill="#7a1f2b" stroke="#fff" strokeWidth={6} />{v > 0.25 && <path d="M-60 -152 l14 24 l14 -26 l14 26 l14 -27 l14 26 l14 -25 l14 24 l12 -22Z" fill="#fff" stroke="none" />}<T s={24} y={-6}>{e.text}</T></g>; },
  throne: (e) => <g {...st(9)}><path d="M-150 -40 Q-190 -470 0 -480 Q190 -470 150 -40Z" fill={e.fill ?? '#a63d2f'} /><path d="M-196 -230 Q-140 -250 -128 -190 V0 H-200Z M196 -230 Q140 -250 128 -190 V0 H200Z" fill="#8a2f24" />{[[0, -390], [-60, -320], [60, -320], [0, -250]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill="#ffd23f" strokeWidth={4} />)}</g>,
  thronef: () => <g {...st(9)}><path d="M-130 -150 H130 V-10 H-130Z" fill="#c24e3d" /><path d="M-120 -10 V20 M120 -10 V20" strokeWidth={20} /></g>,
  door: (e, _t, _k, v) => { const w = 260, q = 1 - v * 0.75; return <g {...st(9)}><path d={`M${-w / 2} 0 V-480 H${w / 2} V0Z`} fill={e.color ?? '#2b2d42'} /><g transform={`translate(${-w / 2} 0) scale(${q} 1)`}><path d={`M0 0 V-480 L${w} ${-480 - v * 26} V${v * 26}Z`} fill={e.fill ?? '#a8643c'} />{e.sub !== 'nohandle' && <circle cx={w - 40} cy={-230} r={15} fill="#ffd23f" />}</g>{e.text && <g transform="translate(0 -530)"><rect x={-90} y={-34} width={180} height={62} fill="#3aa17e" strokeWidth={6} /><T s={40} y={12} c="#fff">{e.text}</T></g>}</g>; },
  handle: () => <g {...st(7)}><path d="M-6 0 H34" strokeWidth={16} /><circle cx={44} r={18} fill="#ffd23f" /></g>,
  shutter: (e, _t, _k, v) => <g {...st(9)}><rect x={-230} y={-560} width={460} height={330} fill="#2b2d42" /><clipPath id="shut6"><rect x={-230} y={-560} width={460} height={330} /></clipPath><g clipPath="url(#shut6)"><g transform={`translate(0 ${-330 * (1 - v)})`}><rect x={-230} y={-560} width={460} height={326} fill="#9aa4b5" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-230 ${-500 + i * 60} H230`} strokeWidth={5} />)}<Lines text={e.text} s={54} c="#fff" o={11} y={-390} /></g></g><path d="M-270 -232 H270 V0 H-270Z" fill="#8a5a34" /><T s={46} y={-100} c="#ffe9b0">COURT</T></g>,
  file: (e) => <g {...st(7)} transform={`rotate(${e.rot ?? 0})`}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-92 + i * 3} ${-i * 15 - 14} H${92 - i * 2} V${-i * 15} H${-92 + i * 3}Z`} fill={i % 2 ? '#fff' : '#ffe08a'} strokeWidth={5} />)}<path d="M-96 -78 H96 V-98 H-96Z" fill="#e2574c" />{e.text && <T s={30} y={-112} c="#fff" o={9}>{e.text}</T>}</g>,
  cap: (e) => <g {...st(7)}><path d="M-84 0 Q-90 -92 2 -94 Q92 -92 86 0Z" fill="#d62828" /><path d="M-82 -8 Q-138 -12 -158 10 Q-110 18 -56 6Z" fill="#a81e1e" /><T s={44} y={-24} c="#fff" o={7}>{e.text ?? 'CEO'}</T></g>,
  letter: (e, _t, _k, v) => { const L = v, h = e.h ?? 210; return L < 8 ? null : <g {...st(7)}><path d={`M0 0 H${L} V${h} H0Z`} fill="#fffdf2" /><circle cx={L} cy={h / 2} r={0} /><path d={`M${L} -8 q34 ${h / 2} 0 ${h + 16} q-34 ${-h / 2} 0 ${-h - 16}Z`} fill="#e9dfc4" />{L > 300 && <T s={34} x={150} y={50}>LETTER</T>}{Array.from({length: Math.max(0, Math.floor((L - 60) / 62) * 3)}, (_, i) => { const x = 30 + Math.floor(i / 3) * 62, y = 78 + (i % 3) * 42; return x < 260 && i % 3 === 0 ? null : <path key={i} d={`M${x} ${y} q8 ${-20 - 8 * rn(i)} 14 0 t12 -4 t${10 + 8 * rn(i + 9)} ${4 - 8 * rn(i + 3)}`} fill="none" stroke="#27408b" strokeWidth={5} />; })}</g>; },
  arm: (e) => <g {...st(8)}><path d={`M0 0 L${e.w ?? 40} ${e.h ?? 240} h74 L64 0Z`} fill={e.fill ?? '#6f7074'} /><circle cx={30} cy={-12} r={36} fill="#fff" /><path d="M6 -40 L-34 -74" stroke="#1d3557" strokeWidth={12} /></g>,
  button: (e, _t, _k, v) => <g {...st(8)}><path d="M-120 -30 H120 L132 0 H-132Z" fill="#6d7788" /><path d={`M-88 -30 V${-72 + v * 26} Q0 ${-104 + v * 26} 88 ${-72 + v * 26} V-30Z`} fill="#e63946" /><T s={e.size ?? 34} y={-46 + v * 14} c="#fff" o={8}>{e.text}</T></g>,
  mug: (_e, t, _k, v) => <g transform={`translate(${v * 4 * Math.sin(t * 60)} 0)`} {...st(7)}><path d="M-40 -84 H40 L34 0 H-34Z" fill="#fff" /><path d="M40 -66 q36 4 28 30 q-8 20 -32 14" fill="none" /><ellipse cx={0} cy={-84} rx={40} ry={9} fill="#6b3b1f" />{v > 0.3 && [0, 1, 2].map((i) => <circle key={i} cx={-24 + i * 24} cy={-104 - 24 * Math.abs(Math.sin(t * 9 + i))} r={7} fill="#6b3b1f" strokeWidth={4} />)}</g>,
  // shop, street, buildings
  shop: (e) => { const w = e.w ?? 560; return <g {...st(8)}><path d={`M${-w / 2} -210 H${w / 2} V0 H${-w / 2}Z`} fill={e.fill ?? '#3aa17e'} /><path d={`M${-w / 2 - 24} -240 H${w / 2 + 24} V-200 H${-w / 2 - 24}Z`} fill="#8a5a34" /><Lines text={e.text} s={e.size ?? 48} c="#fff" o={10} y={-100} /></g>; },
  building: (e, _t, _k, v) => { const w = e.w ?? 380, n = Math.max(1, Math.round(v / 74)), h = v / n; return v < 10 ? null : <g {...st(7)}>{Array.from({length: n}, (_, i) => <g key={i}><path d={`M${-w / 2 + ((i * 7) % 5) * 3} ${-(i + 1) * h} h${w} v${h} h${-w}Z`} fill={i % 2 ? '#d6a76a' : e.fill ?? '#c98f52'} />{[0, 1, 2, 3].map((q) => <rect key={q} x={-w / 2 + 34 + q * (w - 60) / 4} y={-(i + 1) * h + 18} width={46} height={h - 34} fill="#fff3c4" strokeWidth={4} />)}</g>)}{e.text && <g transform={`translate(0 ${-v - 40})`}><path d={`M${-w / 2 - 20} -46 H${w / 2 + 20} V40 H${-w / 2 - 20}Z`} fill={e.color ?? '#d97757'} /><T s={56} y={18} c="#fff" o={10}>{e.text}</T></g>}</g>; },
  crate: (e) => <g {...st(6)} transform={`scale(${e.size ?? 1})`}><path d="M10 -78 q-8 -34 12 -38 q18 6 4 38Z M-34 -78 v-20 h26 v20" fill="#7cc47f" /><path d="M-54 -78 H54 L50 0 H-50Z" fill="#d6a76a" /><path d="M-16 -46 H16" /></g>,
  keys: (_e, t) => <g transform={`rotate(${9 * Math.sin(t * 7)})`} {...st(6)}><circle r={26} fill="none" strokeWidth={8} />{[-34, 0, 34].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 26 V84 M0 70 h15 M0 54 h12" strokeWidth={9} stroke="#c99a1d" /><circle cy={34} r={12} fill="#ffd23f" strokeWidth={5} /></g>)}</g>,
  socket: (e, _t, _k, v) => <g {...st(8)}><rect x={-60} y={-60} width={120} height={120} rx={12} fill="#fff" /><circle cx={-20} r={8} fill={INK} /><circle cx={20} r={8} fill={INK} />{e.text && <T s={28} y={100} c="#fff" o={8}>{e.text}</T>}{v > 0.5 && <path d="M-36 -30 H36 V34 H-36Z" fill="#2b303c" />}</g>,
  suitcase: (e) => <Suit e={e} />,
  tray: () => <g {...st(6)}><path d="M-120 0 H120 L104 22 H-104Z" fill="#8a95a5" />{[-72, -24, 24, 72].map((x) => <g key={x}><rect x={x - 20} y={-36} width={40} height={36} fill="#76b900" /><rect x={x - 9} y={-26} width={18} height={16} fill="#2b3a1a" strokeWidth={3} /></g>)}</g>,
  // kitchen
  wall: (_e, _t, _k, v) => <g>{Array.from({length: 40}, (_, i) => { const r = Math.floor(i / 5), c = i % 5, b = cl(v * 1.4 - rn(i) * 0.4), x = -200 + c * 84 + (r % 2) * 40, y = -44 - r * 46; return <rect key={i} x={x + b * (rn(i + 5) - 0.3) * 420} y={y + b * (-y - 40 - rn(i) * 50)} width={80} height={42} rx={4} fill={i % 3 ? '#c9695c' : '#b5564a'} {...st(6)} transform={`rotate(${b * 160 * (rn(i) - 0.5)} ${x + 40} ${y + 21})`} />; })}</g>,
  newkit: (e, _t, _k, v) => <g transform={`scale(1 ${Math.max(0.01, v)})`} {...st(8)}><path d="M-330 0 V-470 H330 V0Z" fill={e.fill ?? '#6fd0c0'} /><path d="M-370 -470 L0 -600 L370 -470Z" fill="#e2574c" /><rect x={-270} y={-400} width={150} height={120} fill="#fff3c4" /><rect x={120} y={-400} width={150} height={120} fill="#fff3c4" /><path d="M-80 0 V-260 H80 V0Z" fill="#8a5a34" /><Lines text={e.text} s={50} c="#fff" o={11} y={-440} /></g>,
  hammer: (e) => <g transform={`rotate(${e.rot ?? 0})`} {...st(8)}><path d="M0 40 V-190" strokeWidth={26} /><path d="M0 40 V-190" stroke="#b98a5e" strokeWidth={13} /><path d="M-66 -250 H66 V-176 H-66Z" fill="#6d7788" /></g>,
  smoke: (_e, t) => <g>{[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 0.5 + i / 6) % 1; return <circle key={i} cx={30 * Math.sin(i * 2 + u * 4) + 40 * u} cy={-260 * u} r={22 + 46 * u} fill="#6f7074" {...st(5)} opacity={0.85 * (1 - u)} />; })}</g>,
  // fair
  carousel: (e, t) => { const w = e.w ?? 1300; return <g {...st(9)}><path d={`M${-w / 2 - 40} 0 H${w / 2 + 40} V46 H${-w / 2 - 40}Z`} fill="#e2574c" /><path d={`M${-w / 2} -600 H${w / 2} L${w / 2 + 40} -520 H${-w / 2 - 40}Z`} fill="#ffd23f" /><path d={`M${-w / 2} -600 L0 -790 L${w / 2} -600Z`} fill="#e2574c" />{Array.from({length: 13}, (_, i) => <circle key={i} cx={-w / 2 + i * w / 12} cy={-548} r={13} fill={(Math.floor(t * 4) + i) % 2 ? '#fff' : '#ff9f1c'} strokeWidth={5} />)}<path d="M-34 -520 V0 H34 V-520Z" fill="#fff8e6" /></g>; },
  horse: (e) => <g {...st(8)}><path d="M0 -520 V120" strokeWidth={14} stroke="#ffd23f" /><path d="M-130 -10 Q-150 -90 -60 -86 H50 Q80 -90 96 -160 Q104 -200 150 -190 L206 -152 Q210 -122 176 -124 L148 -128 Q140 -40 96 -6 L128 78 L92 84 L62 6 H-60 L-88 84 L-124 78 L-104 0Z" fill={e.fill ?? '#fff'} /><path d="M96 -160 Q70 -190 110 -214 L140 -192 M-130 -30 q-50 20 -36 80" fill={e.color ?? '#e2574c'} /><circle cx={158} cy={-164} r={6} fill={INK} /></g>,
  booth: (e, _t, _k, v) => <g {...st(8)}><path d="M-130 0 V-380 H130 V0Z" fill="#4d7fb8" /><path d="M-160 -380 L0 -470 L160 -380Z" fill="#ffd23f" /><rect x={-88} y={-330} width={176} height={150} fill="#2b2d42" /><T s={40} y={-100} c="#fff" o={9}>{e.text ?? 'TICKETS'}</T><g transform={`translate(90 -44) rotate(${v * 70 - 35})`}><path d="M0 0 V-50" strokeWidth={14} /><circle cy={-54} r={13} fill="#e63946" /></g></g>,
  lemon: (e) => <g {...st(8)}><path d="M-170 -500 L170 -506 L200 -410 H-200Z" fill="#ffd23f" />{[-130, -10, 110].map((x) => <path key={x} d={`M${x} -502 h46 l8 92 h-58Z`} fill="#fff" strokeWidth={5} />)}<path d="M-160 -410 V-190 M160 -410 V-190" strokeWidth={14} /><path d="M-190 -200 H190 V0 H-190Z" fill="#e8b04a" /><Lines text={e.text ?? 'LEMONADE'} s={52} y={-100} /><g transform="translate(-60 -200)"><path d="M-34 -78 H34 L28 0 H-28Z" fill="#fff6a8" /><circle cx={26} cy={-80} r={18} fill="#ffe14d" strokeWidth={5} /></g></g>,
  photo: (e) => <g {...st(7)} transform={`rotate(${e.rot ?? -5})`}><rect x={-120} y={-100} width={240} height={210} fill="#fff" /><rect x={-98} y={-80} width={196} height={138} fill="#bfe3f5" strokeWidth={5} /><g transform="translate(0 44) scale(0.5)"><Suit e={{...e, text: e.text ?? '$', w: 260, h: 170, fill: '#76b900', size: 60}} /></g></g>,
  thumb: (e) => <g transform={`rotate(${e.rot ?? 0})`} {...st(10)}><path d="M120 -80 H620 V150 H120Z" fill="#23252d" /><path d="M96 -90 H140 V160 H96Z" fill="#fff" /><path d="M100 -70 Q40 -90 40 -190 Q40 -240 0 -236 Q-34 -230 -34 -180 V-100 H-90 Q-130 -96 -126 -60 Q-140 -30 -118 -10 Q-130 24 -106 44 Q-114 84 -76 96 L100 130Z" fill="#76b900" /></g>,
  // summit
  pizza: (e, _t, _k, v) => <g {...st(8)}><g transform={`translate(${v * 210} ${-v * 60}) rotate(${v * 12})`}><path d="M0 0 L176 -48 Q190 0 176 48Z" fill="#ffd166" /><path d="M172 -52 Q200 0 172 52" fill="none" strokeWidth={22} stroke="#b97f42" /><circle cx={120} cy={4} r={17} fill="#d62828" strokeWidth={5} /></g><path d="M176 -48 A182 182 0 1 0 176 48 L0 0Z" fill="#ffd166" /><path d="M176 -48 A182 182 0 1 0 176 48" fill="none" stroke="#b97f42" strokeWidth={20} />{[[-90, -70], [-30, 90], [-110, 40], [30, -110], [-10, -30]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={19} fill="#d62828" strokeWidth={5} />)}{e.text && <T s={40} c="#fff" o={9} y={250}>{e.text}</T>}</g>,
  whistle: (e, t) => { const b = t - e.at - (e.n ?? 0); return <g {...st(6)}><circle r={22} fill="#ffd23f" /><path d="M0 -22 H52 V-4 H14" fill="#ffd23f" />{b > 0 && b < 0.9 && [0, 1, 2].map((i) => <path key={i} d={`M${72 + i * 24} ${-30 - i * 10} q14 18 0 ${38 + i * 20}`} fill="none" strokeWidth={8} />)}</g>; },
  hat: (_e, _t, _k, v) => <g {...st(8)}>{Array.from({length: Math.round(v * 12)}, (_, i) => <Note key={i} x={-64 + ((i * 47) % 130)} y={-96 - Math.floor(i / 4) * 22} r={((i * 53) % 60) - 30} s={0.8} />)}<path d="M-96 -92 H96 L78 0 H-78Z" fill="#2b2d42" /><path d="M-96 -92 H96" strokeWidth={14} /><path d="M-150 -96 Q0 -66 150 -96 Q120 -112 96 -96 Q0 -84 -96 -96 Q-120 -112 -150 -96Z" fill="#3d4160" /></g>,
  meter: (e, _t, _k, v) => { const a = (-90 + 180 * cl(v, 0, 1.08)) * Math.PI / 180; return <g {...st(8)}><path d="M-190 0 A190 190 0 0 1 190 0Z" fill="#fff" />{[['#7cc47f', 180, 120], ['#ffd23f', 120, 60], ['#e63946', 60, 0]].map(([c, a1, a2]) => { const p = (q: number, r: number) => `${r * Math.cos(+q * Math.PI / 180)} ${-r * Math.sin(+q * Math.PI / 180)}`; return <path key={c} d={`M${p(+a1, 170)} A170 170 0 0 1 ${p(+a2, 170)} L${p(+a2, 110)} A110 110 0 0 0 ${p(+a1, 110)}Z`} fill={c as string} strokeWidth={5} />; })}<path d={`M0 0 L${150 * Math.sin(a)} ${-150 * Math.cos(a)}`} strokeWidth={13} /><circle r={17} fill={INK} />{e.text && <T s={44} y={62} c="#fff" o={10}>{e.text}</T>}</g>; },
  rail: (_e, _t, _k, v) => <g {...st(8)}><path d="M-20 0 H560" strokeWidth={26} stroke="#6d7788" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${20 + i * 125} -20 V20`} strokeWidth={9} stroke={i <= v + 0.01 ? '#e63946' : INK} />)}</g>,
  sack: (e) => <g {...st(8)}><path d="M-80 0 Q-110 -90 -34 -140 L-50 -176 H50 L34 -140 Q110 -90 80 0Z" fill="#d6b88a" /><path d="M-36 -140 H36" strokeWidth={10} /><T s={64} y={-44}>{e.text ?? '$'}</T></g>,
  shirtb: () => <g {...st(6)}><circle r={26} fill="#fff" />{[[-8, -8], [8, -8], [-8, 8], [8, 8]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={4} fill={INK} stroke="none" />)}</g>,
  icon: (e) => <g {...st(7)}><circle r={92} fill="#fff8e6" />{e.text === 'chip' ? <><rect x={-46} y={-40} width={92} height={80} rx={8} fill="#76b900" />{[-24, 0, 24].map((q) => <path key={q} d={`M${q} -40 v-16 M${q} 40 v16`} />)}<T s={62} y={22} c="#fff" o={9}>?</T></> : e.text === 'chair' ? <path d="M-34 -58 H34 V8 H-34Z M-44 8 H44 V28 H-44Z M0 28 V54 M-30 62 L0 50 L30 62" fill="#8d86b8" /> : <><path d="M-52 -48 H46 V50 H-52Z" fill="#4d7fb8" /><path d="M-36 -48 V50" /><T s={52} x={8} y={18} c="#fff" o={7}>§</T></>}</g>,
  // sofa, phone, people
  sofa: (e) => <g {...st(9)}><path d="M-560 -330 Q-570 -390 -500 -390 H500 Q570 -390 560 -330 V-60 H-560Z" fill={e.fill ?? '#3f7f8c'} /><path d="M-190 -386 V-150 M190 -386 V-150" strokeWidth={6} /><path d="M-560 -170 H560 V-40 H-560Z" fill="#569aa8" /><path d="M-640 -250 Q-560 -290 -540 -220 V0 H-650Z M640 -250 Q560 -290 540 -220 V0 H650Z" fill="#33707c" /></g>,
  phone2: (e, _t, k) => <g {...st(9)}><rect x={-170} y={-300} width={340} height={600} rx={44} fill="#23252d" /><rect x={-148} y={-262} width={296} height={524} rx={22} fill="#f6f7fb" strokeWidth={5} /><T s={30} y={-212} c="#10a37f">ChatGPT</T><path d="M-126 -160 H126 V20 H-126Z" fill="#d7f0e8" strokeWidth={5} /><Lines text={(e.text ?? '').slice(0, Math.ceil((e.text ?? '').length * k))} s={36} y={-70} /></g>,
  people: (e) => <g transform={`scale(${e.size ?? 1})`}>{Array.from({length: e.n ?? 10}, (_, i) => <g key={i} transform={`translate(${(i - ((e.n ?? 10) - 1) / 2) * 62} 0)`} opacity={i === (e.n ?? 10) - 1 || !e.dash ? 1 : 0.55}><Person /></g>)}</g>,
  clicks: (e, t) => { const n = e.n ?? 30, D = e.dur ?? 3; return <>{Array.from({length: n}, (_, i) => { const u = (t - e.at - D * Math.pow(i / n, 0.6)) / 0.7; return u < 0 || u > 1 ? null : <g key={i} opacity={1 - u}><T s={52} x={(rn(i) - 0.5) * (e.w ?? 1500)} y={(rn(i + 40) - 0.5) * (e.h ?? 500) - 80 * u} c="#fff" o={11}>click</T></g>; })}</>; },
  boom: (e, t) => { const u = cl((t - e.at) / 0.35); return u >= 1 ? null : <g {...st(9)}>{Array.from({length: 8}, (_, i) => { const a = i * 0.785 + 0.3; return <path key={i} d={`M${Math.cos(a) * 60 * (1 + u)} ${Math.sin(a) * 60 * (1 + u)} L${Math.cos(a) * 130 * (1 + u)} ${Math.sin(a) * 130 * (1 + u)}`} />; })}</g>; },
};
