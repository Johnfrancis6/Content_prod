// 008 animatic, scenes S11 to S14.
import React from 'react';
import {Layer} from '../camera/camera';
import {Box, Calendar, Chair, Crowd, Folder, Glow, INK, Line, MUSK, Paper, Person, Phone, ROBYN, Scene, Screen, Seated, Stand, T, Table, Tent, Veil, anon, box, cam, clamp, keys, lerp, rnd, s0, s1, seg, st, w} from './lib';
import {Corridor, Rocket, Room, Stage, cal7Dec} from './sets';
import {TY} from './sc1';
import {D, DX, Five, Hall} from './sc2';

// ================= S11 =================
const a1 = 'L11.01.01', a2 = 'L11.01.02';
const Pin: React.FC<{x: number; y: number; u: number; name: string; c: string}> = ({x, y, u, name, c}) => u <= 0 ? null : <g transform={`translate(${x} ${y - 60 * (1 - u)})`} opacity={u}><ellipse cx={0} cy={2} rx={18} ry={6} fill="#000" opacity={0.3} /><path d="M0 0 V-52" {...st(7, '#c9ced6')} /><circle cy={-66} r={22} fill={c} {...st(6)} /><Box x={34} y={-96} w={name.length * 23 + 30} h={50} f="#fffdf6" sw={5} /><T x={49} y={-60} z={36} a="start">{name}</T></g>;
const MapRoom: React.FC<{t: number}> = ({t}) => {
  const dr = w(a2, 'drawer'), go = seg(t, dr - 0.9, dr - 0.1), shut = seg(t, dr + 0.05, dr + 0.5), glow = 1 - go;
  return <>
    <Layer depth={0.85}><rect x={-900} y={-700} width={3800} height={3000} fill="#232a45" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M${-800 + i * 210} -700 V700`} {...st(5, '#1b2138')} />)}<path d="M-900 700 H2900 V1900 H-900Z" fill="#33283a" {...st(7)} />
      {[[-140, 0], [1720, 1]].map(([x, k]) => <g key={x}><path d={box(x - 150, 130, 300, 570, x, 4)} fill="#4a3a35" {...st(7)} />{[0, 1, 2, 3].map((r) => <g key={r}><path d={box(x - 128, 156 + r * 134, 256, 112, r + k, 3)} fill="#5e4a40" {...st(5)} /><path d={`M${x - 24} ${214 + r * 134} H${x + 24}`} {...st(8, '#c9a13a')} /></g>)}</g>)}</Layer>
    <Layer>
      <Glow x={960} y={560} r={720} c="#bfe6ff" o={0.38 * glow} />
      <path d="M330 760 L470 330 H1450 L1590 760Z" fill="#6b4a35" {...st(9)} /><path d="M330 760 H1590 V990 H330Z" fill="#54382a" {...st(9)} />
      <g transform={`translate(0 ${lerp(70, 0, shut)})`}><path d={box(690, 800, 540, 140, 3, 3)} fill="#7a563d" {...st(8)} /><path d="M910 868 H1010" {...st(13, '#c9a13a')} /></g>
      {shut < 0.98 && <path d={`M700 800 H1220 V${lerp(866, 802, shut)} H700Z`} fill="#241a16" {...st(5)} />}
      {go < 1 && <g transform={`translate(${960 * go * 0.62} ${lerp(0, 760, go)}) scale(${lerp(1, 0.38, go)} ${lerp(1, 0.06, go)})`}>
        <path d="M420 728 L540 366 H1380 L1500 728Z" fill="#cdeaf6" {...st(7)} />
        <path d="M560 470 Q610 410 700 420 Q760 400 800 440 Q770 480 740 500 Q720 560 680 580 Q650 550 640 520 Q580 510 560 470Z M700 600 Q760 590 770 640 Q750 700 715 704 Q690 650 700 600Z M960 440 Q1080 390 1260 410 Q1340 420 1360 470 Q1300 500 1290 540 Q1240 600 1180 570 Q1130 590 1090 540 Q1010 530 960 440Z M950 540 Q1010 530 1050 580 Q1030 660 985 680 Q950 620 950 540Z M1290 640 Q1350 620 1390 650 Q1370 690 1310 684Z" fill="#a9c78a" {...st(5)} />
        <Pin x={1262} y={520} u={seg(t, w(a1, 'Shanghai') - 0.35, w(a1, 'Shanghai'))} name="Shanghai" c="#e4574c" /><Pin x={706} y={488} u={seg(t, w(a1, 'US') - 0.35, w(a1, 'US'))} name="Washington" c="#4f8fd0" /></g>}
      {t > dr - 2.6 && <Person c={anon(401, {hair: 'none', outfit: {kind: 'suit', color: '#2b2b2e'}} as any)} x={-10} y={1060} s={1} t={t} seed={3} go={{t0: dr - 2.6, steps: 7, rate: 4}} view="profile" ex="neutral" hands={{R: [lerp(700, 690, go), lerp(720, lerp(790, 850, 1 - shut), go), seg(t, dr - 0.95, dr - 0.7)]}} />}
    </Layer></>;
};
export const S11: Scene = {
  id: 'S11', title: 'The map', from: 414.95, bg: '#232a45',
  shots: [
    {from: 414.95, keys: [[414.95, cam(960, 560, 1.15)], [417.6, cam(1150, 540, 1.5)], [420.0, cam(1240, 500, 1.85)], [422.6, cam(760, 500, 1.85)], [424.6, cam(760, 505, 1.9)]], note: 'from one pin to the other'},
    {from: 424.7, keys: [[424.7, cam(960, 580, 1.2)], [429.4, cam(960, 600, 1.3)], [431.4, cam(860, 680, 1.25)], [433.3, cam(860, 710, 1.4)]], note: 'in the drawer'},
  ],
  ev: [[w('L11.01.02', 'drawer') + 0.1, 'drawer']], draw: MapRoom,
};

// ================= S12 =================
const b1 = 'L12.01.01', b2 = 'L12.01.02', b3 = 'L12.01.03', b4 = 'L12.01.04', c1 = 'L12.02.01', c2 = 'L12.02.02';
const Lectern: React.FC = () => <g transform="translate(0 26)"><path d="M850 850 L866 620 H1054 L1070 850Z" fill="#a5683d" {...st(9)} /><path d="M826 622 L852 576 H1068 L1094 622Z" fill="#c98d55" {...st(8)} /><path d="M1040 580 Q1052 548 1026 532" fill="none" {...st(7)} /><path d="M1026 532 L1012 522" {...st(17)} /><Box x={876} y={654} w={168} h={150} f="#fffdf6" sw={6} /><T x={960} y={694} z={27} f="#d8362f">TESLA</T><T x={960} y={746} z={44}>3 DEC</T><T x={960} y={786} z={30} f="#55565b">2026</T></g>;
const Meet: React.FC<{t: number}> = ({t}) => {
  const out = t > 455, u = (i: number) => clamp((t - 455.2 - rnd(i) * 2.6) / 3.2);
  return <>
    <Layer depth={0.9}><Stage /></Layer>
    <Layer>
      {t < 455 && <Person c={ROBYN} x={960} y={800} s={0.92} t={t} seed={4} badge={false} sh={0} tn={[[441.6, 0], [448, 0], [449, 0.4], [450.4, 0.4], [451.4, -0.3], [452.2, 0]]} ex={[[0, 'neutral'], [448.3, 'neutral'], [452.2, 'happy'], [453.6, 'laugh']]} beats={[{t: w(b2, 'agreement') - 0.4, pose: 'present', hold: 1.0}, {t: w(b2, 'guarantee') - 0.3, pose: 'stop', hold: 0.9}, {t: 452.1, pose: 'shrug', hold: 1.2}]} rest="lectern" />}
      <Lectern />
      {t > w(b3, 'no') - 0.5 && <g opacity={seg(t, w(b3, 'no') - 0.5, w(b3, 'no') - 0.1)}><Stand x={1330} y={850} w={300} h={180}><T x={0} y={66} z={40} f="#d8362f">NO</T><T x={0} y={110} z={30}>merger</T><T x={0} y={146} z={30}>questions</T></Stand></g>}
    </Layer>
    <Layer depth={1.15}>
      {[0, 1].map((r) => Array.from({length: 11}, (_, i) => { const id = 500 + r * 20 + i, q = out ? u(id) : 0, side = i < 5.5 ? -1 : 1; if (q >= 1) return null; return <Person key={id} c={anon(id, {dim: true})} x={120 + i * 170 + r * 80 + side * 1500 * q * q} y={1330 + r * 150 - (q > 0 ? 5 * Math.abs(Math.sin(t * 7 + i)) : 0)} s={0.95} t={t} seed={id} view={q > 0 ? 'profile' : 'back'} flip={q > 0 && side < 0} sh={0} />; }))}
      {out && [[330, 900, 0], [620, 1010, 1], [1420, 960, 2], [1660, 880, 3], [1290, 1080, 4]].map(([x, y, i]) => { const a = 456.6 + i * 0.42, u = seg(t, a, a + 0.25); return u <= 0 ? null : <g key={x}><Glow x={x} y={y} r={150 * u} c="#bfe6ff" o={0.5} /><Phone x={x + 3 * Math.sin((t - a) * 60) * Math.exp(-(t - a) * 1.6)} y={y + 60 * (1 - u)} s={0.8 * u} r={[-8, 6, 9, -6, 4][i]}>{t > w(c2, 'Four') - 0.1 + i * 0.05 ? <g><rect width={100} height={170} fill="#d8362f" /><T x={50} y={112} z={90} f="#fff">4</T></g> : <g><rect width={100} height={40} fill="#17324f" /><path d="M14 66 H86 M14 88 H86 M14 110 H60" {...st(7, '#9a9ca5')} /></g>}</Phone></g>; })}
      {out && <g opacity={seg(t, 455.9, 456.4)}><Phone x={1100} y={800} s={1.9} r={-4}><rect width={100} height={170} fill="#fffdf6" /><rect width={100} height={26} fill="#17324f" /><T x={50} y={19} z={15} f="#fff">CNBC report</T><T x={50} y={54} z={11.4}>Both companies</T><T x={50} y={72} z={11.4}>rush to announce</T><T x={50} y={90} z={11.4}>a deal before</T><T x={50} y={112} z={17} f="#d8362f">Christmas</T><T x={50} y={150} z={12} f="#55565b">3 Dec 2026</T>{t > w(c2, 'Four') - 0.1 && <g><rect width={100} height={170} fill="#d8362f" /><T x={50} y={104} z={96} f="#fff">4</T><T x={50} y={142} z={17} f="#fff">days left</T></g>}</Phone><Person c={anon(560, {dim: true, hair: 'none'})} x={890} y={1410} s={1.1} t={t} seed={9} view="back" sh={0} hands={{R: [1078, 990]}} /></g>}
    </Layer></>;
};
export const S12: Scene = {
  id: 'S12', title: 'The meeting', from: 433.35, bg: '#2b3557',
  shots: [
    {from: 433.35, tempo: 'calm', keys: [[433.35, cam(960, 620, 1.05)], [437.4, cam(960, 620, 1.2)], [441.5, cam(960, 600, 1.6)]], note: 'the stage, then the chair'},
    {from: 441.55, tempo: 'calm', keys: [[441.55, cam(960, 570, 1.75)], [448.0, cam(960, 560, 1.95)]], note: 'the official voice, almost still'},
    {from: 448.1, tempo: 'calm', keys: [[448.1, cam(1120, 600, 1.5)], [450.4, cam(1110, 640, 1.3)], [452.1, cam(1080, 660, 1.2)]], note: 'the silent room', hold: true},
    {from: 452.2, tempo: 'calm', keys: [[452.2, cam(960, 560, 1.9)], [454.9, cam(960, 555, 2.05)]], note: 'her second line'},
    {from: 455.0, keys: [[455.0, cam(960, 700, 1.0)], [457.4, cam(1060, 760, 1.25)], [460.7, cam(1040, 830, 1.2)], [461.6, cam(1090, 800, 2.1)], [462.7, cam(1095, 800, 2.25)]], note: 'the hall empties, one phone'},
  ],
  ev: [[434, 'microphone'], [451.2, 'one cough'], [455.2, 'steps, doors'], [456.6, 'phones buzz, one after the other'], [w(c2, 'Four') - 0.1, 'one low hit']], draw: Meet,
};

// ================= S13 =================
const d1 = 'L13.01.01', d2 = 'L13.01.02', e1 = 'L13.02.01', e2 = 'L13.02.02', e3 = 'L13.02.03';
const Back: React.FC<{t: number}> = ({t}) => {
  const at = 473.4, u = seg(t, at - 0.35, at + 0.12), k = seg(t, 471.8, 472.6) * (1 - seg(t, 475.2, 475.8));
  return <>
    <Layer depth={0.92}><Room cal={cal7Dec} sky={['#c9d8e6', '#f7ead0']} screen={<Screen x={-70} y={190} w={350} h={214}><T x={20} y={42} z={26} f="#dfe9f5" a="start">7 Dec 2026, close</T><Line u={seg(t, w(e1, 'down') - 0.2, w(e1, 'percent'))} c="#ff8b7d" pts={[[24, 76], [90, 84], [140, 120], [196, 176]]} /><T x={208} y={186} z={30} f="#ff8b7d" a="start" o={seg(t, w(e1, 'ten') - 0.2, w(e1, 'ten') + 0.1)}>−10.4%</T><Line u={seg(t, w(e1, 'SpaceX') - 0.1, w(e1, 'three'))} c="#8fc1ff" pts={[[24, 72], [90, 74], [150, 86], [196, 96]]} /><T x={208} y={106} z={30} f="#8fc1ff" a="start" o={seg(t, w(e1, 'three') - 0.2, w(e1, 'three') + 0.1)}>−2.9%</T><T x={208} y={156} z={18} f="#ff8b7d" a="start" o={seg(t, w(e1, 'ten') - 0.2, w(e1, 'ten') + 0.1)}>Tesla</T><T x={208} y={78} z={18} f="#8fc1ff" a="start" o={seg(t, w(e1, 'three') - 0.2, w(e1, 'three') + 0.1)}>SpaceX</T></Screen>} /></Layer>
    <Layer>
      <Five t={t} look={[[463, 0], [468, -0.2], [471, 0.4], [476, 0.4], [477, 0]]} ex={[[0, 'neutral'], [473.4, 'sad']]} pose={{1: {hands: {R: [lerp(850, 836, u), lerp(660, 750, u), k]}}, 3: {hands: {L: [lerp(1070, 1084, u), lerp(660, 750, u), k]}}}} />
      <Table x0={300} x1={1620} y={TY} /><Folder x={826} y={786} u={u} /><Folder x={1096} y={786} u={u} f="#7fb2dd" />
    </Layer></>;
};
export const S13: Scene = {
  id: 'S13', title: 'Back to the start', from: 462.85, bg: '#8fb4d9',
  shots: [
    {from: 462.85, tempo: 'calm', keys: [[462.85, cam(1500, 640, 1.6)], [466.6, cam(930, 520, 1.5)], [468.8, cam(930, 520, 1.5)]], note: 'the opening move, the other way'},
    {from: 468.9, tempo: 'calm', keys: [[468.9, cam(960, 640, 1.2)], [472.8, cam(960, 670, 1.5)], [476.2, cam(960, 700, 1.7)]], note: 'the two folders, together', hold: true},
    {from: 476.3, keys: [[476.3, cam(140, 320, 1.8)], [481.8, cam(125, 306, 2.1)]], note: 'the figures drop'},
    {from: 481.95, tempo: 'calm', keys: [[481.95, cam(960, 660, 1.15)], [485.6, cam(960, 700, 1.5)], [489.2, cam(960, 750, 2.3)]], note: 'closed folders: we do not know'},
  ],
  ev: [[473.4, 'two folders shut'], [474, 'three seconds of room tone'], [w(e1, 'down'), 'soft descending line']], draw: Back,
};

// ================= S14 =================
const f1 = 'L14.01.01', f2 = 'L14.01.02', f3 = 'L14.01.03', f4 = 'L14.01.04', f5 = 'L14.01.05', g1 = 'L14.02.01', g2 = 'L14.02.02', g3 = 'L14.02.03', h1 = 'L14.03.01', h2 = 'L14.03.02', i1 = 'L14.04.01', i2 = 'L14.04.02';
const Cell: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => <g transform={`translate(${k * 1900} 0)`}><clipPath id={`cell${k}`}><rect x={-4} y={-400} width={1908} height={2200} /></clipPath><g clipPath={`url(#cell${k})`}>{children}</g><path d={box(-46, -400, 92, 2300, k, 2)} fill="#e6d8bd" {...st(8)} /><path d="M-16 -400 V1800 M16 -400 V1800" {...st(4, '#b6a27f')} /></g>;
const Turn: React.FC<{t: number}> = ({t}) => {
  const shut = seg(t, w(f5, 'closed') - 0.3, w(f5, 'door')), pk = t > 501;
  return <Layer>
    {t < 499 && <Cell k={0}><Room era={2016} photos={0} frames={false} cal={<Calendar x={922} y={200} s={0.88} top="YEAR" big="2016" />} screen={<Screen x={-70} y={190} w={350} h={214} on={0} />} />
      <Crowd t={t} seed={60} n={4} x0={1230} x1={1700} y={850} s={0.6} rows={2} dy={44} turn={-0.6} /><Seated c={MUSK} x={420} y={980} s={0.95} t={t} seed={1} old chair="#9a5b34" ex={[[0, 'smug'], [w(f2, 'court') - 0.3, 'worried']]} hands={{R: [545, 785]}} /><Table x0={520} x1={1460} y={TY} f="#b9824d" side="#7a4c2c" />
      {t > w(f2, 'court') - 0.4 && <g transform={`translate(900 ${798 - 0 * t})`} opacity={seg(t, w(f2, 'court') - 0.4, w(f2, 'court'))}><rect x={-60} y={-22} width={120} height={22} rx={5} fill="#8a5230" {...st(6)} /><g transform={`rotate(${keys(t, [[495.6, -34], [495.95, 0]])} 80 -40)`}><path d="M0 -44 H92" {...st(11, '#6b4a35')} /><rect x={-34} y={-66} width={58} height={42} rx={8} fill="#a5683d" {...st(6)} /></g></g>}</Cell>}
    {t > 493 && t < 505 && <Cell k={1}><Room era={2025} photos={1} cal={<Calendar x={922} y={200} s={0.88} top="YEAR" big={t < w(f3, 'third') ? '2025' : '2026'} />} screen={<Screen x={-70} y={190} w={350} h={214} on={0} />} />
      <Seated c={MUSK} x={560} y={980} s={0.95} t={t} seed={1} chair="#e07a4f" ex="smug" hands={{R: [690, 785]}} /><Seated c={MUSK} x={1350} y={980} s={0.95} t={t} seed={5} flip chair="#8a6bd1" ex="smug" hands={{R: [1220, 785]}} /><Table x0={660} x1={1250} y={TY} /></Cell>}
    {t > 498 && t < 512 && <Cell k={2}><Room photos={3} cal={<Calendar x={922} y={200} s={0.88} top="YEAR" big="2026" />} screen={<Screen x={-70} y={190} w={350} h={214} on={0} />} />
      <Crowd t={t} seed={90} n={4} x0={140} x1={600} y={960} s={0.72} rows={2} dy={56} turn={0.5} ex="suspicious" /><Crowd t={t} seed={170} n={4} x0={1330} x1={1780} y={960} s={0.72} rows={2} dy={56} turn={-0.5} ex="suspicious" />
      <Screen x={790} y={470} w={340} h={190}><Line u={seg(t, w(f4, 'two') - 0.3, w(f4, 'day'))} c="#ff8b7d" pts={[[20, 130], [70, 90], [120, 110], [180, 60], [240, 84], [320, 40]]} /><Line u={seg(t, w(f4, 'two') - 0.3, w(f4, 'day'))} c="#8fc1ff" pts={[[20, 90], [70, 130], [120, 104], [180, 150], [240, 120], [320, 158]]} /></Screen>
      <Table x0={680} x1={1240} y={TY} />{/* the pocket: a purse that goes from one side to the other, in a hand */}<Person c={MUSK} x={960} y={1010} s={0.9} t={t} seed={1} ex={[[0, 'neutral'], [w(f4, 'billions') - 0.2, 'worried']]} tn={[[w(f4, 'billions'), -0.6], [w(f4, 'other') - 0.3, 0.6]]} hands={{R: [keys(t, [[w(f4, 'take'), 1010], [w(f4, 'put') + 0.3, 1080]]), 850, seg(t, w(f4, 'billions') - 0.3, w(f4, 'billions') + 0.1)]}} />
      {t > w(f4, 'billions') - 0.2 && <g transform={`translate(${keys(t, [[w(f4, 'take'), 1010], [w(f4, 'put') + 0.3, 1080]])} 850)`} opacity={seg(t, w(f4, 'billions') - 0.2, w(f4, 'billions') + 0.1)}><path d={box(-44, -30, 88, 62, 2, 3)} fill="#8a5a3c" {...st(6)} /><path d="M-30 -30 V-46 H28 V-30" fill="#8fd08c" {...st(5)} /></g>}</Cell>}
    {t > 506 && <Cell k={3}><Corridor light={1}>{shut < 1 && <path d={`M1222 112 H${lerp(1290, 1222, shut)} V694 H1222Z`} fill="#ffe9ad" {...st(4)} />}</Corridor><Seated c={MUSK} x={820} y={975} s={1} t={t} seed={1} ex={[[0, 'neutral'], [w(f5, 'price') - 0.3, 'sad']]} lk={0.5} hands={{R: [940, 830], L: [925, 832]}} /></Cell>}
  </Layer>;
};
const Door: React.FC<{t: number}> = ({t}) => <Hall t={t} light={1}>
  {t > w(g3, 'yes') - 0.4 && <g opacity={seg(t, w(g3, 'yes') - 0.4, w(g3, 'yes'))}><path d="M1303 352 V322" {...st(1, 'none')} /><path d="M1356 334 V300" {...st(9, '#8a5a3c')} /><circle cx={1356} cy={262} r={44} fill="#5fa65a" {...st(6)} /><T x={1356} y={275} z={32} f="#fff">YES</T></g>}
  {t < 533.45 ? <Person c={MUSK} x={860} y={985} s={1} t={t} seed={1} tn={[[516, 0.6], [521, 0.6], [521.6, 0], [527.4, 0], [528, 0.5]]} ex={[[0, 'neutral'], [w(g1, 'illusions') - 0.5, 'smug'], [w(g2, 'But'), 'neutral'], [w(g2, 'say') - 0.2, 'smug'], [w(g2, 'filings'), 'neutral']]} hands={t < 527.4 ? {L: [770, 800], R: [950, 800]} : {R: [985, 720, seg(t, w(g2, 'say') - 0.4, w(g2, 'say')) * (1 - seg(t, 531.2, 531.7))]}} />
    : <Person c={MUSK} x={1000} y={985} s={1} t={t} seed={1} view="back" ex="neutral" />}
  {t < 527.4 && <g transform="translate(860 812) rotate(-2)"><path d={box(-122, -76, 244, 160, 4, 3)} fill="#fbe9d8" {...st(6)} /><T x={0} y={-46} z={17} f="#55565b">Financial Times, a source:</T><T x={0} y={-6} z={27}>“this is his</T><T x={0} y={28} z={27}>company.”</T><path d="M-100 52 H100 M-100 66 H60" {...st(4, '#b9ad98')} /></g>}
  {t > w(g2, 'say') - 0.1 && t < 531.5 && <g transform={`translate(985 720) scale(${seg(t, w(g2, 'say') - 0.1, w(g2, 'say') + 0.2) * (1 - seg(t, 531.1, 531.4))})`}><path d="M0 0 V-46" {...st(10, '#8a5a3c')} /><circle cy={-90} r={52} fill="#e4574c" {...st(7)} /><T x={0} y={-75} z={42} f="#fff">NO</T></g>}
</Hall>;
const LINE = ['“That Elon guy', 'is really difficult', 'to deal with.”'];
const Night: React.FC<{t: number}> = ({t}) => {
  const n = Math.floor(clamp((t - s0(h2)) / (s1(h2) - s0(h2))) * LINE.join('').length); let left = n;
  const say = LINE.map((l) => { const q = l.slice(0, Math.max(0, left)); left -= l.length; return q; });
  return <Hall t={t} light={0} dark={1}>
    <Glow x={1000} y={760} r={330} c="#bfe6ff" o={0.42} />
    <Seated c={MUSK} x={820} y={975} s={1} t={t} seed={1} lk={[[546, 0.1], [553.0, 0.1], [553.4, 0.9]]} ex={[[0, 'neutral'], [w(h1, 'hash') - 0.3, 'skeptic'], [w(h2, 'Elon') - 0.2, 'smug'], [552.9, 'happy']]} hands={{R: [1014, 748 + (t > 550.4 && t < 552.9 ? 3 * Math.sin(t * 24) : 0)]}} />
    <Phone x={1030} y={722} s={0.98} r={8} f="#f4f8fb"><g><circle cx={14} cy={16} r={8} fill="#8d929e" /><T x={27} y={20} z={9} a="start" f="#55565b">someone on X</T><T x={7} y={38} z={8.6} a="start">Put the two CEOs</T><T x={7} y={50} z={8.6} a="start">in the same room.</T><path d="M6 60 H94" {...st(2, '#c9ced6')} />{t > 546.6 && <g opacity={seg(t, 546.6, 547.1)}><circle cx={14} cy={76} r={8} fill="#f3c4a2" {...st(2)} /><T x={27} y={80} z={7.4} a="start" f="#55565b">Elon Musk · 14 h+</T></g>}{say.map((l, k) => <T key={k} x={7} y={101 + k * 13} z={9.6} a="start">{l}</T>)}</g></Phone>
  </Hall>;
};
const Plant8: React.FC<{t: number}> = ({t}) => <g><path d="M330 530 V430 H470 V390 H560 V530Z" fill="#c9ced6" {...st(6)} /><path d="M350 460 H450 M350 490 H450 M490 420 H540 M490 450 H540" {...st(6, '#8fd6ff')} /><g transform={`rotate(${3 * Math.sin(t * 0.8)} 700 530)`}><path d="M700 530 V250 M690 262 H790 M700 250 L640 290" fill="none" {...st(8, '#e9b44c')} /><path d="M772 262 V360" {...st(3)} /><path d={box(752, 360, 40, 30, 1, 2)} fill="#76c893" {...st(4)} /></g></g>;
const Leave: React.FC<{t: number}> = ({t}) => {
  if (t < 558.0) { const f = seg(t, 555.85, 556.4), g = {t0: 556.5, steps: 9, rate: 2.2}; const adv = clamp((t - 556.5) * 2.2, 0, 9) * 80 * 1.06; return <Hall t={t} light={0} dark={0.8}>
    {t < 555.3 ? <Seated c={MUSK} x={820} y={975} s={1} t={t} seed={1} ex="blase" sit={1} /> : <><Person c={MUSK} x={lerp(820, 905, seg(t, 555.3, 555.75))} y={985} s={1} t={t} seed={1} flip={t > 555.8} ex="neutral" view="profile" bodyDy={52 * (1 - seg(t, 555.3, 555.7))} go={g} hands={t > 555.8 ? {R: [865 - adv, 800, f]} : undefined} />
      <g transform={`translate(${lerp(820, 887 - adv, f)} ${lerp(975, 905, f)}) rotate(${lerp(0, 82, f)}) scale(${lerp(1, 0.86, f)} ${1})`}><g transform={`scale(${lerp(1, 0.55, f)} 1)`}><Chair x={0} y={0} s={1.02} /></g></g></>}</Hall>; }
  return <><Layer depth={0.92}><Room cal={cal7Dec} view={<Plant8 t={t} />} screen={<Screen x={-70} y={190} w={350} h={214} on={0} />} sky={['#5b6aa6', '#f0b98a']} /></Layer><Layer><Table x0={300} x1={1620} y={TY} /><Folder x={826} y={786} u={1} /><Folder x={1096} y={786} u={1} f="#7fb2dd" /></Layer></>;
};
const P = 1900;
export const S14: Scene = {
  id: 'S14', title: 'The chair', from: 489.25, bg: '#6f87a8', wide: [-500, 0, 500, P, 2 * P, 3 * P].map((x) => ({x})),
  shots: [
    {from: 489.25, tempo: 'calm', keys: [[489.25, cam(900, 420, 1.25)], [491.6, cam(760, 600, 1.2)], [494.4, cam(820, 640, 1.3)], [496.4, cam(860, 650, 1.32)], [498.0, cam(P + 950, 620, 1.15)], [500.9, cam(P + 960, 640, 1.22)], [502.4, cam(2 * P + 960, 600, 1.02)], [506.0, cam(2 * P + 960, 620, 1.12)], [509.2, cam(2 * P + 970, 680, 1.4)], [510.9, cam(3 * P + 1080, 560, 1.12)], [516.4, cam(3 * P + 1060, 580, 1.25)]], note: '2016, 2025, 2026, the corridor: one move, no cut'},
    {from: 516.5, tempo: 'calm', keys: [[516.5, cam(1080, 600, 1.25)], [521.6, cam(870, 720, 1.8)], [527.0, cam(865, 730, 1.95)]], note: 'the paper: his company'},
    {from: 527.4, tempo: 'calm', keys: [[527.4, cam(900, 650, 1.5)], [533.4, cam(920, 640, 1.65)]], note: 'he could say no'},
    {from: 533.45, tempo: 'calm', keys: [[533.45, cam(1120, 560, 1.15)], [536.0, cam(1330, 400, 1.7)], [538.0, cam(1180, 520, 1.3)], [540.8, cam(1180, 520, 1.36)]], note: 'he looks at the door', hold: true},
    {from: 540.9, tempo: 'calm', keys: [[540.9, cam(960, 600, 1.15)], [543.2, cam(990, 730, 2.2)], [545.4, cam(1030, 738, 3.5)], [552.7, cam(1030, 744, 3.6)]], note: 'the phone, line by line'},
    {from: 552.75, tempo: 'calm', keys: [[552.75, cam(900, 680, 2.0)], [554.7, cam(960, 660, 1.7)]], note: 'he smiles, looks at the door', hold: true},
    {from: 554.8, keys: [[554.8, cam(860, 640, 1.2)], [557.95, cam(760, 640, 1.25)]], note: 'he folds his chair and keeps it'},
    {from: 558.0, tempo: 'calm', keys: [[558.0, cam(620, 420, 1.6)], [560.4, cam(960, 640, 1.2)], [562.6, cam(1490, 310, 2.3)], [564.9, cam(1540, 290, 2.9)]], note: 'the table, the empty frame', hold: true},
  ],
  ev: [[491.8, 'calendar ticks'], [497, 'calendar ticks'], [501.6, 'calendar ticks'], [w(f5, 'door'), 'door shuts'], [516.6, 'corridor'], [s0(h2), 'phone keys'], [552.9, 'one notification'], [555.9, 'chair folds'], [556.5, 'steps'], [558.2, 'room tone']],
  draw: ({t}) => t < 516.5 ? <Turn t={t} /> : t < 540.9 ? <Door t={t} /> : t < 554.8 ? <Night t={t} /> : <Leave t={t} />,
};
