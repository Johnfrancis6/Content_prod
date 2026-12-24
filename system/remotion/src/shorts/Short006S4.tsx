// Short 4 of 006-openai: "The ad war". One key object: the ad strip that lands in the free chatbot's phone.
// Both sides: Altman's exact words with date, OpenAI's own rules, and the online/TV difference of Anthropic's line (SF08-SF10, SF14, SF15).
import React from 'react';
import {Character} from '../characters/Character';
import {blink, breath, clamp, lerp, mixPose, seg, talk} from '../characters/anim';
import {jump} from '../characters/actions';
import {badgeCam} from '../characters/badge';
import {byId} from '../characters/cast';
import {resolvePose} from '../characters/library';
import {anon} from '../characters/plain';
import {INK} from '../characters/style';
import {CX, Co, HOME, Place, VCam, VW, frontR, near, pop, vpush, vshake, withR} from './kit';
import {Bar, BigPhone, Bubble, Burst, F, Room, Sign, TV, label, st} from './sets';
import {Fig, Shot, ShortEdit, cues} from './edit';
import {T, byLang} from './lang';
import timingEn from './Short006S4.timing.json';
import timingFr from './Short006S4.fr.timing.json';

const timing = byLang(timingEn, timingFr);
const {at, on, end} = cues(timing);
const ALT = byId('sam-altman'), open2 = {L: {a: 70, b: 55, hand: 'open' as const}, R: {a: 70, b: 55, hand: 'open' as const}, lean: 0};
/** A neutral chatbot, no brand: a small screen with two eyes. */
const Bot: React.FC<{x: number; y: number; s?: number; t: number; sell?: boolean}> = ({x, y, s = 1, t, sell}) => (
  <g transform={`translate(${x} ${y + 5 * Math.sin(t * 4)}) scale(${s})`} {...st}><path d="M0 -92 V-126" /><circle cy={-134} r={12} fill={sell ? '#ff6b6b' : '#9ad1ff'} /><rect x={-92} y={-92} width={184} height={138} rx={36} fill="#dfe6ee" /><rect x={-70} y={-70} width={140} height={92} rx={24} fill="#1f1f22" />{[-28, 28].map((q) => sell ? <T key={q} x={q} y={-8} textAnchor="middle" fill="#ffd23f" stroke="none" style={label(52)}>$</T> : <circle key={q} cx={q} cy={-26} r={11} fill="#9ad1ff" stroke="none" />)}<path d="M-46 46 H46 L62 110 H-62Z" fill="#c9d1d9" /></g>
);
const AdPlay: React.FC<{t: number; say: number; sell: number}> = ({t, say, sell}) => <>
  <rect x={-310} y={110} width={620} height={100} fill="#c79a63" /><Bot x={-150} y={70} t={t} sell={t > sell} s={1.05} />
  {t <= sell ? <g transform={`translate(125 -60) scale(${pop(t, say)})`}><Bubble x={0} y={0} w={300} h={130} strokes={3} /></g> : <g transform={`translate(125 -50) scale(${1 + 0.2 * Math.exp(-(t - sell) * 6) * Math.cos((t - sell) * 20)}) rotate(-4)`}><rect x={-150} y={-76} width={300} height={152} rx={16} fill="#ff6b6b" {...st} /><T y={26} textAnchor="middle" fill="#fff" style={label(56)}>BUY NOW!</T></g>}
</>;

// ---------- A: the ad and the answer (L1) ----------
const SceneA: React.FC<{t: number}> = ({t}) => {
  const a = on('L1', 'sam'), k = seg(t, a - 0.1, a + 0.3), d = on('L1', 'clearly');
  return (
    <Room wall="#5a4a78" floor="#8a6a4e">
      <TV x={lerp(CX, 285, k)} y={lerp(765, 690, k)} s={lerp(1.08, 0.66, k)}><AdPlay t={t} say={on('L1', 'made')} sell={on('L1', 'mocking')} /></TV>
      <Co id="anthropic" x={lerp(CX - 250, 190, k)} y={F + 40} scale={0.62} pose={mixPose('idle', open2, 0.6)} bodyDy={breath(t, 2)} />
      {t > a - 0.1 && <Character def={ALT} x={lerp(1300, 720, k)} y={F + 40} scale={1} turn={-0.45} look={-1} expr={t > d ? 'angry' : 'skeptic'} blink={blink(t, 4)} bodyDy={breath(t)} pose={mixPose('idle', 'hips', seg(t, d - 0.2, d + 0.1))} fx={[{kind: 'anger', t: t - d, until: 9}]} />}
    </Room>
  );
};

// ---------- B: they pull the same phone (L2) ----------
const SceneB: React.FC<{t: number}> = ({t}) => {
  const p = on('L2', 'free'), sh = 34 * Math.sin((t - at('L2')) * 5) * (1 - 0.6 * seg(t, p, p + 0.4)), x = CX + sh, o: Place = {x: 175 + sh, y: F, s: 0.9}, n: Place = {x: 761 + sh, y: F, s: 0.9, flip: true};
  return (
    <Room wall="#8c5b7f" floor="#c79a63">
      <BigPhone x={x} y={830} s={0.72} r={sh * 0.12}><Bubble x={-20} y={-160} w={210} h={90} strokes={2} /><Bubble x={24} y={-40} w={210} h={90} strokes={2} fill="#cdeee0" /><g transform={`translate(0 120) scale(${pop(t, p)})`}><rect x={-130} y={-62} width={260} height={124} rx={18} fill="#ffd23f" {...st} /><T y={28} textAnchor="middle" fill={INK} style={label(80)}>FREE</T></g></BigPhone>
      <Co id="openai" view="profile" x={o.x} y={F} scale={o.s} pose={withR(near(o, x - 120, 850), -9)} />
      <Co id="anthropic" view="profile" flip x={n.x} y={F} scale={n.s} pose={withR(near(n, x + 120, 850), -9)} />
    </Room>
  );
};

// ---------- C: January, the ad strip lands (L3) ----------
const SceneC: React.FC<{t: number}> = ({t}) => {
  const p = on('L3', 'ads', -0.33), d = clamp((t - p) / 0.35), c: Place = {x: 210, y: F, s: 0.95}, tag = [on('L3', 'free'), on('L3', 'eight')];
  return (
    <Room wall="#4f8a7c" floor="#c79a63">
      <BigPhone x={640} y={810} s={1} r={t > p + 0.33 ? 4 * Math.exp(-(t - p - 0.33) * 5) * Math.sin((t - p) * 26) : 0}><g transform={`translate(40 -190) scale(${pop(t, at('L3') + 0.35)})`}><Bubble x={0} y={0} w={200} h={80} strokes={1} fill="#cdeee0" /></g><g transform={`translate(-22 -60) scale(${pop(t, on('L3', '2026', 0.3))})`}><Bubble x={0} y={0} w={236} h={140} strokes={3} /></g>
        <g transform={`translate(0 ${lerp(-900, 150, d * d)}) rotate(${4 * Math.exp(-Math.max(0, t - p - 0.35) * 5) * Math.sin(t * 22)})`}><rect x={-142} y={-72} width={284} height={144} rx={14} fill="#ffd23f" {...st} /><T y={-24} textAnchor="middle" fill={INK} style={label(28)}>SPONSORED</T><T y={44} textAnchor="middle" fill={INK} style={label(70)}>AD</T></g></BigPhone>
      <Co id="openai" x={c.x} y={F} scale={c.s} turn={0.6} bodyDy={breath(t)} pose={mixPose('idle', {...resolvePose('idle'), R: frontR(c, 455, 900, 'point')}, seg(t, p - 0.4, p))} />
      {t > on('L3', 'says') && t < tag[0] && <g transform={`translate(235 560) scale(${pop(t, on('L3', 'says'))})`}><path d="M-30 40 L-10 84 L24 40Z" fill="#fff" {...st} /><Bubble x={0} y={0} w={240} h={110} fill="#fff" text={['ADS?']} size={64} /></g>}
      {[['FREE', 495], ['$8 PLAN', 592]].map(([s, y], i) => <g key={s} transform={`translate(215 ${y}) scale(${0.86 * pop(t, tag[i])})`}><rect x={-140} y={-44} width={280} height={86} rx={43} fill="#fff" {...st} /><T y={18} textAnchor="middle" fill={INK} style={label(50)}>{s}</T></g>)}
    </Room>
  );
};

// ---------- D: February, the ad on TV (L4) ----------
const SceneD: React.FC<{t: number}> = ({t}) => {
  const sell = on('L4', 'selling'), line = on('L4', 'ads', -0.2), k = seg(t, line, line + 0.3);
  return (
    <Room wall="#5a4a78" floor="#8a6a4e">
      <TV x={CX} y={775} s={1.12}>
        {k < 1 && <AdPlay t={t} say={on('L4', 'gives')} sell={sell} />}
        {k > 0 && <g transform={`translate(0 ${lerp(420, 0, k)})`}><rect x={-310} y={-200} width={620} height={400} fill="#d97757" />{['ADS ARE COMING', 'TO AI. BUT NOT', 'TO CLAUDE.'].map((s, i) => <T key={s} y={-62 + i * 84} textAnchor="middle" fill="#fff" style={{...label(56), paintOrder: 'stroke', stroke: INK, strokeWidth: 11, strokeLinejoin: 'round'}}>{s}</T>)}</g>}
      </TV>
      {[110, 830].map((x, i) => <Character key={x} def={anon(310 + i * 5, {glasses: undefined})} view="back" x={x} y={F + 80} scale={0.7} bodyDy={t > sell ? -8 * Math.abs(Math.sin(t * 9 + i)) : 0} tilt={3 * Math.sin(t * 2 + i)} shadow={false} />)}
    </Room>
  );
};

// ---------- E: Altman's words, badge first (L5, L6) ----------
const AP: Place = {x: 640, y: F + 30, s: 1.08};
const SceneE: React.FC<{t: number}> = ({t}) => {
  const q = at('L6'), speak = t > q && t < end('L6');
  return (
    <Room wall="#3f5f80" floor="#7f8ea3">
      <Character def={ALT} x={AP.x} y={AP.y} scale={AP.s} turn={-0.3} expr={speak ? 'skeptic' : 'neutral'} blink={blink(t, 6)} talk={speak ? talk(t, [[q, end('L6')]]) : 0} bodyDy={breath(t)} tilt={speak ? 2 * Math.sin(t * 3.1) : 0} badge badgeGleam={(t - at('L5') + 0.05) / 0.5} pose={mixPose('idle', 'explain', seg(t, q + 0.2, q + 0.6) * (0.85 + 0.15 * Math.sin(t * 4)))} />
      {t > q && <g transform={`translate(262 690) scale(${pop(t, q)})`}><path d="M130 60 L262 40 L150 120Z" fill="#fff" {...st} /><rect x={-206} y={-190} width={400} height={380} rx={34} fill="#fff" {...st} /><path d="M150 70 L176 62 L160 108Z" fill="#fff" />{['“We would', 'obviously', 'never run ads', 'in the way', 'Anthropic', 'depicts them”'].map((s, i) => <T key={s} x={-6} y={-122 + i * 56} textAnchor="middle" fill={INK} style={label(46)}>{s}</T>)}</g>}
    </Room>
  );
};
const badgeShot = (t: number): VCam => { const b = badgeCam(ALT, AP.x, AP.y, AP.s, false, 0.5), z = {...b, zoom: (b.zoom * VW) / 1920}, k = seg(t, at('L6') - 0.35, at('L6') + 0.1); return {x: lerp(z.x, HOME.x, k), y: lerp(z.y, HOME.y, k), zoom: Math.exp(lerp(Math.log(z.zoom), 0, k))}; };

// ---------- F: OpenAI's rules, then the jab (L7) ----------
const SceneF: React.FC<{t: number}> = ({t}) => {
  const lab = on('L7', 'labeled'), wall = on('L7', 'change');
  return (
    <Room wall="#4f8a7c" floor="#c79a63">
      <BigPhone x={625} y={810} s={1.04}><T x={-128} y={-206} fill="#55565b" style={label(30)}>ANSWER</T><Bubble x={0} y={-108} w={262} h={160} strokes={4} fill="#cdeee0" />
        {t > wall && <path d={`M-150 8 H${lerp(-150, 150, seg(t, wall, wall + 0.35))}`} stroke="#e63946" strokeWidth={12} strokeDasharray="24 12" />}
        <rect x={-131} y={58} width={262} height={150} rx={14} fill="#ffd23f" {...st} strokeWidth={6} /><T y={158} textAnchor="middle" fill={INK} style={label(76)}>AD</T>
        {t > lab && <g transform={`translate(0 62) scale(${pop(t, lab)})`}><rect x={-104} y={-26} width={208} height={48} rx={24} fill="#1f1f22" /><T y={10} textAnchor="middle" fill="#fff" style={label(31)}>SPONSORED</T></g>}</BigPhone>
      <Co id="openai" x={205} y={F} scale={0.95} turn={0.6} bodyDy={breath(t)} pose={mixPose('idle', 'present', seg(t, lab - 0.3, lab))} />
    </Room>
  );
};
const SceneF2: React.FC<{t: number}> = ({t}) => {
  const b = on('L7', 'and#2', -0.05), ex = on('L7', 'expensive'), rich = on('L7', 'rich'), rx = lerp(1300, 640, seg(t, rich - 0.45, rich));
  return (
    <Room wall="#6b3f4f" floor="#8a6a4e">
      {t > ex && <g transform={`translate(300 560) scale(${pop(t, ex)})`}><Sign x={0} y={0} w={400} text="CLAUDE: $$$" size={56} fill="#d97757" ink="#fff" /></g>}
      <Co id="anthropic" x={300} y={F - 30} scale={0.88} bodyDy={breath(t, 1)} turn={0.4} tilt={-5 * seg(t, b + 0.3, b + 0.7)} pose={mixPose('idle', open2, seg(t, b + 0.4, b + 0.8))} />
      <Character def={anon(331, {hair: 'none', glasses: undefined, outfit: {kind: 'suit', color: '#2b2b2e', tie: '#8a8b8f'}})} x={rx} y={F + 20} scale={0.88} expr="smug" blink={blink(t, 2)} bodyDy={breath(t)} prop="banknotes" pose="hold" />
      <g transform={`translate(${rx} ${F + 20 - 520 * 0.88 + breath(t)})`} {...st}><rect x={-62} y={-104} width={124} height={96} fill="#1f1f22" /><rect x={-62} y={-34} width={124} height={22} fill="#d5dbe1" strokeWidth={4} /><path d="M-104 -6 H104" strokeWidth={22} /></g>
      <path d={`M80 ${F - 120} V${F + 30} M470 ${F - 120} V${F + 30}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M80 ${F - 120} V${F + 30} M470 ${F - 120} V${F + 30}`} stroke="#ffd23f" strokeWidth={13} strokeLinecap="round" /><path d={`M80 ${F - 110} Q275 ${F + 20} 470 ${F - 110}`} fill="none" stroke={INK} strokeWidth={30} /><path d={`M80 ${F - 110} Q275 ${F + 20} 470 ${F - 110}`} fill="none" stroke="#c1121f" strokeWidth={17} />
    </Room>
  );
};

// ---------- G: one billion, then three for a day (L8) ----------
const SceneG: React.FC<{t: number}> = ({t}) => {
  const a = on('L8', 'one'), b = on('L8', 'three', -0.15), PX = 108, h1 = PX * seg(t, on('L8', 'chatgpt'), a + 0.35), h3 = 3 * PX * seg(t, b, b + 0.45), j = jump(t, b + 0.5, 60), hop = t > b + 0.5 && t < b + 1.9, move = seg(t, b - 0.45, b - 0.05), x = lerp(250, 660, move);
  return (
    <Room wall="#34436b" floor="#59698c">
      <Bar x={250} h={h1} color="#10a37f" text="$1B" /><Bar x={660} h={h3} color="#ffd23f" text="$3B" />
      {[['August', 250, at('L8')], ['Cyber Monday', 660, b]].map(([s, q, w]) => t > (w as number) && <T key={s} x={q as number} y={F + 42} textAnchor="middle" fill="#fff" style={{...label(38), paintOrder: 'stroke', stroke: INK, strokeWidth: 10, strokeLinejoin: 'round'}}>{s}</T>)}
      <Co id="openai" x={x} y={F - lerp(h1, h3, move) - 160 * 4 * move * (1 - move) + (hop ? j.dy * 0.62 : 0)} scale={0.62} pose={hop ? j.pose : move > 0 && move < 1 ? 'cheer' : 'idle'} feet={hop ? j.feet : undefined} bodyDy={hop ? j.bodyDy : breath(t)} />
      <Burst t={t} t0={a + 0.35} x={250} y={F - PX} /><Burst t={t} t0={b + 0.5} x={660} y={F - 3 * PX} />
    </Room>
  );
};

// ---------- H: share (L9) ----------
const SceneH: React.FC<{t: number}> = ({t}) => {
  const p = on('L9', 'this'), u = clamp((t - p) / 0.8), a: Place = {x: 170, y: F, s: 0.96}, b: Place = {x: 766, y: F, s: 0.96, flip: true}, got = u >= 1, px = lerp(330, 610, u), py = 870 - 190 * 4 * u * (1 - u);
  return (
    <Room wall="#3f6f9a" floor="#c79a63">
      <Character def={anon(341, {hair: 'bob', glasses: undefined})} view="profile" x={a.x} y={F} scale={a.s} expr="laugh" blink={blink(t, 1)} bodyDy={breath(t)} pose={withR(near(a, 325, 880, 'open'), 3)} />
      <Character def={anon(346, {hair: 'none', glasses: undefined})} view="profile" flip x={b.x} y={F} scale={b.s} expr={got ? 'surprised' : 'neutral'} blink={blink(t, 6)} bodyDy={breath(t, 1)} pose={mixPose('idle', withR(near(b, 611, 880, 'open'), 3), seg(t, p, p + 0.4))} />
      {t > on('L9', 'free') && <g transform={`translate(700 560) scale(${pop(t, on('L9', 'free'))})`}><Sign x={0} y={0} w={220} text="FREE" fill="#ffd23f" size={60} r={3} /></g>}
      <g transform={`translate(${px} ${py}) rotate(${-14 + 28 * u})`} {...st}><path d="M-78 -8 L84 -62 L30 62 L0 18Z" fill="#fff" /><path d="M84 -62 L0 18 L-8 56 L18 34" fill="#d5dbe1" /></g>
    </Room>
  );
};

// ---------- I: next Short (L10) ----------
const SceneI: React.FC<{t: number}> = ({t}) => (
  <Room wall="#2f3e63" floor="#59698c">
    {([['openai', 245, 0.4], ['anthropic', 691, -0.4]] as const).map(([id, x, tu], i) => <g key={id}><Sign x={x} y={590} w={330} text={['WINNER?', 'WINNER?'][i]} fill="#ffd23f" size={60} r={i ? 2 : -2} /><Co id={id} x={x} y={F} scale={0.9} turn={tu} bodyDy={breath(t, i)} tilt={4 * Math.sin(t * 3 + i * 3)} pose="cheer" /></g>)}
  </Room>
);

const shots: Shot[] = [
  {from: 0, C: SceneA, cam: (t) => vshake(HOME, t, on('L1', 'clearly'), 9)},
  {from: at('L2') - 0.15, C: SceneB, cam: (t) => vpush(HOME, t, at('L2'), at('L3'), 0.05), whip: true},
  {from: at('L3') - 0.15, C: SceneC, cam: (t) => vshake(HOME, t, on('L3', 'ads', -0.33) + 0.35, 11), whip: true},
  {from: at('L4') - 0.15, C: SceneD, cam: (t) => vpush(HOME, t, at('L4'), end('L4'), 0.05), whip: true},
  {from: at('L5') - 0.15, C: SceneE, cam: badgeShot},
  {from: at('L7') - 0.15, C: SceneF, whip: true}, {from: on('L7', 'and#2', -0.05) - 0.15, C: SceneF2, whip: true},
  {from: at('L8') - 0.15, C: SceneG, cam: (t) => vshake(HOME, t, on('L8', 'three', -0.15) + 0.5, 11), whip: true},
  {from: at('L9') - 0.15, C: SceneH, whip: true}, {from: at('L10') - 0.15, C: SceneI},
];
const figs: Fig[] = [
  {from: -0.3, to: on('L1', 'sam'), big: 'SUPER BOWL AD', size: 100},
  {from: on('L1', 'clearly'), to: at('L2') - 0.15, big: '“CLEARLY DISHONEST”', sub: 'Sam Altman, 4 Feb 2026', color: '#ff6b6b', size: 72, y: 380},
  {from: at('L2'), to: at('L3') - 0.15, big: 'FREE = ADS?', color: '#fff', size: 116},
  {from: at('L3'), to: at('L4') - 0.15, big: 'JANUARY 2026', color: '#fff', size: 100},
  {from: at('L4'), to: on('L4', 'ads', -0.2), big: 'FEBRUARY 2026', color: '#fff', size: 96},
  {from: on('L4', 'ads', -0.2), to: at('L5') - 0.15, big: 'ONLINE VERSION', sub: 'softened for the TV broadcast', color: '#fff', size: 84, y: 360},
  {from: at('L6') + 0.1, to: at('L7') - 0.15, big: 'SAM ALTMAN', sub: '4 February 2026, on X', size: 100, y: 372},
  {from: at('L7'), to: on('L7', 'and#2', -0.05) - 0.15, big: "OPENAI'S RULES", color: '#fff', size: 92},
  {from: on('L7', 'and#2', -0.05), to: at('L8') - 0.15, big: '“RICH PEOPLE”', sub: "Altman's words", color: '#fff', size: 100, y: 370},
  {from: at('L8'), to: at('L9') - 0.15, big: 'CHATGPT ADS', sub: 'pace per year; $3B = one day', size: 98, y: 368},
  {from: at('L9'), to: at('L10') - 0.15, big: 'SEND THIS', sub: 'to a free ChatGPT user', size: 112},
  {from: at('L10') + 0.2, to: 999, big: 'NEXT SHORT', color: '#fff', size: 90},
];
export const Short006S4: React.FC<{guide?: boolean}> = ({guide}) => <ShortEdit tm={timing} shots={shots} figs={figs} hits={[on('L1', 'mocking'), on('L1', 'clearly'), on('L3', 'ads'), on('L4', 'selling'), on('L7', 'rich'), on('L8', 'three', 0.35)]} guide={guide} />;
