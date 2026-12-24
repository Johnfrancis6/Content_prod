// Short 5 of 006-openai: "The two scoreboards". One key object: the scoreboard, and the hands that hold it.
// Figures: Menlo estimate (SF11), Ramp podcast (SF12), Ramp AI Index token spend, week of 18 Dec 2026 (SF16).
import React from 'react';
import {Character} from '../characters/Character';
import {blink, breath, lerp, mixPose, seg} from '../characters/anim';
import {resolvePose} from '../characters/library';
import {anon} from '../characters/plain';
import {INK} from '../characters/style';
import {CX, Co, HOME, Place, frontL, frontR, near, pop, vpush, vshake, withR} from './kit';
import {Bar, Bubble, F, Note, Room, Sign, Window, label, st} from './sets';
import {Fig, Shot, ShortEdit, cues} from './edit';
import {T, byLang} from './lang';
import timingEn from './Short006S5.timing.json';
import timingFr from './Short006S5.fr.timing.json';

const timing = byLang(timingEn, timingFr);
const {at, on, end} = cues(timing);
const OA = '#10a37f', AN = '#d97757', open2 = {L: {a: 70, b: 55, hand: 'open' as const}, R: {a: 70, b: 55, hand: 'open' as const}, lean: 0};
const white = (size: number): React.CSSProperties => ({...label(size), paintOrder: 'stroke', stroke: INK, strokeWidth: size * 0.24, strokeLinejoin: 'round'});
/** Scoreboard with a title and an arrow (up or down) or a question mark. */
const Board: React.FC<{x: number; y: number; w?: number; h?: number; title: string; up?: boolean | null; k?: number}> = ({x, y, w = 340, h = 230, title, up = null, k = 1}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#1f2a3a" {...st} strokeWidth={10} /><T y={-h / 2 + 50} textAnchor="middle" fill="#fff" style={label(36)}>{title}</T>
    {up === null ? <T y={76} textAnchor="middle" fill="#ffd23f" style={label(130)}>?</T> : <g transform={`translate(0 28) scale(${k} ${up ? k : -k})`}><path d="M0 -58 L62 14 H26 V60 H-26 V14 H-62Z" fill={up ? '#7be08a' : '#ff6b6b'} {...st} /></g>}</g>
);
const holder = (c: Place, y: number, dx: number) => ({...resolvePose('idle'), L: frontL(c, c.x - dx, y), R: frontR(c, c.x + dx, y)});

// ---------- A: two boards, two answers (L1, L2) ----------
const SceneA: React.FC<{t: number}> = ({t}) => {
  const a = on('L1', 'beating'), dn = on('L1', 'losing'), b = on('L1', 'another'), q = at('L2'), hd = t > q ? 0 : t > b ? 1 : -1;
  return (
    <Room wall="#4d5f91" floor="#7f8ea3">
      <Board x={236} y={600} title="STUDY 1" up k={pop(t, a)} />
      {t > b - 0.3 && <g transform={`translate(0 ${lerp(-500, 0, seg(t, b - 0.3, b + 0.05))})`}><path d="M700 -400 V480" {...st} strokeWidth={6} /><Board x={700} y={600} title="STUDY 2" up={false} k={pop(t, dn)} /></g>}
      <path d="M236 -400 V480" {...st} strokeWidth={6} />
      <Co id="anthropic" x={CX} y={F} scale={0.84} turn={hd * 0.7} tilt={hd * -5} bodyDy={breath(t)} pose={mixPose(mixPose('idle', 'cheer', seg(t, a, a + 0.25) * (1 - seg(t, dn, dn + 0.3))), open2, seg(t, q, q + 0.35))} fx={[{kind: 'question', t: t - q, until: 9}]} />
      <Co id="openai" x={165} y={F + 40} scale={0.6} turn={0.5} bodyDy={breath(t, 2)} pose={mixPose('idle', 'cheer', seg(t, dn, dn + 0.3) * (1 - seg(t, q, q + 0.3)))} />
    </Room>
  );
};

/** Money that companies pay, dropping in turn to the two AI companies (no amount meant). */
const Pay: React.FC<{t: number; t0: number; t1: number; y0: number; y1: number}> = ({t, t0, t1, y0, y1}) => <>{Array.from({length: Math.max(0, Math.floor((t1 - t0) / 0.32))}, (_, i) => { const u = (t - t0 - i * 0.32) / 0.8, x = i % 2 ? 650 : 286; return u > 0 && u < 1 ? <Note key={i} x={lerp(CX, x, Math.min(1, u * 1.3))} y={lerp(y0, y1, u * u)} r={i * 50 + 220 * u} s={1.1} /> : null; })}</>;

// ---------- B: Menlo's board (L3), then who holds it (L4) ----------
const PX = 5.8;
const SceneB: React.FC<{t: number}> = ({t}) => {
  const a = on('L3', '55'), b = on('L3', '31'), ml = on('L3', 'menlo'), bub = on('L3', 'when'), hA = 55 * PX * seg(t, a, a + 0.55), hO = 31 * PX * seg(t, b, b + 0.45), hope = seg(t, bub + 0.6, bub + 1) * (1 - seg(t, a, a + 0.2));
  return (
    <Room wall="#2f4a5f" floor="#7f8ea3">
      {t > ml && <g transform={`translate(${CX} 488) scale(${pop(t, ml)})`}><Sign x={0} y={0} w={560} text="MENLO VENTURES" size={50} /></g>}
      <Bar x={650} h={hA} color={AN} text="55%" /><Bar x={286} h={hO} color={OA} text="31%" />
      <Co id="anthropic" x={650} y={F - hA} scale={0.44} pose={mixPose(mixPose('idle', open2, hope), 'cheer', seg(t, a + 0.4, a + 0.7))} bodyDy={breath(t)} /><Co id="openai" x={286} y={F - hO} scale={0.44} bodyDy={breath(t, 2)} turn={0.5} pose={mixPose('idle', open2, hope)} />
      <Pay t={t} t0={bub + 0.6} t1={a - 0.7} y0={730} y1={F - 190} />
      {t > bub && t < a && <g opacity={1 - seg(t, a - 0.25, a)} transform={`translate(${CX} 690) scale(${pop(t, bub)})`}><Bubble x={0} y={0} w={560} h={150} fill="#fff8e6" text={['what US companies pay', 'to build with AI models']} size={42} /></g>}
    </Room>
  );
};
const SceneC: React.FC<{t: number}> = ({t}) => {
  const p = on('L4', 'investor'), c: Place = {x: CX, y: F + 40, s: 1.02}, k = pop(t, p), by = 960;
  return (
    <Room wall="#2f4a5f" floor="#7f8ea3">
      <Character def={anon(410, {hair: 'none', glasses: 'round', outfit: {kind: 'suit', color: '#2b2b2e', tie: '#8a8b8f'}})} x={c.x} y={c.y} scale={c.s} expr={t > p ? 'smug' : 'neutral'} look={t > p ? 0.8 : 0} blink={blink(t, 3)} bodyDy={0} pose={holder(c, by, 226)} />
      <g transform={`translate(${CX} ${by})`}><rect x={-214} y={-104} width={428} height={208} rx={16} fill="#1f2a3a" {...st} strokeWidth={10} /><rect x={30} y={-82} width={96} height={164} fill={AN} {...st} strokeWidth={5} /><rect x={-126} y={-10} width={96} height={92} fill={OA} {...st} strokeWidth={5} /><T x={78} y={14} textAnchor="middle" fill="#fff" style={white(40)}>55</T><T x={-78} y={54} textAnchor="middle" fill="#fff" style={white(40)}>31</T></g>
      {k > 0 && <g transform={`translate(752 640) rotate(8) scale(${k})`}><path d="M-120 -84 H120 V84 H-120Z" fill="#ffb59b" {...st} /><T y={-22} textAnchor="middle" fill={INK} style={label(38)}>OWNS A</T><T y={20} textAnchor="middle" fill={INK} style={label(38)}>PIECE OF</T><T y={62} textAnchor="middle" fill={INK} style={label(33)}>ANTHROPIC</T></g>}
    </Room>
  );
};

// ---------- D: Ramp's board (L5) ----------
const SceneD: React.FC<{t: number}> = ({t}) => {
  const d = on('L5', 'nine'), o = on('L5', 'mostly'), s = on('L5', 'still'), fall = seg(t, d, d + 0.6), show = seg(t, s - 0.1, s + 0.4), sad = seg(t, d, d + 0.4) * (1 - show);
  const hA = 340 - 56 * fall, hO = 190 + 45 * seg(t, o, o + 0.5); // before the last cue the bars carry no figure: only the direction is known (nine points lost)
  const fA = lerp(hA, 56.5 * 5.4, show), fO = lerp(hO, 38.8 * 5.4, show);
  return (
    <Room wall="#4f5b3f" floor="#8a8a6a">
      {t > on('L5', 'ramp') && <g transform={`translate(${CX} 488) scale(${pop(t, on('L5', 'ramp'))})`}><Sign x={0} y={0} w={300} text="RAMP" size={66} fill="#e9f26b" /></g>}
      <Bar x={650} h={fA} color={AN} text={show > 0.9 ? '56.5%' : undefined} /><Bar x={286} h={fO} color={OA} text={show > 0.9 ? '38.8%' : undefined} />
      <Co id="anthropic" x={650} y={F - fA} scale={0.46} tilt={9 * sad} bodyDy={breath(t)} pose={mixPose(mixPose('idle', open2, sad), 'cheer', show * 0.9)} fx={[{kind: 'sweat', t: t - d, until: 2.2}]} />
      <Co id="openai" x={286} y={F - fO} scale={0.46} turn={0.5} bodyDy={breath(t, 2)} pose={mixPose('idle', 'cheer', seg(t, o, o + 0.3) * (1 - show))} />
      <Pay t={t} t0={on('L5', 'which')} t1={d - 0.7} y0={560} y1={F - 330} />
      {Array.from({length: 8}, (_, i) => { const u = (t - o - i * 0.16) / 0.7; return u > 0 && u < 1 ? <Note key={i} x={lerp(600, 320, u)} y={lerp(F - fA, F - fO, u) - 420 * u * (1 - u)} r={i * 50 - 200 * u} s={1.1} /> : null; })}
      {t > d && t < o && <g transform={`translate(${CX} 690) scale(${pop(t, d)})`}><path d="M0 92 L58 26 H24 V-60 H-24 V26 H-58Z" fill="#ff6b6b" {...st} /></g>}
    </Room>
  );
};

// ---------- E: two instruments, who holds them (L6) ----------
const SceneE: React.FC<{t: number}> = ({t}) => {
  const a = on('L6', 'measure'), w = on('L6', 'holding'), k = seg(t, w, w + 0.4);
  const cs: Place[] = [{x: 226, y: F + 20, s: 0.94}, {x: 706, y: F + 20, s: 0.94}];
  return (
    <Room wall="#5a4a78" floor="#8a6a4e">
      {cs.map((c, i) => <g key={i}><Character def={anon(430 + i * 7, {hair: i ? 'bob' : 'none', glasses: undefined})} x={c.x} y={c.y} scale={c.s} expr={k > 0.5 ? 'suspicious' : 'happy'} look={k > 0.5 ? (i ? -1 : 1) : 0} turn={k * (i ? -0.4 : 0.4)} blink={blink(t, i)} pose={holder(c, 950, 176)} />
        <g transform={`translate(${c.x} 950)`}><rect x={-166} y={-86} width={332} height={172} rx={16} fill="#1f2a3a" {...st} strokeWidth={10} />
          {i === 0 ? <g transform={`scale(${pop(t, a)})`}><rect x={-130} y={-34} width={260} height={62} fill="#ffd23f" {...st} strokeWidth={6} />{[0, 1, 2, 3, 4, 5, 6].map((q) => <path key={q} d={`M${-108 + q * 36} -34 v${q % 2 ? 20 : 32}`} {...st} strokeWidth={5} />)}</g>
            : <g transform={`scale(${pop(t, a + 0.25)})`}><path d="M-64 52 H64 L46 -8 H-46Z" fill="#9ad1ff" {...st} strokeWidth={6} /><path d="M-84 -22 H84 M0 -22 V-8" {...st} strokeWidth={9} /><circle cy={22} r={19} fill="#fff" {...st} strokeWidth={5} /><path d="M0 22 L10 12" {...st} strokeWidth={5} /></g>}</g></g>)}
      {k > 0 && <g opacity={k}>{cs.map((c, i) => [-176, 176].map((d) => <circle key={`${i}${d}`} cx={c.x + d} cy={950} r={46 + 5 * Math.sin(t * 8)} fill="none" stroke="#ffd23f" strokeWidth={11} />))}</g>}
    </Room>
  );
};

// ---------- F: at work (L7) ----------
const SceneF: React.FC<{t: number}> = ({t}) => {
  const a = at('L7') + 0.35;
  return (
    <Room wall="#8c5b7f" floor="#c79a63">
      <Window x={-150} y={470} sky="#f7d9a8" />
      <Character def={anon(451, {hair: 'short', glasses: undefined})} x={CX} y={F + 10} scale={1} expr={Math.sin(t * 2.2) > 0 ? 'neutral' : 'skeptic'} look={Math.sin(t * 2.2)} turn={0.4 * Math.sin(t * 2.2)} blink={blink(t, 2)} bodyDy={breath(t)} pose="type" />
      <path d={`M60 ${F - 150} H876 V${F - 104} H60Z M110 ${F - 104} V${F + 10} M826 ${F - 104} V${F + 10}`} fill="#7b4b2a" {...st} />
      <g transform={`translate(${CX} ${F - 150})`} {...st}><path d="M-128 0 L-112 -150 H112 L128 0Z" fill="#c9d1d9" /><circle cy={-76} r={15} fill="#fff" /></g>
      {([['ChatGPT', 200, OA], ['Claude', 736, AN]] as const).map(([s, x, c], i) => { const k = pop(t, a + i * 0.25); return k > 0 && <g key={s} transform={`translate(${x} ${640 + 10 * Math.sin(t * 3 + i * 3)}) scale(${k})`}><Sign x={0} y={0} w={290} text={s} fill={c} ink="#fff" size={56} r={i ? 3 : -3} /></g>; })}
    </Room>
  );
};

// ---------- G: next Short (L8): the donation box ----------
const SceneG: React.FC<{t: number}> = ({t}) => {
  const c: Place = {x: 215, y: F, s: 0.92}, u = ((t - at('L8')) * 0.9) % 1, drop = seg(u, 0.1, 0.6);
  return (
    <Room wall="#9cc7b5" floor="#c79a63">
      <g transform={`translate(630 ${F})`}><path d="M-170 0 V-300 H170 V0Z" fill="#fff8e6" {...st} strokeWidth={10} /><path d="M-190 -300 H190 V-344 H-190Z" fill="#d9c9a3" {...st} /><path d="M-70 -322 H70" stroke={INK} strokeWidth={18} strokeLinecap="round" /><T y={-128} textAnchor="middle" fill={INK} style={label(46)}>DONATIONS</T><path d="M0 -40 C-60 -84 -34 -118 0 -92 C34 -118 60 -84 0 -40Z" fill="#e63946" {...st} strokeWidth={6} /></g>
      <Co id="openai" x={c.x} y={F} scale={c.s} turn={0.6} bodyDy={breath(t)} pose={mixPose('idle', {...resolvePose('idle'), R: frontR(c, 445, 830, 'open')}, seg(t, at('L8'), at('L8') + 0.4))} />
      <circle cx={630} cy={lerp(560, 780, drop * drop)} r={34} fill="#d5dbe1" {...st} opacity={u < 0.6 ? 1 : 0} />
    </Room>
  );
};

const shots: Shot[] = [
  {from: 0, C: SceneA, cam: (t) => vshake(vpush(HOME, t, 0, at('L3'), 0.04), t, on('L1', 'another') + 0.05, 9)},
  {from: at('L3') - 0.15, C: SceneB, whip: true},
  {from: at('L4') - 0.1, C: SceneC, cam: (t) => vpush(HOME, t, at('L4'), end('L4'), 0.06)},
  {from: at('L5') - 0.15, C: SceneD, cam: (t) => vshake(HOME, t, on('L5', 'nine') + 0.5, 11), whip: true},
  {from: at('L6') - 0.15, C: SceneE, cam: (t) => vpush(HOME, t, on('L6', 'holding'), end('L6'), 0.06), whip: true},
  {from: at('L7') - 0.15, C: SceneF, whip: true}, {from: at('L8') - 0.15, C: SceneG},
];
const figs: Fig[] = [
  {from: -0.3, to: on('L1', 'another'), big: 'WINNING?', color: '#7be08a', size: 124},
  {from: on('L1', 'another'), to: at('L2') - 0.05, big: 'OR LOSING?', color: '#ff6b6b', size: 116},
  {from: at('L2'), to: at('L3') - 0.15, big: "WHO'S RIGHT?", color: '#fff', size: 108},
  {from: at('L3'), to: at('L4') - 0.1, big: 'SCOREBOARD 1', sub: 'estimate, Nov 2026', color: '#fff', size: 84, y: 338},
  {from: on('L4', 'investor'), to: at('L5') - 0.15, big: 'AN INVESTOR', size: 108},
  {from: at('L5'), to: on('L5', 'nine'), big: 'SCOREBOARD 2', sub: 'what its customers pay', color: '#fff', size: 84, y: 338},
  {from: on('L5', 'nine'), to: on('L5', 'still'), big: '−9 POINTS', sub: 'in 6 months (Ramp, Dec 2026)', color: '#ff6b6b', size: 92, y: 338},
  {from: on('L5', 'still'), to: at('L6') - 0.15, big: 'STILL AHEAD', sub: 'token spend, week of 18 Dec 2026', color: '#7be08a', size: 92, y: 338},
  {from: on('L6', 'measure'), to: on('L6', 'winner'), big: 'NOT THE SAME TEST', color: '#fff', size: 78},
  {from: on('L6', 'winner'), to: on('L6', 'holding'), big: 'A WINNER?', color: '#ffd23f', size: 108},
  {from: on('L6', 'holding'), to: at('L7') - 0.15, big: 'WHO HOLDS IT?', size: 100},
  {from: at('L7'), to: at('L8') - 0.15, big: 'AT WORK: ?', sub: 'tell me in the comments', size: 112},
  {from: at('L8') + 0.2, to: 999, big: 'NEXT SHORT', color: '#fff', size: 90},
];
export const Short006S5: React.FC<{guide?: boolean}> = ({guide}) => <ShortEdit tm={timing} shots={shots} figs={figs} hits={[on('L1', 'losing'), on('L3', '55'), on('L4', 'investor'), on('L5', 'nine'), on('L5', 'still')]} guide={guide} />;
