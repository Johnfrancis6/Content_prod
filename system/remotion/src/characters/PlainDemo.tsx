import '../fonts';
// D-117 demo (for 006): anonymous people in black and white around a coloured character, with real contact between
// hands and objects, object physics and chained reactions. The set is a simple stand-in, not the final set.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, Cam, Layer, Shot, edit, move, push, shake} from '../camera/camera';
import {Character} from './Character';
import {byId} from './cast';
import {blink, breath, clamp, lerp, mixPose, perform, seg, walkPath} from './anim';
import {CharacterLook} from './look';
import {anon, reachTo, toLocal} from './plain';
import {resolvePose} from './library';
import {PROPS} from './parts';
import {badgeCam} from './badge';
import {BRANDS, BrandId, company} from './company';
import {INK} from './style';
import {ExprName, Pose} from './types';

export const PlainSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#8b8566'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <CharacterLook.Provider value="sticker3">
        <rect x={0} y={0} width={1920} height={540} fill="#8b8566" /><rect x={0} y={540} width={1920} height={540} fill="#3b4246" />
        {[anon(1, {hair: 'none', outfit: {kind: 'suit', color: '#2b2b2e', tie: '#8a8b8f'}, glasses: undefined}), anon(2, {hair: 'bob'}), anon(3, {hair: 'none', glasses: undefined, outfit: {kind: 'tee', color: '#ffffff'}}), anon(4, {hair: 'short', beard: 'moustache'}), anon(5, {hair: 'bun', outfit: {kind: 'hoodie', color: '#b9babd'}}), anon(6, {hair: 'none', glasses: 'round'})].map((d, i) => (
          <Character key={i} def={d} x={140 + i * 235} y={505} scale={0.8} expr={(['neutral', 'happy', 'surprised', 'suspicious', 'laugh', 'skeptic'] as ExprName[])[i]} pose={(['idle', 'wave', 'shrug', 'crossed', 'cheer', 'think'] as const)[i]} />))}
        <Character def={byId('founder')} x={1700} y={505} scale={0.74} pose="present" expr="happy" />
        {[0, 1, 2, 3, 4].map((i) => <Character key={i} def={anon(20 + i, {dim: true})} x={90 + i * 150} y={930} scale={0.62} expr="happy" />)}
        {[0, 1, 2].map((i) => <Character key={i} def={anon(1 + i, {hair: (['none', 'bob', 'short'] as const)[i], glasses: undefined})} x={180 + i * 230} y={1045} scale={0.74} expr="happy" pose={i === 1 ? 'cheer' : 'idle'} prop={i === 0 ? 'cocktail' : null} />)}
        <Character def={anon(3, {hair: 'none', glasses: undefined})} view="profile" x={1010} y={1045} scale={0.74} expr="happy" />
        <Character def={anon(4, {hair: 'short', beard: 'moustache'})} view="profile" flip x={1260} y={1045} scale={0.74} expr="angry" />
        <Character def={anon(2, {hair: 'bob'})} view="back" x={1500} y={1045} scale={0.74} />
        <Character def={anon(5, {hair: 'none'})} x={1730} y={1045} scale={0.74} turn={-0.8} look={-1} expr="worried" pose="stop" fx={[{kind: 'sweat', t: 0.5}]} />
      </CharacterLook.Provider>
    </svg>
  </AbsoluteFill>
);

/** D-118: every company, then a partner scene (views, props, reactions). */
export const CompanySheet: React.FC = () => (
  <AbsoluteFill style={{background: '#6f8076'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <CharacterLook.Provider value="sticker3">
        <rect x={0} y={500} width={1920} height={580} fill="#a98a62" />
        {(Object.keys(BRANDS) as BrandId[]).slice(0, 9).map((id, i) => <Character key={id} def={company(id)} x={110 + i * 212} y={470} scale={0.7} pose={(['idle', 'present', 'crossed', 'hips', 'idle', 'wave', 'think', 'shrug', 'idle'] as const)[i]} />)}
        <Character def={company('microsoft')} view="profile" x={230} y={1040} scale={0.82} pose={{...resolvePose('idle'), R: {a: 62, b: 22, hand: 'fist'}}} prop="briefcase" />
        <Character def={company('openai')} view="profile" flip x={540} y={1040} scale={0.82} pose={{...resolvePose('idle'), R: {a: 62, b: 22, hand: 'open'}}} />
        <Character def={anon(3, {hair: 'none', glasses: undefined})} x={810} y={1040} scale={0.76} expr="surprised" pose="shrug" />
        <Character def={company('nvidia')} x={1090} y={1040} scale={0.82} pose="cheer" prop="banknotes" tilt={-6} />
        <Character def={company('google')} x={1400} y={1040} scale={0.82} pose="facepalm" tilt={9} fx={[{kind: 'sweat', t: 0.4}]} />
        <Character def={company('openai')} view="back" x={1710} y={1040} scale={0.82} />
      </CharacterLook.Provider>
    </svg>
  </AbsoluteFill>
);

/** The five companies of 007. */
export const CompanySheet007: React.FC = () => (
  <AbsoluteFill style={{background: '#6f8076'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <CharacterLook.Provider value="sticker3">
        <rect x={0} y={800} width={1920} height={280} fill="#a98a62" />
        {(['asml', 'zeiss', 'intel', 'canon', 'nikon'] as const).map((id, i) => <Character key={id} def={company(id)} x={210 + i * 375} y={960} scale={1.3} pose={(['hips', 'present', 'wave', 'crossed', 'shrug'] as const)[i]} />)}
      </CharacterLook.Provider>
    </svg>
  </AbsoluteFill>
);

export const PLAIN_DEMO_FRAMES = 390; // 13 s
const FLOOR = 900, BX = 960, TOP = FLOOR - 230, S = 0.88, LIFT = 150; // box: centre, slot height
const DROP1 = 2.9, DROP2 = 4.2, RUMBLE = 5.6, SPIT = 6.5, STEAL = 9.7;
const G1 = {x: 772, y: FLOOR, s: S}, G2 = {x: 1148, y: FLOOR, s: S, flip: true};
const step = <T,>(t: number, k: [number, T][]) => k.reduce((v, [a, x]) => (t >= a ? x : v), k[0][1]);

/** A note leaves the hand at (x, TOP − 45), turns upright and goes through the slot. */
const Falling: React.FC<{t: number; x: number}> = ({t, x}) => {
  if (t < 0 || t > 0.34) return null;
  const k = t / 0.34;
  return <g transform={`translate(${x} ${TOP - 32 + 100 * k * k}) rotate(${70 * clamp(k * 2)}) scale(${S})`}>{PROPS.note}</g>;
};

const Box: React.FC<{t: number}> = ({t}) => {
  const hit = [DROP1 + 0.3, DROP2 + 0.3].reduce((a, h) => a + (t > h ? Math.exp(-(t - h) * 9) * Math.sin((t - h) * 34) : 0), 0);
  const rum = t > RUMBLE && t < SPIT + 0.15 ? clamp((t - RUMBLE) / 0.7) : 0;
  const sx = 1 + 0.05 * hit, sy = 1 - 0.07 * hit;
  const fill = lerp(0.18 + 0.25 * seg(t, DROP1 + 0.3, DROP1 + 0.5) + 0.3 * seg(t, DROP2 + 0.3, DROP2 + 0.5), 0.04, seg(t, SPIT, SPIT + 1.1));
  const h = 118 * fill;
  return (
    <g transform={`translate(${BX + rum * 7 * Math.sin(t * 71)} ${FLOOR - 75}) rotate(${rum * 3 * Math.sin(t * 53)}) scale(${sx} ${sy})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <rect x={-110} y={-155} width={220} height={155} rx={10} fill="#e8a33d" />
      <rect x={-88} y={-128} width={176} height={74} rx={6} fill="#fdf3d7" strokeWidth={5} />
      <clipPath id="pbox"><rect x={-86} y={-126} width={172} height={70} /></clipPath>
      <g clipPath="url(#pbox)">{Array.from({length: 18}, (_, i) => <rect key={i} x={-88 + ((i * 47) % 140)} y={-60 - (i / 18) * h + 6} width={56} height={17} rx={2} fill={i % 2 ? '#b7e4b7' : '#8fcf97'} strokeWidth={3} transform={`rotate(${((i * 37) % 24) - 12} ${-60 + ((i * 47) % 140)} ${-54 - (i / 18) * h})`} />)}</g>
      <text x={0} y={-17} textAnchor="middle" stroke="none" fill={INK} style={{fontFamily: 'Shantell Sans', fontSize: 31, fontWeight: 800}}>DONATIONS</text>
      <rect x={-84} y={-161} width={168} height={12} rx={6} fill={INK} stroke="none" />
    </g>
  );
};
/** The bill the box spits out: up through the slot, over the front, down to the floor and along it. */
const Bill: React.FC<{t: number}> = ({t}) => {
  if (t < SPIT) return null;
  const up = seg(t, SPIT, SPIT + 0.25), len = 262 * seg(t, SPIT + 0.2, SPIT + 1.2), wob = Math.exp(-Math.max(0, t - SPIT - 1.2) * 3) * Math.sin(t * 14) * 5;
  const y0 = TOP - 40 * up;
  return (
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round" transform={`translate(${wob * 0.4} 0)`}>
      <path d={`M${BX - 46} ${TOP} V${y0} Q${BX - 46} ${y0 - 22} ${BX - 30} ${y0 - 22} H${BX + 62} Q${BX + 46} ${y0 - 22} ${BX + 46} ${y0} V${TOP}Z`} fill="#dcdcdc" />
      <path d={`M${BX - 46} ${y0} H${BX + 46} V${y0 + len} l-15 10 l-15 -10 l-16 10 l-15 -10 l-15 10 l-16 -10Z`} fill="#fff" />
      <clipPath id="pbill"><rect x={BX - 46} y={y0} width={92} height={Math.max(0, len - 6)} /></clipPath>
      <g clipPath="url(#pbill)" strokeWidth={5} fill="none" strokeLinecap="round">
        {Array.from({length: 8}, (_, i) => { const y = y0 + len - 26 - i * 34; return <g key={i}><path d={`M${BX - 32} ${y} h26`} stroke="#9a9a9a" /><text x={BX + 34} y={y + 9} textAnchor="end" stroke="none" fill="#c1121f" style={{fontFamily: 'Shantell Sans', fontSize: 26, fontWeight: 800}}>{'$'.repeat(1 + Math.min(2, Math.floor((7 - i) / 3)))}</text></g>; })}
      </g>
    </g>
  );
};

const Giver: React.FC<{t: number; who: 1 | 2}> = ({t, who}) => {
  const g = who === 1 ? G1 : G2, flip = who === 2, drop = who === 1 ? DROP1 : DROP2;
  const steps = 8, rate = 2.2, w = walkPath(t, drop - 0.75 - steps / rate, steps, {rate});
  const back = 0.55 * Math.exp(-Math.max(0, t - SPIT - 0.25) * 0.5) * seg(t, SPIT + 0.05, SPIT + 0.25); // recoil
  const x = g.x + (flip ? -1 : 1) * ((w.adv - steps * 80) * S);
  const slot = toLocal(BX + (flip ? 74 : -74), TOP - 30, g);
  const reach: Pose = {...resolvePose('idle'), R: reachTo(slot[0], slot[1], {profile: true, over: true})};
  const dip = toLocal(BX + 76, TOP - 2, g), dipP: Pose = {...resolvePose('idle'), R: reachTo(dip[0], dip[1], {profile: true, over: true}), lean: 4};
  const carry: Pose = {...resolvePose('idle'), R: {a: 28, b: 78, hand: 'fist'}}; // the note is carried in front
  const chest: Pose = {...resolvePose('idle'), R: {a: 6, b: 118, hand: 'fist'}};
  let pose: Pose = w.walking ? {...w.arms, R: carry.R, lean: w.lean} : carry;
  if (t > drop - 0.65) pose = mixPose(carry, reach, seg(t, drop - 0.65, drop - 0.15));
  if (t > drop + 0.15) pose = mixPose(reach, 'idle', seg(t, drop + 0.15, drop + 0.6));
  if (t > SPIT) pose = mixPose('idle', {L: {a: 60, b: 60, hand: 'open'}, R: {a: 70, b: 60, hand: 'open'}, lean: -9}, seg(t, SPIT + 0.05, SPIT + 0.3));
  if (t > SPIT + 1.7) pose = mixPose({L: {a: 60, b: 60, hand: 'open'}, R: {a: 70, b: 60, hand: 'open'}, lean: -9}, 'idle', seg(t, SPIT + 1.7, SPIT + 2.2));
  if (who === 2 && t > STEAL - 0.8) pose = mixPose('idle', dipP, seg(t, STEAL - 0.8, STEAL));
  if (who === 2 && t > STEAL + 0.25) pose = mixPose(dipP, chest, seg(t, STEAL + 0.25, STEAL + 0.8));
  const holds = t < drop || (who === 2 && t > STEAL + 0.15);
  const ex = step<ExprName>(t, who === 1
    ? [[0, 'happy'], [SPIT + 0.1, 'surprised'], [SPIT + 1.8, 'worried'], [STEAL + 1.2, 'suspicious']]
    : [[0, 'happy'], [SPIT + 0.18, 'surprised'], [SPIT + 1.8, 'suspicious'], [STEAL + 0.9, 'smug']]);
  const front = who === 2 && t > STEAL + 1.1; // turns to us once the note is safe
  const def = who === 1 ? anon(1, {hair: 'none', glasses: undefined, outfit: {kind: 'suit', color: '#2b2b2e', tie: INK}}) : anon(4, {hair: 'short', beard: 'moustache', outfit: {kind: 'tee', color: '#ffffff'}});
  return <Character def={def} x={x - (flip ? -1 : 1) * 40 * back} y={FLOOR} scale={S} flip={flip} view={front ? 'front' : 'profile'} pose={front ? {...chest, R: {a: 14, b: -118, hand: 'fist'}} : pose}
    feet={w.feet} narrow={w.narrow} bodyDy={w.bodyDy + (w.walking ? 0 : breath(t, who))} headDy={w.headDy} tilt={w.tilt} expr={ex} blink={blink(t, who * 3)} prop={holds ? 'note' : null}
    fx={who === 1 ? [{kind: 'exclaim', t: t - SPIT - 0.2, until: 1.3}] : []} />;
};

const SHOTS: Shot[] = [
  {id: '1', from: 0, cam: (t) => push({x: 960, y: 580, zoom: 1.08}, t, 0, 2.3, 0.06), note: 'who and where'},
  {id: '2', from: 2.35, cam: (t) => push({x: 885, y: 600, zoom: 1.8}, t, 2.35, 3.7, 0.06), note: 'hand meets slot'},
  {id: '3', from: 3.6, cam: (t) => push({x: 970, y: 575, zoom: 1.35}, t, 3.6, 5.5, 0.05), note: 'second gift, cheer'},
  {id: '4', from: 5.55, cam: (t) => shake(push({x: 960, y: 700, zoom: 2.1}, t, 5.55, 6.5, 0.14), t, SPIT, 10), note: 'box trembles'},
  {id: '5', from: 6.62, cam: (t) => move({x: 960, y: 540, zoom: 1.45}, {x: 960, y: 590, zoom: 1.28}, t, 6.7, 7.7), note: 'bill falls, recoil'},
  {id: '6', from: 8.1, cam: (t) => push({x: 960, y: 420, zoom: 2.2}, t, 8.1, 9, 0.08), note: 'founder understands'},
  {id: '7', from: 9.0, cam: (t) => push({x: 1010, y: 545, zoom: 1.5}, t, 9, 13, 0.1), note: 'he takes his note back'},
] as Shot[];

export const PlainDemo: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const {cam, offset, blur} = edit(SHOTS, t) as {cam: Cam; offset: number; blur: number};
  const pf = perform(t, [{t: 0.4, pose: 'wave', hold: 0.9}, {t: 4.45, pose: 'cheer', hold: 0.5}, {t: SPIT + 0.15, pose: 'cheer', hold: 0.9}]);
  const fex = step<ExprName>(t, [[0, 'happy'], [4.5, 'laugh'], [5.75, 'worried'], [SPIT, 'surprised'], [8.15, 'worried'], [STEAL + 0.3, 'skeptic']]);
  return (
    <AbsoluteFill style={{background: '#6f8076'}}>
      <CharacterLook.Provider value="sticker3">
        <Camera cam={cam} offset={offset} blur={blur}>
          <Layer>
            <rect x={-900} y={-600} width={3800} height={1360} fill="#6f8076" />
            <rect x={-900} y={740} width={3800} height={900} fill="#a98a62" /><path d="M-900 740 H2900" stroke={INK} strokeWidth={8} />
            <path d="M-200 830 L300 826 M700 1010 L1300 1016 M1450 820 L2100 826" stroke="#8a6f4c" strokeWidth={6} strokeLinecap="round" />
            {[250, 1330].map((x) => <g key={x} stroke={INK} strokeWidth={8}><path d={`M${x} 130 L${x + 338} 124 L${x + 342} 470 L${x - 3} 474Z`} fill="#bcd9e0" /><path d={`M${x + 170} 128 V471 M${x} 300 H${x + 340}`} /></g>)}
            {[0, 1, 2, 3, 4, 5].map((i) => { const x = [330, 480, 640, 1290, 1450, 1600][i], cl = t > DROP1 + 0.3 && t < 5.6; const k = cl ? 0.5 + 0.5 * Math.sin(t * 15 + i * 1.7) : 0;
              return <Character key={i} def={anon(20 + i, {dim: true})} x={x} y={790 + (i % 2) * 12} scale={0.7} expr={t > SPIT + 0.3 + i * 0.05 ? 'surprised' : 'happy'} turn={i < 3 ? 0.6 : -0.6}
                pose={{L: {a: 24, b: -96 - 18 * k, hand: 'fist'}, R: {a: 24, b: -96 - 18 * k, hand: 'fist'}}} bodyDy={breath(t, i) - (cl ? 5 * k : 0)} blink={blink(t, i + 5)} />; })}
            <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect x={BX - 120} y={FLOOR - LIFT - 4} width={240} height={LIFT - 22} fill="#8a5a34" /></g>
            <Character def={byId('founder')} x={BX} y={FLOOR - LIFT} scale={0.98} pose={pf.pose} expr={fex} tilt={pf.tilt} headDy={pf.headDy} bodyDy={breath(t, 9)} blink={blink(t, 9)} prop={null}
              turn={t > STEAL - 0.5 ? 0.7 : t < 3.6 && t > 2 ? -0.5 : 0} look={t > STEAL - 0.5 ? 1 : 0} fx={[{kind: 'sweat', t: t - 8.2}]} />
            <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d={`M${BX - 122} ${FLOOR - 56} V${FLOOR + 6} M${BX + 122} ${FLOOR - 56} V${FLOOR + 6}`} strokeWidth={16} /><rect x={BX - 150} y={FLOOR - 76} width={300} height={24} rx={6} fill="#7b4b2a" /></g>
            <Falling t={t - DROP1} x={BX - 74} /><Falling t={t - DROP2} x={BX + 74} />
            <Box t={t} /><Bill t={t} />
            <Giver t={t} who={1} /><Giver t={t} who={2} />
          </Layer>
        </Camera>
      </CharacterLook.Provider>
    </AbsoluteFill>
  );
};

/** D-119: who is it? Medium shot → zoom on the name badge (hold) → back to the face. */
export const BADGE_DEMO_FRAMES = 330;
const Who: React.FC<{t: number; id: string; seed: number; pose: 'wave' | 'present'}> = ({t, id, seed, pose}) => {
  const def = byId(id), x = 960, y = 1000, s = 1.25, wide: Cam = {x: 960, y: 640, zoom: 1.25}, b = badgeCam(def, x, y, s);
  const cam = t < 2.9 ? move(push(wide, t, 0, 1.4, 0.05), b, t, 1.35, 1.95) : move(b, {x: 960, y: 470, zoom: 1.9}, t, 3.3, 3.85);
  const pf = perform(t, [{t: 0.15, pose, hold: 0.25}, {t: 3.75, pose: 'hips', hold: 1.5}]), still = t > 1.5 && t < 3.6 ? 0 : 1;
  return (
    <Camera cam={cam}>
      <Layer>
        <rect x={-900} y={-600} width={3800} height={1360} fill={seed === 1 ? '#6f8076' : '#7a6f8a'} /><rect x={-900} y={760} width={3800} height={900} fill="#a98a62" /><path d="M-900 760 H2900" stroke={INK} strokeWidth={8} />
        {[0, 1, 2, 3].map((i) => <Character key={i} def={anon(30 + seed * 7 + i, {dim: true})} x={[330, 560, 1370, 1600][i]} y={850} scale={0.85} turn={i < 2 ? 0.6 : -0.6} expr="happy" bodyDy={breath(t, i)} blink={blink(t, i + 2)} />)}
        <Character def={def} x={x} y={y} scale={s} pose={still ? pf.pose : 'idle'} bodyDy={still * breath(t, seed)} expr={t > 3.5 ? 'smug' : 'neutral'} blink={blink(t, seed)} prop={null} badgeGleam={(t - 2.1) / 0.5} />
      </Layer>
    </Camera>
  );
};
export const BadgeDemo: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return <AbsoluteFill><CharacterLook.Provider value="sticker3">{t < 5.5 ? <Who t={t} id="elon-musk" seed={1} pose="wave" /> : <Who t={t - 5.5} id="jensen-huang" seed={2} pose="present" />}</CharacterLook.Provider></AbsoluteFill>;
};
export const BadgeSheet: React.FC = () => {
  const ids = ['elon-musk', 'jensen-huang', 'colette-kress', 'donald-trump', 'tim-cook', 'warren-buffett', 'chris-malachowsky', 'seabury-stanton'];
  return <AbsoluteFill style={{background: '#efe6d2'}}><svg viewBox="0 0 1920 1080" width={1920} height={1080}><CharacterLook.Provider value="sticker3">
    {ids.map((id, i) => <Character key={id} def={byId(id)} x={250 + (i % 4) * 475} y={515 + Math.floor(i / 4) * 535} scale={0.74} prop={null} flip={i === 7} />)}
  </CharacterLook.Provider></svg></AbsoluteFill>;
};
