// 008 animatic, scenes S01 to S05.
import React from 'react';
import {Layer} from '../camera/camera';
import {B, FH, Floor, Roof, Sign} from '../review/Step3';
import {Box, Calendar, Chair, Crowd, Folder, Frame, Glow, INK, Line, MUSK, Paper, Person, Phone, Rise, Scene, Screen, Seated, T, Table, Tent, Veil, anon, cam, clamp, keys, lerp, real, rnd, s0, s1, seg, st, w, walkX} from './lib';
import {N} from './clock';
import {Exchange, Court, Bench, Rocket, Room, Skyline, cal7Dec} from './sets';

export const TY = 965; // floor line of the table
const TB: B = {name: 'Tesla', x: 0, w: 330, floors: 7, cols: 4, wall: '#e2685e', side: '#a8433c', glass: '#dff3ff', sign: '#d8362f', at: 0};
const SB: B = {name: 'SpaceX', x: 0, w: 330, floors: 7, cols: 4, wall: '#6f9bd8', side: '#456aa0', glass: '#e8f4ff', sign: '#1d4f91', at: 0};
const MB: B = {name: '', x: 0, w: 260, floors: 4, cols: 3, wall: '#e9d9b8', side: '#b9a57f', glass: '#cfe6f3', sign: INK, at: 0};
export const Tower: React.FC<{b: B; sign?: boolean; win?: number; seed?: number}> = ({b, sign = true, win = 0, seed = 1}) => {
  const top = -(b.floors - 2) * FH;
  return <g>{Array.from({length: b.floors}, (_, i) => <g key={i} transform={`translate(0 ${-i * FH})`}><Floor b={b} i={i} lit={() => 0} /></g>)}<g transform={`translate(0 ${-b.floors * FH})`}><Roof b={b} />{sign && <g transform="translate(16 -24)"><Sign b={b} /></g>}</g>
    {/* the committee's window */}{win > 0 && <g opacity={win}><rect x={-118} y={top - 112} width={236} height={128} rx={6} fill="#ffe08a" {...st(7)} /><Glow x={0} y={top - 50} r={190} o={0.45} />{[-70, 0, 70].map((q, i) => <g key={i} transform={`translate(${q} ${top - 22})`}><circle cy={-38} r={19} fill={i === 1 ? '#fff' : '#d9dade'} {...st(5)} /><path d="M-26 22 Q-24 -16 0 -16 Q24 -16 26 22Z" fill={(i + seed) % 2 ? '#2b2b2e' : '#6f7074'} {...st(5)} /></g>)}<path d={`M-118 ${top + 2} H118`} {...st(9, '#8f5b35')} /></g>}</g>;
};
const Chain: React.FC<{a: [number, number]; b: [number, number]; sag: number; o?: number}> = ({a, b, sag, o = 1}) => { const n = 9; return <g opacity={o}>{Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + sag * 4 * u * (1 - u), r = Math.atan2(b[1] - a[1] + sag * 4 * (1 - 2 * u), b[0] - a[0]) * 57.3; return <ellipse key={i} cx={x} cy={y} rx={Math.abs(b[0] - a[0]) / n * 0.66} ry={i % 2 ? 7 : 14} fill="none" transform={`rotate(${r} ${x} ${y})`} {...st(9, '#7d8390')} />; })}</g>; };

// ================= S01 =================
const h2 = 'L01.02.01', h2b = 'L01.02.02', h3 = 'L01.03.01', h4 = 'L01.04.01', h4b = 'L01.04.02';
const Table2: React.FC<{t: number}> = ({t}) => <>
  <Seated c={MUSK} x={300} y={980} s={0.95} t={t} seed={1} lk={0.4} ex="smug" hands={{R: [430, 782]}} />
  <Seated c={MUSK} x={1620} y={980} s={0.95} t={t} seed={5} flip lk={0.4} ex={[[0, 'skeptic']]} hands={{R: [1490, 782]}} />
  <Table x0={400} x1={1520} y={TY} />
</>;
const Roofs: React.FC<{t: number}> = ({t}) => {
  const snap = s0(h2b), pull = seg(t, w(h2, 'wanted'), w(h2, 'together') + 0.1), br = clamp((t - snap) / 0.5), GY = 1000;
  const lean = 16 * pull * (1 - clamp((t - snap) / 0.25)), strain = pull > 0.5 && t < snap ? 1.2 * Math.sin(t * 40) : 0;
  const up = 1 - Math.pow(1 - clamp((t - 3.0) / 1.0), 3), roofY = GY - MB.floors * FH * lerp(0.35, 1, up) - 26, my = roofY + 4;
  const tx = 470 + lean + strain, sx = 1450 - lean - strain, win = seg(t, w(h2b, 'committees') - 0.2, w(h2b, 'committees') + 0.3);
  const hl: [number, number] = [848, my - 168], hr: [number, number] = [1072, my - 168], hk = seg(t, w(h2, 'And') - 0.1, w(h2, 'wanted') + 0.2) * (1 - seg(t, snap + 0.05, snap + 0.5));
  return <>
    <defs><linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb9e8" /><stop offset="1" stopColor="#ffe9c4" /></linearGradient></defs>
    <Layer depth={0.55}><rect x={-900} y={-900} width={3800} height={2800} fill="url(#s1sky)" /><Skyline x={-500} y={300} w={3000} h={700} c="#a9cbdf" /></Layer>
    <Layer>
      <rect x={-900} y={GY - 4} width={3800} height={900} fill="#8f939c" {...st(7)} /><rect x={-900} y={GY - 4} width={3800} height={40} fill="#d9d4c8" {...st(6)} />
      <Rise t={t} at={w(h2, 'Tesla') + 0.05} x={tx} y={GY} h={760} w={400}><Tower b={TB} win={win} /></Rise>
      <Rise t={t} at={w(h2, 'SpaceX') + 0.05} x={sx} y={GY} h={760} w={400}><Tower b={SB} win={win} seed={2} /></Rise>
      <g><clipPath id="mb1"><rect x={700} y={-400} width={520} height={400 + GY} /></clipPath><g clipPath="url(#mb1)"><g transform={`translate(960 ${GY + MB.floors * FH * (1 - lerp(0.35, 1, up))})`}><Tower b={MB} sign={false} /></g></g></g>
      {hk > 0.5 && t < snap && <><Chain a={[tx + 165, 470]} b={hl} sag={lerp(46, 4, pull)} /><Chain a={hr} b={[sx - 165, 470]} sag={lerp(46, 4, pull)} /></>}
      {t >= snap && br < 1 && <><g transform={`translate(0 ${520 * br * br}) rotate(${-26 * br} 640 470)`}><Chain a={[tx + 165, 470]} b={hl} sag={60 * br} o={1 - br * 0.3} /></g><g transform={`translate(0 ${520 * br * br}) rotate(${26 * br} 1280 470)`}><Chain a={hr} b={[sx - 165, 470]} sag={60 * br} o={1 - br * 0.3} /></g></>}
      <Person c={MUSK} x={960} y={my} s={0.72} t={t} seed={2} ex={[[0, 'laugh'], [w(h2, 'And') - 0.1, 'smug'], [w(h2, 'put'), 'angry'], [snap + 0.1, 'surprised'], [w(h2b, 'So'), 'worried']]} beats={[{t: 3.2, pose: 'hips', hold: 1.8}]} hands={hk > 0 ? {L: [...hl, hk], R: [...hr, hk]} : undefined}
        lk={[[w(h2b, 'waits'), 0], [w(h2b, 'waits') + 0.2, -0.8], [w(h2b, 'negotiate'), -0.8], [w(h2b, 'negotiate') + 0.2, 0.8]]} sh={0.15} />
    </Layer>
  </>;
};
const deal = w(h3, 'No'), fall = w(h3, 'lost');
const NoDeal: React.FC<{t: number; at?: number}> = ({t, at = deal}) => { const u = seg(t, at - 0.35, at + 0.12); return <>
  <Person c={anon(11, {hair: 'none', outfit: {kind: 'suit', color: '#2b2b2e'}})} x={700} y={935} s={0.86} t={t} seed={3} tn={0.3} ex="neutral" hands={{R: [lerp(850, 836, u), lerp(652, 746, u), 1 - seg(t, at + 0.9, at + 1.3)]}} sh={0} />
  <Person c={anon(12, {hair: 'bun', outfit: {kind: 'suit', color: '#6f7074'}})} x={1220} y={935} s={0.86} t={t} seed={4} tn={-0.3} ex="neutral" hands={{L: [lerp(1070, 1084, u), lerp(652, 746, u), 1 - seg(t, at + 0.9, at + 1.3)]}} sh={0} />
  <Table x0={300} x1={1620} y={TY} /><Folder x={826} y={786} u={u} /><Folder x={1096} y={786} u={u} f="#7fb2dd" />
</>; };
export const Drop: React.FC<{t: number; at: number; label: string; val: string; c?: string}> = ({t, at, label, val, c = '#ff7a6b'}) => <><T x={20} y={42} z={28} f="#dfe9f5" a="start">{label}</T><Line u={seg(t, at - 0.15, at + 1.1)} c={c} pts={[[20, 78], [70, 70], [116, 84], [160, 78], [196, 128], [236, 120], [286, 176], [330, 190]]} /><T x={20} y={186} z={44} f="#fff" a="start" o={seg(t, at + 0.5, at + 0.9)}>{val}</T></>;
export const S01: Scene = {
  id: 'S01', title: 'The hook', from: 0, bg: '#8fb4d9',
  shots: [
    {from: 0, keys: [[0, cam(520, 690, 1.8)], [0.95, cam(600, 690, 1.75)], [2.35, cam(1400, 690, 1.75)], [2.9, cam(1410, 690, 1.8)]], note: 'Musk, table, Musk again'},
    {from: 2.95, keys: [[2.95, cam(960, 640, 1.55)], [4.0, cam(960, 600, 1.4)], [5.4, cam(960, 610, 1.0)], [7.5, cam(960, 610, 1.06)]], note: 'he builds, then pulls'},
    {from: 7.72, keys: [[7.72, cam(960, 610, 1.07)], [9.0, cam(960, 505, 1.95)], [10.2, cam(960, 505, 1.95)], [11.6, cam(960, 540, 1.02)], [12.9, cam(960, 540, 1.05)]], note: 'link breaks; two committees'},
    {from: 13.12, keys: [[13.12, cam(945, 520, 1.5)], [15.0, cam(960, 580, 1.75)], [16.1, cam(960, 580, 1.75)], [17.4, cam(150, 330, 2.1)], [20.6, cam(130, 320, 2.3)]], note: 'folders shut; the figure falls'},
    {from: 20.7, keys: [[20.7, cam(1130, 320, 2.0)], [23.4, cam(1300, 300, 2.2)], [24.7, cam(1320, 300, 2.2)], [26.2, cam(1535, 290, 3.0)], [27.6, cam(1540, 290, 3.1)]], note: 'three photos, one empty frame', hold: true},
  ],
  ev: [[0, 'room tone; chair creaks'], [3.0, 'building rises'], [w(h2, 'Tesla') - 0.25, 'building rises'], [w(h2, 'SpaceX') - 0.25, 'building rises'], [w(h2, 'put'), 'metal strain'], [s0(h2b), 'chains snap and fall'], [w(h2b, 'committees') - 0.2, 'two lights on'], [deal + 0.1, 'two folders shut together'], [fall - 0.1, 'soft descending line'], [24.6, 'silence before the question']],
  draw: ({t}) => t >= 2.95 && t < 13.12 ? <Roofs t={t} /> : <>
    <Layer depth={0.92}><Room cal={cal7Dec} screen={<Screen x={-70} y={190} w={350} h={214}><Drop t={t} at={fall} label="Tesla, 7 Dec 2026" val="≈ −$168B" /></Screen>} /></Layer>
    <Layer>{t < 2.95 ? <Table2 t={t} /> : <NoDeal t={t} />}</Layer></>,
};

// ================= S02 =================
const b1 = 'L02.01.01', b2 = 'L02.01.02', b3 = 'L02.01.03', d1 = 'L02.02.01', d2 = 'L02.02.02', d3 = 'L02.02.03';
const COUS = [anon(31, {hair: 'curly', outfit: {kind: 'suit', color: '#6f7074'}} as any), anon(32, {hair: 'short', outfit: {kind: 'tee', color: '#ffffff'}} as any)];
const HS = w(d3, 'shakes') - 0.35;
const Solar2: React.FC<{t: number}> = ({t}) => {
  const back = seg(t, 28.2, 30.3), year = 2026 - Math.round(10 * back);
  const stand = t >= 50.0, shake = t >= 57.85, up = (at: number) => seg(t, at - 0.15, at + 0.2);
  const pk = seg(t, 45.6, 46.2), take = seg(t, 46.5, 47.0), down = seg(t, 48.7, 49.3);
  const penX = lerp(lerp(1130, 640, pk), lerp(562, 600, down), take), penY = lerp(lerp(745, 735, pk), lerp(735, 772, down), take);
  const X = 826, X2 = 1094, hk = seg(t, HS, HS + 0.45), pump = t > HS + 0.45 ? 9 * Math.sin((t - HS - 0.45) * 13) * Math.exp(-0.9 * (t - HS - 0.45)) : 0;
  return <>
    <Layer depth={0.92}>
      {back < 1 && <Room cal={<Calendar x={922} y={200} s={0.88} top="YEAR" big={String(year)} />} screen={<Screen x={-70} y={190} w={350} h={214} on={0} />} />}
      <g opacity={back}><Room era={2016} photos={0} frames={false} cal={<Calendar x={922} y={200} s={0.88} top="YEAR" big={String(year)} />} screen={<Screen x={-70} y={190} w={350} h={214} on={stand ? 1 : 0}><T x={175} y={44} z={27} f="#dfe9f5">Tesla&apos;s count, in favor</T><rect x={26} y={74} width={298} height={44} rx={6} fill="#33506f" /><rect x={26} y={74} width={298 * 0.85 * seg(t, w(d3, 'eightyfive') - 0.1, w(d3, 'eightyfive') + 0.9)} height={44} rx={6} fill="#6fd08c" /><T x={175} y={186} z={56} f="#fff" o={up(w(d3, 'eightyfive') + 0.3)}>≈ 85%</T></Screen>} />
        {[1080, 1290, 1480].map((x, i) => <g key={x} transform={`translate(${x} ${706 - i * 5}) rotate(-7)`}><rect x={-84} y={-150} width={168} height={150} fill="#2f5fa8" {...st(6)} /><path d="M-84 -100 H84 M-84 -50 H84 M-28 -150 V0 M28 -150 V0" {...st(3, '#9cc4f2')} /></g>)}</g>
    </Layer>
    <Layer>
      {!stand && <>
        <Seated c={MUSK} x={420} y={980} s={0.95} t={t} seed={1} old chair="#9a5b34" lk={0.4} ex={[[0, 'neutral'], [w(b2, 'chairman'), 'smug'], [w(b3, 'You'), 'smug'], [45, 'happy'], [47.4, 'skeptic']]} hands={{R: take > 0 && down < 1 ? [penX, penY + 14, 1] : [540, 782]}} />
        <Person c={COUS[1]} x={1330} y={925} s={0.88} t={t} seed={7} tn={-0.6} ex="happy" sh={0} />
        <Person c={COUS[0]} x={1080} y={925} s={0.88} t={t} seed={6} tn={-0.6} ex={[[0, 'neutral'], [w(b2, 'cousins') - 0.1, 'happy'], [47.6, 'neutral']]} hands={{L: [penX + 24, penY + 12, pk * (1 - seg(t, 47.0, 47.5))]}} sh={0} />
        <Table x0={520} x1={1560} y={TY} f="#b9824d" side="#7a4c2c" />
        <Tent x={1230} y={786} text="SolarCity" c="#2f7d3a" u={up(w(b2, 'SolarCity'))} /><Tent x={700} y={792} text="CHAIRMAN" z={27} u={up(w(b2, 'chairman')) * (t < 45 ? 1 : 0)} /><Tent x={895} y={792} text="N°1 SHAREHOLDER" z={20} u={up(w(b2, 'shareholder')) * (t < 45 ? 1 : 0)} /><Tent x={620} y={748} text="Tesla" c="#d8362f" z={32} u={up(w(b3, 'Tesla'))} />
        {t > 45 && <g transform="translate(985 770) rotate(-3)"><Box x={-62} y={-22} w={124} h={40} f="#fffdf6" sw={5} /><T x={0} y={8} z={24}>$2.6B</T></g>}
        {t > 45.4 && <g transform={`translate(${penX} ${penY}) rotate(${lerp(-28, -82, down)})`}><path d="M-40 0 H34 L48 0" {...st(13)} /><path d="M-38 0 H30" {...st(6, '#4f8fd0')} /></g>}
      </>}
      {stand && !shake && <>
        <Crowd t={t} seed={60} n={5} x0={1080} x1={1700} y={900} s={0.66} rows={2} dy={54} turn={-0.6} ex={[[0, 'neutral'], [w(d2, 'hard'), 'happy']]} />
        <Table x0={150} x1={700} y={905} f="#b9824d" side="#7a4c2c" h={135} d={50} />
        <Person c={MUSK} x={820} y={985} s={0.98} t={t} seed={1} tn={0.5} ex={[[0, 'neutral'], [w(d2, 'But'), 'happy'], [w(d2, 'hard') - 0.4, 'shout'], [55.6, 'smug']]} beats={[{t: 50.4, pose: 'crossed', hold: 0.7}, {t: w(d2, 'But') - 0.1, pose: 'explain'}, {t: w(d2, 'campaigns', 2) - 0.35, pose: 'wide', hold: 1.2}]} />
      </>}
      {shake && <>
        <Table x0={400} x1={1520} y={905} f="#b9824d" side="#7a4c2c" h={135} d={50} />
        <Person c={COUS[1]} x={1420} y={960} s={0.92} t={t} seed={7} tn={-0.5} ex="happy" />
        <Person c={MUSK} x={X} y={985} s={0.95} t={t} seed={1} view="profile" hands={{R: [956, 812 + pump, hk]}} ex="smug" />
        <Person c={COUS[0]} x={X2} y={985} s={1} t={t} seed={6} view="profile" flip hands={{R: [964, 812 + pump, hk]}} ex="happy" />
      </>}
    </Layer></>;
};
export const S02: Scene = {
  id: 'S02', title: 'The first time', from: 27.75, bg: '#e8cf9f',
  shots: [
    {from: 27.75, tempo: 'calm', keys: [[27.75, cam(925, 330, 2.3)], [30.0, cam(925, 340, 2.1)], [31.4, cam(560, 640, 1.6)], [N(39.35), cam(570, 650, 1.7)], [N(41.3), cam(860, 640, 1.3)], [N(44.5), cam(880, 640, 1.42)], [33.0, cam(880, 645, 1.35)]], note: 'years count back; his chair; how did he do it? (student over it)'},
    {from: 33.0, tempo: 'calm', keys: [[33.0, cam(880, 645, 1.35)], [34.6, cam(1180, 650, 1.6)], [37.4, cam(1170, 650, 1.65)], [38.6, cam(700, 680, 1.65)], [41.6, cam(690, 685, 1.7)], [44.9, cam(650, 690, 1.85)]], note: 'cousins, then his two cards'},
    {from: 45.0, keys: [[45.0, cam(1010, 690, 1.7)], [47.2, cam(690, 670, 1.75)], [49.9, cam(620, 670, 1.9)]], note: 'the pen, hesitates'},
    {from: 50.0, keys: [[50.0, cam(820, 640, 1.6)], [52.3, cam(860, 640, 1.55)], [53.8, cam(1130, 640, 1.2)], [55.4, cam(1130, 640, 1.22)]], note: 'he wins over the room'},
    {from: 55.5, keys: [[55.5, cam(170, 330, 1.9)], [57.8, cam(140, 310, 2.15)]], note: '85 percent'},
    {from: 57.85, tempo: 'calm', keys: [[57.85, cam(960, 660, 1.45)], [59.5, cam(965, 680, 1.7)], [61.75, cam(965, 685, 1.85)]], note: 'long handshake', hold: true},
  ],
  ev: [[28.2, 'calendar ticks back 10 years'], [45.6, 'pen on table'], [48.9, 'pen put down'], [50, 'chair pushed, he stands'], [HS + 0.4, 'handshake']],
  draw: Solar2,
};

// ================= S03 =================
const c1 = 'L03.01.01', c2 = 'L03.01.02', c3 = 'L03.01.03', e1 = 'L03.02.01', e2 = 'L03.02.02', e3 = 'L03.02.03';
const JUDGE = anon(41, {hair: 'none', glasses: 'round', outfit: {kind: 'suit', color: '#161616', tie: '#ffffff'}} as any);
const Trial: React.FC<{t: number}> = ({t}) => {
  const won = w(e1, 'won'), page = seg(t, w(e2, 'remark') - 0.5, w(e2, 'remark') + 0.3), mv = seg(t, 90.0, 91.7);
  const env = walkX(anon(45), 1010, 0.8, t, {t0: w(c3, 'settled') - 0.9, steps: 5, rate: 2.4});
  const gav = keys(t, [[62.3, -40], [62.45, 0], [62.9, -30], [63.05, 0]]);
  return <>
    <Layer depth={0.92}><Court /><Calendar x={820} y={180} top="YEAR" big={t < w(e1, 'later') - 0.2 ? '2022' : '2023'} col="#7a4c2c" u={clamp((t - w(e1, 'year') + 0.1) / 0.5)} /></Layer>
    <Layer>
      <Person c={JUDGE} x={1240} y={736} s={0.88} t={t} seed={9} tn={[[67, -0.4], [85, -0.4]]} ex={[[0, 'neutral'], [w(e2, 'But'), 'skeptic']]} hands={{R: [1330, 480], L: [1170, 480]}} tl={[[85, 0], [85.5, 4]]} sh={0} />
      <Bench />
      <g transform="translate(1230 476)"><path d="M-74 0 L-62 -26 H0 L0 0Z M74 0 L62 -26 H0 V0Z" fill="#fffdf6" {...st(5)} />{page > 0 && page < 1 && <path d={`M0 0 L${74 * Math.cos(Math.PI * page)} ${-90 * Math.sin(Math.PI * page)} L${62 * Math.cos(Math.PI * page)} ${-26 - 90 * Math.sin(Math.PI * page)} L0 -26Z`} fill="#fff" {...st(5)} />}</g>
      <g transform={`translate(1420 466) rotate(${gav})`}><path d="M0 0 H70" {...st(12, '#6b4a35')} /><rect x={-34} y={-22} width={60} height={42} rx={8} fill="#8a5230" {...st(6)} /></g>
      {/* the exhibit: that handshake */}<g><path d="M930 965 L968 640 L1006 965 M968 700 V950" fill="none" {...st(11, '#6b4a35')} /><Frame x={968} y={690} n={1} s={1.25} col={['#e4574c', '#f0b63f']} /></g>
      <Crowd t={t} seed={70} n={4} x0={1480} x1={1820} y={985} s={0.74} rows={2} dy={50} turn={-0.6} ex={[[0, 'suspicious'], [won, 'sad']]} />
      {t >= 72.1 && t < 79.3 && <><Person c={anon(45, {hair: 'none', outfit: {kind: 'suit', color: '#2b2b2e'}} as any)} x={1010} y={1015} s={0.8} t={t} seed={11} go={{t0: w(c3, 'settled') - 0.9, steps: 5, rate: 2.4}} view="profile" hands={{R: [env + 78, 812]}} /><g transform={`translate(${env + 118} 812)`}><Box x={-74} y={-44} w={148} h={84} f="#fffdf6" sw={6} /><path d="M-72 -42 L0 6 L72 -42" fill="none" {...st(4, '#9a9ca5')} /><T x={0} y={30} z={30} f="#2f7d3a">$60M</T></g></>}
      <Person c={MUSK} x={560} y={990} s={1} t={t} seed={1} tn={0.45} ex={[[0, 'neutral'], [w(c2, 'bail'), 'skeptic'], [w(c3, 'Musk'), 'neutral'], [won, 'smug'], [w(e2, 'But') + 0.3, 'neutral'], [w(e2, 'properly'), 'worried'], [92, 'suspicious']]} beats={[{t: 72.4, pose: 'crossed', hold: 6}, {t: won, pose: 'cheer', hold: 1.2}]} lk={[[90, 0.4], [90.4, -0.9]]} />
      <g><Chair x={lerp(400, 190, mv)} y={985} s={1.02} />{t >= 89.7 && <Person c={anon(46, {hair: 'short', outfit: {kind: 'suit', color: '#6f7074'}} as any)} x={lerp(300, 90, mv)} y={1000} s={0.9} t={t} seed={12} view="profile" hands={{R: [lerp(400, 190, mv) - 62, 780]}} legs={[6, 6]} />}</g>
      <g><path d="M610 1080 V850 H-300 V1080Z" fill="none" {...st(1, 'none')} /></g>
    </Layer></>;
};
export const S03: Scene = {
  id: 'S03', title: 'The courtroom', from: 61.8, bg: '#7b4a2c',
  shots: [
    {from: 61.8, tempo: 'calm', keys: [[61.8, cam(960, 540, 1.0)], [64.4, cam(860, 560, 1.15)], [66.4, cam(960, 690, 1.7)]], note: 'court; the exhibit is that handshake'},
    {from: 66.7, tempo: 'calm', keys: [[66.7, cam(1640, 720, 1.7)], [68.8, cam(1600, 720, 1.6)], [70.2, cam(1100, 680, 1.4)], [72.0, cam(1080, 680, 1.45)]], note: 'the shareholders, the photo'},
    {from: 72.1, tempo: 'calm', keys: [[72.1, cam(1180, 780, 1.5)], [74.6, cam(1400, 780, 1.6)], [76.4, cam(1350, 780, 1.55)], [77.4, cam(600, 680, 1.8)], [79.2, cam(590, 670, 1.95)]], note: 'they pay, he stays'},
    {from: 79.3, tempo: 'calm', keys: [[79.3, cam(640, 660, 1.6)], [81.2, cam(650, 650, 1.5)], [83.0, cam(800, 420, 1.7)], [84.8, cam(810, 400, 1.8)]], note: 'he wins; a year later'},
    {from: 84.8, tempo: 'calm', keys: [[84.8, cam(1240, 420, 1.9)], [86.8, cam(1240, 425, 2.1)]], note: 'the judge turns a page'},
    {from: 86.9, tempo: 'calm', keys: [[86.9, cam(580, 650, 2.2)], [89.6, cam(575, 645, 2.5)]], note: 'his face', hold: true},
    {from: 89.7, tempo: 'calm', keys: [[89.7, cam(420, 760, 1.5)], [92.2, cam(330, 780, 1.6)], [93.8, cam(330, 780, 1.65)]], note: 'usher moves his chair', hold: true},
  ],
  ev: [[62.4, 'one gavel'], [w(e2, 'remark') - 0.3, 'one page turning'], [90.0, 'chair legs on wood']],
  draw: Trial,
};

// ================= S04 =================
const f1 = 'L04.01.01', f2 = 'L04.01.02', f3 = 'L04.01.03', f4 = 'L04.01.04', f5 = 'L04.01.05', g1 = 'L04.02.01', g2 = 'L04.02.02', g3 = 'L04.02.03';
const Hang: React.FC<{x: number; y: number; text: string; u: number; f?: string}> = ({x, y, text, u, f = '#17181c'}) => <g opacity={u} transform={`translate(${x} ${y - 30 * (1 - u)})`}><path d="M-56 -300 V-50 M56 -300 V-50" {...st(5)} /><rect x={-92} y={-52} width={184} height={104} rx={10} fill={f} {...st(7)} /><T x={0} y={24} z={68} f="#fff">{text}</T></g>;
const A1 = 640, A2 = 1240, WS = 5; const wk = (t: number) => ({t0: w(f4, 'He') - 0.35, steps: 7, rate: 3.5});
const Solo: React.FC<{t: number}> = ({t}) => {
  const g = wk(t), arr = g.t0 + g.steps / g.rate, mid = t >= g.t0 && t < arr, start = 640 + (600 - 7 * 80 * real(MUSK, 0.95)) / 2;
  const left = t < g.t0;
  return <>
    <Layer depth={0.92}><Room era={2025} photos={1} cal={<Calendar x={922} y={200} s={0.88} top="MARCH" big="2025" />} screen={<Screen x={-70} y={190} w={350} h={214} on={0} />} /></Layer>
    <Layer>
      <Hang x={A1} y={-20 + 150} text="X" u={seg(t, w(f2, 'X') - 0.25, w(f2, 'X') + 0.1)} /><Hang x={A2} y={-20 + 150} text="xAI" f="#5b3fa8" u={seg(t, w(f2, 'xAI') - 0.25, w(f2, 'xAI') + 0.1)} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((i) => <Chair key={`${r}${i}`} x={-560 + i * 165 + r * 34} y={850 + r * 95} s={0.78 + r * 0.09} back f="#8d99a8" />))}
      <Chair x={A1} y={960} s={1.1} f="#e07a4f" back /><Chair x={A2} y={960} s={1.1} f="#8a6bd1" back />
      {left && <Person c={MUSK} x={A1} y={985} s={0.95} t={t} seed={1} bodyDy={42} tn={[[106, 0], [106.6, 0.6]]} ex={[[0, 'neutral'], [w(f2, 'X'), 'smug'], [106.7, 'skeptic']]} beats={[{t: 106.55, pose: 'present', hold: 0.6}]} sh={0} legs={[16, 16]} />}
      {mid && <Person c={MUSK} x={A1 + (600 - 7 * 80 * real(MUSK, 0.95)) / 2} y={985} s={0.95} t={t} seed={1} go={g} ex="smug" />}
      {!left && !mid && <Person c={MUSK} x={A2} y={985} s={0.95} t={t} seed={1} bodyDy={42} tn={[[111, -0.6], [112, 0]]} ex={[[0, 'laugh'], [111, 'smug'], [w(g3, 'nobody'), 'laugh']]} beats={[{t: 109.5, pose: 'stop', hold: 0.8}, {t: 122.6, pose: 'crossed', hold: 6}]} sh={0} legs={[16, 16]} />}
      <g><ellipse cx={940} cy={975} rx={120} ry={16} fill="#14121c" opacity={0.18} /><path d="M940 970 V850" {...st(14, '#4a4c55')} /><ellipse cx={940} cy={842} rx={132} ry={26} fill="#e9d9b8" {...st(7)} />{t > 106.7 && <g transform="translate(940 822)"><Tent x={0} y={6} text="$33B" z={36} c="#2f7d3a" u={seg(t, 106.8, 107.1)} /></g>}</g>
    </Layer></>;
};
export const S04: Scene = {
  id: 'S04', title: 'The second time', from: 94.0, bg: '#9ccbd3',
  shots: [
    {from: 94.0, keys: [[94.0, cam(925, 340, 2.2)], [96.4, cam(925, 350, 2.1)], [98.0, cam(700, 560, 1.3)], [100.9, cam(690, 560, 1.4)], [102.4, cam(1120, 560, 1.35)], [104.8, cam(940, 560, 1.22)], [106.4, cam(720, 700, 1.7)]], note: 'two armchairs, one man'},
    {from: 106.4, keys: [[106.4, cam(720, 700, 1.7)], [107.8, cam(740, 700, 1.75)], [109.6, cam(1190, 700, 1.75)], [111.1, cam(1200, 690, 1.85)]], note: 'he changes chairs, one move'},
    {from: 111.15, tempo: 'calm', keys: [[111.15, cam(1190, 690, 1.7)], [113.2, cam(1150, 690, 1.6)], [115.6, cam(60, 640, 1.2)], [117.6, cam(0, 600, 1.25)], [119.6, cam(105, 320, 2.1)], [122.0, cam(-190, 760, 1.35)]], note: 'who is not there'},
    {from: 122.2, keys: [[122.2, cam(1240, 690, 1.6)], [125.2, cam(1240, 670, 1.9)]], note: 'nobody moves his chair'},
  ],
  ev: [[107.9, 'steps, leather armchair'], [109.75, 'he sits, hand on the arm'], [115, 'room tone, empty']],
  draw: Solo,
};

// ================= S05 =================
const i1 = 'L05.01.01', i2 = 'L05.01.02', i3 = 'L05.01.03', i4 = 'L05.01.04', j1 = 'L05.02.01', j2 = 'L05.02.02', j3 = 'L05.02.03';
const Swallow: React.FC<{t: number}> = ({t}) => {
  const a = w(i1, 'swallowed') - 0.3, b = w(i1, 'gets') - 0.2, drop1 = seg(t, a, a + 0.9), lift = seg(t, b - 0.3, b + 0.3), go = seg(t, b + 0.3, w(i1, 'SpaceX')), shut = seg(t, w(i1, 'SpaceX') + 0.1, w(i1, 'SpaceX') + 0.6);
  const mx = lerp(760, 1080, seg(t, b + 0.25, w(i1, 'SpaceX') - 0.1));
  const xX = lerp(560, 1010, drop1), xY = 752 - 210 * Math.sin(Math.PI * drop1) - 20 * drop1;
  const bx = lerp(1010, 1390, go), by = 792 - 60 * lift - 40 * Math.sin(Math.PI * go) + lerp(0, 60, go);
  const sag = 5 * lift * (1 - go);
  return <>
    <Layer depth={0.92}><Room era={2026} photos={t >= 143.5 ? 3 : 2} cal={<Calendar x={922} y={200} s={0.88} top="FEBRUARY" big="2026" />} screen={<Screen x={-70} y={190} w={350} h={214} on={0} />} /></Layer>
    <Layer>
      <Person c={MUSK} x={mx} y={965} s={0.95} t={t} seed={1} tn={[[126, -0.2], [a, 0.2], [b, 0.6], [133, 0.6], [w(i4, 'missing'), 0.6], [w(i4, 'missing') + 0.4, -0.6]]} ex={[[0, 'neutral'], [a, 'happy'], [b, 'angry'], [w(i1, 'SpaceX') + 0.2, 'smug'], [w(i2, 'biggest'), 'laugh'], [w(i4, 'missing'), 'suspicious']]} bodyDy={sag} sh={0}
        hands={t < b + 0.1 && t > a - 0.6 ? {L: [xX, xY - 30, seg(t, a - 0.6, a - 0.1) * (1 - seg(t, a + 0.9, a + 1.3))]} : t < w(i1, 'SpaceX') + 0.7 && t > b - 0.7 ? {L: [bx - 84, by - 60, seg(t, b - 0.6, b - 0.2) * (1 - seg(t, 132.6, 133.1))], R: [bx + 40, by - 40, seg(t, b - 0.6, b - 0.2) * (1 - seg(t, 132.6, 133.1))]} : undefined}
        beats={[{t: w(i2, 'biggest') - 0.3, pose: 'wide', hold: 1.6}]} />
      <Table x0={420} x1={1180} y={980} />
      {t > w(i4, 'One') - 0.5 && <g opacity={seg(t, w(i4, 'One') - 0.5, w(i4, 'One'))} transform="translate(640 790) scale(0.36)"><path d="M-310 -40 Q-326 -118 -250 -130 L-168 -142 Q-110 -226 -20 -230 H60 Q140 -226 196 -142 L262 -128 Q318 -116 312 -44 Q310 -28 290 -28 H-290 Q-308 -28 -310 -40Z" fill="#dd3b33" {...st(18)} /><path d="M-140 -144 Q-92 -204 -18 -206 H58 Q116 -202 160 -140Z" fill="#bfe3f3" {...st(12)} />{[-196, 200].map((q) => <circle key={q} cx={q} cy={-32} r={52} fill="#2b2d36" {...st(14)} />)}<T x={20} y={-62} z={66} f="#fff">TESLA</T></g>}
      {/* the rocket case */}
      <g transform="translate(1390 985)"><ellipse cx={0} cy={2} rx={170} ry={20} fill="#14121c" opacity={0.2} /><path d="M-130 -40 L-190 0 H-110Z M130 -40 L190 0 H110Z" fill="#8f97a5" {...st(8)} /><path d="M-130 0 V-330 Q-124 -480 0 -560 Q124 -480 130 -330 V0Z" fill="#33465f" {...st(9)} /></g>
      {drop1 < 1 && <g transform={`translate(${xX} ${xY})`}><rect x={-46} y={-46} width={92} height={92} rx={10} fill="#17181c" {...st(6)} /><T x={0} y={26} z={72} f="#fff">X</T></g>}
      {shut < 0.95 && <g transform={`translate(${bx} ${by})`}>{drop1 < 1 && <path d="M-96 -130 L-140 -164 M96 -130 L140 -164" {...st(9, '#5b3fa8')} />}<Box x={-96} y={-130} w={192} h={130} f="#7a5cc4" sw={7} k={2} /><T x={0} y={-44} z={62} f="#fff">xAI</T>{drop1 >= 1 && <path d="M-96 -130 H96" {...st(12, '#5b3fa8')} />}</g>}
      <g transform="translate(1390 985)"><g transform={`translate(${130 * (1 - shut) * 2.05} 0) scale(${lerp(-0.75, 1, shut)} 1)`}><path d="M-130 0 V-330 Q-124 -480 0 -560 Q124 -480 130 -330 V0Z" fill="#e8edf2" {...st(9)} />{shut > 0.6 && <><circle cx={0} cy={-380} r={34} fill="#8fd6ff" {...st(7)} /><T x={0} y={-226} z={54} f="#1d4f91">SpaceX</T></>}</g>
        {t > w(i2, 'price') && <g transform={`translate(96 -150) rotate(6) scale(${seg(t, w(i2, '$250') - 0.3, w(i2, '$250'))})`}><path d="M-20 -30 L-70 -60" {...st(5)} /><Box x={-20} y={-44} w={236} h={92} f="#fffdf6" sw={6} /><T x={98} y={4} z={42} f="#2f7d3a">$250B</T><T x={98} y={34} z={19} f="#55565b">source, Reuters</T></g>}</g>
    </Layer></>;
};
const G1 = anon(201, {hair: 'none', outfit: {kind: 'suit', color: '#2b2b2e'}} as any), G2 = anon(202, {hair: 'bun', glasses: undefined, outfit: {kind: 'dress', color: '#b9babd'}} as any);
const Party: React.FC<{t: number}> = ({t}) => {
  const f = seg(t, w(j1, 'Musk') - 0.35, w(j1, 'Musk') + 1.0), far = 4.5 * (1 - f), near = 11 * f, ring = w(j1, 'public'), open = seg(t, w(j2, 'strangers') - 0.5, w(j2, 'strangers') + 0.5), turn = seg(t, 162.1, 162.6);
  const sw = t > ring ? 16 * Math.sin((t - ring) * 13) * Math.exp(-1.6 * (t - ring)) : 0;
  const pull = seg(t, ring - 0.7, ring - 0.2) * (1 - seg(t, ring + 0.8, ring + 1.3)), last = t >= 163.4;
  const flow = (i: number) => clamp((t - w(j2, 'strangers') - 0.2 - i * 0.35) / 4.2);
  return <>
    <g filter={far > 0.15 ? 'url(#far8)' : undefined}>
      <Layer depth={0.9}><Exchange open={open}><Crowd t={t} seed={90} n={4} x0={800} x1={1120} y={700} s={0.42} dim rows={2} dy={26} /></Exchange>
        <Screen x={300} y={60} w={380} h={170}><T x={190} y={52} z={32} f="#dfe9f5">SpaceX, first day</T><T x={190} y={132} z={62} f="#6fd08c" o={seg(t, w(j1, '$1.77') - 0.2, w(j1, '$1.77') + 0.2)}>$1.77T</T></Screen></Layer>
      <Layer>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const u = flow(i); if (u <= 0) return null; const side = i % 2 ? 1 : -1, x = lerp(960, 960 + side * (240 + 82 * i), u), y = lerp(735, 850 + (i % 3) * 30, u); return <Person key={i} c={anon(120 + i)} x={x} y={y + (u < 1 ? -3 * Math.abs(Math.sin(t * 7 + i)) : 0)} s={lerp(0.42, 0.72, u)} t={t} seed={i + 20} tn={u < 1 ? side * 0.4 : -side * 0.5} ex="neutral" />; })}
        {last && <Crowd t={t} seed={150} n={4} x0={130} x1={480} y={930} s={0.72} turn={0.5} />}{last && <Crowd t={t} seed={170} n={4} x0={1450} x1={1800} y={930} s={0.72} turn={-0.5} />}
        {/* the bell */}
        <g transform="translate(1130 0)"><path d="M-10 960 V560 Q-10 520 40 520 H70" fill="none" {...st(17, '#8a5230')} /><path d="M70 520 V548" {...st(7)} /><g transform={`rotate(${sw} 70 548)`}><path d="M20 650 Q30 640 32 610 Q34 556 70 552 Q106 556 108 610 Q110 640 120 650Z" fill="#f0b63f" {...st(7)} /><circle cx={70} cy={660} r={12} fill="#b9812a" {...st(5)} /><path d="M70 660 V716" {...st(5, '#c8413a')} /></g><Box x={-110} y={850} w={200} h={80} f="#fffdf6" sw={6} /><T x={-10} y={902} z={32}>JUNE 2026</T></g>
        <Person c={MUSK} x={960} y={975} s={0.86} t={t} seed={1} ex={[[0, 'happy'], [ring - 0.3, 'laugh'], [w(j2, 'strangers'), 'smug'], [162.4, 'surprised'], [165.6, 'worried']]} tn={[[161.8, 0.5], [162.3, -0.7], [163.4, -0.7], [164.4, 0], [166.4, 0.7]]} hands={pull > 0 ? {R: [1192, 712 + 14 * pull, pull]} : undefined} beats={[{t: w(j1, '$1.77') - 0.2, pose: 'cheer', hold: 1.8}]} />
      </Layer></g>
    {f < 1 && <g filter={near > 0.15 ? 'url(#near8)' : undefined}><Layer depth={1.5}>
      <Person c={G1} x={330 - 330 * f} y={1260} s={2.1} t={t} seed={8} tn={0.6} ex="happy" beats={[{t: 148.9, pose: 'explain', hold: 1}]} /><Person c={G2} x={1590 + 330 * f} y={1270} s={2.1} t={t} seed={9} tn={-0.7} ex="surprised" /></Layer></g>}
    <defs>{[['far8', far], ['near8', near]].map(([id, v]) => <filter key={id} id={id as string} filterUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><feGaussianBlur stdDeviation={v as number} /></filter>)}</defs></>;
};
export const S05: Scene = {
  id: 'S05', title: 'The third time', from: 125.3, bg: '#8fb4d9',
  shots: [
    {from: 125.3, keys: [[125.3, cam(860, 420, 1.55)], [127.6, cam(820, 640, 1.45)], [130.2, cam(860, 690, 1.6)], [132.4, cam(1200, 690, 1.35)], [133.2, cam(1210, 690, 1.35)]], note: 'X in xAI, xAI in the rocket'},
    {from: 133.2, keys: [[133.2, cam(1210, 690, 1.35)], [135.6, cam(1390, 760, 1.8)], [137.6, cam(1230, 660, 1.35)], [140.6, cam(1220, 650, 1.4)]], note: 'the price tag'},
    {from: 140.75, keys: [[140.75, cam(140, 330, 1.8)], [143.2, cam(120, 310, 2.0)]], note: 'screen still off: private'},
    {from: 143.5, keys: [[143.5, cam(1217, 310, 2.4)], [145.8, cam(1230, 310, 2.5)], [147.4, cam(760, 740, 1.8)], [148.6, cam(740, 740, 1.95)]], note: 'three photos; the red car alone'},
    {from: 148.7, keys: [[148.7, cam(960, 540, 1.0)], [150.1, cam(960, 540, 1.03)], [151.6, cam(1010, 690, 1.5)], [155.9, cam(990, 660, 1.45)]], note: 'guests in front, then Musk'},
    {from: 156.0, keys: [[156.0, cam(990, 640, 1.4)], [158.6, cam(960, 560, 1.15)], [161.6, cam(960, 580, 1.2)], [163.3, cam(960, 690, 1.75)]], note: 'strangers walk in; he turns', hold: true},
    {from: 163.4, keys: [[163.4, cam(960, 660, 1.5)], [165.6, cam(960, 610, 1.05)], [168.1, cam(960, 610, 1.1)]], note: 'a crowd on each side'},
  ],
  ev: [[w(i1, 'swallowed') + 0.5, 'sign drops in a box'], [w(i1, 'SpaceX') + 0.6, 'case clicks shut'], [148.7, 'party murmur'], [w(j1, 'public'), 'one bell'], [w(j2, 'strangers') - 0.5, 'doors open, murmur drops']],
  draw: ({t}) => t < 148.7 ? <Swallow t={t} /> : <Party t={t} />,
};
