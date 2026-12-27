// Trial (Franco, 2026-12-27): the 009 baker (4:01.3 to 4:13.3) with the same people, words and camera, in a lit 3D set (set.py). Not used by any film.
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {Camera, camKeys} from '../../camera/camera';
import {CharacterLook} from '../../characters/look';
import '../../fonts';
import '@fontsource/inter/800.css';
import {LIVE} from '../../v008/clock';
import {BAKER, Cake, G, boss} from '../../v009/props';
import {Pen} from '../../v009/sc2';
import {Layer, Person, T, clamp, lerp, rnd, s0, s1, seg, st, w} from '../../v009/lib';

const a = 'L04.01.01', b = 'L04.01.02', T0 = 241.3, LEN = 12.1, CUST = boss(33);
const Plate: React.FC<{n: string; blur?: number}> = ({n, blur = 0}) => <image href={staticFile(`${n}.png`)} x={-500} y={-300} width={3000} height={1500} style={blur > 0.2 ? {filter: `blur(${blur}px)`} : undefined} />;
const Contract: React.FC<{x: number; y: number; s: number; r: number; sign: number}> = ({x, y, s, r, sign}) => <G x={x} y={y} s={s} r={r}><rect x={-190} y={-250} width={380} height={500} rx={8} fill="#fff6e4" {...st(9)} /><T x={0} y={-186} z={48}>ORDER</T><path d="M-140 -150 H140" {...st(7, '#b9babd')} /><path d="M-130 190 H130" {...st(5)} />{sign > 0 && <path d="M-110 176 q24 -60 44 -8 t40 -12 t34 4 t60 -22" pathLength={1} strokeDasharray={`${sign} 1`} fill="none" {...st(8, '#2f62c9')} />}</G>;
/** Light on a flat drawing: a thin warm edge on the oven side (left), a soft brown shade on the other; the ink line stays. */
const Lit: React.FC<{id: string; children: React.ReactNode}> = ({id, children}) => <g filter={`url(#${id})`}>{children}</g>;
const Defs = () => <defs>
  <filter id="lit" x="-20%" y="-10%" width="140%" height="120%" colorInterpolationFilters="sRGB">
    <feColorMatrix in="SourceGraphic" result="warm" values="1 0 0 0 0  0 .965 0 0 0  0 0 .89 0 0  0 0 0 1 0" />
    <feOffset in="SourceAlpha" dx="-40" dy="-12" result="o1" /><feGaussianBlur in="o1" stdDeviation="24" result="o2" /><feComposite in="SourceAlpha" in2="o2" operator="out" result="side" />
    <feFlood floodColor="#6b3216" floodOpacity=".45" /><feComposite in2="side" operator="in" result="shade" />
    <feOffset in="SourceAlpha" dx="-4" dy="-3" result="r1" /><feFlood floodColor="#ffc873" floodOpacity=".9" /><feComposite in2="r1" operator="in" result="rim" />
    <feMerge><feMergeNode in="rim" /><feMergeNode in="warm" /><feMergeNode in="shade" /></feMerge>
  </filter>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="13" /></filter>
  <radialGradient id="fire"><stop offset="0" stopColor="#ff9a3c" stopOpacity=".6" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient>
  <linearGradient id="ray" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b8" stopOpacity=".42" /><stop offset="1" stopColor="#ffe9b8" stopOpacity="0" /></linearGradient>
</defs>;
const Scene: React.FC<{t: number; z: number}> = ({t, z}) => {
  const n = Math.floor(12 * seg(t, w(a, 'hundreds') - 0.2, w(a, 'cakes') + 0.7)), arr = seg(t, s0(a) - 0.2, w(a, 'walks') + 0.2), sig = seg(t, w(a, 'fixes'), w(a, 'price') + 0.3), cx = lerp(2150, 1330, arr), fl = 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 5.3);
  const blob = (x: number, y: number, rx: number, ry: number, o: number) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#2a0f04" opacity={o} filter="url(#soft)" />;
  return <><Defs /><Layer depth={0.8}><Plate n="back" blur={2.4 * clamp(z - 1.05)} /><circle cx={205} cy={585} r={330} fill="url(#fire)" opacity={fl} style={{mixBlendMode: 'screen'}} />
    <path d="M1060 330 L1440 330 L960 1130 L330 1130Z" fill="url(#ray)" style={{mixBlendMode: 'screen'}} filter="url(#soft)" />
    {Array.from({length: 34}, (_, i) => { const u = (rnd(i) + t * 0.018 * (0.5 + rnd(i + 9))) % 1, x = lerp(1300, 560, u) + 240 * (rnd(i + 40) - 0.5) + 14 * Math.sin(t * 0.7 + i); return <circle key={i} cx={x} cy={lerp(330, 960, u)} r={1.6 + 2.2 * rnd(i + 3)} fill="#fff1c9" opacity={0.65 * Math.sin(Math.PI * u)} />; })}</Layer>
  <Layer>
    {n > 0 && <g><path d="M1180 180 Q1090 90 1220 60 Q1300 -40 1480 0 Q1640 -70 1740 30 Q1900 60 1830 190 Q1870 330 1700 330 Q1560 400 1430 340 Q1250 380 1210 290 Q1130 260 1180 180Z" fill="#2a0f04" opacity={0.35} transform="translate(-16 24)" filter="url(#soft)" /><path d="M1180 180 Q1090 90 1220 60 Q1300 -40 1480 0 Q1640 -70 1740 30 Q1900 60 1830 190 Q1870 330 1700 330 Q1560 400 1430 340 Q1250 380 1210 290 Q1130 260 1180 180Z" fill="#fff8ea" {...st(8)} />{Array.from({length: n}, (_, i) => <Cake key={i} x={1270 + (i % 6) * 96} y={170 + Math.floor(i / 6) * 140} s={0.48} />)}</g>}
    <Lit id="lit"><Person c={BAKER} x={700} y={985} s={1} t={t} seed={3} tn={0.5} sh={0} ex={[[0, 'happy'], [w(a, 'hundreds'), 'surprised'], [w(a, 'says') - 0.2, 'happy'], [w(a, 'recipe'), 'skeptic'], [s0(b), 'worried']]} beats={[{t: w(a, 'work') - 0.2, pose: 'shrug', hold: 1.4}]} /></Lit>
    <Lit id="lit"><Person c={CUST} x={cx} y={985} s={1.12} t={t} seed={8} tn={-0.5} sh={0} ex="happy" beats={[{t: w(a, 'orders') - 0.2, pose: 'present', hold: 1.6}]} /></Lit></Layer>
  <Layer depth={1.04}><ellipse cx={990} cy={1003} rx={640} ry={34} fill="#1c0a02" opacity={0.7} filter="url(#soft)" /><Plate n="counter" />{blob(690, 838, 120, 11, 0.5)}{blob(cx - 10, 838, 120, 11, 0.5 * arr)}</Layer>
  <Layer>{blob(985, 978, 150, 14, 0.5)}<g opacity={0.45} transform="translate(-18 14)"><g filter="url(#soft)"><rect x={892} y={653} width={236} height={310} fill="#2a0f04" transform="rotate(-4 1010 808)" /></g></g><Contract x={1010} y={808} s={0.62} r={-4} sign={sig} />{t > w(a, 'fixes') - 0.4 && t < w(a, 'work') && <Pen x={940 + 170 * sig + Math.sin(t * 26) * 5} y={922} s={1.05} />}</Layer></>;
};
const Film: React.FC = () => {
  const t = T0 + useCurrentFrame() / 30, cut = s0(b) - 0.2; LIVE.T = t;
  const keys = (t < cut ? [[T0, 860, 660, 1.35], [w(a, 'hundreds') + 0.4, 1130, 520, 1.02], [w(a, 'yes'), 760, 680, 1.5], [w(a, 'price'), 960, 780, 1.9], [w(a, 'recipe'), 1130, 480, 1.05], [s1(a), 1250, 480, 1.1]] : [[cut, 700, 620, 1.9], [s1(b) + 0.4, 700, 610, 2.05]]).map(([q, x, y, zoom]) => [q, {x, y, zoom}] as [number, {x: number; y: number; zoom: number}]);
  const c = camKeys(t, keys);
  return <AbsoluteFill style={{background: '#3a1c0c'}}><CharacterLook.Provider value="sticker3"><Camera cam={c}><Scene t={t} z={c.zoom} /></Camera></CharacterLook.Provider><AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 45%, rgba(0,0,0,0) 50%, rgba(30,10,0,0.42) 100%)'}} /></AbsoluteFill>;
};
registerRoot(() => <Composition id="Bakery3D" component={Film} fps={30} width={1920} height={1080} durationInFrames={Math.round(LEN * 30)} />);
