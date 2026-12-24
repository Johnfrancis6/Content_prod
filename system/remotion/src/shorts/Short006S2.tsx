// Short 2 of 006-openai: "The two price tags". One key object: the price tag hanging over each company; one falls, then climbs back.
// Ages fast: recheck the closes, the market value and OpenAI's round on publication day (SF01, SF03, F038).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from '../characters/Character';
import {blink, breath, clamp, ease, keys, lerp, mixPose, seg} from '../characters/anim';
import {jump} from '../characters/actions';
import {byId} from '../characters/cast';
import {resolvePose} from '../characters/library';
import {CharacterLook} from '../characters/look';
import {anon} from '../characters/plain';
import {INK} from '../characters/style';
import {CX, Captions, Co, Figure, Guide, HOME, Line, Place, VCam, VCamera, VH, VW, frontL, frontR, onWord, near, pop, vpush, vshake, withR} from './kit';
import {Audience, Burst, Dollar, F, Note, Room, Sign, label, st} from './sets';
import {T, byLang} from './lang';
import timingEn from './Short006S2.timing.json';
import timingFr from './Short006S2.fr.timing.json';

const timing = byLang(timingEn, timingFr);
const LINES = timing.lines as Line[];
const ln = (id: string) => LINES.find((l) => l.id === id)!;
const at = (id: string) => ln(id).start;
const on = (id: string, word: string, d = 0) => onWord(ln(id), word, d);
const AN = '#d97757', OA = '#10a37f', XO = 246, XA = 690;
const open2 = {L: {a: 70, b: 55, hand: 'open' as const}, R: {a: 70, b: 55, hand: 'open' as const}, lean: 0};

// ---------- the price tag on its string ----------
const Tag: React.FC<{x: number; y: number; r?: number; text: string; sub?: string; fill?: string; w?: number; size?: number}> = ({x, y, r = 0, text, sub, fill = '#ffd23f', w = 380, size = 62}) => (
  <g transform={`translate(${x} ${y}) rotate(${r} 0 -700)`}>
    <path d="M0 -1200 V-84" {...st} strokeWidth={6} /><path d={`M-46 -56 L0 -100 L46 -56 L${w / 2} -48 V62 L${-w / 2} 66 V-52Z`} fill={fill} {...st} /><circle cy={-66} r={10} fill="#33415f" {...st} strokeWidth={5} />
    <T y={sub ? 12 : 26} textAnchor="middle" fill={INK} style={label(size)}>{text}</T>{sub && <T y={50} textAnchor="middle" fill={INK} style={label(30)}>{sub}</T>}
  </g>
);
// ---------- OpenAI's glass jar: filled a little over half, the figure stays out of it ----------
const Jar: React.FC<{x: number; y: number; fill: number; s?: number}> = ({x, y, fill, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <clipPath id={`jar${x}`}><path d="M-104 -250 H104 V-20 Q104 0 84 0 H-84 Q-104 0 -104 -20Z" /></clipPath>
    <path d="M-104 -250 H104 V-20 Q104 0 84 0 H-84 Q-104 0 -104 -20Z" fill="#dff2f5" {...st} />
    <g clipPath={`url(#jar${x})`}>{Array.from({length: Math.round(30 * fill)}, (_, i) => <Note key={i} x={-86 + ((i * 53) % 172)} y={-14 - i * 7.6} r={((i * 37) % 50) - 25} s={1.05} />)}</g>
    <path d="M-116 -262 H116 V-240 H-116Z" fill="#9fb7bd" {...st} /><path d="M-78 -214 V-60" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
    <path d="M104 -238 H128" {...st} strokeWidth={6} />
  </g>
);

// ---------- A: two weeks, side by side (L1, L2) ----------
const SceneA: React.FC<{t: number}> = ({t}) => {
  const u = on('L1', 'two'), up = seg(t, 0.1, u), o = on('L1', 'openai'), q = at('L2'), j = jump(t, u, 80), hop = t > u && t < u + 1.4;
  const oa: Place = {x: XO, y: F, s: 0.78}, beg = {...resolvePose('idle'), R: frontR(oa, XO + 128, 900, 'open')};
  return (
    <Room wall="#4d5f91" floor="#7f8ea3">
      <path d={`M${CX} -700 V1050`} stroke="#ffffff33" strokeWidth={8} strokeDasharray="26 22" />
      <Tag x={XA} y={lerp(900, 560, up)} r={2 * Math.sin(t * 2.4)} text="> $2T" sub="18 Dec close" fill="#ffb59b" w={330} size={80} />
      <Co id="anthropic" x={XA} y={F + (hop ? j.dy * 0.78 : 0)} scale={0.78} pose={hop ? j.pose : t > u + 1.3 && t < q ? 'idle' : mixPose('idle', open2, seg(t, q + 0.3, q + 0.7))} feet={hop ? j.feet : undefined} bodyDy={hop ? j.bodyDy : breath(t, 2)} turn={-0.4 * seg(t, q, q + 0.4)} />
      <Co id="openai" x={XO} y={F} scale={0.78} pose={mixPose('idle', beg, seg(t, o, o + 0.4))} bodyDy={breath(t)} turn={0.5 * seg(t, q, q + 0.4)} tilt={-6 * seg(t, o, o + 0.5)} fx={[{kind: 'question', t: t - q - 0.2, until: 9}]} />
      {t > o && <g opacity={seg(t, o, o + 0.25)}><Sign x={XO} y={585} w={350} text="STILL RAISING" size={39} /></g>}
      <Burst t={t} t0={u} x={XA} y={640} />
    </Room>
  );
};

// ---------- C: public = shares for anyone + open books (L3) ----------
const Book: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y})`} {...st}><path d={`M0 -88 Q${-90 * k} -112 ${-190 * k} -92 V84 Q${-90 * k} 66 0 90Z`} fill="#fffaf0" /><path d={`M0 -88 Q${90 * k} -112 ${190 * k} -92 V84 Q${90 * k} 66 0 90Z`} fill="#fffaf0" />
    {k > 0.9 && <g strokeWidth={6} stroke="#8b949e"><path d="M-160 -56 H-40 M-160 -24 H-60 M-160 8 H-40 M-160 40 H-80" /><path d="M44 48 V10 M80 48 V-14 M116 48 V-40 M152 48 V-62" stroke={AN} strokeWidth={18} strokeLinecap="butt" /></g>}</g>
);
const SceneC: React.FC<{t: number}> = ({t}) => {
  const a = on('L3', 'anyone'), b = on('L3', 'everyone'), an: Place = {x: CX, y: F - 130, s: 0.86}, k = seg(t, b, b + 0.5), bell = at('L3') + 0.5;
  const pose = t > b - 0.3 ? mixPose('idle', {...resolvePose('idle'), L: frontL(an, CX - 186, 790), R: frontR(an, CX + 186, 790)}, seg(t, b - 0.3, b + 0.2)) : 'idle';
  return (
    <Room wall="#e0b48c" floor="#b98d5c">
      <Sign x={CX} y={440} w={560} text="STOCK MARKET" size={62} />
      <path d={`M${CX - 250} ${F - 130} H${CX + 250} V${F + 4} H${CX - 250}Z`} fill="#7b4b2a" {...st} />
      <Co id="anthropic" x={an.x} y={an.y} scale={an.s} pose={pose} bodyDy={breath(t)} />
      {t < b && <g transform={`translate(${CX + 180} 620) rotate(${20 * Math.exp(-Math.max(0, t - bell) * 2.5) * Math.sin((t - bell) * 20) * (t > bell ? 1 : 0)})`} {...st}><path d="M0 -70 V-40" /><path d="M-58 52 Q-44 30 -44 -4 Q-40 -46 0 -46 Q40 -46 44 -4 Q44 30 58 52Z" fill="#ffd23f" /><circle cy={62} r={12} fill="#c98a1b" /></g>}
      {t > b - 0.1 && <Book x={CX} y={790} k={k} />}
      {[0, 1, 2, 3].map((i) => { const x = [70, 250, 660, 850][i], s = 0.66, fl = i > 1, c: Place = {x, y: F + 50, s, flip: fl}, kk = seg(t, a + i * 0.18, a + 0.35 + i * 0.18), hx = x + (fl ? -78 : 78), hy = lerp(1040, 975, kk);
        return <g key={i}><Character def={anon(150 + i * 4, {hair: (['none', 'bob', 'short', 'bun'] as const)[i], glasses: undefined})} view="profile" flip={fl} x={x} y={F + 50} scale={s} expr={kk > 0.8 ? 'happy' : 'neutral'} blink={blink(t, i)} bodyDy={breath(t, i)} pose={mixPose('idle', withR(near(c, hx, hy)), kk)} />
          {kk > 0.5 && <g transform={`translate(${hx} ${hy - 26}) rotate(${fl ? -6 : 6})`} {...st} strokeWidth={5}><rect x={-50} y={-34} width={100} height={62} fill="#ffb59b" /><T y={8} textAnchor="middle" fill={INK} stroke="none" style={label(26)}>SHARE</T></g>}</g>; })}
    </Room>
  );
};

// ---------- D: private = a closed door, a tag and a jar (L4) ----------
const SceneD: React.FC<{t: number}> = ({t}) => {
  const a = on('L4', 'wants'), b = on('L4', '1', -0.35), c = on('L4', 'mid'), oa: Place = {x: XO + 10, y: F, s: 0.96}, d = clamp((t - b) / 0.35), jx = 660;
  const drop = (i: number) => (t - a - 0.4 - i * 0.42) / 0.5, fill = 0.62 * seg(t, a + 0.6, c);
  return (
    <Room wall="#5f8f84" floor="#c79a63">
      <g opacity={1 - seg(t, b - 0.2, b)}><Sign x={XO + 10} y={lerp(60, 500, Math.pow(clamp((t - on('L4', 'private', -0.3)) / 0.3), 2))} w={350} text="PRIVATE" fill="#1f1f22" ink="#fff" size={66} r={-2} /></g>
      {t > b && <Tag x={XO + 10} y={lerp(-200, 540, d * d)} r={3 * Math.exp(-Math.max(0, t - b - 0.35) * 3) * Math.sin((t - b) * 12)} text="$1.25T" sub="asking price" fill="#a9e2cf" w={330} size={74} />}
      <Jar x={jx} y={F} fill={fill} s={1.35} />
      <T x={jx + 6} y={F - 372} textAnchor="middle" fill="#fff" style={{...label(44), paintOrder: 'stroke', stroke: INK, strokeWidth: 13, strokeLinejoin: 'round'}}>GOAL: $20B</T>
      <Co id="openai" x={oa.x} y={F} scale={oa.s} turn={0.6} bodyDy={breath(t)} tilt={-6 * seg(t, c, c + 0.4)} pose={mixPose(t < a + 0.4 ? mixPose('idle', 'crossed', seg(t, on('L4', 'private', -0.1), on('L4', 'private', 0.2))) : 'idle', t > c ? open2 : {...resolvePose('idle'), R: frontR(oa, 500, 880, 'open')}, t > c ? seg(t, c, c + 0.4) : seg(t, a, a + 0.4))} />
      {Array.from({length: 9}, (_, i) => { const u = drop(i); return u > 0 && u < 1 && t < c ? <Note key={i} x={jx - 60 + ((i * 47) % 120)} y={lerp(420, F - 200, u * u)} r={i * 40 + 120 * u} /> : null; })}
    </Room>
  );
};

// ---------- E: the tag falls 11 %, then climbs back (L5) ----------
const D0 = 155.07, CL: [number, string][] = [[155.07, '18 Dec'], [148.5, '21 Dec'], [137.85, '22 Dec'], [152.91, '23 Dec']]; // closes, SF03
const PYP = 18, yOf = (p: number) => 700 + (D0 - p) * PYP; // chart: pixels per dollar (axis does not start at zero: a price curve, not bars)
const SceneE: React.FC<{t: number}> = ({t}) => {
  const f0 = on('L5', 'drops'), f1 = on('L5', 'two', 0.1), g0 = on('L5', 'jumps'), g1 = on('L5', 'one');
  const u = keys(t, [[f0, 0], [f1, 2], [g0, 2], [g1, 3]]), xs = (q: number) => 130 + q * 225, i = Math.min(2, Math.floor(u)), p = lerp(CL[i][0], CL[i + 1][0], u - i), x = xs(u), y = yOf(p);
  const pts = CL.slice(0, i + 1).map(([v], k) => `${xs(k)} ${yOf(v)}`).concat(`${x} ${y}`), up = u > 2, fall = t > f0 && !up;
  return (
    <Room wall="#34436b" floor="#59698c">
      <path d="M70 560 V1070 H880" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      {CL.map(([v, d], k) => u >= k - 0.02 && <g key={d}><path d={`M${xs(k)} ${yOf(CL[k][0]) + 24} V1062`} stroke="#ffffff44" strokeWidth={5} strokeDasharray="12 12" /><T x={xs(k)} y={1118} textAnchor="middle" fill="#fff" style={label(34)}>{d}</T><T x={xs(k)} y={1156} textAnchor="middle" fill="#ffd23f" style={label(32)}>${v.toFixed(0)}</T></g>)}
      <path d={`M${pts.join(' L')}`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${(up ? pts.slice(0, 3) : pts).join(' L')}`} fill="none" stroke={t > f0 ? '#ff6b6b' : '#ffb59b'} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
      {up && <path d={`M${pts.slice(2).join(' L')}`} fill="none" stroke="#7be08a" strokeWidth={17} strokeLinecap="round" />}
      <Co id="anthropic" x={x} y={y - 8} scale={0.5} tilt={fall ? 14 : up ? -5 : 0} bodyDy={breath(t)} pose={fall ? mixPose('idle', 'cheer', seg(t, f0, f0 + 0.3)) : up ? mixPose('cheer', 'idle', seg(t, g1 + 0.5, g1 + 1)) : t > f1 ? 'cheer' : t < f0 ? mixPose('idle', open2, seg(t, on('L5', 'twist'), on('L5', 'twist', 0.3))) : 'idle'} shadow={false} fx={[{kind: 'exclaim', t: t - on('L5', 'twist'), until: 1.3}]} />
    </Room>
  );
};

// ---------- F: sixty billion (L6): it feeds its own fire ----------
const SceneF: React.FC<{t: number}> = ({t}) => {
  const a = at('L6'), an: Place = {x: 235, y: F, s: 0.98}, c = (((t - a) * 1.25) % 1 + 1) % 1, th = seg(c, 0.1, 0.55) * (1 - seg(c, 0.72, 1));
  const p1 = withR(near(an, 268, 930), -3), p2 = withR(near(an, 400, 850, c > 0.55 ? 'open' : 'fist'), 5), fl = (k: number) => 1 + 0.12 * Math.sin(t * 13 + k * 2) + 0.06 * Math.sin(t * 23 + k);
  return (
    <Room wall="#6b3f3a" floor="#4d322d">
      <ellipse cx={660} cy={F + 6} rx={200} ry={34} fill="#2a1a17" {...st} />
      {[[0, 170, 400, '#e63917'], [1, 120, 290, '#ff9f1c'], [2, 66, 170, '#ffe66d']].map(([k, w, h, col]) => { const H = (h as number) * fl(k as number), W = w as number; return <path key={k} transform={`translate(660 ${F})`} d={`M${-W} 0 C${-W * 1.25} ${-H * 0.45} ${-W * 0.3} ${-H * 0.5} ${12 * Math.sin(t * 9)} ${-H} C${W * 0.35} ${-H * 0.55} ${W * 1.3} ${-H * 0.42} ${W} 0Z`} fill={col as string} stroke={k ? 'none' : INK} strokeWidth={8} strokeLinejoin="round" />; })}
      <path d={`M500 ${F + 18} L820 ${F - 14} M510 ${F - 16} L812 ${F + 20}`} stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d={`M500 ${F + 18} L820 ${F - 14} M510 ${F - 16} L812 ${F + 20}`} stroke="#8a5a33" strokeWidth={26} strokeLinecap="round" />
      <Co id="anthropic" view="profile" x={an.x} y={F} scale={an.s} pose={mixPose(p1, p2, th)} bodyDy={breath(t)} prop={c < 0.55 ? 'banknotes' : null} />
      {c > 0.55 && [0, 1, 2].map((i) => { const u = (c - 0.55) / 0.35; return u < 1 ? <Note key={i} x={lerp(400, 600 + i * 40, u)} y={850 - 70 * Math.sin(Math.PI * u) + 80 * u - i * 10} r={i * 50 + 170 * u} /> : null; })}
    </Room>
  );
};

// ---------- G: your last dime (L7) ----------
const SceneG: React.FC<{t: number}> = ({t}) => {
  const a = at('L7'), sw = Math.sin((t - a) * 2.2), cx = CX + 62 * sw * seg(t, a + 0.5, a + 1), k = seg(t, a + 0.1, a + 0.5);
  return (
    <Room wall="#8c5b7f" floor="#c79a63">
      {([['openai', XO - 6, OA], ['anthropic', XA + 6, AN]] as const).map(([id, x, col], i) => { const c: Place = {x, y: F, s: 0.9}, hx = i ? x - 104 : x + 104; return <g key={id}><Co id={id} x={x} y={F} scale={0.9} turn={i ? -0.5 : 0.5} tilt={i ? -3 * sw : -3 * sw} bodyDy={breath(t, i)} pose={mixPose('idle', i ? {...resolvePose('idle'), L: frontL(c, hx, 880, 'open')} : {...resolvePose('idle'), R: frontR(c, hx, 880, 'open')}, k)} /><path d={`M${x - 70} ${F + 16} H${x + 70}`} stroke={col} strokeWidth={14} strokeLinecap="round" /></g>; })}
      <g transform={`translate(${cx} ${lerp(550, 580, k)}) scale(${pop(t, a)})`}><g transform={`scale(${Math.cos(t * 2.6) * 0.25 + 0.85} 1)`}><circle r={92} fill="#d5dbe1" {...st} strokeWidth={10} /><circle r={72} fill="none" stroke="#8b949e" strokeWidth={6} /><T y={2} textAnchor="middle" fill={INK} style={label(50)}>ONE</T><T y={44} textAnchor="middle" fill={INK} style={label(42)}>DIME</T></g></g>
    </Room>
  );
};

// ---------- H: next Short (L8): the presenter of S3 and his dollar ----------
const SceneH: React.FC<{t: number}> = ({t}) => {
  const a = at('L8') + 0.35, k = seg(t, a, a + 0.3), c: Place = {x: 290, y: F + 30, s: 1.08};
  return (
    <Room wall="#3f5f80" floor="#c79a63">
      <Character def={byId('blase')} x={c.x} y={c.y} scale={c.s} turn={0.2} look={0.4} expr={k > 0.5 ? 'happy' : 'smug'} blink={blink(t, 5)} bodyDy={breath(t)} prop={null} drawStyle="sticker2" pose={mixPose('idle', {...resolvePose('idle'), R: frontR(c, 550, 810, 'open')}, k)} />
      {k > 0 && <Dollar x={610} y={700 + 6 * Math.sin(t * 4)} r={118 * k} />}
    </Room>
  );
};

// ---------- the edit ----------
type Sh = {from: number; C: React.FC<{t: number}>; cam: (t: number) => VCam; whip?: boolean};
const SHOTS: Sh[] = [
  {from: 0, C: SceneA, cam: (t) => vshake(vpush(HOME, t, 0, at('L2'), 0.04), t, on('L1', 'two'), 9)},
  {from: at('L3') - 0.2, C: SceneC, cam: (t) => vpush(HOME, t, at('L3'), at('L4'), 0.05), whip: true},
  {from: at('L4') - 0.2, C: SceneD, cam: (t) => vshake(HOME, t, on('L4', '1', -0.35) + 0.35, 9), whip: true},
  {from: at('L5') - 0.2, C: SceneE, cam: (t) => t < on('L5', 'eleven', 0.2) ? {x: lerp(330, HOME.x, seg(t, on('L5', 'drops', -0.3), on('L5', 'eleven', 0.2))), y: lerp(690, HOME.y, seg(t, on('L5', 'drops', -0.3), on('L5', 'eleven', 0.2))), zoom: lerp(1.5, 1, seg(t, on('L5', 'drops', -0.3), on('L5', 'eleven', 0.2)))} : vshake(HOME, t, on('L5', 'two', 0.1), 14), whip: true},
  {from: at('L6') - 0.15, C: SceneF, cam: (t) => vpush(HOME, t, at('L6'), at('L7'), 0.06)},
  {from: at('L7') - 0.2, C: SceneG, cam: () => HOME, whip: true},
  {from: at('L8') - 0.15, C: SceneH, cam: () => HOME},
];
export const Short006S2: React.FC<{guide?: boolean}> = ({guide}) => {
  const t = useCurrentFrame() / timing.fps, L = at;
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].from) i++;
  const s = SHOTS[i], n = SHOTS[i + 1], H = 0.15;
  let offset = 0, blur = 0;
  if (n?.whip && t > n.from - H) { const k = ease((t - n.from + H) / H); offset = -VW * 0.9 * k; blur = 50 * k; }
  if (s.whip && t < s.from + H) { const k = 1 - Math.pow(1 - (t - s.from) / H, 3); offset = VW * 0.9 * (1 - k); blur = 50 * (1 - k); }
  const fig = (from: number, to: number, big: string, o: {sub?: string; color?: string; size?: number; y?: number} = {}) => t >= from && t < to ? <Figure t={t} at={from} big={big} {...o} /> : null;
  return (
    <AbsoluteFill style={{background: '#222'}}>
      <CharacterLook.Provider value="sticker3">
        <svg viewBox={`0 0 ${VW} ${VH}`} width={VW} height={VH}>
          <defs><filter id="whip" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${blur} 0`} /></filter></defs>
          <g filter={blur > 0.5 ? 'url(#whip)' : undefined}><VCamera cam={s.cam(t)} offset={offset}><s.C t={t} /></VCamera><Audience t={t} hits={[on('L1', 'two'), on('L4', 'private'), on('L5', 'two', 0.1), on('L5', 'one'), on('L6', 'sixty')]} /></g>
          {t < L('L2') - 0.05 && <Figure t={t + 0.3} at={0} big="$2 TRILLION" y={385} size={116} />}
          {fig(L('L2'), L('L3') - 0.2, 'SAME BUSINESS?', {color: '#fff', y: 380, size: 92})}
          {fig(on('L4', "wasn't"), L('L5') - 0.2, 'NOT FULL', {sub: 'as of 16 Dec 2026', color: '#ff6b6b', y: 358, size: 84})}
          {fig(on('L5', 'eleven'), on('L5', 'jumps'), '−11%', {sub: 'in 2 days (closing prices)', color: '#ff6b6b', y: 380, size: 120})}
          {fig(on('L5', 'eleven#2'), L('L6') - 0.15, '+11%', {sub: 'the next day, 23 Dec 2026', color: '#7be08a', y: 380, size: 120})}
          {fig(on('L6', 'sixty'), L('L7') - 0.2, '$60 BILLION', {sub: 'in 2027? (Citi, TD Cowen, BofA)', y: 380, size: 110})}
          {fig(L('L7') + 0.1, L('L8') - 0.15, 'WHOSE DIME?', {sub: 'tell me in the comments', y: 390, size: 104})}
          {fig(L('L8') + 0.2, 999, 'NEXT SHORT', {color: '#fff', y: 385, size: 90})}
          <Captions t={t} lines={LINES} />
          {guide && <Guide />}
        </svg>
      </CharacterLook.Provider>
    </AbsoluteFill>
  );
};
