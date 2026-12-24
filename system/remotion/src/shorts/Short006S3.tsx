// Short 3 of 006-openai, explainer (Franco, 2026-12-24): a presenter shows with ONE dollar how OpenAI loses money.
// Presenter: The Blasé (the channel's first character, cast base). One key object: the dollar, then the column of costs next to it.
// Figures: F066 (0.57 + 1.47 + 0.56 = 2.60), F037, F034, F057, F035.
import React from 'react';
import {Character} from '../characters/Character';
import {blink, breath, clamp, lerp, mixPose, rnd, seg, talk} from '../characters/anim';
import {byId} from '../characters/cast';
import {resolvePose} from '../characters/library';
import {INK} from '../characters/style';
import {ExprName, Pose, PoseName} from '../characters/types';
import {CX, Co, HOME, Line, Place, beats, frontL, frontR, pop, vpush, vshake} from './kit';
import {Dollar, F, Note, Room, Sign, TV, Window, label, st} from './sets';
import {Fig, Shot, ShortEdit, cues} from './edit';
import {T, byLang} from './lang';
import timingEn from './Short006S3.timing.json';
import timingFr from './Short006S3.fr.timing.json';

const timing = byLang(timingEn, timingFr);
const {at, on, end} = cues(timing);
const HOST = byId('blase'), RUN = '#9ad1ff', RND = '#ff6b6b', ADM = '#c9a6ff', IN = '#7be08a';
const open2 = {L: {a: 70, b: 55, hand: 'open' as const}, R: {a: 70, b: 55, hand: 'open' as const}, lean: 0};
const white = (size: number): React.CSSProperties => ({...label(size), paintOrder: 'stroke', stroke: INK, strokeWidth: size * 0.24, strokeLinejoin: 'round'});
const LINES = timing.lines as Line[];
const says: [number, number][] = timing.lines.slice(0, -1).map((l) => [l.start, l.end]);
const Host: React.FC<{t: number; x?: number; y?: number; s?: number; turn?: number; expr?: ExprName; pose?: Pose | PoseName; fx?: any}> = ({t, x = 205, y = F + 20, s = 0.96, turn = 0.25, expr = 'neutral', pose = 'idle', fx}) => (
  <Character def={HOST} x={x} y={y} scale={s} turn={turn} look={turn > 0 ? 0.5 : 0} expr={expr} blink={blink(t, 5)} talk={talk(t, says)} bodyDy={breath(t) + 7 * beats(t, LINES)} tilt={1.6 * Math.sin(t * 2.3) + 3.5 * beats(t, LINES)} pose={pose} prop={null} drawStyle="sticker2" fx={fx} />
);
// ---------- the board: money in, costs piling up (same scale) ----------
const PX = 184, BX = 640, BB = 1010; // px per dollar, board centre, bottom of the columns
const Column: React.FC<{x: number; parts: [number, string, string][]; w?: number}> = ({x, parts, w = 128}) => { let y = BB; return <>{parts.map(([v, c, s], i) => { const h = v * PX; y -= h; return h > 1 && <g key={i}><rect x={x - w / 2} y={y} width={w} height={h} fill={c} {...st} strokeWidth={6} />{h > 62 && <T x={x} y={y + h / 2 + 15} textAnchor="middle" fill={INK} style={label(42)}>{s}</T>}</g>; })}</>; };
const Board: React.FC<{t: number}> = ({t}) => {
  const k = (a: number) => seg(t, a, a + 0.4);
  const inn = k(on('L2', 'one')), run = t < at('L5') - 0.2 ? 0 : 1, rd = t < at('L7') - 0.2 ? 0 : k(at('L7') - 0.05), adm = t < at('L7') - 0.2 ? 0 : k(on('L7', 'fifty'));
  return (
    <g>
      <rect x={408} y={420} width={466} height={640} rx={14} fill="#fffdf6" {...st} strokeWidth={12} /><path d={`M440 ${BB} H842`} {...st} strokeWidth={7} />
      <Column x={526} parts={[[inn, IN, '$1']]} /><Column x={740} parts={[[0.57 * run, RUN, '57¢'], [1.47 * rd, RND, '$1.47'], [0.56 * adm, ADM, '56¢']]} />
      <T x={526} y={1046} textAnchor="middle" fill={INK} style={label(32)}>EARNED</T>{run > 0 && <T x={740} y={1046} textAnchor="middle" fill={INK} style={label(32)}>SPENT</T>}
    </g>
  );
};
const point = (s: number, x: number, y: number): Pose => ({...resolvePose('idle'), R: frontR({x: 205, y: F + 20, s}, x, y, 'point')});

// ---------- A: the hook (L1) ----------
const SceneA: React.FC<{t: number}> = ({t}) => {
  const a = on('L1', 'let'), one = on('L1', 'one'), k = seg(t, a - 0.1, a + 0.3), c: Place = {x: 300, y: F + 40, s: 1.12};
  return (
    <Room wall="#3f5f80" floor="#c79a63">
      <Co id="openai" x={lerp(700, 1300, k)} y={F} scale={0.84} bodyDy={breath(t, 2)} pose={{...open2}} tilt={5 * Math.sin(t * 5)} fx={[{kind: 'sweat', t: t - 0.4, until: 9}]} />
      {t < a + 0.3 && Array.from({length: 7}, (_, i) => { const u = ((t * 0.9 + i / 7) % 1); return <Note key={i} x={700 + (i % 2 ? 1 : -1) * (90 + 130 * u) + 40 * (rnd(i) - 0.5)} y={860 - 150 * u + 420 * u * u} r={i * 50 + 200 * u} s={1.05 * (1 - k)} />; })}
      <Host t={t} x={c.x} y={c.y} s={c.s} turn={lerp(0.5, 0.15, k)} expr={k > 0.5 ? 'happy' : 'skeptic'} pose={mixPose('idle', {...resolvePose('idle'), R: frontR(c, 560, 800, 'open')}, k)} />
      {t > one && <Dollar x={600} y={700 + 6 * Math.sin(t * 4)} r={118 * pop(t, one)} />}
    </Room>
  );
};
// ---------- board shots (L2, L5, L7, L8) ----------
const SceneB: React.FC<{t: number}> = ({t}) => {
  const five = t >= at('L5') - 0.2 && t < at('L6') - 0.2, tot = on('L8', 'two'), total = t >= tot, s = 0.96;
  const pose = total ? mixPose('idle', open2, seg(t, tot, tot + 0.4)) : five ? mixPose('idle', point(s, 455, 760), seg(t, at('L5'), at('L5') + 0.35)) : t > at('L7') - 0.2 ? mixPose('idle', point(s, 455, 790), seg(t, at('L7'), at('L7') + 0.35)) : mixPose('idle', point(s, 455, 860), seg(t, at('L2') + 0.3, at('L2') + 0.7));
  const src = (i: number) => pop(t, on('L2', i ? 'businesses' : 'subscriptions'));
  return (
    <Room wall="#4f8a7c" floor="#c79a63">
      <Board t={t} />
      {t < at('L3') && ['SUBSCRIPTIONS', 'BUSINESSES'].map((x, i) => src(i) > 0 && <g key={x} transform={`translate(${BX} ${520 + i * 104}) scale(${src(i)})`}><rect x={-190} y={-42} width={380} height={82} rx={41} fill={IN} {...st} /><T y={16} textAnchor="middle" fill={INK} style={label(42)}>{x}</T></g>)}
      {five && t > on('L5', 'forty') && <g transform={`translate(526 ${BB - PX * 1.42}) scale(${pop(t, on('L5', 'forty'))})`}><T textAnchor="middle" fill={IN} style={white(74)}>43¢</T><T y={42} textAnchor="middle" fill="#fff" style={white(36)}>left</T></g>}
      {five && <path d={`M462 ${BB - 0.57 * PX} H590`} stroke={INK} strokeWidth={7} strokeDasharray="14 10" />}
      {total && <g transform={`translate(740 ${BB - 2.6 * PX - 18}) scale(${1 + 0.25 * Math.exp(-(t - tot) * 5) * Math.cos((t - tot) * 18)})`}><T textAnchor="middle" fill={RND} style={white(76)}>$2.60</T></g>}
      <Host t={t} turn={total ? 0.05 : 0.45} expr={total ? 'surprised' : five ? 'smug' : 'neutral'} pose={pose} />
    </Room>
  );
};
// ---------- C: a question runs on giant computers (L3, L4) ----------
const SceneC: React.FC<{t: number}> = ({t}) => {
  const q = on('L3', 'question'), an = on('L3', 'answering'), p = on('L3', 'fifty'), cut = 0.57 * seg(t, p, p + 0.7), nine = at('L4'), u = clamp((t - q) / 0.7);
  return (
    <Room wall="#2f3e63" floor="#59698c">
      {[0, 1, 2].map((c) => <g key={c} transform={`translate(${470 + c * 150} 0)`}><rect x={-66} y={480} width={132} height={F - 480} rx={8} fill="#1f2a3a" {...st} />{Array.from({length: 9}, (_, r) => <g key={r}><rect x={-50} y={500 + r * 66} width={100} height={50} rx={6} fill="#33445c" stroke={INK} strokeWidth={4} /><circle cx={-30} cy={525 + r * 66} r={8} fill={t > q && Math.sin(t * 16 + c * 3 + r * 5) > 0 ? '#7be08a' : '#55657d'} /><path d={`M-8 ${525 + r * 66} H36`} stroke="#7d8ea6" strokeWidth={6} /></g>)}</g>)}
      <Host t={t} turn={0.45} expr={t > nine ? 'smug' : 'neutral'} pose={mixPose('idle', 'present', seg(t, q, q + 0.4))} />
      {t < p && t > an && <g transform={`translate(${lerp(250, 620, u)} ${lerp(560, 640, u) - 90 * 4 * u * (1 - u)}) scale(${(1 - 0.35 * u) * pop(t, an)})`}><rect x={-120} y={-56} width={240} height={108} rx={28} fill="#fff" {...st} /><path d="M-70 48 L-96 92 L-30 50" fill="#fff" {...st} /><T y={20} textAnchor="middle" fill={INK} style={label(56)}>Hello?</T></g>}
      {t > p - 0.1 && t < nine && <Dollar x={620} y={740} r={150 * pop(t, p - 0.1)} cut={cut} />}
      {t >= nine && Array.from({length: 10}, (_, i) => { const k = seg(t, nine + i * 0.09, nine + 0.2 + i * 0.09), pay = i === 9; return <g key={i} transform={`translate(${428 + (i % 5) * 96} ${650 + Math.floor(i / 5) * 190}) scale(${k})`} {...st} strokeWidth={6}><path d="M-38 82 Q-38 26 0 26 Q38 26 38 82Z" fill={pay ? '#ffd23f' : '#d5dbe1'} /><circle cy={-6} r={34} fill={pay ? '#ffd23f' : '#fff'} /><T y={12} textAnchor="middle" fill={INK} stroke="none" style={label(pay ? 46 : 32)}>{pay ? '$' : '$0'}</T></g>; })}
    </Room>
  );
};
// ---------- D: research, the big one (L6) ----------
const SceneD: React.FC<{t: number}> = ({t}) => {
  const a = on('L6', 'building'), c = on('L6', 'seven', 0.2), res = on('L6', 'research'), coin = on('L6', 'the#3'), g = on('L6', 'gone'), inv = on('L6', "investors'", -0.2), grow = 0.75 + 0.5 * seg(t, a, c + 0.4), wob = Math.sin(t * 11) * (t > a ? 1 : 0);
  return (
    <Room wall="#5b3f52" floor="#8a6a4e">
      <g transform={`translate(645 760) scale(${grow * pop(t, res)}) rotate(${wob})`}><path d="M-120 -40 C-170 -110 -100 -190 -30 -160 C10 -210 110 -190 110 -120 C180 -100 180 0 110 30 C100 110 -10 130 -50 80 C-140 90 -180 10 -120 -40Z" fill="#ffb3c7" {...st} strokeWidth={10} /><path d="M-90 -60 Q-50 -100 -20 -60 T50 -70 M-80 10 Q-40 -30 0 10 T80 0 M-10 -140 Q30 -110 20 -80 M-30 60 Q10 30 50 60" fill="none" {...st} strokeWidth={8} /></g>
      <path d={`M470 ${F + 4} L500 ${F - 130} H790 L820 ${F + 4}Z`} fill="#c9d1d9" {...st} /><T x={645} y={F - 48} textAnchor="middle" fill={INK} style={label(40)}>NEXT MODEL</T>
      {t < res && <T x={645} y={820 + 8 * Math.sin(t * 5)} textAnchor="middle" fill="#fff" style={white(230)}>?</T>}
      {Array.from({length: Math.max(0, Math.floor((end('L6') - a) / 0.2))}, (_, i) => { const u = (t - a - i * 0.2) / 0.7, late = a + i * 0.2 > inv; return u > 0 && u < 1 && (a + i * 0.2 < g || late) ? <Note key={i} x={lerp(late ? 900 : 290, 640, u)} y={lerp(late ? 480 : 880, 760, u) - 150 * 4 * u * (1 - u)} r={i * 40 + 200 * u} /> : null; })}
      {t > coin && t < inv + 0.2 && <g transform={`translate(205 535) scale(${0.85 * pop(t, coin)})`}><Dollar x={0} y={0} r={84} />{t > g && <path transform={`scale(${2 - Math.min(1, (t - g) / 0.1)})`} d="M-92 -92 L92 92 M92 -92 L-92 92" stroke="#e63946" strokeWidth={26} strokeLinecap="round" />}</g>}
      {t > inv + 0.1 && <g transform={`translate(690 500) scale(${pop(t, inv + 0.1)})`}><Sign x={0} y={0} w={400} text="INVESTORS" fill="#ffd23f" size={60} r={2} /></g>}
      <Host t={t} turn={0.45} expr={t > g ? 'worried' : t > a ? 'surprised' : 'neutral'} pose={mixPose('idle', open2, seg(t, g, g + 0.35))} fx={[{kind: 'sweat', t: t - g, until: 3}]} />
    </Room>
  );
};
// ---------- E: 2026 (L9) ----------
const SceneE: React.FC<{t: number}> = ({t}) => {
  const fl = (k: number) => 1 + 0.12 * Math.sin(t * 13 + k * 2) + 0.06 * Math.sin(t * 23 + k), d = on('L9', '123'), n = Math.floor((t - at('L9')) * 3) % 31 + 1;
  return (
    <Room wall="#6b3f3a" floor="#4d322d">
      {[[0, 185, 440, '#e63917'], [1, 130, 320, '#ff9f1c'], [2, 72, 190, '#ffe66d']].map(([k, w, h, col]) => { const H = (h as number) * fl(k as number), W = w as number; return <path key={k} transform={`translate(650 ${F})`} d={`M${-W} 0 C${-W * 1.25} ${-H * 0.45} ${-W * 0.3} ${-H * 0.5} ${12 * Math.sin(t * 9)} ${-H} C${W * 0.35} ${-H * 0.55} ${W * 1.3} ${-H * 0.42} ${W} 0Z`} fill={col as string} stroke={k ? 'none' : INK} strokeWidth={8} strokeLinejoin="round" />; })}
      <path d={`M490 ${F + 18} L810 ${F - 14} M500 ${F - 16} L802 ${F + 20}`} stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d={`M490 ${F + 18} L810 ${F - 14} M500 ${F - 16} L802 ${F + 20}`} stroke="#8a5a33" strokeWidth={26} strokeLinecap="round" />
      {Array.from({length: 6}, (_, i) => { const u = (t * 1.1 + i / 6) % 1; return <Note key={i} x={650 + 160 * (rnd(i + 3) - 0.5) * (1 - u)} y={lerp(520, F - 150, u * u)} r={i * 60 + 160 * u} />; })}
      {t > d && <g transform={`translate(225 550) scale(${0.85 * pop(t, d)}) rotate(-4)`}><rect x={-88} y={-84} width={176} height={176} rx={14} fill="#fff" {...st} /><path d="M-88 -84 H88 V-38 H-88Z" fill="#e63946" {...st} /><T y={62} textAnchor="middle" fill={INK} style={label(92)}>{n}</T></g>}
      <Host t={t} x={195} turn={0.45} expr="surprised" pose={mixPose('idle', open2, seg(t, on('L9', 'burn'), on('L9', 'burn') + 0.4))} />
    </Room>
  );
};
// ---------- F: the bet (L10) ----------
const SceneF: React.FC<{t: number}> = ({t}) => {
  const b = on('L10', 'bet'), g = on('L10', 'grow'), f = on('L10', 'forecast'), tr = on('L10', 'tripling'), h27 = lerp(120, 360, seg(t, tr, tr + 0.5));
  return (
    <Room wall="#34436b" floor="#59698c">
      {t < f ? <g transform={`translate(640 0)`}>
        <path d={`M-190 ${F - 60} H250`} stroke="#fff" strokeWidth={9} strokeDasharray="30 20" />
        {([['SALES', IN, 760, 150 * seg(t, g, g + 1.2)], ['THE BILL', RND, 930, 60 * seg(t, g, g + 1.2)]] as const).map(([s, c, y, dx], i) => <g key={s} transform={`translate(${-60 + dx - (i ? 10 : 70)} ${y + 6 * Math.sin(t * 14 + i * 2)}) scale(${pop(t, b)})`}><path d="M-120 -44 H96 L132 0 L96 44 H-120Z" fill={c} {...st} /><T x={-10} y={16} textAnchor="middle" fill={INK} style={label(44)}>{s}</T></g>)}
      </g> : <g>
        <rect x={470} y={F - 120} width={130} height={120} fill={IN} {...st} /><rect x={680} y={F - h27} width={130} height={h27} fill={IN} {...st} strokeDasharray="22 14" />
        <T x={535} y={F + 44} textAnchor="middle" fill="#fff" style={white(40)}>2026</T><T x={745} y={F + 44} textAnchor="middle" fill="#fff" style={white(40)}>2027?</T>
        <T x={535} y={F - 142} textAnchor="middle" fill="#fff" style={white(50)}>≈$35B</T><T x={745} y={F - h27 - 22} textAnchor="middle" fill={IN} style={white(62)}>{t > tr ? '$105B?' : '?'}</T></g>}
      <Host t={t} turn={0.4} expr={t > f ? 'surprised' : 'skeptic'} pose={mixPose('idle', t > f ? point(0.96, 420, 760) : 'think', seg(t, t > f ? f : at('L10'), (t > f ? f : at('L10')) + 0.35))} />
    </Room>
  );
};
// ---------- G: like or comment (L11) ----------
const SceneG: React.FC<{t: number}> = ({t}) => {
  const y = on('L11', 'like'), n = on('L11', 'comment'), c: Place = {x: CX, y: F + 40, s: 1.06}, ky = seg(t, y, y + 0.3), kn = seg(t, n, n + 0.3);
  return (
    <Room wall="#8c5b7f" floor="#c79a63">
      <Window x={-150} y={480} sky="#f7d9a8" />
      <Host t={t} x={c.x} y={c.y} s={c.s} turn={0} expr={t > n ? 'laugh' : 'smug'} pose={{L: ky ? mixPose('idle', {...resolvePose('idle'), L: frontL(c, c.x - 215, 860, 'open')}, ky).L : resolvePose('idle').L, R: kn ? mixPose('idle', {...resolvePose('idle'), R: frontR(c, c.x + 215, 860, 'open')}, kn).R : resolvePose('idle').R, lean: 0}} />
      {ky > 0 && <g transform={`translate(172 720) scale(${ky * 0.92})`}><circle r={112} fill="#7be08a" {...st} strokeWidth={10} /><g transform="translate(-6 0) scale(0.82)" {...st}><path d="M-70 -6 H-30 V84 H-70Z M-30 -4 L6 -86 Q36 -88 32 -52 L26 -18 H74 Q92 -14 88 8 L74 70 Q70 86 52 86 H-10 L-30 76Z" fill="#fff" /></g></g>}
      {kn > 0 && <g transform={`translate(764 720) scale(${kn * 0.92})`}><circle r={112} fill="#ff6b6b" {...st} strokeWidth={10} /><path d="M-66 -48 H66 V34 H-4 L-36 68 V34 H-66Z" fill="#fff" {...st} /><path d="M-38 -20 H38 M-38 6 H14" {...st} strokeWidth={8} /></g>}
      {ky > 0 && <T x={172} y={880} textAnchor="middle" fill="#fff" style={white(56)}>YES</T>}{kn > 0 && <T x={764} y={880} textAnchor="middle" fill="#fff" style={white(56)}>NO</T>}
    </Room>
  );
};
// ---------- H: next Short (L12) ----------
const SceneH: React.FC<{t: number}> = ({t}) => {
  const a = on('L12', 'altman');
  return (
    <Room wall="#2f3e63" floor="#59698c">
      <TV x={290} y={690} s={0.7} screen="#ffe9d6"><T x={-190} y={30} textAnchor="middle" fill={INK} style={label(130)}>AD</T><Co id="anthropic" x={90} y={270} scale={0.68} pose={mixPose('idle', open2, 0.5 + 0.5 * Math.sin(t * 5))} /></TV>
      <Character def={byId('sam-altman')} x={690} y={F + 20} scale={0.98} turn={-0.5} look={-1} expr={t > a ? 'angry' : 'skeptic'} blink={blink(t, 8)} bodyDy={breath(t)} pose={mixPose('idle', 'hips', seg(t, a, a + 0.3))} fx={[{kind: 'anger', t: t - a, until: 9}]} />
    </Room>
  );
};

const shots: Shot[] = [
  {from: 0, C: SceneA, cam: (t) => vpush(HOME, t, 0, at('L2'), 0.05)},
  {from: at('L2') - 0.15, C: SceneB, whip: true}, {from: at('L3') - 0.15, C: SceneC, cam: (t) => vpush(HOME, t, at('L3'), end('L4'), 0.05), whip: true},
  {from: at('L5') - 0.15, C: SceneB, whip: true}, {from: at('L6') - 0.15, C: SceneD, cam: (t) => vshake(HOME, t, on('L6', 'gone'), 13), whip: true},
  {from: at('L7') - 0.15, C: SceneB, cam: (t) => vshake(HOME, t, on('L8', 'two'), 14), whip: true},
  {from: at('L9') - 0.15, C: SceneE, cam: (t) => vpush(HOME, t, at('L9'), end('L9'), 0.05), whip: true}, {from: at('L10') - 0.15, C: SceneF, whip: true},
  {from: at('L11') - 0.15, C: SceneG}, {from: at('L12') - 0.15, C: SceneH, whip: true},
];
const w = '#fff';
const figs: Fig[] = [
  {from: -0.3, to: at('L2') - 0.15, big: 'WHERE DOES IT GO?', size: 84},
  {from: at('L2'), to: at('L3') - 0.15, big: 'OPENAI IN 2025', color: w, size: 84, y: 372},
  {from: at('L3'), to: on('L3', 'fifty'), big: '1 · ANSWERING YOU', color: RUN, size: 80},
  {from: on('L3', 'fifty'), to: at('L4') - 0.05, big: '57 CENTS', color: RUN, size: 116},
  {from: at('L4'), to: at('L5') - 0.15, big: '9 IN 10 PAY $0', sub: 'today, per its CFO', size: 96, y: 372},
  {from: at('L5'), to: at('L6') - 0.15, big: 'SO FAR, SO GOOD', color: IN, size: 82, y: 372},
  {from: at('L6'), to: on('L6', 'research'), big: 'THE BIG ONE', color: w, size: 104},
  {from: on('L6', 'research'), to: on('L6', 'dollar', -0.05), big: '2 · RESEARCH', color: RND, size: 100},
  {from: on('L6', 'dollar', -0.05), to: on('L6', 'gone'), big: '$1.47', color: RND, size: 128},
  {from: on('L6', 'gone'), to: at('L7') - 0.15, big: 'THE $1 IS GONE', color: w, size: 92},
  {from: at('L7'), to: at('L8') - 0.05, big: '3 · EVERYTHING ELSE', color: ADM, size: 74, y: 372},
  {from: at('L8'), to: on('L8', 'two', -0.03), big: 'TOTAL: ?', color: w, size: 84, y: 372},
  {from: on('L8', 'for'), to: at('L9') - 0.15, big: 'EARN $1, SPEND $2.60', sub: '2025, leaked accounts', size: 68, y: 342},
  {from: on('L9', '2026'), to: on('L9', '45'), big: '2026?', color: w, size: 116},
  {from: on('L9', '45'), to: on('L9', '123'), big: '$45 BILLION', sub: 'expected burn in 2026 (reported)', size: 108, y: 372},
  {from: on('L9', '123'), to: at('L10') - 0.15, big: '$123 MILLION', sub: 'a day', size: 104, y: 372},
  {from: at('L10'), to: on('L10', 'bet'), big: 'WHY KEEP GOING?', color: w, size: 88},
  {from: on('L10', 'bet'), to: on('L10', 'forecast'), big: "IT'S A BET", color: w, size: 112},
  {from: on('L10', 'tripling'), to: at('L11') - 0.15, big: 'SALES ×3?', sub: 'one forecast (The Information)', size: 108, y: 372},
  {from: at('L11'), to: at('L12') - 0.15, big: 'YOUR BET?', size: 116},
  {from: at('L12') + 0.2, to: 999, big: 'NEXT SHORT', color: w, size: 90},
];
export const Short006S3: React.FC<{guide?: boolean}> = ({guide}) => <ShortEdit tm={timing} shots={shots} figs={figs} hits={[on('L3', 'fifty'), on('L6', 'research'), on('L6', 'gone'), on('L8', 'two'), on('L9', '45'), on('L10', 'tripling', 0.4)]} guide={guide} />;
