// Short 1 of 006-openai: "The overtake". One key object: the two money towers (height = yearly sales pace, same scale).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from '../characters/Character';
import {blink, breath, clamp, ease, lerp, mixPose, rnd, seg, walkPath} from '../characters/anim';
import {jump} from '../characters/actions';
import {resolvePose} from '../characters/library';
import {CharacterLook} from '../characters/look';
import {anon} from '../characters/plain';
import {INK} from '../characters/style';
import {CX, Captions, Co, Figure, Guide, HOME, Line, Place, VCam, VCamera, VH, VW, frontL, frontR, near, vpush, vshake, withR} from './kit';
import {Audience, F, Note, Room, label, st} from './sets';
import timing from './Short006S1.timing.json';

const LINES = timing.lines as Line[];
const ln = (id: string) => LINES.find((l) => l.id === id)!;
const at = (id: string) => ln(id).start;
/** Moment inside a line, as a share of its length: follows the real voice when the timing file is replaced. */
const in_ = (id: string, k: number) => lerp(ln(id).start, ln(id).end, k);
const PX = 4.6; // tower: pixels per billion dollars a year
const AN = '#d97757', OA = '#10a37f';

// ---------- objects ----------
const Tower: React.FC<{x: number; h: number; w?: number; color: string; text?: string; sub?: string}> = ({x, h, w = 300, color, text, sub}) => (
  <g>
    <clipPath id={`tw${x}`}><rect x={x - w / 2 - 12} y={F - h} width={w + 24} height={h + 6} /></clipPath>
    <g clipPath={`url(#tw${x})`} stroke={INK} strokeWidth={5}>{Array.from({length: Math.ceil(h / 25) + 1}, (_, i) => { const d = ((i * 7) % 5) * 3 - 6; return <g key={i}><rect x={x - w / 2 + d} y={F - (i + 1) * 25} width={w} height={25} rx={3} fill={i % 2 ? '#8fcf97' : '#b7e4b7'} />{[-1, 1].map((q) => <rect key={q} x={x + q * w * 0.34 - 12 + d} y={F - (i + 1) * 25} width={24} height={25} fill="#fdf3d7" />)}</g>; })}</g>
    {h > 4 && <path d={`M${x - w / 2 - 4} ${F - h} H${x + w / 2 + 4}`} {...st} />}
    {text && h > 150 && <g transform={`translate(${x} ${F - h / 2})`}><path d={`M-128 -64 L130 -68 L126 66 L-130 62Z`} fill={color} {...st} /><text y={sub ? 8 : 24} textAnchor="middle" fill="#fff" style={{...label(70), paintOrder: 'stroke', stroke: INK, strokeWidth: 12, strokeLinejoin: 'round'}}>{text}</text>{sub && <text y={46} textAnchor="middle" fill="#fff" style={label(30)}>{sub}</text>}</g>}
  </g>
);
const Crate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} {...st} strokeWidth={6}><path d="M-34 -44 h14 v-22 h12 v22 M10 -44 q-8 -30 10 -34 q18 6 6 34" fill="#7cc47f" /><path d="M-52 -44 H52 L48 34 H-48Z" fill="#d6a76a" /><path d="M-14 -12 H14" /></g>;
const Sign: React.FC<{x: number; y: number; w: number; text: string; fill?: string; ink?: string; size?: number; r?: number}> = ({x, y, w, text, fill = '#fff8e6', ink = INK, size = 46, r = -1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M${-w / 2} -46 L${w / 2} -50 L${w / 2 - 4} 48 L${-w / 2 + 3} 44Z`} fill={fill} {...st} /><text y={size * 0.33} textAnchor="middle" fill={ink} style={label(size)}>{text}</text></g>
);
const Burst: React.FC<{t: number; t0: number; x: number; y: number}> = ({t, t0, x, y}) => <>{Array.from({length: 10}, (_, i) => { const u = (t - t0) / (0.9 + 0.4 * rnd(i)), a = (i / 10) * 6.28; return u > 0 && u < 1 ? <Note key={i} x={x + Math.cos(a) * 330 * u} y={y - 260 * u + 520 * u * u + Math.sin(a) * 90 * u} r={i * 50 + 260 * u} s={1} /> : null; })}</>;

// ---------- people carrying a box: eleven of them, the figure is the fact ----------
const HAIR = ['none', 'bob', 'short', 'bun', 'none', 'short', 'bob', 'none', 'short', 'bun', 'none'] as const;
const Leaver: React.FC<{t: number; i: number; t0: number; x: number; y: number; s: number; steps: number}> = ({t, i, t0, x, y, s, steps}) => {
  const w = walkPath(t, t0, steps, {rate: 2.3}), wx = x + w.adv * s, c: Place = {x: wx, y, s};
  const by = y - 215 * s + w.bodyDy * s, bx = wx + 92 * s;
  return <><Character def={anon(80 + i * 3, {hair: HAIR[i], glasses: undefined})} view="profile" x={wx} y={y} scale={s} pose={{...withR(near(c, bx + 6 * s, by + 26 * s), w.lean)}} feet={w.feet} bodyDy={w.bodyDy} narrow={w.narrow} expr={i % 3 ? 'neutral' : 'happy'} blink={blink(t, i)} />
    <Crate x={bx + 34 * s} y={by} s={s * 0.95} /></>;
};
// 11 = 6 in the back row + 5 in front
const Eleven: React.FC<{t: number; t0: number; x0: number; steps?: number}> = ({t, t0, x0, steps = 14}) => <>{Array.from({length: 11}, (_, i) => { const back = i < 6, k = back ? i : i - 6; return <Leaver key={i} i={i} t={t} t0={t0 + 0.05 * (i % 4)} steps={steps} x={x0 + k * 150 + (back ? 0 : 75)} y={back ? F - 82 : F + 46} s={back ? 0.5 : 0.56} />; })}</>;

// ---------- A: they walk out (L1, first half) ----------
const SceneA: React.FC<{t: number}> = ({t}) => {
  const oa: Place = {x: CX, y: F - 190, s: 0.86}, k = seg(t, 0.7, 1.2);
  return (
    <Room wall="#8fb7a8" floor="#c79a63">
      <path d={`M${CX - 220} ${F - 190} H${CX + 220} V${F - 60} H${CX - 220}Z`} fill="#7b4b2a" {...st} />
      <Co id="openai" x={oa.x} y={oa.y} scale={oa.s} turn={lerp(-0.4, 0.7, seg(t, 0.4, 2.4))} bodyDy={breath(t)} pose={mixPose('idle', {L: {a: 70, b: 55, hand: 'open'}, R: {a: 70, b: 55, hand: 'open'}, lean: 0}, k)} fx={[{kind: 'exclaim', t: t - 0.7, until: 1.6}]} />
      <Eleven t={t} t0={-0.5} x0={-110} />
    </Room>
  );
};

// ---------- B: the two towers (end of L1, L2, L5, L6) ----------
const XO = 246, XA = 690, SC = 0.56;
const Towers: React.FC<{t: number; hO: number; hA: number; tO?: string; tA?: string; oPose?: any; aPose?: any; oTurn?: number; aTurn?: number; oTilt?: number; oFx?: any; aJump?: number; children?: React.ReactNode; wall?: string}> = ({t, hO, hA, tO, tA, oPose = 'idle', aPose = 'idle', oTurn = 0, aTurn = 0, oTilt = 0, oFx, aJump = -9, children, wall = '#5b6fa3'}) => {
  const j = jump(t, aJump, 70), hop = t > aJump && t < aJump + 1.4;
  return (
    <Room wall={wall} floor="#7f8ea3">
      <Tower x={XO} h={hO} color={OA} text={tO} /><Tower x={XA} h={hA} color={AN} text={tA} />
      <Co id="openai" x={XO} y={F - hO} scale={SC} pose={oPose} turn={oTurn} tilt={oTilt} bodyDy={breath(t)} fx={oFx} />
      <Co id="anthropic" x={XA} y={F - hA + (hop ? j.dy * SC : 0)} scale={SC} pose={hop ? j.pose : aPose} feet={hop ? j.feet : undefined} turn={aTurn} bodyDy={hop ? j.bodyDy : breath(t, 2)} />
      {children}
    </Room>
  );
};
const SceneB: React.FC<{t: number}> = ({t}) => {
  const t0 = in_('L1', 0.42), k = seg(t, t0 + 0.1, t0 + 1.7), hA = lerp(60, 81 * PX, k), q = at('L2'), sad = seg(t, q, q + 0.4);
  return <Towers t={t} hO={50 * PX} hA={hA} aJump={t0 + 1.75} aTurn={-0.5} oTurn={0.7} oTilt={-9 * seg(t, t0 + 0.8, t0 + 1.7)}
    oPose={mixPose('idle', {L: {a: 24, b: 150, hand: 'open'}, R: {a: 70, b: 60, hand: 'open'}, lean: -3}, sad)} oFx={[{kind: 'question', t: t - q, until: 9}]}>
    <Burst t={t} t0={t0 + 1.7} x={XA} y={F - 81 * PX} />
  </Towers>;
};

// ---------- C: 2020-2021, the new shop (L3) ----------
const SceneC: React.FC<{t: number}> = ({t}) => {
  const a = in_('L3', 0.56), p = seg(t, a, a + 0.5), wv = seg(t, a + 0.5, a + 0.9), drop = clamp((t - a) / 0.35);
  return (
    <Room wall="#e8c9a0" floor="#b98d5c">
      <path d={`M${CX - 250} ${F} V560 H${CX + 250} V${F}Z`} fill="#fff3dc" {...st} /><path d={`M${CX - 120} ${F - 170} V610 H${CX + 120} V${F - 170}Z`} fill="#4a3428" {...st} /><path d={`M${CX - 170} ${F} V${F - 170} H${CX + 170} V${F}Z`} fill="#c9b08a" {...st} />
      <path d={`M${CX - 290} 560 L${CX - 240} 490 H${CX + 240} L${CX + 290} 560Z`} fill={AN} {...st} />
      {t > a && <Sign x={CX} y={lerp(120, 440, drop * drop)} w={480} text="ANTHROPIC" size={66} r={-1 + 3 * Math.exp(-(t - a - 0.35) * 5) * Math.sin((t - a) * 24) * (drop >= 1 ? 1 : 0)} />}
      {t > a - 0.1 && <g opacity={clamp((t - a + 0.1) / 0.15)}><Co id="anthropic" x={CX} y={F - 165} scale={0.56 + 0.12 * p} bodyDy={breath(t)} pose={mixPose('idle', {...resolvePose('idle'), R: {a: 140 + 14 * Math.sin(t * 9), b: 20, hand: 'open'}}, wv)} /></g>}
      <Eleven t={t} t0={at('L3') - 0.4} x0={-640} steps={Math.max(10, Math.round((ln('L3').end - at('L3') + 1) * 2.3) + 2)} />
    </Room>
  );
};

// ---------- D: ChatGPT takes the room (L4) ----------
const SceneD: React.FC<{t: number}> = ({t}) => {
  const oa: Place = {x: CX, y: F - 40, s: 0.92}, pr = at('L4') + 1.15, d = seg(t, pr - 0.4, pr), up = seg(t, pr + 0.35, pr + 0.8), n = 100 * seg(t, in_('L4', 0.42), in_('L4', 0.68)), over = in_('L4', 0.8);
  const press = {...resolvePose('idle'), R: frontR(oa, CX + 122, F - 250 + 10 * d, 'fist')};
  return (
    <Room wall="#3f7f73" floor="#c79a63">
      <g opacity={up}><Sign x={CX} y={lerp(700, 525, up)} w={470} text="ChatGPT" size={84} r={1} /></g>
      <path d={`M${CX - 230} ${F - 40} H${CX + 230} V${F + 4} H${CX - 230}Z`} fill="#7b4b2a" {...st} />
      <Co id="openai" x={oa.x} y={oa.y} scale={oa.s} bodyDy={breath(t)} pose={t < pr + 0.25 ? mixPose('idle', press, d) : mixPose(press, 'cheer', seg(t, pr + 0.25, pr + 0.6))} />
      <g transform={`translate(${CX + 122} ${F - 40})`} {...st}><rect x={-18} y={-150} width={36} height={150} fill="#8b949e" /><rect x={-54} y={-176} width={108} height={30} rx={6} fill="#c9d1d9" /><path d={`M-38 -178 v${-22 + 14 * d * (t < pr + 0.3 ? 1 : 0)} q38 -20 76 0 V-178Z`} fill="#e63946" /></g>
      {/* the crowd grows with the count */}
      {Array.from({length: 14}, (_, i) => { const row = i < 7 ? 0 : 1, k = i % 7, show = clamp((n - i * 6) / 8); return show > 0 ? <g key={i} opacity={clamp(show * 3)}><Character key={i} def={anon(120 + i, {glasses: undefined})} view="back" x={-10 + k * 160 + row * 70} y={F + 90 + row * 90 + 110 * (1 - ease(show))} scale={0.66 + row * 0.08} bodyDy={-10 * Math.abs(Math.sin(t * 7 + i))} pose={i % 2 ? 'cheer' : 'idle'} shadow={false} /></g> : null; })}
      {t > over && <g opacity={seg(t, over, over + 0.3)}><Sign x={CX} y={1010} w={520} text="GAME OVER?" fill="#1f1f22" ink="#ffd23f" size={74} r={-3} /></g>}
    </Room>
  );
};

// ---------- E: the figures (L5), then the rulers and the race (L6) ----------
const SceneE: React.FC<{t: number}> = ({t}) => {
  const a = in_('L5', 0.28), b = in_('L5', 0.62), hA = 81 * PX * seg(t, a, a + 1.6), hO = 50 * PX * seg(t, b, b + 1.2);
  return <Towers t={t} hA={Math.max(8, hA)} hO={Math.max(8, hO)} tA={hA > 160 ? `$${Math.round(hA / PX)}B` : undefined} tO={hO > 160 ? `≈$${Math.round(hO / PX)}B` : undefined} oTurn={0.6 * seg(t, a, a + 0.6)} aTurn={-0.4} oTilt={-7 * seg(t, a + 0.5, a + 1.4)} aJump={a + 1.65} wall="#4d5f91">
    <Burst t={t} t0={a + 1.55} x={XA} y={F - 81 * PX} />
  </Towers>;
};
const Ruler: React.FC<{x: number; h: number; step: number; fill: string}> = ({x, h, step, fill}) => <g {...st} strokeWidth={6}><rect x={x - 26} y={F - h} width={52} height={h} fill={fill} />{Array.from({length: Math.floor(h / step)}, (_, i) => <path key={i} d={`M${x - 26} ${F - (i + 0.7) * step} h${i % 2 ? 20 : 32}`} strokeWidth={5} />)}</g>;
const SceneF: React.FC<{t: number}> = ({t}) => {
  const a = at('L6'), r = seg(t, a + 0.3, a + 0.9), b = in_('L6', 0.48), stall = in_('L6', 0.78), k = seg(t, b, b + 0.6) * (1 - seg(t, stall, stall + 0.4));
  return (
    <Room wall="#4d5f91" floor="#7f8ea3">
      <Tower x={XO} h={50 * PX} color={OA} text="≈$50B" /><Tower x={XA} h={81 * PX} color={AN} text="$81B" />
      <Ruler x={XO + 190} h={430 * r} step={26} fill="#ffd23f" /><Ruler x={XA - 186} h={560 * r} step={41} fill="#9ad1ff" />
      <Co id="openai" x={XO} y={F - 50 * PX} scale={SC} turn={0.5} tilt={-8 * seg(t, stall, stall + 0.4)} bodyDy={breath(t)} pose={k ? mixPose('idle', 'cheer', k * (0.88 + 0.12 * Math.sin(t * 11))) : 'idle'} />
      <Co id="anthropic" x={XA} y={F - 81 * PX} scale={SC} turn={-0.6 * k} tilt={6 * k} bodyDy={breath(t, 2)} />
    </Room>
  );
};

// ---------- G: the vote (L7) ----------
const SceneG: React.FC<{t: number}> = ({t}) => {
  const a = at('L7'), o: Place = {x: 250, y: F, s: 0.98}, n: Place = {x: 690, y: F, s: 0.98}, p = seg(t, a, a + 0.4), q = seg(t, a + 0.25, a + 0.65), y = 905;
  const card = (c: Place, k: number, text: string, fill: string) => { const cy = lerp(y + 140, y, k) + 5 * Math.sin(t * 4 + c.x); return {cy, g: <Sign x={c.x} y={cy} w={330} text={text} fill={fill} ink="#fff" size={62} r={0} />, pose: {...resolvePose('idle'), L: frontL(c, c.x - 170, cy), R: frontR(c, c.x + 170, cy)}}; };
  const A = card(o, p, 'ChatGPT', OA), B = card(n, q, 'Claude', AN);
  return (
    <Room wall="#8c5b7f" floor="#c79a63">
      
      {([[o, A, 'openai'], [n, B, 'anthropic']] as const).map(([c, k, id], i) => <g key={id}><Co id={id} x={c.x} y={F} scale={c.s} pose={k.pose} bodyDy={breath(t, i)} tilt={4 * Math.sin(t * 3 + i * 3)} />{k.g}</g>)}
    </Room>
  );
};

// ---------- H: next Short (L8) ----------
const SceneH: React.FC<{t: number}> = ({t}) => {
  const a = at('L8') + 0.15, d = clamp((t - a) / 0.4), sw = Math.exp(-Math.max(0, t - a - 0.4) * 3) * Math.sin((t - a) * 14) * 9;
  return (
    <Room wall="#2f3e63" floor="#59698c">
      <Co id="anthropic" x={CX} y={F} scale={1} bodyDy={breath(t)} pose={mixPose('idle', {L: {a: 70, b: 55, hand: 'open'}, R: {a: 70, b: 55, hand: 'open'}, lean: 0}, seg(t, a + 0.3, a + 0.7))} />
      <g transform={`translate(${CX} ${lerp(-500, 0, d * d)}) rotate(${sw} 0 200)`}><path d="M0 -300 V452" {...st} strokeWidth={6} /><path d="M-60 452 L0 410 L60 452 L300 470 V590 L-300 596 V470Z" fill="#ffd23f" {...st} strokeWidth={9} /><circle cx={0} cy={440} r={12} fill="#2f3e63" {...st} strokeWidth={6} /><text y={562} textAnchor="middle" fill={INK} style={label(72)}>$2 TRILLION?</text></g>
    </Room>
  );
};

// ---------- the edit ----------
type Sh = {from: number; C: React.FC<{t: number}>; cam: (t: number) => VCam; whip?: boolean};
const SHOTS: Sh[] = [
  {from: 0, C: SceneA, cam: (t) => vpush(HOME, t, 0, 3, 0.05)},
  {from: in_('L1', 0.42), C: SceneB, cam: (t) => vshake(HOME, t, in_('L1', 0.42) + 1.75, 10), whip: true},
  {from: at('L2') - 0.05, C: SceneB, cam: (t) => vpush({x: 330, y: 700, zoom: 1.65}, t, at('L2'), at('L3'), 0.06)},
  {from: at('L3') - 0.2, C: SceneC, cam: (t) => vpush(HOME, t, at('L3'), at('L4'), 0.05), whip: true},
  {from: at('L4') - 0.2, C: SceneD, cam: (t) => vshake(vpush(HOME, t, at('L4'), at('L5'), 0.05), t, at('L4') + 1.15, 9), whip: true},
  {from: at('L5') - 0.2, C: SceneE, cam: (t) => vshake(HOME, t, in_('L5', 0.28) + 1.6, 10), whip: true},
  {from: at('L6') - 0.15, C: SceneF, cam: (t) => vpush(HOME, t, at('L6'), at('L7'), 0.05)},
  {from: at('L7') - 0.2, C: SceneG, cam: () => HOME, whip: true},
  {from: at('L8') - 0.15, C: SceneH, cam: (t) => vshake(HOME, t, at('L8') + 0.55, 10)},
];
export const Short006S1: React.FC<{guide?: boolean}> = ({guide}) => {
  const t = useCurrentFrame() / timing.fps, L = at;
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].from) i++;
  const s = SHOTS[i], n = SHOTS[i + 1], H = 0.15;
  let offset = 0, blur = 0;
  if (n?.whip && t > n.from - H) { const k = ease((t - n.from + H) / H); offset = -VW * 0.9 * k; blur = 50 * k; }
  if (s.whip && t < s.from + H) { const k = 1 - Math.pow(1 - (t - s.from) / H, 3); offset = VW * 0.9 * (1 - k); blur = 50 * (1 - k); }
  const fig = (from: number, to: number, big: string, o: {sub?: string; color?: string; size?: number; y?: number} = {}) => t >= from && t < to ? <Figure t={t} at={from} big={big} {...o} /> : null;
  const users = in_('L4', 0.42), over = in_('L4', 0.8);
  return (
    <AbsoluteFill style={{background: '#222'}}>
      <CharacterLook.Provider value="sticker3">
        <svg viewBox={`0 0 ${VW} ${VH}`} width={VW} height={VH}>
          <defs><filter id="whip" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${blur} 0`} /></filter></defs>
          <g filter={blur > 0.5 ? 'url(#whip)' : undefined}><VCamera cam={s.cam(t)} offset={offset}><s.C t={t} /></VCamera><Audience t={t} /></g>
          {t < in_('L1', 0.42) - 0.1 && <Figure t={t + 0.3} at={0} big="11 LEFT" y={385} />}
          {fig(in_('L1', 0.42) + 1.75, L('L2') - 0.05, 'NOW AHEAD', {y: 385, size: 110})}
          {fig(L('L2'), L('L3') - 0.2, 'OVERTAKEN?', {color: '#ff6b6b', y: 385, size: 116})}
          {fig(L('L3'), in_('L3', 0.56) - 0.05, '2020–2021', {color: '#fff', y: 385, size: 110})}
          {fig(users, L('L5') - 0.2, '100 MILLION', {sub: 'users in 2 months (UBS estimate)', y: 372, size: 112})}
          {fig(L('L5'), L('L6') - 0.15, 'SALES PER YEAR', {sub: 'current pace, not a full year', color: '#fff', y: 358, size: 78})}
          {fig(L('L6'), in_('L6', 0.36), 'NOT THE SAME RULER', {color: '#fff', y: 370, size: 70})}
          {fig(in_('L6', 0.42), in_('L6', 0.76), 'BUSINESS SALES ×2', {sub: 'July–September, says OpenAI', y: 358, size: 74})}
          {fig(in_('L6', 0.76), L('L7') - 0.2, 'THEN: +1%', {sub: 'Oct. to Nov. (reported by the WSJ)', color: '#ff6b6b', y: 358, size: 84})}
          {fig(L('L7') + 0.2, L('L8') - 0.15, 'ONE WORD', {sub: 'in the comments', y: 420})}
          {fig(L('L8') + 0.6, 999, 'NEXT SHORT', {color: '#fff', y: 385, size: 90})}
          <Captions t={t} lines={LINES} />
          {guide && <Guide />}
        </svg>
      </CharacterLook.Provider>
    </AbsoluteFill>
  );
};
