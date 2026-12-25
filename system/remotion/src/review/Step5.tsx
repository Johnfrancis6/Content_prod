// Style review, step 5 (party: the guests talk, the main characters are behind them), voice of 007 13:44.3 to 13:53.3.
// Two black-and-white guests gossip in front, sharp; ASML and Bob are behind, a little blurred. On "And Bob", one light zoom and
// reframing between the two guests, the focus passes from them to the main characters. Set D2 dressed for the evening, a stand-in.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Camera, Layer, move, push} from '../camera/camera';
import {blink, breath, clamp, keys, lerp, mixPose, perform, seg} from '../characters/anim';
import {byId} from '../characters/cast';
import {Character} from '../characters/Character';
import {company} from '../characters/company';
import {CharacterLook} from '../characters/look';
import {anon, reachTo, toLocal} from '../characters/plain';
import {ArmPose, Pose} from '../characters/types';
import {Element, FinalDefs, FinalLook} from '../v3/kit';
import {Finish7} from '../v3/fin007';

const T0 = 824.3, FOCUS = [828.35, 829.75];
const asml = company('asml'), bob = byId('cn-engineer');
const left = anon(201, {hair: 'none', outfit: {kind: 'suit', color: '#2b2b2e'}} as any), right = anon(202, {hair: 'bun', glasses: undefined, outfit: {kind: 'dress', color: '#b9babd'}} as any);
const GUESTS: [number, number, number, number, boolean, number][] = [ // seed, x, y, scale, dim, turn
  [301, 80, 800, 0.5, true, 0.6], [302, 215, 806, 0.5, true, -0.6], [303, 560, 770, 0.45, true, 0.6], [304, 672, 776, 0.46, true, -0.6],
  [305, 1270, 772, 0.46, true, 0.6], [306, 1385, 768, 0.45, true, -0.6], [307, 1640, 806, 0.5, true, 0.5], [308, 1790, 800, 0.5, true, -0.6]];
const A = {x: 800, y: 900, s: 0.74}, B = {x: 1096, y: 904, s: 0.74};
const armAt = (wx: number, wy: number, c: {x: number; y: number; s: number}, side: 'L' | 'R', hand: any = 'fist'): ArmPose => {
  const [lx, ly] = toLocal(wx, wy, c); return reachTo(side === 'L' ? 402 - lx : lx, ly, {hand, over: false});
};
const Shadow: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <ellipse cx={x} cy={y + 3} rx={92 * s} ry={14 * s} fill="#0c0a1c" opacity={0.4} />;
const Bulbs: React.FC<{y: number; sag: number; n: number; t: number; k: number}> = ({y, sag, n, t, k}) => {
  const p = (i: number) => { const u = i / n, w = (u * 3) % 1; return [-150 + 2220 * u, y + sag * 4 * w * (1 - w)]; };
  const pts = Array.from({length: n * 4 + 1}, (_, i) => p(i / 4));
  return <><path d={'M' + pts.map((q) => q.join(' ')).join(' L')} fill="none" stroke="#17181c" strokeWidth={5} />{Array.from({length: n}, (_, i) => { const [x, yy] = p(i + 0.5), c = ['#ffd95e', '#ff8f6b', '#8fd6ff'][(i + k) % 3]; return <g key={i}><circle cx={x} cy={yy + 14} r={34} fill={c} opacity={0.2 + 0.05 * Math.sin(t * 1.5 + i * 2)} /><circle cx={x} cy={yy + 14} r={12} fill={c} stroke="#17181c" strokeWidth={4} /></g>; })}</>;
};

const Scene: React.FC<{t: number}> = ({t}) => {
  const f = seg(t, FOCUS[0], FOCUS[1]), far = 4.5 * (1 - f), near = 11 * f;
  // Bob holds out his invitation; ASML stops him on "can't"; the stamp falls on "export bans"
  const give = seg(t, 827.9, 828.6), sag = seg(t, 832.6, 833.0);
  const ex = lerp(B.x - 58, 1022, give), ey = lerp(796, 776, give) + 14 * sag;
  const bPose: Pose = {...mixPose('idle', 'idle', 0), L: armAt(ex + 44, ey + 6, {...B, y: B.y + breath(t, 3) * B.s}, 'L')};
  const a = perform(t, [{t: 828.75, pose: 'stop', hold: 1.5}, {t: 831.2, pose: 'shrug', hold: 1.0}]);
  const st = clamp((t - 832.4) / 0.14);
  // the guests: one tells, the other answers and looks back at Bob
  const l = perform(t, [{t: 824.7, pose: 'explain', hold: 1.0}]), r = perform(t, [{t: 826.7, pose: 'shrug', hold: 0.9}]);
  return (
    <>
      <g filter={far > 0.15 ? 'url(#far5)' : undefined}>
        <Layer depth={0.85}>
          <image href={staticFile('v3/review_D2.png')} x={-150} y={-84} width={2220} height={1249} />
          <rect x={-400} y={-400} width={2800} height={1900} fill="#1b1450" opacity={0.58} />
          <ellipse cx={960} cy={905} rx={720} ry={150} fill="#ffcf7a" opacity={0.2} />
          <Bulbs y={70} sag={95} n={21} t={t} k={0} /><Bulbs y={190} sag={80} n={18} t={t} k={1} />
        </Layer>
        <Layer>
          {GUESTS.map(([seed, x, y, s, dim, turn], i) => <g key={seed}><Shadow x={x} y={y} s={s} /><Character def={anon(seed, {dim})} x={x} y={y} scale={s} turn={turn} look={turn} pose={i % 3 === 1 ? 'explain' : 'idle'} expr={i % 2 ? 'happy' : 'neutral'} tilt={2.5 * Math.sin(t * 1.3 + i * 2)} bodyDy={breath(t, i)} blink={blink(t, i + 20)} prop={i % 3 === 1 ? null : 'cocktail'} /></g>)}
          <Shadow {...A} /><Shadow {...B} />
          <Character def={asml} x={A.x} y={A.y} scale={A.s} turn={0.6} pose={a.pose} tilt={a.tilt} headDy={a.headDy} bodyDy={breath(t, 1)} prop={null} />
          <Character def={bob} x={B.x} y={B.y} scale={B.s} turn={-0.6} look={keys(t, [[829.0, -0.8], [832.4, -0.8], [832.6, -0.5]])} pose={bPose} tilt={keys(t, [[832.5, 0], [832.9, 6]])} bodyDy={breath(t, 3)} expr={t < 829.1 ? 'happy' : t < 832.45 ? 'worried' : 'sad'} blink={blink(t, 4)} prop={null} />
          <g transform={`translate(${ex} ${ey}) rotate(${-4 - 8 * sag})`} stroke="#17181c" strokeWidth={5} strokeLinejoin="round">
            <rect x={-52} y={-34} width={104} height={68} rx={5} fill="#fffdf6" /><path d="M-52 -32 L0 8 L52 -32" fill="none" />
            {st > 0 && <g transform={`rotate(-9) scale(${lerp(1.7, 1, st)})`} opacity={st}><rect x={-49} y={-19} width={98} height={38} rx={5} fill="#fffdf6" stroke="#d8362f" /><text y={5} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={14} fill="#d8362f" stroke="none">NO EXPORT</text></g>}
          </g>
        </Layer>
      </g>
      <g filter={near > 0.15 ? 'url(#near5)' : undefined}>
        <Layer depth={1.5}>
          <Character def={left} x={330 - 95 * f} y={1260} scale={2.1} turn={keys(t, [[827.2, 0.7], [827.6, 0.45]])} look={0.8} pose={l.pose} tilt={l.tilt} headDy={l.headDy} bodyDy={breath(t, 5)} expr={t < 826.4 ? 'smug' : 'happy'} blink={blink(t, 8)} prop={null} />
          <Character def={right} x={1590 + 95 * f} y={1270} scale={2.1} turn={-0.7} look={keys(t, [[825.3, -0.8], [825.5, -0.3], [826.3, -0.3], [826.5, -0.8]])} pose={r.pose} tilt={r.tilt} headDy={r.headDy} bodyDy={breath(t, 6)} expr={t < 825.3 ? 'neutral' : t < 826.6 ? 'surprised' : 'skeptic'} blink={blink(t, 9)} prop={null} />
        </Layer>
      </g>
      <Layer>
        <Element e={{t: 'qb', x: 0, y: 0, at: 824.8, until: 826.4, text: 'Look, Bob is here!', dash: true, size: 46, anim: 'fade', dur: 0.15} as any} t={t} ox={640} oy={150} />
        <Element e={{t: 'qb', x: 0, y: 0, at: 826.65, until: 828.35, text: 'Who invited him?', size: 46, anim: 'fade', dur: 0.15} as any} t={t} ox={1270} oy={150} />
      </Layer>
      <defs><filter id="far5" filterUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><feGaussianBlur stdDeviation={far} /></filter><filter id="near5" filterUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><feGaussianBlur stdDeviation={near} /></filter></defs>
    </>
  );
};

export const Step5: React.FC = () => {
  const t = useCurrentFrame() / 30, W = {x: 960, y: 540, zoom: 1}, M = {x: 966, y: 690, zoom: 1.5};
  const cam = t < FOCUS[0] ? push(W, t, T0, FOCUS[0] + 1, 0.03) : move({...W, zoom: push(W, FOCUS[0], T0, FOCUS[0] + 1, 0.03).zoom}, M, t, FOCUS[0], FOCUS[1] + 0.1);
  return (
    <AbsoluteFill style={{background: '#111'}}>
      <Img src={staticFile('v3/review_D2.png')} style={{display: 'none'}} />
      <FinalLook.Provider value={true}><Finish7.Provider value={true}><CharacterLook.Provider value="sticker3">
        <Camera cam={cam}><FinalDefs /><Scene t={t} /></Camera>
      </CharacterLook.Provider></Finish7.Provider></FinalLook.Provider>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(10,8,20,0.3) 100%)'}} />
    </AbsoluteFill>
  );
};
