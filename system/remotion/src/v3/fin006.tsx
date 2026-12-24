// Block D of 006: the finish of its sets and objects, drawn only in `Final-006` (Finish6 is on for that video alone: 007 also
// uses names of ext006.tsx and must not change). FIN6[kind] is drawn over the set, behind objects and people: quiet, tone on
// tone, so nothing competes with the action. `fit6` makes a sign, label, tag, day or box label fit its text (real glyph widths).
import React, {createContext} from 'react';
import {INK} from '../characters/style';
import type {El} from './kit';

export const Finish6 = createContext(false);

// Shantell Sans 800, advance width in 1/100 em for characters 32…126 (read from the font file, 2026-12-24)
const EM = '3431559970997128504952703253334670477070706370707070323270707054927863627268598272566569549980756478765862697199676365514651617035706454716142666831306836936866616456545066629259626255355570';
export const emW = (s: string) => [...s].reduce((a, c) => { const i = c.charCodeAt(0) - 32; return a + (i >= 0 && i < 95 ? +EM.slice(i * 2, i * 2 + 2) / 100 : c === '…' ? 0.92 : 0.65); }, 0);
const wide = (t: string | undefined, s: number) => Math.max(0, ...(t ?? '').split('\n').map(emW)) * s;

export const fit6 = (e: El): El => {
  const cap = (room: number, s: number) => { const w = wide(e.text, s); return w > room ? (s * room) / w : s; };
  switch (e.t) {
    case 'sign': { const s = e.size ?? 48, w = Math.max(e.w ?? 420, wide(e.text, s) + 60, wide(e.sub, s * 0.62) + 60); return {...e, w}; }
    case 'label': return {...e, w: wide(e.text, e.size ?? 30) + 50};
    case 'tag': return {...e, w: wide(e.text, e.size ?? 54) + 96};
    case 'card': return {...e, size: cap((e.w ?? 430) - 60, e.size ?? 84)};
    case 'day': return {...e, size: cap(290, e.size ?? 66)};
    case 'dbox': return {...e, n: cap(172, 30) /* .text size */, text: e.text ?? 'DONATIONS'};
    case 'pc': return {...e, color: '#fff'};
    default: return e;
  }
};
/** Objects that get the soft offset shadow. */
export const DROP6 = new Set(['sign', 'day', 'tag', 'label', 'qb', 'bigbill', 'receipt', 'post2', 'card', 'poster', 'dbox', 'pc', 'rack', 'oven', 'building', 'newkit', 'shop', 'suitcase', 'booth', 'crate', 'counter', 'till', 'sofa', 'jar', 'stack', 'cheque', 'phone2', 'file', 'globe', 'pizza', 'furnace', 'throne', 'buffet', 'photo', 'cap', 'mug', 'front2', 'meter', 'icon', 'clap']);

const X0 = -1400, WW = 4720;
const rn = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ln = (w: number, o = 1) => ({fill: 'none', stroke: INK, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, opacity: o});

/** Light from above, a darker top edge, the shade where wall and floor meet. h = floor line. */
const Light: React.FC<{h?: number; k?: number}> = ({h = 800, k = 1}) => (
  <g>
    <defs>
      <radialGradient id="f6-lit" gradientUnits="userSpaceOnUse" cx={960} cy={300} r={1250} gradientTransform="matrix(1 0 0 .62 0 114)"><stop offset="0" stopColor="#fff" stopOpacity={0.17} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
      <linearGradient id="f6-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1030" stopOpacity={0.2} /><stop offset="1" stopColor="#1a1030" stopOpacity={0} /></linearGradient>
      <linearGradient id="f6-gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1030" stopOpacity={0.24} /><stop offset="1" stopColor="#1a1030" stopOpacity={0} /></linearGradient>
    </defs>
    <rect x={X0} y={-700} width={WW} height={h + 700} fill="url(#f6-lit)" opacity={k} />
    <rect x={X0} y={-120} width={WW} height={420} fill="url(#f6-top)" />
    <rect x={X0} y={h + 4} width={WW} height={150} fill="url(#f6-gnd)" />
  </g>
);
const Skirt: React.FC<{h?: number}> = ({h = 800}) => <g><rect x={X0} y={h - 32} width={WW} height={29} fill="#fff" opacity={0.4} /><path d={`M${X0} ${h - 32} H${X0 + WW}`} {...ln(4, 0.45)} /></g>;
/** Floor boards in perspective (vanishing point above the floor line). */
const Boards: React.FC<{h?: number; o?: number}> = ({h = 800, o = 0.1}) => <g>{R(25).map((i) => { const x = -1240 + i * 184; return <path key={i} d={`M${x} ${h + 4} L${960 + (x - 960) * 1.9} ${h + 620}`} {...ln(4, o)} />; })}{[60, 150, 280].map((d) => <path key={d} d={`M${X0} ${h + d} H${X0 + WW}`} {...ln(4, o * 0.8)} />)}</g>;
const Tiles: React.FC<{h?: number}> = ({h = 800}) => { const ys = [4, 60, 140, 260, 440], px = (i: number, d: number) => 960 + (i * 170 - 960) * (1 + d / 690); return <g fill="#fff" opacity={0.13}>{R(4).flatMap((j) => R(30).filter((i) => (i + j) % 2 === 0).map((i) => { const a = i - 8; return <path key={`${i}-${j}`} d={`M${px(a, ys[j])} ${h + ys[j]} L${px(a + 1, ys[j])} ${h + ys[j]} L${px(a + 1, ys[j + 1])} ${h + ys[j + 1]} L${px(a, ys[j + 1])} ${h + ys[j + 1]}Z`} />; }))}</g>; };
const Frame: React.FC<{x: number; y: number; w: number; h: number; r?: number; bg?: string; children?: React.ReactNode}> = ({x, y, w, h, r = 0, bg = '#fff8e6', children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={0.75}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#7b4b2a" stroke={INK} strokeWidth={6} /><rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} fill={bg} stroke={INK} strokeWidth={4} />{children}</g>
);
const Plant: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M0 -90 Q-96 -150 -86 -262 Q-14 -210 0 -90Z M0 -90 Q92 -160 78 -286 Q8 -214 0 -90Z M0 -90 Q-22 -230 6 -330 Q40 -220 0 -90Z" fill="#4d9a57" /><path d="M-52 -96 H52 L40 0 H-40Z" fill="#c8693f" /><path d="M-60 -112 H60 V-88 H-60Z" fill="#d97e53" /></g>;
const Sheen: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => <g fill="#fff" opacity={0.28}><path d={`M${x + w * 0.14} ${y + h * 0.42} L${x + w * 0.4} ${y + 14} h${w * 0.09} L${x + w * 0.14} ${y + h * 0.58}Z`} /><path d={`M${x + w * 0.58} ${y + h * 0.94} L${x + w * 0.92} ${y + h * 0.48} v${h * 0.16} L${x + w * 0.7} ${y + h * 0.94}Z`} /></g>;
const Tree: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#5f9e62'}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-12 0 L-9 -130 H9 L12 0Z" fill="#7b4b2a" /><path d="M-86 -120 Q-128 -186 -70 -226 Q-60 -306 10 -298 Q84 -300 84 -228 Q134 -180 84 -124 Q0 -92 -86 -120Z" fill={c} /><path d="M-44 -168 q20 22 46 10 M14 -230 q22 16 42 0" fill="none" strokeWidth={4} opacity={0.5} /></g>;
const Post: React.FC<{x: number; y: number; on?: boolean}> = ({x, y, on}) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">{on && <ellipse cx={0} cy={-470} rx={210} ry={190} fill="#ffe9a8" opacity={0.16} stroke="none" />}<path d="M-9 0 L-6 -430 H6 L9 0Z" fill="#4a4f60" /><path d="M-24 0 H24 V-18 H-24Z" fill="#4a4f60" /><path d="M-30 -430 H30 L22 -496 H-22Z" fill={on ? '#ffe08a' : '#fff8e6'} /><path d="M-32 -496 H32 L0 -526Z" fill="#4a4f60" /></g>;
const Tuft: React.FC<{x: number; y: number}> = ({x, y}) => <path d={`M${x} ${y} l-10 -22 M${x + 6} ${y} l2 -28 M${x + 12} ${y} l13 -20`} {...ln(5, 0.3)} />;

export const FIN6: Record<string, (s: {dark?: boolean; deco?: string[]}, t: number) => React.ReactNode> = {
  burst: () => <><defs><radialGradient id="f6-b" gradientUnits="userSpaceOnUse" cx={960} cy={560} r={900}><stop offset="0" stopColor="#fff" stopOpacity={0.26} /><stop offset="0.6" stopColor="#fff" stopOpacity={0} /></radialGradient></defs><rect x={X0} y={-700} width={WW} height={2600} fill="url(#f6-b)" />
    <g fill={INK} opacity={0.05}>{R(9).flatMap((j) => R(44).map((i) => <circle key={`${i}-${j}`} cx={-240 + i * 56 + (j % 2) * 28} cy={1090 - j * 46} r={17 - j * 1.8} />))}</g></>,
  split: () => <g fill={INK} opacity={0.05}>{R(8).flatMap((j) => R(44).map((i) => <circle key={`${i}-${j}`} cx={-240 + i * 56 + (j % 2) * 28} cy={1090 - j * 46} r={17 - j * 2} />))}</g>,
  spot: (_s, t) => <>{R(26).map((i) => { const v = (rn(i) + t * (0.012 + 0.012 * rn(i + 9))) % 1; return <circle key={i} cx={960 + (rn(i + 30) - 0.5) * (380 + 560 * v)} cy={-60 + 960 * v} r={2.5 + 3 * rn(i + 60)} fill="#fff3c4" opacity={0.35} />; })}<ellipse cx={960} cy={930} rx={390} ry={58} fill="#fff" opacity={0.2} /></>,
  night: () => <><Post x={-90} y={905} on /><Post x={1960} y={905} on /><rect x={X0} y={904} width={WW} height={26} fill="#454965" /><path d={`M${X0} 930 H${X0 + WW}`} {...ln(4, 0.6)} />{R(14).map((i) => <path key={i} d={`M${X0 + i * 340} 930 l-60 260`} {...ln(4, 0.25)} />)}</>,
  boiler: (_s, t) => <><Light h={900} k={0.3} /><Tiles h={900} />
    <g transform="translate(300 560)"><circle r={58} fill="#fff8e6" stroke={INK} strokeWidth={9} /><path d="M-34 20 A40 40 0 1 1 34 20" fill="none" stroke="#e63946" strokeWidth={8} /><path d={`M0 0 L${34 * Math.cos(-0.5 + 0.12 * Math.sin(t * 17))} ${34 * Math.sin(-0.5 + 0.12 * Math.sin(t * 17))}`} stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>
    {[-900, -300, 520, 1100, 1700, 2300].map((x) => <g key={x}><rect x={x} y={-2} width={34} height={84} fill="#8a95a5" stroke={INK} strokeWidth={6} /></g>)}
    {R(22).map((i) => { const v = (rn(i) + t * (0.25 + 0.2 * rn(i + 5))) % 1; return <circle key={i} cx={1220 + (rn(i + 20) - 0.5) * 1500 + 26 * Math.sin(t * 3 + i)} cy={900 - 900 * v} r={3 + 4 * rn(i + 40)} fill="#ffb03a" opacity={0.75 * (1 - v)} />; })}</>,
  resto: (s) => <><Light k={s.dark ? 0.25 : 1} /><Tiles /><path d={`M${X0} 640 H${X0 + WW}`} stroke="#fff" strokeWidth={8} opacity={0.22} />
    {[[-250, 330, 150, 190, -2, 0], [150, 350, 190, 150, 1.5, 1], [2060, 330, 150, 190, 2, 0]].map(([x, y, w, h, r, q]) => <Frame key={x} x={x} y={y} w={w} h={h} r={r} bg={s.dark ? '#8d93a8' : '#fff1cf'}>{q ? <path d="M-44 24 Q-40 -30 0 -30 Q40 -30 44 24Z M-54 24 H54" fill="#e2574c" stroke={INK} strokeWidth={5} /> : <path d="M-26 -34 H26 L18 44 H-18Z M26 -16 q26 4 14 30 h-18" fill="#3aa17e" stroke={INK} strokeWidth={5} />}</Frame>)}</>,
  kitchen: () => <><Light /><Tiles />
    <g opacity={0.8}><rect x={X0} y={690} width={WW} height={108} fill="#b3c5c8" stroke={INK} strokeWidth={6} /><rect x={X0} y={672} width={WW} height={24} fill="#dfe9ea" stroke={INK} strokeWidth={6} />{R(16).map((i) => <g key={i}><rect x={X0 + 30 + i * 300} y={712} width={240} height={70} fill="none" stroke={INK} strokeWidth={4} opacity={0.4} /><path d={`M${X0 + 120 + i * 300} 728 h60`} {...ln(7, 0.6)} /></g>)}</g>
    <g fill="#fff" opacity={0.35}>{R(22).map((i) => <path key={i} d={`M${X0 + 24 + Math.floor(rn(i) * 23) * 200} ${100 + Math.floor(rn(i + 9) * 3) * 180} l46 -40 h22 l-68 58Z`} />)}</g></>,
  office: (s) => <><Light k={s.dark ? 0.35 : 1} /><Skirt /><Boards />{!s.dark && <Sheen x={250} y={150} w={340} h={330} />}
    <g transform="translate(850 250)" opacity={0.7}><rect x={-120} y={-84} width={240} height={168} fill="#d9a974" stroke={INK} strokeWidth={6} />{[[-84, -56, '#ffe08a'], [-14, -48, '#fff'], [50, -60, '#f7a8bd'], [-70, 14, '#fff'], [10, 20, '#a9deb0']].map(([x, y, c], i) => <rect key={i} x={x as number} y={y as number} width={50} height={44} transform={`rotate(${(i % 3) * 4 - 4} ${x} ${y})`} fill={c as string} stroke={INK} strokeWidth={3} />)}</g>
    <Plant x={-60} y={806} s={0.9} /><Plant x={1960} y={806} /></>,
  meeting: () => <><Light k={0.6} /><Skirt />{[180, 620, 1060, 1500].map((x) => <g key={x}><Sheen x={x} y={70} w={260} h={470} /><rect x={x - 14} y={540} width={288} height={20} fill="#dfe5ea" stroke={INK} strokeWidth={5} /></g>)}<Plant x={40} y={806} s={0.95} /><Plant x={1900} y={806} s={0.95} />{[70, 170].map((d) => <path key={d} d={`M${X0} ${800 + d} H${X0 + WW}`} {...ln(5, 0.1)} />)}</>,
  corridor: () => <><Light /><Skirt /><Tiles />{[-560, 140, 840, 1540].map((x) => <g key={x}><path d={`M${x - 130} -10 H${x + 130} L${x + 104} 34 H${x - 104}Z`} fill="#fff8e0" stroke={INK} strokeWidth={6} /><path d={`M${x - 104} 34 L${x - 250} 640 H${x + 250} L${x + 104} 34Z`} fill="#fff" opacity={0.1} /></g>)}
    {[-900, -200, 500, 1200, 1900].map((x) => <g key={x} fill="none" stroke={INK} strokeWidth={4} opacity={0.28}><rect x={x + 36} y={270} width={150} height={200} /><rect x={x + 36} y={560} width={150} height={190} /></g>)}</>,
  street: () => <><rect x={X0} y={804} width={WW} height={100} fill="#c3c7cf" /><path d={`M${X0} 904 H${X0 + WW}`} {...ln(5, 0.6)} />{R(26).map((i) => <path key={i} d={`M${X0 + i * 184} 806 l-22 96`} {...ln(4, 0.22)} />)}
    {[-1100, -620, -120, 340, 1420, 1900, 2420].map((x, i) => <g key={x} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d={`M${x + 150} 800 V680 H${x + 250} V800Z`} fill="#5b4038" /><circle cx={x + 232} cy={744} r={5} fill="#ffd23f" strokeWidth={3} /><path d={`M${x + 28} 680 H${x + 392} L${x + 412} 640 H${x + 8}Z`} fill={i % 2 ? '#fff8e6' : '#e2574c'} />{R(4).map((q) => <path key={q} d={`M${x + 52 + q * 96} 680 l-8 -40 h48 l-4 40Z`} fill={i % 2 ? '#3aa17e' : '#fff8e6'} strokeWidth={4} />)}<rect x={x + 46} y={704} width={76} height={62} fill="#fff3c4" strokeWidth={5} /><rect x={x + 290} y={704} width={76} height={62} fill="#fff3c4" strokeWidth={5} /></g>)}
    <Tree x={-190} y={812} s={0.8} c="#6fae6a" /><Post x={820} y={812} /></>,
  plain: (s) => <><Light /><Skirt /><Boards />{R(8).map((i) => <rect key={i} x={X0 + 60 + i * 590} y={560} width={480} height={170} fill="none" stroke={INK} strokeWidth={4} opacity={0.12} />)}{!s.deco?.includes('nowin') && <><Sheen x={1420} y={140} w={360} h={420} /><path d="M1430 600 L1770 600 L1500 1080 H1010Z" fill="#fff" opacity={0.12} /></>}</>,
  fair: (_s, t) => <>{R(30).map((i) => <circle key={i} cx={X0 + rn(i) * WW} cy={-500 + rn(i + 50) * 900} r={2.5 + 3 * rn(i + 80)} fill="#fff3b0" opacity={0.5} />)}
    <g transform="translate(330 420)" fill="none" stroke="#6a5cab" strokeWidth={10}><path d="M0 0 L-120 384 M0 0 L120 384" /><g transform={`rotate(${t * 4})`}><circle r={260} /><circle r={232} strokeWidth={5} />{R(10).map((i) => { const a = (i * Math.PI) / 5; return <path key={i} d={`M0 0 L${260 * Math.cos(a)} ${260 * Math.sin(a)}`} strokeWidth={6} />; })}</g>{R(10).map((i) => { const a = (i * Math.PI) / 5 + (t * 4 * Math.PI) / 180; return <path key={i} d={`M${260 * Math.cos(a) - 26} ${260 * Math.sin(a)} h52 l-8 38 h-36Z`} fill={i % 2 ? '#7d6ec0' : '#8a5f9e'} strokeWidth={5} />; })}</g>
    {[[-700, 1], [1560, 0.9], [2250, 1.1]].map(([x, k]) => <g key={x} transform={`translate(${x} 800) scale(${k})`} stroke="#3a2d6d" strokeWidth={7} strokeLinejoin="round"><path d="M-190 0 V-150 L0 -290 L190 -150 V0Z" fill="#6a5cab" /><path d="M-95 0 V-150 L0 -290 L95 -150 V0Z" fill="#7d6ec0" /><path d="M0 -290 V-340 L46 -324 L0 -308" fill="#8a5f9e" /></g>)}
    <rect x={X0} y={804} width={WW} height={150} fill="#000" opacity={0.08} />{R(24).map((i) => <Tuft key={i} x={X0 + i * 196 + 60 * rn(i)} y={846 + 200 * rn(i + 3)} />)}</>,
  summit: () => <><defs><linearGradient id="f6-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#fff" stopOpacity={0.55} /></linearGradient></defs>
    <path d="M-1400 1000 L-500 520 L-160 760 L420 360 L820 700 L1500 420 L2100 820 L3300 600 V-600 H-1400Z" fill="url(#f6-sky)" />
    <g fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M420 360 L262 469 L318 492 L360 456 L408 506 L446 462 L494 494 L530 454Z" /><path d="M1500 420 L1340 486 L1392 512 L1440 482 L1492 530 L1538 484 L1590 506 L1626 504Z" /><path d="M-500 520 L-640 595 L-590 612 L-540 586 L-490 628 L-440 590 L-405 588Z" /></g>
    {[[250, 90], [310, 120], [1560, 60]].map(([x, y]) => <path key={x} d={`M${x} ${y} q14 -16 26 0 q14 -16 26 0`} {...ln(5, 0.6)} />)}
    {R(22).map((i) => <Tuft key={i} x={200 + i * 74} y={906 + 26 * rn(i)} />)}</>,
  cross: () => <><defs><radialGradient id="f6-sun"><stop offset="0" stopColor="#fff" stopOpacity={0.8} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient></defs><circle cx={1560} cy={230} r={420} fill="url(#f6-sun)" /><circle cx={1560} cy={230} r={96} fill="#ffd23f" stroke={INK} strokeWidth={7} />
    <Tree x={250} y={770} s={0.62} c="#8db85a" /><Tree x={90} y={778} s={0.8} c="#7fae52" /><Tree x={2060} y={740} s={0.7} c="#8db85a" /><Tree x={-420} y={776} s={0.9} c="#8db85a" />
    {R(20).map((i) => { const x = i % 2 ? 1420 + 700 * rn(i) : -300 + 760 * rn(i), y = 850 + 220 * rn(i + 7); return <g key={i}><Tuft x={x} y={y} />{i % 3 === 0 && <circle cx={x + 6} cy={y - 32} r={8} fill={i % 2 ? '#fff' : '#f7a8bd'} stroke={INK} strokeWidth={3} />}</g>; })}
    {R(9).map((i) => <ellipse key={i} cx={900 + 280 * rn(i + 11)} cy={960 + 22 * i} rx={13} ry={7} fill={INK} opacity={0.14} />)}</>,
  living: () => <><Light k={0.7} /><Skirt /><Sheen x={180} y={140} w={340} h={330} /><Frame x={1330} y={270} w={230} h={170} bg="#bfe3f5"><path d="M-98 68 L-40 -8 L4 40 L44 4 L98 68Z" fill="#7cc47f" stroke={INK} strokeWidth={4} /></Frame><defs><radialGradient id="f6-lamp"><stop offset="0" stopColor="#ffe9a8" stopOpacity={0.6} /><stop offset="1" stopColor="#ffe9a8" stopOpacity={0} /></radialGradient></defs><circle cx={1643} cy={330} r={420} fill="url(#f6-lamp)" />
    <path d="M-60 958 H1990 L2070 1016 H-160Z" fill="none" stroke="#fff" strokeWidth={8} opacity={0.4} /><Plant x={-40} y={816} /></>,
  court: () => <><Light k={0.8} /><Boards /><g opacity={0.55}><rect x={X0} y={590} width={WW} height={208} fill="#8a5a34" stroke={INK} strokeWidth={6} />{R(18).map((i) => <rect key={i} x={X0 + 30 + i * 262} y={620} width={200} height={150} fill="none" stroke={INK} strokeWidth={5} opacity={0.5} />)}</g>
    {[120, 480, 1360, 1720].map((x) => <g key={x}><rect x={x} y={-60} width={110} height={850} fill="#efe3c6" stroke={INK} strokeWidth={7} /><path d={`M${x + 36} -60 V750 M${x + 74} -60 V750`} {...ln(4, 0.4)} /><path d={`M${x - 16} 756 H${x + 126} V800 H${x - 16}Z`} fill="#d8c8a0" stroke={INK} strokeWidth={6} /></g>)}
    <g transform="translate(925 210)" {...ln(9, 0.32)}><path d="M0 -110 V120 M-60 124 H60 M-130 -84 H130 M-130 -84 l-44 100 h88Z M130 -84 l-44 100 h88Z" /></g></>,
  /** Last scene (« nothing left but the box »): kept empty on purpose, only a little light. */
  void: () => <><rect x={X0} y={-1000} width={WW} height={3000} fill="#fbf3e4" /><rect x={X0} y={880} width={WW} height={1200} fill="#efe2c8" /><path d={`M${X0} 880 H${X0 + WW}`} stroke={INK} strokeWidth={7} /><Light h={880} k={0.8} /></>,
};
