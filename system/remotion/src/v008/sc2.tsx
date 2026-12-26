// 008 animatic, scenes S06 to S10.
import React from 'react';
import {Layer} from '../camera/camera';
import {Box, Calendar, Chair, Crowd, Glow, INK, Line, MUSK, Paper, Person, Phone, Pie, ROBYN, Scene, Screen, Seated, Stand, T, Table, Tent, Veil, anon, box, cam, clamp, keys, lerp, rnd, s0, s1, seg, st, w} from './lib';
import {Car, Corridor, Office, Parking, Room, Stage, cal7Dec} from './sets';
import {TY} from './sc1';
import {N, say} from './clock';

// ================= S06 =================
const a1 = 'L06.01.01', a2 = 'L06.01.02', a3 = 'L06.01.03', a4 = 'L06.01.04', a5 = 'L06.01.05', b1 = 'L06.02.01', b2 = 'L06.02.02', b3 = 'L06.02.03';
const up = (t: number, at: number, d = 0.35) => seg(t, at - d * 0.7, at + d * 0.3);
const Lot: React.FC<{t: number}> = ({t}) => {
  const hi = w(a4, 'high'), lo = w(a4, 'low'), flip = w(b2, 'garage') - 0.15, plate = w(b2, 'car') - 0.05, ask = w(b3, 'They');
  const price = t < hi - 0.3 ? 0 : t < lo - 0.4 ? seg(t, hi - 0.3, hi + 0.3) : lerp(1, -1, seg(t, lo - 0.4, lo + 0.2)) * (t > 188 ? 1 - seg(t, 188, 188.6) : 1);
  const fl = clamp((t - flip) / 0.4), sq = Math.abs(Math.cos(Math.PI * fl)), pair = t >= 187.9 && t < 195.9;
  const friendL = t < lo - 0.3 ? 'neutral' : t < 188 ? 'angry' : 'suspicious', friendR = t < hi - 0.3 ? 'neutral' : t < lo - 0.4 ? 'angry' : 'suspicious';
  return <>
    <Layer depth={0.9}><Parking sign={fl > 0.5 ? 'SPACEX' : 'GARAGE'} signCol={fl > 0.5 ? '#1d4f91' : INK} />{fl > 0 && fl < 1 && <rect x={1384} y={252} width={572} height={116 * (1 - sq)} fill="#fffdf6" opacity={0.9} />}</Layer>
    <Layer>
      {/* friends behind the car: he is one of five */}
      {t > w(a2, 'friends') - 0.6 && <g opacity={seg(t, w(a2, 'friends') - 0.6, w(a2, 'friends') - 0.2)}><Crowd t={t} seed={210} n={4} x0={470} x1={900} y={830} s={0.68} ex={friendL as any} turn={t > 197 ? -0.4 : 0.4} /></g>}
      {t > w(a2, 'garage', 2) - 0.8 && <g opacity={seg(t, w(a2, 'garage', 2) - 0.8, w(a2, 'garage', 2) - 0.4)}><Crowd t={t} seed={230} n={4} x0={1330} x1={1730} y={830} s={0.68} ex={friendR as any} turn={t > 197 ? 0.4 : -0.4} /></g>}
      <Car x={760} y={960} s={0.98} plate={t > plate ? 'TESLA' : undefined} />
      <Person c={MUSK} x={330} y={990} s={0.95} t={t} seed={1} tn={[[174, 0], [174.6, 0.6], [197, 0.6], [197.5, 0]]} ex={[[0, 'neutral'], [w(a2, 'bought'), 'happy'], [w(a3, 'So'), 'smug'], [hi - 0.2, 'smug'], [lo - 0.3, 'worried'], [189, 'neutral'], [197.5, 'neutral'], [ask, 'surprised']]} hands={{R: [445, 760, up(t, w(a2, 'bought'))]}} />
      {t > w(a2, 'bought') - 0.3 && <g transform={`translate(452 762) rotate(${8 * Math.sin(t * 3)})`}><path d="M0 0 L16 44 M0 0 L-8 46" {...st(10, '#c9ced6')} /><circle cx={0} cy={0} r={15} fill="none" {...st(7, '#f0b63f')} /></g>}
      {t > w(a2, 'garage') - 0.9 && <g opacity={seg(t, w(a2, 'garage') - 0.9, w(a2, 'garage') - 0.4)}>
        <Person c={MUSK} x={1290} y={990} s={0.95} t={t} seed={5} tn={[[197, -0.6], [197.5, 0]]} ex={[[0, 'smug'], [hi - 0.2, 'worried'], [lo - 0.3, 'smug'], [189, 'neutral'], [ask, 'surprised']]} hands={{L: [1176, 760, up(t, w(a2, 'garage'))]}} />
        <g transform="translate(1166 752)"><path d={box(-44, -30, 88, 62, 2, 3)} fill="#8a5a3c" {...st(6)} /><path d="M-44 -8 H44" {...st(5)} /><path d="M-30 -30 V-46 H28 V-30" fill="#8fd08c" {...st(5)} /></g></g>}
      {/* the shares, on boards */}
      {t > w(a2, 'fifth') - 0.5 && <g transform={`translate(0 ${300 * (1 - seg(t, w(a2, 'fifth') - 0.5, w(a2, 'fifth')))})`}><Stand x={110} y={1000} w={190} h={210}><Pie x={0} y={84} r={62} k={0.2} c="#dd3b33" /><T x={0} y={190} z={32}>{t > w(b2, 'fifth') - 0.3 ? '≈ 1/5' : '1/5'}</T></Stand></g>}
      {t > w(a2, 'half') - 0.5 && <g transform={`translate(0 ${300 * (1 - seg(t, w(a2, 'half') - 0.5, w(a2, 'half')))})`}><Stand x={1560} y={1000} w={200} h={210}><Pie x={0} y={84} r={62} k={0.47} c="#6f9bd8" /><T x={0} y={190} z={30}>{'< 1/2'}</T></Stand></g>}
      {/* the price: a cardboard on the windscreen, lifted or lowered on its stick */}
      {t > w(a3, 'right') - 0.4 && t < 197 && <g transform={`translate(1010 ${640 - 110 * price})`} opacity={seg(t, w(a3, 'right') - 0.4, w(a3, 'right'))}><path d="M0 0 V360" {...st(12, '#8a5a3c')} /><path d={box(-88, -66, 176, 132, 4, 4)} fill="#ffe08a" {...st(7)} /><T x={0} y={34} z={92}>{'$?'}</T>{Math.abs(price) > 0.2 && <path d={price > 0 ? 'M118 40 V-40 M92 -12 L118 -42 L144 -12' : 'M118 -40 V40 M92 12 L118 42 L144 12'} fill="none" {...st(13, price > 0 ? '#2f7d3a' : '#d8362f')} />}</g>}
      {/* one of them shows him where to wait */}
      {t >= 208.85 && <Person c={anon(240, {hair: 'bob', outfit: {kind: 'suit', color: '#2b2b2e'}} as any)} x={1010} y={1010} s={0.86} t={t} seed={33} tn={0.4} ex="happy" beats={[{t: ask, pose: 'present', hold: 0.9}, {t: w(b3, 'wait') - 0.5, pose: 'point'}]} />}
    </Layer>
    {/* which pocket: one Musk, two pockets */}
    {pair && null}</>;
};
export const S06: Scene = {
  id: 'S06', title: 'Whose money is it', from: 168.35, bg: '#7cc4ee',
  shots: [
    {from: 168.35, tempo: 'calm', keys: [[168.35, cam(960, 440, 1.0)], [170.8, cam(960, 560, 1.05)], [172.6, cam(740, 760, 1.6)]], note: 'a car park, a red car'},
    {from: 172.75, tempo: 'calm', keys: [[172.75, cam(480, 740, 1.6)], [175.6, cam(500, 720, 1.5)], [177.2, cam(1300, 640, 1.35)], [179.7, cam(1370, 640, 1.4)]], note: 'the keys, then the wallet'},
    {from: 179.9, tempo: 'calm', keys: [[179.9, cam(960, 640, 1.35)], [182.4, cam(980, 640, 1.5)], [184.0, cam(1260, 640, 1.35)], [185.4, cam(1270, 640, 1.38)], [186.6, cam(700, 640, 1.3)], [188.0, cam(690, 640, 1.33)]], note: 'too high, too low'},
    {from: 188.05, tempo: 'calm', keys: [[188.05, cam(1290, 700, 1.75)], [191.0, cam(1290, 690, 1.95)], [193.2, cam(960, 600, 1.1)], [196.9, cam(960, 600, 1.16)]], note: 'which pocket; wide', hold: true},
    {from: 197.0, tempo: 'calm', keys: [[197.0, cam(870, 640, 1.3)], [201.5, cam(850, 640, 1.42)]], note: 'nobody can be sure'},
    {from: 201.7, keys: [[201.7, cam(780, 800, 1.7)], [203.8, cam(600, 780, 1.45)], [205.4, cam(1560, 420, 1.55)], [206.9, cam(1500, 640, 1.3)], [208.7, cam(1490, 650, 1.35)]], note: 'the plate, then the sign'},
    {from: 208.85, keys: [[208.85, cam(960, 660, 1.35)], [211.4, cam(1080, 690, 1.65)], [214.0, cam(1100, 690, 1.75)]], note: 'please wait outside'},
  ],
  ev: [[w(a2, 'bought'), 'keys'], [180, 'birds'], [197, 'birds stop'], [flipAt(), 'sign flips']],
  draw: Lot,
};
function flipAt() { return w(b2, 'garage') - 0.15; }

// ================= S07 =================
const c1 = 'L07.01.01', c2 = 'L07.01.02', c3 = 'L07.01.03', c4 = 'L07.01.04', d1 = 'L07.02.01', d2 = 'L07.02.02', d3 = 'L07.02.03', e1 = 'L07.03.01', e2 = 'L07.03.02';
const DAY = (n: number): [string, string] => n <= 11 ? ['OCT', String(20 + n)] : n <= 41 ? ['NOV', String(n - 11)] : ['DEC', String(n - 41)];
const Desk: React.FC<{t: number; n: number}> = ({t, n}) => { const [m, d] = DAY(n), ring = t > 214.2 && t < 233; return <g>
  <path d={box(120, 806, 1010, 40, 2, 4)} fill="#a5683d" {...st(8)} /><path d={box(150, 842, 950, 210, 4, 4)} fill="#84502d" {...st(8)} /><path d={box(190, 872, 260, 150, 5, 3)} fill="none" {...st(5, '#54301b')} /><path d={box(800, 872, 260, 150, 6, 3)} fill="none" {...st(5, '#54301b')} />
  <g transform="translate(1010 806)"><path d="M-50 0 H50 M0 0 L-30 -120 L20 -190" fill="none" {...st(11, '#33465f')} /><path d="M-16 -214 L64 -190 L30 -140 L-40 -176Z" fill="#f0b63f" {...st(6)} /></g><Glow x={1010} y={700} r={330} o={0.42} />
  <g transform="translate(330 806)"><path d="M-92 0 L-70 -46 H70 L92 0Z" fill="#33363f" {...st(7)} />{[-36, 0, 36].map((q) => <path key={q} d={`M${q - 10} -30 h20`} {...st(5, '#8d929e')} />)}<circle cx={66} cy={-14} r={8} fill={ring && Math.sin(t * 6) > -0.2 ? '#6fd08c' : '#4a4c55'} {...st(4)} /></g>
  <g transform="translate(835 806)"><path d="M-40 0 L-26 -26 H26 L40 0Z" fill="#4a4c55" {...st(6)} /><Phone x={0} y={-110} s={0.86}><rect width={100} height={48} fill="#e4574c" /><T x={50} y={35} z={30} f="#fff">{m}</T><T x={50} y={112} z={58}>{d}</T><T x={50} y={150} z={26} f="#55565b">2026</T></Phone></g></g>; };
const Evening: React.FC<{t: number}> = ({t}) => {
  const shut = seg(t, 237.9, 238.9) , late = t > 255;
  const fwd = seg(t, 256.0, 257.3), back = seg(t, 258.0, 258.8), n = late ? Math.round(48 * (fwd - back)) : 0, win = late ? fwd - back : 0;
  return <>
    <Layer depth={0.9}><Office shut={late ? 1 : shut} snow={win > 0.55 ? t : 0} far={<g transform="translate(1625 520)">{[-38, 0, 38].map((q, i) => <g key={q} transform={`translate(${q} ${-6 * (i % 2)})`}><circle cy={-92} r={17} fill="#fff" {...st(4)} /><path d="M-20 -30 Q-18 -72 0 -72 Q18 -72 20 -30Z" fill="#2b2b2e" {...st(4)} /></g>)}<path d="M-62 -30 H62" {...st(9, '#8f5b35')} /></g>} />{win > 0 && <Veil c="#cfe6ff" o={0.16 * win} />}</Layer>
    <Layer>
      <Chair x={620} y={985} s={1.35} back f="#33363f" />
      <Person c={MUSK} x={620} y={960} s={0.98} t={t} seed={1} sh={0} tn={[[214, -0.5], [219.6, -0.5], [220.2, 0], [229.8, 0], [230.5, 0.5], [231.4, 0.5], [232, 0], [237.8, 0], [238.4, 0.7]]}
        ex={[[0, 'neutral'], [w(c1, 'merger') - 0.2, 'surprised'], [w(c2, 'he'), 'worried'], [w(c3, 'Then'), 'smug'], [w(c3, 'good'), 'happy'], [w(c3, 'And'), 'skeptic'], [232.6, 'blase'], [238.3, 'sad'], [255, 'neutral'], [256.9, 'sad'], [258.6, 'neutral'], [w(e2, 'mess'), 'worried']]}
        beats={late ? [{t: 258.9, pose: 'shrug', hold: 1.4}] : [{t: w(c2, 'tap') - 0.3, pose: 'shrug', hold: 1.0}, {t: w(c3, 'good') - 0.4, pose: 'idea', hold: 0.9}, {t: w(c4, 'kabuki') - 0.4, pose: 'wide', hold: 1.0}, {t: w(c4, 'talking') - 0.2, pose: 'explain', hold: 0.9}]}
        hands={late ? {L: [560, 700, seg(t, 255.6, 256.1) * (1 - seg(t, 257.2, 257.8))]} : undefined} />
      {!late && [[385, 1], [925, -1]].map(([x, d], i) => { const u = seg(t, w(c4, 'kabuki') - 0.3 + i * 0.12, w(c4, 'kabuki') + 0.1 + i * 0.12) * (1 - seg(t, 237.5, 237.9)), a = w(c4, 'two'), talk = t > a ? 14 * Math.max(0, Math.sin((t - a) * 9 + i * Math.PI)) : 0; return u <= 0 ? null : <g key={x} transform={`translate(${x} ${830 - i * 105 + 260 * (1 - u) - talk}) rotate(${d * (4 + talk * 0.4)})`}><path d="M0 60 V-70" {...st(11, '#8a5a3c')} /><path d={`M-46 ${i * 60 - 60} L-46 -60 Q-44 -118 0 -118 Q44 -118 46 -60 L46 ${i * 60 - 60}Z`} fill={i ? '#6f7074' : '#2b2b2e'} {...st(6)} /><circle cy={-160} r={46} fill="#fff" {...st(6)} /><circle cx={d * 20} cy={-166} r={5} fill={INK} /><circle cx={d * 36} cy={-166} r={5} fill={INK} /><path d={`M${d * 14} -140 Q${d * 28} ${-136 + talk} ${d * 38} -142`} fill="none" {...st(5)} /></g>; })}
      <Desk t={t} n={n} />
      {!late && [[455, 0], [560, 1], [680, 2]].map(([x, i]) => { const on = w(c2, 'minefield') - 0.55 + i * 0.16, u = seg(t, on, on + 0.18), pop = w(c3, 'answers') + i * 0.28, v = (t - pop) / 0.45; return u <= 0 || v >= 1 ? null : v >= 0 ? <g key={x} opacity={1 - v}>{[-1, 0, 1].map((q) => <circle key={q} cx={x + q * (18 + 46 * v)} cy={786 - 60 * v - (q ? 0 : 26 * v)} r={14 + 26 * v} fill="#fff3d6" {...st(5)} />)}</g> : <g key={x} transform={`translate(${x} 806) scale(1 ${u})`}><path d="M-34 0 Q-32 -30 0 -30 Q32 -30 34 0Z" fill="#3a3d47" {...st(6)} /><circle cy={-36} r={9} fill={Math.sin(t * 14 + i * 2) > 0 ? '#ff4b3e' : '#7c2a26'} {...st(4)} /></g>; })}
      {late && t > 255.6 && <Paper x={lerp(560, 575, seg(t, 257.0, 257.6))} y={lerp(700, 790, seg(t, 257.0, 257.6))} s={0.9} r={lerp(-4, 84, seg(t, 257.0, 257.6))} />}
    </Layer></>;
};
export const Hall: React.FC<{t: number; light?: number; children?: React.ReactNode; dark?: number; x?: number}> = ({light = 1, children, dark = 0}) => <><Layer depth={0.92}><Corridor light={light} /></Layer><Veil o={dark * 0.45} /><Layer>{children}</Layer></>;
const Lap: React.FC<{t: number}> = ({t}) => <Hall t={t}>
  <Seated c={MUSK} x={820} y={975} s={1} t={t} seed={1} lk={[[243, 0.5], [244, 0.1]]} ex={[[0, 'blase'], [w(d2, 'approval'), 'skeptic'], [w(d2, 'him'), 'smug'], [w(d3, 'He'), 'neutral'], [w(d3, 'But'), 'smug']]} hands={t > w(d3, 'say') - 0.4 ? {R: [980, 690, seg(t, w(d3, 'say') - 0.4, w(d3, 'say'))], L: [960, 830]} : {R: [950, 835], L: [930, 838]}} />
  <g transform={`translate(${948} 800) rotate(12)`}><rect x={-58} y={-76} width={116} height={150} rx={4} fill="#fffdf6" {...st(6)} /><T x={0} y={-48} z={11.5}>SPACEX FILING</T>{[0, 1, 5].map((i) => <path key={i} d={`M-42 ${-28 + i * 16} H${i % 2 ? 30 : 42}`} {...st(4, '#b9bbc4')} />)}<rect x={-50} y={-4} width={100} height={48} fill="#ffe08a" /><T x={0} y={16} z={9.4}>needs approval of the</T><T x={0} y={34} z={9.4}>controlling holder</T></g>
  {t > w(d3, 'say') - 0.1 && <g transform={`translate(990 668) scale(${seg(t, w(d3, 'say') - 0.1, w(d3, 'say') + 0.2)}) rotate(6)`}><path d="M0 60 V20" {...st(9, '#8a5a3c')} /><circle r={52} cy={-24} fill="#e4574c" {...st(7)} /><T x={0} y={-9} z={40} f="#fff">NO</T></g>}
</Hall>;
export const S07: Scene = {
  id: 'S07', title: 'The corridor', from: 214.05, bg: '#3f4a72',
  shots: [
    {from: 214.05, tempo: 'calm', keys: [[214.05, cam(1020, 700, 2.9)], [216.2, cam(1000, 700, 2.7)], [218.6, cam(610, 680, 1.6)], [220.4, cam(615, 670, 1.65)], [222.2, cam(590, 720, 2.1)], [224.0, cam(590, 715, 2.2)]], note: 'from the phone to his face'},
    {from: 224.1, tempo: 'calm', keys: [[224.1, cam(590, 715, 2.0)], [226.0, cam(640, 660, 1.6)], [227.3, cam(660, 660, 1.6)], [229.2, cam(1590, 420, 2.4)], [231.0, cam(1610, 410, 2.7)]], note: 'yes; and far away, two committees'},
    {from: 231.3, tempo: 'calm', keys: [[231.3, cam(620, 650, 1.9)], [233.4, cam(625, 670, 1.45)], [236.6, cam(625, 665, 1.6)], [237.6, cam(640, 640, 1.9)], [238.9, cam(1080, 560, 1.12)], [239.6, cam(1080, 560, 1.14)]], note: 'kabuki; far away the door shuts', hold: true},
    {from: 239.65, tempo: 'calm', keys: [[239.65, cam(960, 560, 1.0)], [242.4, cam(980, 640, 1.3)], [245.4, cam(900, 690, 1.7)]], note: 'his chair is in the corridor'},
    {from: 245.4, tempo: 'calm', keys: [[245.4, cam(930, 790, 2.6)], [249.4, cam(945, 800, 3.4)], [250.9, cam(930, 760, 2.7)], [252.4, cam(870, 690, 1.75)], [255.6, cam(890, 680, 1.9)]], note: 'the page, then he can say no'},
    {from: 255.7, keys: [[255.7, cam(1010, 700, 2.8)], [257.3, cam(760, 690, 1.9)], [259.4, cam(740, 670, 1.7)], [264.8, cam(640, 660, 1.6)]], note: '48 days forward, then back'},
  ],
  ev: [[214.1, 'phone line hiss'], [w(c2, 'minefield') - 0.4, 'three small mines, beeps'], [w(c3, 'answers'), 'three little pops'], [w(c4, 'kabuki') - 0.2, 'two puppets come up'], [238.8, 'a door shuts, far away'], [239.8, 'chair in an empty corridor'], [256.0, 'soft ticks forward'], [258.0, 'ticks back']],
  draw: ({t}) => t >= 239.65 && t < 255.7 ? <Lap t={t} /> : <Evening t={t} />,
};

// ================= S08 =================
const f1 = 'L08.01.01', f2 = 'L08.01.02', f3 = 'L08.01.03', f4 = 'L08.01.04', g1 = 'L08.02.01', g2 = 'L08.02.02', g3 = 'L08.02.03', h1 = 'L08.03.01', h2 = 'L08.03.02', h3 = 'L08.03.03';
export const D = [anon(301, {hair: 'none', outfit: {kind: 'suit', color: '#2b2b2e'}} as any), ROBYN, anon(303, {hair: 'short', glasses: 'round', outfit: {kind: 'suit', color: '#6f7074'}} as any), anon(304, {hair: 'bun', outfit: {kind: 'suit', color: '#2b2b2e'}} as any), anon(305, {hair: 'none', beard: 'moustache', outfit: {kind: 'suit', color: '#6f7074'}} as any)];
export const DX: [number, number, number][] = [[455, 910, 0.82], [640, 930, 0.88], [290, 990, 0.95], [1300, 925, 0.86], [1505, 915, 0.84]];
export const Five: React.FC<{t: number; who?: number[]; look: [number, number][]; ex?: any; pose?: Record<number, any>}> = ({t, who = [0, 1, 2, 3, 4], look, ex = 'neutral', pose = {}}) => <>{who.map((i) => <Person key={i} c={D[i]} x={DX[i][0]} y={DX[i][1]} s={DX[i][2]} t={t} seed={40 + i} tn={i < 3 ? 0.5 : -0.5} lk={look.map(([a, b]) => [a, b * (i < 3 ? 1 : -1)] as [number, number])} ex={ex} sh={i === 2 ? 0.2 : 0} {...pose[i]} />)}</>;
/** The copper scale: k -1 = the left pan (Tesla) is down … 1 = the right one. */
export const Scale: React.FC<{x: number; y: number; k: number; s?: number; L?: React.ReactNode; R?: React.ReactNode}> = ({x, y, k, s = 1, L, R}) => {
  const a = k * 0.2, dx = 190 * Math.cos(a), dy = 190 * Math.sin(a), pan = (q: number, yy: number, c?: React.ReactNode) => <g transform={`translate(${q} ${yy})`}><path d="M0 0 L-74 128 M0 0 L74 128" {...st(4, '#7a4a2a')} />{c}<path d="M-88 128 H88 Q70 172 0 174 Q-70 172 -88 128Z" fill="#d98a4e" {...st(7)} /></g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-86 0 Q-70 -30 -14 -36 L-10 -290 H10 L14 -36 Q70 -30 86 0Z" fill="#c9743a" {...st(7)} />{pan(-dx, -300 - dy, L)}{pan(dx, -300 + dy, R)}<path d={`M${-dx} ${-300 - dy} Q0 -330 ${dx} ${-300 + dy}`} fill="none" {...st(20)} /><path d={`M${-dx} ${-300 - dy} Q0 -330 ${dx} ${-300 + dy}`} fill="none" {...st(11, '#e8a468')} /><circle cy={-314} r={17} fill="#f0b63f" {...st(6)} /></g>;
};
const Shr: React.FC<{x: number; y: number; c: string; t: string}> = ({x, y, c, t}) => <g transform={`translate(${x} ${y})`}><rect x={-34} y={-46} width={68} height={46} rx={4} fill={c} {...st(5)} /><T x={0} y={-13} z={28} f="#fff">{t}</T></g>;
const Talks: React.FC<{t: number}> = ({t}) => {
  const hit = 295.25, sv = w(f4, 'How'), nShr = t < sv ? 0 : t < sv + 0.7 ? 1 : t < sv + 1.4 ? 2 : 3;
  const swing = t > hit ? Math.exp(-3 * (t - hit)) * Math.cos(11 * (t - hit)) : 0, k = t < hit ? 0.06 * Math.sin(t * 1.3) + (nShr ? 0.05 * nShr - 0.1 : 0) : -1 + swing * 1.05;
  const hold = seg(t, w(g1, 'possible') - 0.4, w(g1, 'possible') + 0.3), drop = clamp((t - hit + 0.22) / 0.2), sc = 960;
  const panX = sc - 152 * Math.cos(k * 0.2) + 8, panY = 800 + 0.8 * (-300 - 190 * Math.sin(k * 0.2) + 128);
  const wx = lerp(770, panX, seg(t, hit - 0.95, hit - 0.35)), wy = lerp(798, panY - 95, seg(t, hit - 0.95, hit - 0.35)), y2 = t < hit - 0.22 ? wy : lerp(panY - 95, panY, drop * drop);
  const pie = seg(t, w(g3, 'bigger') - 0.2, w(g3, 'smaller') + 0.5), scr = t > w(g2, 'twenty') - 0.4, money = t >= 312.4, amt = w(h1, '$30');
  const caseShut = seg(t, w(f3, 'suitcase') - 0.2, w(f3, 'suitcase') + 0.4);
  const glassMusk = <Person c={MUSK} x={1790} y={760} s={0.92} t={t} seed={1} tn={[[331, -0.6]]} ex={[[0, 'neutral'], [w(h1, 'moves'), 'worried'], [w(h2, "It"), 'neutral'], [329, 'sad']]} sh={0.12} />;
  return <>
    <Layer depth={0.92}><Room cal={<Calendar x={922} y={200} s={0.88} top={t < 285 ? 'OCTOBER' : 'OCTOBER'} big="2026" />} glass={glassMusk} door={lerp(1, 0, seg(t, 265.2, 267.0))}
      screen={<Screen x={-70} y={190} w={350} h={214} on={scr ? 1 : 0}>{t < w(g3, 'And') ? <><T x={175} y={48} z={27} f="#dfe9f5">at +20%</T><T x={175} y={138} z={72} f="#ffd95e">≈ $327B</T><T x={175} y={190} z={24} f="#dfe9f5">the little extra</T></> : <><Pie x={110} y={106} r={78} k={0.42 + 0.16 * pie} c="#e2685e" rest="#6f9bd8" /><T x={210} y={86} z={30} f="#ff9a8f" a="start">Tesla</T><T x={210} y={150} z={30} f="#a9cdf7" a="start">SpaceX</T></>}</Screen>} /></Layer>
    <Layer>
      <Five t={t} look={[[270, 0.2], [284.9, 0.5], [294.8, 0.5], [295.3, 0.9], [297.2, 0.9], [297.8, 0.3], [308, -0.2], [311, 0.6]]} ex={[[0, 'neutral'], [295.35, 'surprised'], [298.5, 'skeptic'], [309.5, 'suspicious'], [313, 'neutral']]}
        pose={{1: {hands: {R: [t < hit - 0.2 ? wx : 760, t < hit - 0.2 ? y2 - 84 : 760, hold * (1 - seg(t, hit, hit + 0.5))]}}, 4: {beats: [{t: w(f3, 'arguing') - 0.3, pose: 'stop', hold: 1.2}]}, 0: {beats: [{t: w(g3, 'whose') - 0.3, pose: 'shrug', hold: 1}]}, 3: {beats: [{t: w(g3, 'smaller') - 0.3, pose: 'crossed', hold: 1.6}]}}} />
      <Table x0={300} x1={1620} y={TY} d={74} />
      {t < 279.15 && <g transform={`translate(1500 794)`} ><rect x={-80} y={-64} width={160} height={64} rx={8} fill="#4a4c55" {...st(7)} />{caseShut < 0.98 && <path d="M-70 -64 H70 V-92 H-70Z" fill="#8fd08c" {...st(5)} />}<path d={`M-80 -64 H80 L${lerp(92, 80, caseShut)} ${lerp(-170, -84, caseShut)} H${lerp(-68, -80, caseShut)}Z`} fill="#5d606b" {...st(7)} /></g>}
      <Scale x={sc} y={800} k={k} s={0.8} L={<><Shr x={-24} y={128} c="#e2685e" t="1" />{t >= hit && null}</>} R={<>{nShr > 0 && <Shr x={-30} y={128} c="#6f9bd8" t="?" />}{nShr > 1 && <Shr x={34} y={126} c="#6f9bd8" t="?" />}{nShr > 2 && <Shr x={2} y={86} c="#6f9bd8" t="?" />}</>} />
      {hold > 0 && <g transform={`translate(${t < hit ? wx + 26 : panX + 26} ${y2})`} opacity={hold}><path d="M-46 0 L-36 -76 H36 L46 0Z" fill="#c9a13a" {...st(7)} /><path d="M-14 -76 Q-16 -98 0 -98 Q16 -98 14 -76" fill="none" {...st(8)} /><T x={0} y={-40} z={21}>+10 to</T><T x={0} y={-15} z={24}>30%</T></g>}
      <Tent x={520} y={806} text="TESLA" c="#d8362f" z={36} u={seg(t, w(f2, 'Tesla') - 0.2, w(f2, 'Tesla') + 0.15)} /><Tent x={1330} y={806} text="SPACEX" c="#1d4f91" z={36} u={seg(t, w(f2, 'SpaceX') - 0.2, w(f2, 'SpaceX') + 0.15)} />
      {money && <g transform="translate(1105 812) rotate(-2)" opacity={seg(t, w(h1, 'Push') - 0.4, w(h1, 'Push'))}><path d={box(-120, -74, 240, 82, 3, 3)} fill="#f4ecdb" {...st(6)} /><path d="M-118 -72 L0 -30 L118 -72" fill="none" {...st(4, '#b9ad98')} /><T x={0} y={-24} z={22} hand>+10% → +30%</T>{t > amt - 0.2 && <T x={0} y={2} z={28} hand f="#d8362f">≈ $30-40B</T>}{t > amt - 0.2 && <T x={0} y={-50} z={20} hand f="#55565b">our estimate</T>}</g>}
      {/* his reflection between the two pans */}{t > 326 && <g opacity={0.55 * seg(t, 327.6, 329.4)}><Person c={MUSK} x={960} y={800} s={0.44} t={t} seed={1} ex="neutral" sh={0} /></g>}
    </Layer></>;
};
export const S08: Scene = {
  id: 'S08', title: 'The scale', from: 264.8, bg: '#8fb4d9',
  shots: [
    {from: 264.8, tempo: 'calm', keys: [[264.8, cam(1960, 420, 2.0)], [267.4, cam(960, 640, 1.05)], [270.6, cam(960, 650, 1.12)], [272.0, cam(600, 660, 1.55)], [273.6, cam(1300, 660, 1.45)], [276.0, cam(1400, 690, 1.6)], [279.0, cam(1360, 690, 1.5)]], note: 'through the door; five, the case'},
    {from: 279.2, tempo: 'calm', keys: [[279.2, cam(960, 640, 1.5)], [284.9, cam(960, 630, 1.75)]], note: 'the scale: how many for one'},
    {from: 285.0, tempo: 'calm', keys: [[285.0, cam(900, 640, 1.3)], [289.4, cam(780, 660, 1.75)], [293.6, cam(800, 650, 1.8)], [294.9, cam(880, 640, 1.5)], [296.5, cam(890, 640, 1.52)]], note: 'the weight falls', hold: true},
    {from: 296.55, keys: [[296.55, cam(800, 650, 1.9)], [298.2, cam(760, 620, 1.7)], [299.6, cam(140, 330, 1.95)], [302.7, cam(120, 310, 2.1)]], note: 'little; $327 billion'},
    {from: 302.8, tempo: 'calm', keys: [[302.8, cam(960, 640, 1.2)], [305.0, cam(940, 640, 1.25)], [306.6, cam(130, 320, 1.9)], [309.7, cam(120, 310, 2.05)], [311.2, cam(960, 640, 1.1)], [312.4, cam(960, 640, 1.13)]], note: 'bigger slice, smaller slice'},
    {from: 312.45, tempo: 'calm', keys: [[312.45, cam(1700, 460, 1.7)], [315.0, cam(1690, 450, 1.9)], [317.0, cam(1130, 700, 1.9)], [322.6, cam(1110, 715, 2.1)], [328.2, cam(1105, 725, 2.3)]], note: 'Musk behind the glass; the envelope'},
    {from: 328.3, tempo: 'calm', keys: [[328.3, cam(960, 640, 1.6)], [332.2, cam(960, 640, 1.85)]], note: 'his reflection between the pans', hold: true},
  ],
  ev: [[265.0, 'door'], [268, 'copper chain'], [w(f3, 'suitcase') + 0.3, 'case shuts'], [295.25, 'one heavy copper hit'], [312.5, 'muffled room']],
  draw: Talks,
};

// ================= S09 =================
const i1 = 'L09.01.01', i2 = 'L09.01.02', i3 = 'L09.01.03', i4 = 'L09.01.04', i5 = 'L09.01.05', j1 = 'L09.02.01';
const Cup: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><path d="M18 -32 Q40 -30 36 -14 Q32 -2 16 -6" fill="none" {...st(6)} /><path d="M-22 -40 H22 L16 0 H-16Z" fill="#fffdf6" {...st(5)} /><path d="M-20 -30 H20" {...st(6, '#e4574c')} /></g>;
const Nov: React.FC<{t: number}> = ({t}) => {
  const k = clamp((t - 332.6) / 26), rain = clamp((t - 339) / 1.5) * (1 - clamp((t - 361) / 2)), wr = w(i3, 'By'), v2 = t > w(i3, 'three') - 0.2, day = Math.min(30, 1 + Math.floor(k * 30));
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], rain))).join(',')})`, sky: [string, string] = [mix([242, 196, 138], [139, 155, 176]), mix([247, 234, 208], [205, 213, 220])], er = seg(t, wr + 0.2, wr + 0.9);
  const cups = Math.floor(clamp((t - 334) / 22) * 9);
  return <>
    <Layer depth={0.92}><Room sky={sky} cal={<Calendar x={922} y={200} s={0.88} top={k > 0.98 ? 'DECEMBER' : 'NOVEMBER'} big={k > 0.98 ? '4' : String(day)} low="2026" />}
      view={<>{Array.from({length: 14}, (_, i) => { const u = (t * 0.14 + rnd(i)) % 1; return rain < 1 && <path key={i} opacity={1 - rain} transform={`translate(${340 + ((rnd(i + 9) * 460 + 90 * Math.sin(u * 6 + i)) % 460)} ${130 + 420 * u}) rotate(${u * 500})`} d="M-12 0 Q0 -14 12 0 Q0 14 -12 0Z" fill={['#e07a4f', '#e9b44c', '#c8413a'][i % 3]} {...st(3)} />; })}{rain > 0 && Array.from({length: 46}, (_, i) => { const u = (t * 1.6 + rnd(i)) % 1; return <path key={i} d={`M${330 + rnd(i + 5) * 480} ${130 + 430 * u} l-7 26`} {...st(4, '#e8f1f8')} opacity={0.8 * rain} />; })}</>}
      screen={<Screen x={-70} y={190} w={350} h={214}><T x={20} y={40} z={24} f="#dfe9f5" a="start">20 Oct → early Dec</T><Line u={seg(t, w(i3, 'Tesla', 2) - 0.2, w(i3, 'up') + 0.5)} c="#ff8b7d" pts={[[24, 130], [90, 120], [150, 104], [210, 92], [250, 72]]} /><Line u={seg(t, w(i3, 'SpaceX', 2) - 0.2, w(i3, 'down') + 0.4)} c="#8fc1ff" pts={[[24, 140], [90, 146], [150, 160], [210, 170], [250, 186]]} /><T x={262} y={80} z={24} f="#ff8b7d" a="start" o={seg(t, w(i3, 'up') - 0.1, w(i3, 'up') + 0.3)}>Tesla</T><T x={258} y={196} z={22} f="#8fc1ff" a="start" o={seg(t, w(i3, 'down') - 0.1, w(i3, 'down') + 0.3)}>SpaceX</T></Screen>} /></Layer>
    <Layer>
      {/* the chalkboard */}
      <g><path d="M1080 965 L1110 420 M1470 965 L1440 420" {...st(13, '#6b4a35')} /><path d={box(1040, 400, 470, 300, 4, 4)} fill="#2f5a4a" {...st(14, '#a5683d')} /><T x={1275} y={462} z={34} f="#eef5ee" hand>1 Tesla share =</T><g opacity={0.9 * (v2 ? 1 : 1 - er)}><T x={1275} y={582} z={120} f={v2 ? '#ffe08a' : '#fff'} hand>{v2 ? '3.11' : '2.53'}</T></g>{er > 0 && !v2 && <path d="M1140 540 Q1280 500 1410 560" fill="none" {...st(46, 'rgba(255,255,255,0.16)')} />}<T x={1275} y={642} z={34} f="#eef5ee" hand>SpaceX shares</T><T x={1275} y={680} z={22} f="#c9dccb" hand>at market prices</T></g>
      <Person c={D[4]} x={1610} y={990} s={0.95} t={t} seed={44} tn={-0.5} ex={[[0, 'neutral'], [352, 'worried'], [364, 'sad']]} hands={{L: [t > wr && t < w(i3, 'three') + 0.4 ? 1430 + 40 * Math.sin(t * 9) : 1480, t > wr && t < w(i3, 'three') + 0.4 ? 580 : 640, seg(t, wr - 0.3, wr + 0.2)]}} />
      {t > wr && <path d={`M${t < w(i3, 'three') + 0.4 ? 1424 + 40 * Math.sin(t * 9) : 1474} ${t < w(i3, 'three') + 0.4 ? 570 : 630} l-16 -10`} {...st(12, '#fff')} />}
      <Five t={t} who={[0, 1]} look={[[340, 0.4], [341, -0.6], [352, -0.6], [353, 0.7]]} ex={[[0, 'neutral'], [352.6, 'worried'], [365, 'sad']]} pose={{0: {beats: [{t: 356, pose: 'facepalm', hold: 3}]}, 1: {beats: [{t: 360, pose: 'crossed', hold: 4}]}}} />
      <Table x0={300} x1={1000} y={TY} d={74} />
      {Array.from({length: cups}, (_, i) => <Cup key={i} x={390 + (i % 5) * 62 + (i > 4 ? 30 : 0)} y={802 - (i > 4 ? 40 : 0)} />)}
      <g transform="translate(860 800)"><path d="M-60 0 L-48 -34 H50 L62 0Z" fill="#fffdf6" {...st(5)} />{/* the bill */}<T x={0} y={-10} z={22}>THE BILL</T>{t > w(i4, 'costs') - 0.4 && <g transform={`translate(0 ${-34 - 26 * seg(t, w(i4, 'costs') - 0.4, w(i4, 'costs') + 0.4)})`}>{[0, 1, 2].map((q) => <path key={q} d={box(-44, q * 12 - 6, 90, 12, q, 2)} fill="#fffdf6" {...st(4)} />)}</g>}</g>
    </Layer></>;
};
const Mic: React.FC<{t: number}> = ({t}) => <Hall t={t}>
  <Seated c={MUSK} x={820} y={975} s={1} t={t} seed={1} lk={0.3} ex={[[0, 'smug'], [w(j1, 'better'), 'happy'], [w(j1, 'corridor') - 0.2, 'blase']]} hands={{R: [960, 800 - 60 * seg(t, w(j1, 'two') - 0.3, w(j1, 'two') + 0.1) * (1 - seg(t, 372, 372.5))]}} />
  <g><ellipse cx={1060} cy={985} rx={56} ry={10} fill="#33363f" {...st(6)} /><path d="M1060 980 V700 L1010 660" fill="none" {...st(9, '#4a4c55')} /><path d="M1016 676 L976 646" {...st(28)} /><path d="M1012 673 L980 649" {...st(18, '#8d929e')} /></g>
</Hall>;
export const S09: Scene = {
  id: 'S09', title: 'November', from: 332.25, bg: '#8fb4d9',
  shots: [
    {from: 332.25, keys: [[332.25, cam(760, 420, 1.5)], [336.2, cam(700, 480, 1.35)], [339.0, cam(560, 420, 1.6)], [341.8, cam(550, 400, 1.75)]], note: 'November in the window'},
    {from: 341.9, keys: [[341.9, cam(1300, 600, 1.6)], [345.6, cam(1300, 580, 1.7)], [348.4, cam(1310, 580, 1.75)], [349.6, cam(130, 330, 1.95)], [352.3, cam(110, 310, 2.1)]], note: 'the figure; one up, one down'},
    {from: 352.45, tempo: 'calm', keys: [[352.45, cam(960, 640, 1.15)], [356.4, cam(740, 700, 1.6)], [360.0, cam(740, 700, 1.7)], [362.0, cam(1080, 640, 1.3)], [367.1, cam(1290, 610, 1.6)]], note: 'the bill grows; chalk in the air', hold: true},
    {from: 367.2, keys: [[367.2, cam(960, 660, 1.3)], [370.6, cam(920, 680, 1.65)], [374.4, cam(970, 640, 1.2)]], note: 'from the corridor, to nobody'},
  ],
  ev: [[333, 'dry leaves'], [339.5, 'rain'], [wAt(), 'chalk'], [367.3, 'corridor echo']],
  draw: ({t}) => t < 367.2 ? <Nov t={t} /> : <Mic t={t} />,
};
function wAt() { return w(i3, 'three') - 0.2; }

// ================= S10 =================
const k1 = 'L10.01.01', k2 = 'L10.01.02', k3 = 'L10.01.03', k4 = 'L10.01.04', l1 = 'L10.02.01', l2 = 'L10.02.02';
/** A glass ballot box; full = share of the ballots that are his. */
const BBox: React.FC<{x: number; y: number; name: string; c: string; his: number; k: number; u: number; half?: number}> = ({x, y, name, c, his, k, u, half = 0}) => <g transform={`translate(${x} ${y})`}>
  <ellipse cx={0} cy={4} rx={130} ry={16} fill="#14121c" opacity={0.25} /><rect x={-104} y={-250} width={208} height={250} fill="#f7fbff" opacity={0.92} />
  <rect x={-104} y={-250 + 250 * (1 - 1)} width={208} height={250} fill="#e3e5ea" /><rect x={-104} y={-250 * lerp(his, k, u)} width={208} height={250 * lerp(his, k, u)} fill={c} />
  {Array.from({length: 9}, (_, i) => <path key={i} d={`M-100 ${-250 + 27 * (i + 1)} l${60 + 60 * rnd(i)} ${8 - 16 * rnd(i + 4)}`} {...st(3, '#17181c')} opacity={0.22} />)}
  <rect x={-104} y={-250} width={208} height={250} fill="none" {...st(9)} /><path d="M-124 -250 H124 V-284 H-124Z" fill="#6b4a35" {...st(8)} /><path d="M-50 -268 H50" {...st(9)} />
  {half > 0 && <g opacity={half}><path d="M-150 -125 H150" {...st(8, '#17181c')} strokeDasharray="18 14" /><path d="M150 -152 H468 V-98 H150Z" fill="#fffdf6" {...st(5)} /><T x={309} y={-115} z={30}>half of ALL shares</T></g>}
  <Box x={-96} y={14} w={192} h={56} f="#fffdf6" sw={6} /><T x={0} y={55} z={38}>{name}</T></g>;
const Seat: React.FC<{x: number; y: number; s: number; on: number}> = ({x, y, s, on}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-46 0 V-60 Q-46 -92 0 -94 Q46 -92 46 -60 V0Z" fill="#8c2f3d" {...st(7)} />{on > 0 && <><path d="M-46 0 V-60 Q-46 -92 0 -94 Q46 -92 46 -60 V0Z" fill="#ffd95e" opacity={on} {...st(7)} /><circle cy={-54} r={90} fill="#ffe9ad" opacity={0.16 * on} /></>}</g>;
const PR = say('L10.02.03', 'price');
const Hall10: React.FC<{t: number; T: number}> = ({t, T: now}) => {
  const own = w(k2, 'owns'), votes = w(k2, 'votes'), no = w(k4, "that's"), dark = seg(t, 404.6, 405.6), cols = 26, rows = 8;
  return <>
    <Layer depth={1}><Stage trim={false} /></Layer>
    <Layer>
      <BBox x={760} y={790} name="SPACEX" c="#6f9bd8" his={0.47 * seg(t, own - 0.2, own + 0.7)} k={0.82} u={seg(t, w(k2, 'eighty') - 0.2, votes)} /><BBox x={1170} y={790} name="TESLA" c="#e2685e" his={0.2 * seg(t, w(k2, 'Tesla') - 0.1, w(k2, 'Tesla') + 0.7)} k={0.2} u={0} half={seg(t, w(k3, 'half') - 0.3, w(k3, 'half')) * (1 - dark)} />
      {t > w(k2, 'owns') - 0.2 && t < 404 && <><g opacity={seg(t, own - 0.2, own + 0.2)}><Tent x={760} y={496} text={t < w(k2, 'eighty') - 0.1 ? 'OWNS < 1/2' : 'VOTES > 80%'} z={32} c="#1d4f91" /></g><g opacity={seg(t, w(k2, 'Tesla') - 0.1, w(k2, 'Tesla') + 0.3)}><Tent x={1170} y={496} text="≈ 1/5" z={32} c="#d8362f" /></g></>}
    </Layer>
    <Veil c="#0a0c1f" o={0.42 * dark} />
    <Layer>
      <Person c={MUSK} x={470} y={830} s={0.72} t={t} seed={1} tn={0.5} ex={[[0, 'neutral'], [votes - 0.6, 'smug'], [w(k3, 'other'), 'worried'], [411, 'skeptic']]} beats={[{t: w(k2, 'eighty') - 0.2, pose: 'hips', hold: 3}, {t: w(l2, 'high') - 0.3, pose: 'shrug', hold: 1}]} />
      {t > 404.6 && <g transform="translate(960 300)"><path d="M-150 -900 V-90 M150 -900 V-90" {...st(7)} /><path d={box(-270, -96, 540, 210, 4, 4)} fill="#fffdf6" {...st(9)} /><rect x={-230} y={36} width={460} height={42} rx={6} fill="#d9dade" {...st(5)} /><rect x={-230} y={36} width={460 * 0.39 * seg(t, w(l1, 'thirtynine') - 1.6, w(l1, 'thirtynine'))} height={42} rx={6} fill="#ffc94a" {...st(5)} /><path d="M0 26 V88" {...st(6)} strokeDasharray="10 8" /><T x={0} y={10} z={62} o={seg(t, w(l1, 'thirtynine') - 0.2, w(l1, 'thirtynine') + 0.1)}>39%</T><T x={0} y={-52} z={28} f="#55565b">yes, of ALL shares</T></g>}
      {now > PR - 0.5 && <g transform={`translate(1390 ${lerp(-260, 420, 1 - Math.pow(1 - clamp((now - PR + 0.45) / 0.55), 3))}) rotate(${5 * Math.sin((now - PR) * 5) * Math.exp(-(now - PR) * 1.1)})`}><path d="M0 -900 V-110" {...st(7)} /><path d="M-120 -50 L-60 -112 H60 L120 -50 V100 H-120Z" fill="#ffd95e" {...st(9)} /><circle cy={-84} r={12} fill="#fffdf6" {...st(6)} /><T x={0} y={-6} z={40}>PRICE</T><T x={0} y={76} z={78} f="#d8362f">?</T></g>}
      {Array.from({length: rows}, (_, r) => Array.from({length: cols}, (_, i) => { const s = 0.5 + r * 0.13, y = 960 + r * 92 + r * r * 5, x = 960 + (i - (cols - 1) / 2) * 112 * s * 1.25 + (r % 2) * 40; const id = r * cols + i, on = rnd(r * 17.3 + i * 5.7 + 2) < 0.39 ? seg(t, 406.2 + rnd(id) * 4, 406.5 + rnd(id) * 4) : 0; const gag = r === 3 && i === 13;
        return <g key={id}><Seat x={x} y={y} s={s} on={on} />{gag && t > no - 0.2 && t < 405 && <g transform={`translate(${x} ${y - 86 * s}) scale(${s})`}><g transform={`translate(0 ${130 * (1 - seg(t, no - 0.2, no + 0.15))})`}><path d="M0 0 V-60" {...st(11, '#8a5a3c')} /><path d={box(-66, -140, 132, 84, 3, 3)} fill="#fffdf6" {...st(8)} /><T x={0} y={-78} z={60} f="#d8362f">NO</T></g><Seat x={0} y={86} s={1} on={0} /></g>}</g>; }))}
    </Layer></>;
};
export const S10: Scene = {
  id: 'S10', title: 'The vote', from: 374.45, bg: '#2b3557',
  shots: [
    {from: 374.45, tempo: 'calm', keys: [[374.45, cam(965, 650, 2.3)], [378.4, cam(965, 650, 2.05)], [380.6, cam(720, 640, 1.7)], [385.6, cam(740, 640, 1.8)], [387.6, cam(1080, 640, 1.55)], [389.1, cam(1100, 640, 1.6)]], note: 'two ballot boxes: his share, his votes'},
    {from: 389.2, tempo: 'calm', keys: [[389.2, cam(960, 640, 1.5)], [392.4, cam(1160, 640, 1.7)], [396.2, cam(1160, 660, 1.75)], [399.9, cam(960, 800, 1.0)]], note: 'half of everything; pull back'},
    {from: 400.2, tempo: 'calm', keys: [[400.2, cam(1000, 1130, 1.7)], [404.8, cam(1000, 1130, 1.85)]], note: 'the empty seat says no'},
    {from: 404.95, tempo: 'calm', keys: [[404.95, cam(960, 760, 0.92)], [411.4, cam(960, 660, 1.1)], [414.3, cam(800, 560, 1.4)], [N(429.3), cam(860, 540, 1.35)], [N(430.8), cam(1180, 560, 1.2)], [N(432.4), cam(1040, 820, 0.95)]], note: 'thirty-nine percent light up'},
  ],
  ev: [[374.6, 'big empty room'], [noAt(), 'one small click'], [406.3, 'seat lamps, soft'], [N(PR), 'price tag drops on its rope']],
  draw: Hall10,
};
function noAt() { return w(k4, "that's") - 0.1; }
