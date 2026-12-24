// Short 6 of 006-openai: "The company burning $45 billion started as a non-profit".
// One key object: the donation box = real cash (same image as the long video). The gum bubble = value (thumbnail F).
// Sets are plain stand-ins drawn in code (generated sets come after Franco's OK on the style).
import React from 'react';
import {Character} from '../characters/Character';
import {blink, breath, clamp, ease, lerp, mixPose, rnd, seg, walkPath} from '../characters/anim';
import {jump} from '../characters/actions';
import {resolvePose} from '../characters/library';
import {PROPS} from '../characters/parts';
import {anon} from '../characters/plain';
import {INK} from '../characters/style';
import {ExprName, Pose} from '../characters/types';
import {CX, Co, HOME, Place, frontL, frontR, near, pop, vpush, vshake, withR} from './kit';
import {Fig, Shot, ShortEdit, cues} from './edit';
import {Burst, F, Note, Room, Stack, Stool, TV, Window, label, st} from './sets';
import {T, byLang} from './lang';
import timingEn from './Short006S6.timing.json';
import timingFr from './Short006S6.fr.timing.json';

const timing = byLang(timingEn, timingFr);
const {at, on} = cues(timing);
const S = 1.1; // figure scale
const step = <T,>(t: number, k: [number, T][]) => k.reduce((v, [a, x]) => (t >= a ? x : v), k[0][1]);

// ---------- objects ----------
const Flame: React.FC<{x: number; y: number; w: number; h: number; t: number; seed: number}> = ({x, y, w, h, t, seed}) => {
  const k = 1 + 0.16 * Math.sin(t * 13 + seed * 2.1) + 0.08 * Math.sin(t * 23 + seed), b = w * 0.18 * Math.sin(t * 9 + seed);
  const f = (q: number) => `M${-w / 2 * q} 0 C${-w * 0.62 * q} ${-h * 0.42 * k * q} ${-w * 0.1 * q + b} ${-h * 0.55 * k * q} ${b * q} ${-h * k * q} C${w * 0.18 * q + b} ${-h * 0.6 * k * q} ${w * 0.66 * q} ${-h * 0.4 * k * q} ${w / 2 * q} 0Z`;
  return <g transform={`translate(${x} ${y})`}><path d={f(1)} fill="#e63917" {...st} strokeWidth={7} /><path d={f(0.68)} fill="#ff9f1c" /><path d={f(0.38)} fill="#ffe66d" /></g>;
};
/** The donation box. Local origin: base centre; 380 × 430. fire 0…1; banner null = none, else seconds since it was pulled (−1 = in place). */
const BoxBig: React.FC<{t: number; fire: number; hit?: number; banner?: number | null; sag?: number; fill?: number}> = ({t, fire, hit = 0, banner = null, sag = 0, fill = 0}) => {
  const fall = banner !== null && banner > 0 ? banner : 0;
  return (
    <g transform={`scale(${1 + 0.03 * hit} ${1 - 0.035 * hit})`}>
      {fire > 0.02 && [-100, 0, 100].map((x, i) => <Flame key={x} x={x} y={-424} w={120} h={(110 + (i === 1 ? 60 : 0) + 50 * hit) * fire} t={t} seed={i + 4} />)}
      <rect x={-190} y={-430} width={380} height={430} rx={16} fill="#e8a33d" {...st} strokeWidth={10} />
      <path d="M150 -424 H176 Q184 -424 184 -414 V-16 Q184 -6 174 -6 H150Z" fill="#c9832a" />
      <rect x={-130} y={-440} width={260} height={18} rx={9} fill={INK} />
      <rect x={-160} y={-398} width={320} height={108} rx={8} fill="#fdf3d7" {...st} strokeWidth={6} />
      <T x={0} y={-326} textAnchor="middle" fill={INK} style={label(44)}>DONATIONS</T>
      <rect x={-162} y={-262} width={324} height={196} rx={14} fill={fire > 0.05 ? '#3a1410' : '#fff8e6'} {...st} strokeWidth={9} />
      <clipPath id="s1mouth"><rect x={-158} y={-258} width={316} height={188} rx={12} /></clipPath>
      <g clipPath="url(#s1mouth)">
        {fill > 0 && Array.from({length: 26}, (_, i) => <Note key={i} x={-160 + ((i * 71) % 290)} y={-72 - (i / 26) * 150 * fill} r={((i * 37) % 30) - 15} s={1.3} />)}
        {fire > 0.02 && [-120, -50, 25, 95, 145].map((x, i) => <Flame key={x} x={x} y={-60} w={120} h={(150 + 34 * rnd(i) + 40 * hit) * fire} t={t} seed={i} />)}
      </g>
      {banner !== null && fall < 1.1 && (
        <g transform={`translate(${-26 * fall} ${620 * fall * fall}) rotate(${-46 * ease(fall / 0.5)} 150 -400)`}>
          <path d={`M-172 -408 L172 -408 L170 -278 Q0 ${-266 + sag * 14} ${-170 - sag * 14} ${-280 + sag * 26}Z`} fill="#2b2b2e" {...st} strokeWidth={7} />
          <T x={0} y={-322} textAnchor="middle" fill="#ff9f1c" style={label(60)}>FURNACE</T>
        </g>
      )}
    </g>
  );
};
const Bubble: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r, t}) => (
  <g transform={`translate(${x} ${y + r}) scale(${1 + 0.02 * Math.sin(t * 6)} ${1 - 0.02 * Math.sin(t * 6)})`}>
    <path d={`M${-16} ${-r * 0.8} L0 ${-r - 14} L16 ${-r * 0.8}Z`} fill="#f58bb0" stroke="#c2406f" strokeWidth={7} strokeLinejoin="round" />
    <circle r={r} fill="#f79ab9" stroke="#c2406f" strokeWidth={8} /><ellipse cx={-r * 0.42} cy={-r * 0.48} rx={r * 0.22} ry={r * 0.12} fill="#fff" opacity={0.85} transform={`rotate(-32 ${-r * 0.42} ${-r * 0.48})`} />
    {r > 40 && <T y={r * 0.3} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={r * 0.1} strokeLinejoin="round" style={{...label(r * 0.86), paintOrder: 'stroke'}}>AI</T>}
  </g>
);

// ---------- feeding cycle: take from the pile behind, throw into the mouth ----------
const PER = 1.0, REL = 0.62; // one cycle; the hand opens at REL
const feed = (t: number, c: Place, pile: [number, number], mouth: [number, number]) => {
  const u = ((t % PER) + PER) % PER;
  const p1 = withR(near(c, pile[0], pile[1]), -3), p2 = withR(near(c, mouth[0], mouth[1], u > REL ? 'open' : 'fist'), 5);
  const pose = u < 0.2 ? p1 : u < REL ? mixPose(p1, p2, seg(u, 0.2, REL - 0.04)) : mixPose(p2, p1, seg(u, REL + 0.12, PER));
  return {pose, holds: u > 0.1 && u < REL, fly: u >= REL ? (u - REL) / 0.2 : -1, hit: u > REL + 0.15 ? Math.exp(-(u - REL - 0.15) * 7) * Math.cos((u - REL - 0.15) * 22) : 0};
};

// ---------- A: the furnace, the banner, the rewind (L1–L3) ----------
const OA: Place = {x: 300, y: F, s: S}, BX = 618;
const SceneA: React.FC<{t: number; later?: boolean}> = ({t}) => {
  const pull = on('L2', 'non', -0.05), rew = on('L3', 'donation', -0.1), big = t - on('L1', 'forty'), flare = big > 0 ? Math.exp(-big * 1.5) : 0, r = seg(t, rew + 0.25, rew + 2.1);
  const f = feed(t + 0.35, OA, [226, 925], [424, 900]);
  const hold = near(OA, BX - 176, F - 278), grab = withR(hold, 3), yank = withR(near(OA, 366, 955), -5);
  let pose = f.pose;
  if (t > pull - 0.55) pose = mixPose(f.pose, grab, seg(t, pull - 0.55, pull - 0.1));
  if (t > pull) pose = mixPose(grab, yank, seg(t, pull, pull + 0.3));
  if (t > pull + 0.9) pose = mixPose(yank, 'idle', seg(t, pull + 0.9, pull + 1.4));
  if (t > rew) pose = mixPose('idle', {L: {a: 60, b: 60, hand: 'open'}, R: {a: 70, b: 60, hand: 'open'}, lean: -7}, seg(t, rew, rew + 0.35));
  const feeding = t < pull - 0.55, back = (t - rew) / 1.7;
  return (
    <Room wall={t > rew ? '#8d6a5c' : '#7a4a42'} floor="#5a3a33">
      <Window x={860} y={480} sky="#f2a65a" />
      <Stack x={180} y={F - 4} w={170} n={8 + 4 * clamp(back)} />
      <g transform={`translate(${lerp(BX, CX, r)} ${lerp(F, 930, r)}) scale(${lerp(1, 0.5, r)})`}><BoxBig t={t} fire={(1 + 0.5 * flare) * (1 - seg(t, rew + 0.1, rew + 1.7))} hit={feeding ? f.hit + 0.8 * flare : 0} banner={t < pull ? -1 : t - pull} sag={seg(t, pull - 0.12, pull)} fill={0.4 * r} /></g>
      {t > rew + 1.2 && <g opacity={seg(t, rew + 1.2, rew + 1.6)}><Stool x={CX} top={930} /></g>}
      {t > rew && back < 1 && Array.from({length: 9}, (_, i) => { const k = clamp(back * 1.7 - i * 0.08); return k > 0 && k < 1 ? <Note key={i} x={lerp(580, 190, k)} y={lerp(920, 900, k) - 330 * 4 * k * (1 - k) * (0.6 + 0.4 * rnd(i))} r={-400 * k + i * 40} /> : null; })}
      <Co id="openai" view="profile" x={OA.x - 90 * r} y={F} scale={S} pose={pose} bodyDy={breath(t)} tilt={t > pull - 0.4 && t < pull + 1.2 ? 4 : 0} prop={feeding && f.holds ? 'banknotes' : null} fx={[{kind: 'exclaim', t: t - rew - 0.1, until: 1.4}]} />
      {feeding && f.fly >= 0 && f.fly < 1 && [0, 1, 2].map((i) => <Note key={i} x={lerp(424, 500 + i * 46, f.fly)} y={900 - 50 * Math.sin(Math.PI * f.fly) - i * 12 + 30 * f.fly} r={f.fly * 160 + i * 50} />)}
    </Room>
  );
};

// ---------- B: 2015, the promise (L4, L5) ----------
const SceneB: React.FC<{t: number}> = ({t}) => {
  const cheque = on('L5', 'pledge', -0.3), c = seg(t, cheque, cheque + 0.35), two = t >= at('L5') - 0.1, all = on('L4', 'everyone');
  const oa: Place = {x: 210, y: F, s: S}, l: Place = {x: 152, y: F, s: 1.02}, r: Place = {x: 784, y: F, s: 1.02, flip: true};
  const j = jump(t, on('L5', 'one', -0.1), 90), cy = 868 + 6 * Math.sin(t * 5) * (1 - c * 0.4);
  const wave = seg(t, on('L4', 'openai'), on('L4', 'openai', 0.4));
  return (
    <Room wall="#9cc7b5" floor="#c79a63">
      <Window x={two ? -60 : 610} y={400} sky="#cfeaf5" />
      {!two && <>
        <g transform={`translate(302 500) rotate(-3) scale(${pop(t, on('L4', 'build'))}) translate(-302 -500)`}><path d="M86 440 L520 432 L526 560 L80 566Z" fill="#fff8e6" {...st} /><T x={302} y={526} textAnchor="middle" fill={INK} style={label(42)}>AI FOR EVERYONE</T></g>
        {[0, 1].map((i) => <Character key={i} def={anon(31 + i, {hair: i ? 'bob' : 'none', glasses: undefined})} x={672 + i * 140} y={F - 14 + i * 14} scale={0.8} turn={-0.6} look={-1} expr={t > all + i * 0.12 ? 'laugh' : 'happy'} blink={blink(t, i + 2)} bodyDy={breath(t, i)}
          pose={mixPose('idle', 'cheer', seg(t, all + i * 0.12, all + 0.35 + i * 0.12) * (0.9 + 0.1 * Math.sin(t * 12 + i)))} />)}
        <Stool x={CX} top={930} /><g transform={`translate(${CX} 930) scale(0.5)`}><BoxBig t={t} fire={0} fill={0.4} /></g>
        <Co id="openai" x={oa.x} y={F} scale={S} turn={0.6} bodyDy={breath(t)} pose={mixPose('idle', {...resolvePose('idle'), L: {a: 84, b: 40, hand: 'open'}, R: frontR(oa, CX - 78, 712, 'open')}, wave)} tilt={3 * Math.sin(t * 3) * wave} />
      </>}
      {two && <>
        <Co id="openai" x={CX} y={F + j.dy * S - 10} scale={S} pose={j.pose} feet={j.feet} bodyDy={j.bodyDy} />
        {c > 0 && <g transform={`translate(${CX} ${lerp(cy + 700, cy, c)})`}>
          <path d="M-196 -112 L198 -118 L194 112 L-192 116Z" fill="#e8f5e0" {...st} strokeWidth={9} />
          <T x={0} y={-52} textAnchor="middle" fill="#2d6a4f" style={label(40)}>WE PROMISE</T>
          <T x={0} y={30} textAnchor="middle" fill={INK} style={label(54)}>$1 BILLION</T>
          <path d="M-150 78 q20 -30 34 0 t34 0 t40 -4 M40 80 H150" fill="none" stroke="#6a8f5c" strokeWidth={6} strokeLinecap="round" />
        </g>}
        {[l, r].map((p, i) => { const hx = i ? CX + 188 : CX - 188, hy = lerp(cy + 700, cy, c) + 10; // they lift it together from the floor
          return <Character key={i} def={anon(1 + i * 5, {hair: i ? 'short' : 'none', glasses: undefined, outfit: {kind: 'suit', color: i ? '#6f7074' : '#2b2b2e', tie: INK}})} view="profile" x={p.x} y={F} scale={p.s} flip={p.flip} expr={t > on('L5', 'one') ? 'laugh' : 'happy'} blink={blink(t, i + 7)} pose={withR(near(p, hx, Math.min(hy, 950)), 2)} prop={null} />; })}
      </>}
    </Room>
  );
};

// ---------- C: AI eats computers (L6) ----------
const SceneC: React.FC<{t: number}> = ({t}) => {
  const t0 = at('L6'), ask = on('L6', 'openai'), bil = on('L6', 'billions'), x0 = 640;
  const f = feed(t - t0 + 0.35, OA, [226, 925], [424, 900]);
  const eating = t < ask - 0.1, chew = eating ? Math.max(0, f.hit) : 0;
  const open = eating ? (f.holds || (f.fly >= 0 && f.fly < 1) ? 1 : 0.25 + 0.3 * Math.abs(Math.sin(t * 16))) : t < bil ? 0.25 : 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
  const bigger = 1 + 0.14 * pop(t, bil);
  return (
    <Room wall="#54708f" floor="#7f8ea3">
      <Window x={-130} y={470} sky="#b7d4ea" />
      {eating && [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${182 + (i % 2) * 8} ${F - 4 - i * 44})`}><rect x={-84} y={-40} width={168} height={40} rx={6} fill="#c9d1d9" {...st} strokeWidth={6} /><circle cx={56} cy={-20} r={7} fill="#2ec4b6" /><path d="M-62 -20 H20" stroke="#7d8790" strokeWidth={6} /></g>)}
      <g transform={`translate(${x0} ${F}) scale(${bigger * (1 + 0.03 * chew)} ${bigger * (1 - 0.04 * chew)})`}>
        <path d="M-130 0 V-16 M130 0 V-16" {...st} strokeWidth={26} />
        <rect x={-180} y={-470} width={360} height={456} rx={34} fill="#7b5ea7" {...st} strokeWidth={10} /><path d="M140 -462 Q172 -458 172 -430 V-50 Q172 -26 140 -22Z" fill="#5f4785" />
        <T x={0} y={-388} textAnchor="middle" fill="#fff" style={label(70)}>AI</T>
        {[-74, 74].map((x) => <g key={x}><circle cx={x} cy={-318} r={42} fill="#fff" {...st} strokeWidth={7} />{t < bil ? <circle cx={x - 14} cy={-312} r={15} fill={INK} /> : <T x={x} y={-298} textAnchor="middle" fill="#2d6a4f" style={label(60)}>$</T>}</g>)}
        <path d={`M-140 ${-176 - 58 * open} H140 Q152 ${-170 + 20 * open} 120 ${-160 + 70 * open} H-120 Q-152 ${-170 + 20 * open} -140 ${-176 - 58 * open}Z`} fill="#2a1030" {...st} strokeWidth={8} />
        <path d={`M-120 ${-172 - 58 * open} l20 ${26 * open} l20 ${-26 * open} l20 ${26 * open} l20 ${-26 * open} l20 ${26 * open} l20 ${-26 * open} l20 ${26 * open} l20 ${-26 * open} l20 ${26 * open} l20 ${-26 * open} l20 ${26 * open} l20 ${-26 * open}Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {eating
        ? <Co id="openai" view="profile" x={OA.x} y={F} scale={S} pose={f.pose} prop={f.holds ? 'laptop' : null} bodyDy={breath(t)} />
        : <Co id="openai" x={250} y={F} scale={S} pose={mixPose('idle', 'shrug', seg(t, ask, ask + 0.4))} turn={0.5} tilt={5} bodyDy={breath(t)} fx={[{kind: 'sweat', t: t - bil}]} />}
      {eating && f.fly >= 0 && f.fly < 1 && <g transform={`translate(${lerp(424, 610, f.fly)} ${lerp(900, 930, f.fly) - 40 * Math.sin(Math.PI * f.fly)}) rotate(${200 * f.fly}) scale(1.1)`} style={{['--lk' as any]: 0.9}}>{PROPS.laptop}</g>}
    </Room>
  );
};

// ---------- D: 2019, investors in, returns capped (L7, L8) ----------
const Briefcase: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y}) scale(1.25)`} style={{['--lk' as any]: 0.9}}>{PROPS.briefcase}</g>;
const Cap: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} {...st}><path d="M-92 0 Q-96 -104 4 -106 Q100 -104 96 0Z" fill="#d62828" /><path d="M-88 -8 Q-150 -14 -172 12 Q-120 18 -60 8Z" fill="#a81e1e" /><circle cx={4} cy={-108} r={9} fill="#d62828" />
    <T x={6} y={-26} textAnchor="middle" fill="#fff" stroke="none" style={label(50)}>×100</T></g>
);
const SceneD: React.FC<{t: number}> = ({t}) => {
  const t0 = at('L7'), t1 = at('L8'), give = on('L7', 'company'), inv: Place = {x: 612, y: F, s: S, flip: true}, o: Place = {x: 300, y: F, s: S};
  const steps = 5, rate = 3, w = walkPath(t, give - 0.35 - steps / rate, steps, {rate}), ix = inv.x + (steps * 80 - w.adv) * S;
  const meet: [number, number] = [456, 905];
  const suit = {hair: 'short' as const, glasses: 'round' as const, outfit: {kind: 'suit' as const, color: '#2b2b2e', tie: '#8a8b8f'}};
  if (t < t1 - 0.05) {
    const carry = withR({a: 46, b: 14, hand: 'fist'}), hand = withR(near(inv, ...meet), 3), take = withR(near(o, ...meet), 3), keep = withR(near(o, 392, 930), 0);
    const oPose = t < give + 0.15 ? mixPose('idle', take, seg(t, give - 0.45, give - 0.05)) : mixPose(take, keep, seg(t, give + 0.25, give + 0.6));
    const iPose = t < give + 0.15 ? mixPose(w.walking ? {...w.arms, R: carry.R, lean: w.lean} : carry, hand, seg(t, give - 0.4, give)) : mixPose(hand, 'idle', seg(t, give + 0.2, give + 0.6));
    const k = seg(t, give + 0.25, give + 0.6);
    return (
      <Room wall="#d9b44a" floor="#9a7440">
        <g {...st}><path d="M560 440 L880 432 L884 1050 L560 1050Z" fill="#5b3a22" /><path d="M590 472 L852 466 L854 1050 L590 1050Z" fill="#fff3cf" /></g>
        <g transform="rotate(-2 320 470)"><path d="M96 452 L520 446 L522 570 L92 574Z" fill="#fff" {...st} /><T x={308} y={530} textAnchor="middle" fill={INK} style={label(36)}>INVESTORS WELCOME</T></g>
        <Character def={anon(6, suit)} view="profile" flip x={ix} y={F} scale={S} pose={iPose} feet={w.feet} narrow={w.narrow} bodyDy={w.bodyDy} headDy={w.headDy} tilt={w.tilt} expr={t > give ? 'laugh' : 'happy'} blink={blink(t, 4)} prop={t < give + 0.05 ? 'briefcase' : null} />
        <Co id="openai" view="profile" x={o.x} y={F} scale={S} pose={oPose} bodyDy={breath(t)} tilt={-4 * k} prop={t >= give + 0.05 ? 'briefcase' : null} />
      </Room>
    );
  }
  const cap = on('L8', 'capped'), sx = 585, n = lerp(1, 13.4, clamp((t - t1) / (cap - t1 - 0.05))), push = t > cap ? 13 * Math.abs(Math.sin((t - cap) * 8)) * Math.exp(-(t - cap) * 1.4) : 0;
  const top = F - 4 - 13 * 22, capY = lerp(top - 62, top, seg(t, cap - 0.35, cap)) - push;
  const hx = sx - 150, hy = capY - 4;
  return (
    <Room wall="#d9b44a" floor="#9a7440">
      <Window x={-110} y={470} sky="#fbe7b2" />
      <Stack x={sx} y={F - 4} w={176} n={n} />
      <Character def={anon(6, suit)} x={808} y={F} scale={0.92} turn={-0.7} look={-1} expr={step<ExprName>(t, [[0, 'greedy'], [cap + 0.15, 'surprised'], [on('L8', 'hundred'), 'worried']])} pose={mixPose('cheer', 'shrug', seg(t, cap + 0.15, cap + 0.5))} blink={blink(t, 4)} bodyDy={breath(t, 2)} />
      <Co id="openai" view="profile" x={o.x + 10} y={F} scale={S} pose={withR(near({...o, x: o.x + 10}, hx, hy, 'open'), 4)} tilt={t > cap ? -3 : 0} />
      {t > t1 && <Cap x={sx} y={capY} />}
    </Room>
  );
};

// ---------- E: what the box really received (L9) ----------
const SceneE: React.FC<{t: number}> = ({t}) => {
  const t0 = at('L9'), by0 = on('L9', 'by'), got = on('L9', '133'), sh = seg(t, by0, by0 + 0.25) * (1 - seg(t, got + 0.3, got + 0.7)), a = Math.sin(t * 15) * 13 * sh, bob = 14 * Math.abs(Math.sin(t * 15)) * sh;
  const o: Place = {x: CX, y: F, s: S}, by = 915 - bob, rad = (a * Math.PI) / 180, hx = 100 * Math.cos(rad), hy = 100 * Math.sin(rad);
  const moth = t - on('L9', 'total');
  return (
    <Room wall="#a9a08c" floor="#7d705c">
      <Window x={-70} y={540} sky="#d7dfe2" />
      <path d="M-20 300 L190 300 M-20 300 L-20 520 M-20 300 L150 460 M40 300 Q50 350 -20 370 M110 300 Q100 420 -20 450" stroke="#ffffff88" strokeWidth={5} fill="none" />
      <Co id="openai" x={CX} y={F} scale={S} pose={{L: frontL(o, CX - hx, by - hy), R: frontR(o, CX + hx, by + hy)}} tilt={-a * 0.4} fx={[{kind: 'question', t: t - t0 - 0.3, until: 1.2}, {kind: 'sweat', t: t - on('L9', 'total')}]} />
      <g transform={`translate(${CX} ${by}) rotate(${a})`}><g transform="translate(0 105) scale(0.5)"><BoxBig t={t} fire={0} fill={0.3 * (1 - seg(t, by0 + 0.2, got + 0.4))} /></g></g>
      {[0, 1, 2, 3, 4].map((i) => { const u = t - (by0 + 0.25 + i * (got - by0) / 5); if (u < 0) return null; const k = clamp(u / 0.75); return <Note key={i} x={CX - 130 + i * 62 + 26 * Math.sin(k * 9 + i) * (1 - k)} y={lerp(1000, F + 8 + (i % 2) * 26, k * k)} r={lerp(60 * (i % 2 ? 1 : -1), 8, k)} s={1.3} />; })}
      {moth > 0 && <g transform={`translate(${CX + 120 + 90 * moth + 20 * Math.sin(moth * 6)} ${800 - 120 * moth + 26 * Math.sin(moth * 9)})`} stroke={INK} strokeWidth={5}>{[-1, 1].map((d) => <ellipse key={d} cx={d * 17} cy={0} rx={17 * Math.abs(Math.sin(t * 30)) + 5} ry={14} fill="#e7dcc3" />)}<path d="M0 -14 V14" strokeWidth={8} strokeLinecap="round" /></g>}
    </Room>
  );
};

// ---------- F: one day of 2026 (L10, L11) ----------
const SceneF: React.FC<{t: number}> = ({t}) => {
  const t0 = at('L10'), t1 = at('L11'), pour = on('L11', 'would'), day = t - on('L10', 'a'), flare = day > 0 ? Math.exp(-day * 1.5) : 0;
  const f = feed(t - t0 + 0.35, OA, [226, 925], [424, 900]), feeding = t < t1 - 0.05;
  const tip = seg(t, pour - 0.3, pour), up = seg(t, t1, t1 + 0.35), o = OA;
  const bx = lerp(385, 400, up), by = lerp(960, 868, up), burst = t > pour + 0.3 ? Math.exp(-(t - pour - 0.3) * 1.6) : 0;
  const clock = clamp((t - pour) / (on('L11', 'day') - pour));
  return (
    <Room wall="#7a4a42" floor="#5a3a33">
      <g transform="translate(116 610) scale(0.86)"><circle r={86} fill="#fff8e6" {...st} />{[0, 90, 180, 270].map((d) => <path key={d} d="M0 -72 V-58" {...st} transform={`rotate(${d})`} />)}<path d="M0 0 V-40" {...st} strokeWidth={11} transform={`rotate(${720 * clock + 40})`} /><path d="M0 0 V-62" stroke="#d62828" strokeWidth={7} strokeLinecap="round" transform={`rotate(${2880 * clock})`} /></g>
      {feeding && <Stack x={180} y={F - 4} w={170} n={8} />}
      <g transform={`translate(${BX} ${F})`}><BoxBig t={t} fire={1 + 0.5 * (feeding ? flare : burst)} hit={feeding ? f.hit + 0.8 * flare : burst * Math.cos((t - pour) * 18)} /></g>
      {feeding
        ? <Co id="openai" view="profile" x={o.x} y={F} scale={S} pose={f.pose} prop={f.holds ? 'banknotes' : null} bodyDy={breath(t)} />
        : <Co id="openai" view="profile" x={o.x} y={F} scale={S} pose={withR(near(o, bx - 34, by + 6), 3 * tip)} bodyDy={0} tilt={t > on('L11', 'one') ? 6 : 0} fx={[{kind: 'sweat', t: t - on('L11', 'one')}]} />}
      {feeding && f.fly >= 0 && f.fly < 1 && [0, 1, 2].map((i) => <Note key={i} x={lerp(424, 500 + i * 46, f.fly)} y={900 - 50 * Math.sin(Math.PI * f.fly) - i * 12 + 30 * f.fly} r={f.fly * 160 + i * 50} />)}
      {!feeding && <>
        {Array.from({length: 7}, (_, i) => { const k = (t - pour - i * 0.07) / 0.35; return k > 0 && k < 1 ? <Note key={i} x={lerp(bx + 45, 520 + (i % 4) * 50, k)} y={lerp(by - 20, 960, k * k)} r={k * 200 + i * 40} s={1} /> : null; })}
        <g transform={`translate(${bx} ${by}) rotate(${102 * tip})`}><g transform="translate(0 60) scale(0.28)"><BoxBig t={t} fire={0} fill={0.6 * (1 - seg(t, pour, pour + 0.6))} /></g></g>
      </>}
    </Room>
  );
};

// ---------- G: your call (L12); H: subscribe, the full story (L13) ----------
const Sign: React.FC<{x: number; dx: number; hy: number; up: number; a: string; b: string; color: string}> = ({x, dx, hy, up, a, b, color}) => (
  <g transform={`translate(${x} ${hy}) rotate(${1.6 * Math.sin(up * 3)})`}><path d={`M0 20 V${-320}`} {...st} strokeWidth={14} /><rect x={dx - 128} y={-480} width={256} height={172} rx={12} fill={color} {...st} strokeWidth={9} />
    <T x={dx} textAnchor="middle" y={-406} fill="#fff" style={label(43)}>{a}</T><T x={dx} textAnchor="middle" y={-346} fill="#fff" style={label(43)}>{b}</T></g>
);
const SceneG: React.FC<{t: number}> = ({t}) => {
  const t0 = at('L12'), u1 = seg(t, t0 - 0.1, t0 + 0.2), u2 = seg(t, on('L12', 'or', -0.1), on('L12', 'or', 0.2)), r = 14 + 84 * seg(t, t0, on('L12', 'way', 0.6));
  const who = [{x: 196, up: u1, seed: 5, a: 'BROKEN', b: 'PROMISE', color: '#c1121f', d: -1}, {x: 740, up: u2, seed: 3, a: 'THE ONLY', b: 'WAY', color: '#1d6fa5', d: 1}];
  return (
    <Room wall="#f2cf3b" floor="#c79a63">
      <Co id="openai" x={CX} y={F} scale={S} pose="hips" bodyDy={breath(t)} turn={0.5 * Math.sin(t * 2)} />
      <Bubble x={CX} y={F - 285 * S} r={r} t={t} />
      {who.map((w, i) => { const p: Place = {x: w.x, y: F, s: 1}, hx = w.x - w.d * -62, hy = lerp(960, 838, w.up) - 8 * Math.abs(Math.sin(t * 6)) * w.up;
        return <g key={i}><Sign x={hx} dx={w.d * -62} hy={hy} up={t + i} a={w.a} b={w.b} color={w.color} />
          <Character def={anon(w.seed, {hair: i ? 'none' : 'short', glasses: undefined, outfit: {kind: i ? 'suit' : 'hoodie', color: i ? '#2b2b2e' : '#b9babd', tie: INK}})} x={w.x} y={F} scale={1} turn={-0.5 * w.d} look={-w.d} expr={i ? (w.up > 0.5 ? 'smug' : 'neutral') : 'angry'} blink={blink(t, i + 3)}
            pose={w.d > 0 ? {...resolvePose('idle'), R: frontR(p, hx, hy)} : {...resolvePose('idle'), L: frontL(p, hx, hy)}} bodyDy={0} /></g>; })}
    </Room>
  );
};
const SceneH: React.FC<{t: number}> = ({t}) => {
  const press = on('L13', 'subscribe', 0.3), show = on('L13', 'full'), pick = on('L13', 'then'), d = t > press && t < press + 0.16 ? 14 : 0, done = t > press + 0.1;
  const u = seg(t, press - 0.3, press) * (1 - seg(t, press + 0.3, press + 0.65)), hx = lerp(1300, 640, u), hy = lerp(1130, 1010, u) + d;
  return (
    <Room wall="#8d5a86" floor="#c79a63">
      <TV x={CX} y={715} s={0.86} screen={t > show ? '#7a4a42' : '#22252c'}>
        {t < pick && <T y={70} textAnchor="middle" fill="#ffd23f" style={label(200)} transform={`scale(${pop(t, at('L13') + 0.1)}) rotate(${5 * Math.sin(t * 4)})`}>?</T>}
        {t > pick && t < show && [['BROKEN', 'PROMISE', '#c1121f'], ['THE ONLY', 'WAY', '#1d6fa5']].map(([a, b, c], i) => <g key={a} transform={`translate(${i ? 146 : -146} 0) rotate(${i ? 3 : -3}) scale(${pop(t, pick + i * 0.18)})`}><rect x={-130} y={-90} width={260} height={180} rx={14} fill={c} {...st} /><T y={-8} textAnchor="middle" fill="#fff" style={label(50)}>{a}</T><T y={52} textAnchor="middle" fill="#fff" style={label(50)}>{b}</T></g>)}
        {t > show && <g transform={`scale(${pop(t, show)})`}>
          <rect x={-306} y={120} width={612} height={76} fill="#5a3a33" />
          <g transform="translate(110 170) scale(0.52)"><BoxBig t={t} fire={1} hit={t - show < 1 ? Math.exp(-(t - show) * 5) : 0} banner={-1} /></g>
          <Co id="openai" x={-140} y={178} scale={0.62} turn={0.6} pose="shrug" bodyDy={breath(t)} />
        </g>}
      </TV>
      <Burst t={t} t0={show + 0.1} x={CX} y={720} />
      <g transform={`translate(${CX} ${1040 + d}) scale(${pop(t, at('L13') - 0.1)})`}>
        <rect x={-250} y={-58 + 16 - d} width={500} height={116} rx={58} fill="#5e0f14" {...st} />
        <rect x={-250} y={-58} width={500} height={116} rx={58} fill={done ? '#2d8a56' : '#e02f2f'} {...st} strokeWidth={9} />
        <T y={21} textAnchor="middle" fill="#fff" style={label(62)}>{done ? 'SUBSCRIBED' : 'SUBSCRIBE'}</T>
      </g>
      {u > 0.01 && <g transform={`translate(${hx} ${hy + 40}) rotate(-24)`}><path d="M60 -44 L900 -78 V84 L60 46Z" fill="#2b2b2e" {...st} strokeWidth={10} /><path d="M34 -40 L66 -46 L66 48 L34 42Z" fill="#fff" {...st} />
        <path d="M36 -36 Q-8 -50 -20 -26 H-84 Q-104 -26 -104 -10 Q-104 6 -84 6 H-26 Q-22 46 36 38Z" fill="#fff" {...st} strokeWidth={9} /></g>}
    </Room>
  );
};

// ---------- the edit ----------
const w = '#fff', red = '#ff6b6b', rew0 = on('L3', 'donation', 0.15);
const shots: Shot[] = [
  {from: 0, C: SceneA, cam: (t) => vshake(vpush({...HOME, zoom: 1.04}, t, 0, 4.4, 0.06), t, on('L1', 'forty'), 9)},
  {from: at('L2') - 0.15, C: SceneA, cam: (t) => vshake(vpush({x: 545, y: 790, zoom: 1.12}, t, at('L2'), at('L3'), 0.06), t, on('L2', 'non', -0.05))},
  {from: at('L3') - 0.05, C: SceneA},
  {from: at('L4') - 0.2, C: SceneB, cam: (t) => vpush(HOME, t, at('L4'), at('L5'), 0.05)},
  {from: at('L5') - 0.1, C: SceneB, cam: (t) => vpush(HOME, t, at('L5'), at('L6'), 0.05)},
  {from: at('L6') - 0.2, C: SceneC, cam: (t) => vshake(vpush(HOME, t, at('L6'), at('L6') + 2, 0.05), t, on('L6', 'billions'), 10), whip: true},
  {from: at('L7') - 0.2, C: SceneD, whip: true},
  {from: at('L8') - 0.05, C: SceneD, cam: (t) => vshake(HOME, t, on('L8', 'capped'), 9)},
  {from: at('L9') - 0.2, C: SceneE, cam: (t) => vpush(HOME, t, at('L9'), at('L10'), 0.06), whip: true},
  {from: at('L10') - 0.2, C: SceneF, cam: (t) => vshake(vpush(HOME, t, at('L10'), at('L11'), 0.06), t, on('L10', 'a'), 10), whip: true},
  {from: at('L11') - 0.05, C: SceneF, cam: (t) => vshake(vpush(HOME, t, at('L11'), at('L11') + 1, 0.06), t, on('L11', 'would', 0.3), 10)},
  {from: at('L12') - 0.2, C: SceneG, whip: true},
  {from: at('L13') - 0.15, C: SceneH, cam: (t) => vpush(HOME, t, at('L13'), at('L13') + 4, 0.04)},
];
const YEARS = Array.from({length: 12}, (_, i): Fig => ({from: i ? rew0 + i * 0.16 : at('L3') - 0.05, to: i === 11 ? at('L4') - 0.2 : rew0 + (i + 1) * 0.16, at: at('L3') - 0.05, big: `${i > 0 && i < 11 ? '◀◀ ' : ''}${2026 - i}`, color: w}));
const figs: Fig[] = [
  {from: -0.3, to: on('L1', 'forty'), big: '$45 BILLION', color: w, size: 116},
  {from: on('L1', 'forty'), to: at('L3') - 0.05, big: '$45 BILLION', sub: 'expected burn in 2026 (reported)', size: 124},
  ...YEARS,
  {from: at('L4') - 0.05, to: at('L5') - 0.1, big: '2015', color: w, y: 390},
  {from: on('L6', 'billions'), to: at('L7') - 0.2, big: 'BILLIONS', color: red},
  {from: on('L7', '2019'), to: at('L8') - 0.05, big: '2019', color: w, y: 390},
  {from: on('L8', 'hundred'), to: at('L9') - 0.2, big: 'CAP: ×100', color: red, sub: 'first-round investors'},
  {from: at('L9'), to: on('L9', 'by'), big: 'AND THE BOX?', color: w, size: 104},
  {from: on('L9', 'by'), to: on('L9', '133'), big: 'BY 2021: ?', color: w, size: 104},
  {from: on('L9', '133'), to: at('L10') - 0.2, big: '$133 MILLION', sub: 'by 2021 (promised: $1 billion)', size: 108},
  {from: on('L10', '123'), to: on('L10', 'a'), big: '$123 MILLION', sub: '$45 billion ÷ 365', size: 108},
  {from: on('L10', 'a'), to: at('L11') - 0.05, big: 'A DAY', sub: '$123 million', color: red, size: 140},
  {from: on('L11', 'one'), to: at('L12') - 0.2, big: '≈ 1 DAY', color: red},
  {from: on('L13', 'decide'), to: on('L13', 'full'), big: 'YOU DECIDE', color: w, size: 104},
  {from: on('L13', 'full'), to: 999, big: 'THE FULL STORY', size: 96},
];
const hits = [on('L1', 'forty'), on('L2', 'non'), on('L5', 'one'), on('L6', 'billions'), on('L8', 'capped'), on('L9', 'total'), on('L10', 'a'), on('L11', 'one'), on('L13', 'full')];
export const Short006S6: React.FC<{guide?: boolean}> = ({guide}) => <ShortEdit tm={timing} shots={shots} figs={figs} hits={hits} guide={guide} />;
