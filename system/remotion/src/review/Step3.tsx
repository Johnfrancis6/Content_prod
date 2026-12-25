// Style review, step 3 (how objects appear during the narration, characters stopped): 007 12:15.4 to 12:21.8, "Intel, TSMC and Samsung".
// 1 = rises from the ground, 2 = built floor by floor, 3 = drawn, then coloured. Same voice, camera, people; the street is a stand-in.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, Layer, move} from '../camera/camera';
import {blink, breath, clamp, seg} from '../characters/anim';
import {Character} from '../characters/Character';
import {company} from '../characters/company';
import {CharacterLook} from '../characters/look';

const INK = '#17181c', GY = 880;
export type B = {name: string; x: number; w: number; floors: number; cols: number; wall: string; side: string; glass: string; sign: string; at: number};
// `at` = the start of the word: the building stands on it
const BLD: B[] = [
  {name: 'Intel', x: 840, w: 300, floors: 4, cols: 4, wall: '#5aa9e6', side: '#3b7fb8', glass: '#dff3ff', sign: '#0068b5', at: 735.99},
  {name: 'TSMC', x: 1215, w: 270, floors: 6, cols: 3, wall: '#e9e2d3', side: '#bdb29b', glass: '#a9d5e8', sign: '#d2232a', at: 736.57},
  {name: 'Samsung', x: 1570, w: 280, floors: 8, cols: 3, wall: '#6f83c9', side: '#4d5f9f', glass: '#e8efff', sign: '#1428a0', at: 737.39},
];
export const FH = 78, SIDE = 44;
const st = (w: number) => ({stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
/** One floor, bottom at y 0. draw/fill 0…1: outline drawn, colour in. lit: windows on. */
export const Floor: React.FC<{b: B; i: number; draw?: number; fill?: number; lit: (q: number) => number}> = ({b, i, draw = 1, fill = 1, lit}) => {
  const d = {pathLength: 1, strokeDasharray: draw < 1 ? `${draw} 1` : undefined};
  if (draw < 0.02) return null;
  const cw = (b.w - 40) / b.cols, door = i === 0;
  return (
    <g {...st(7)}>
      <path d={`M${b.w / 2} 0 v${-FH} l${SIDE} -18 v${FH}Z`} fill={b.side} fillOpacity={fill} {...d} />
      <path d={`M${-b.w / 2} 0 v${-FH} h${b.w} v${FH}Z`} fill={b.wall} fillOpacity={fill} {...d} />
      {Array.from({length: b.cols}, (_, q) => {
        const x = -b.w / 2 + 20 + q * cw + 9, on = lit(i * b.cols + q);
        if (door && q === Math.floor(b.cols / 2)) return <path key={q} d={`M${x} 0 v-58 h${cw - 18} v58Z`} fill="#6b4a35" fillOpacity={fill} strokeWidth={5} {...d} />;
        return <g key={q}><path d={`M${x} -18 v-44 h${cw - 18} v44Z`} fill={b.glass} fillOpacity={fill} strokeWidth={5} {...d} />{on > 0 && <path d={`M${x} -18 v-44 h${cw - 18} v44Z`} fill="#ffd95e" fillOpacity={on} strokeWidth={5} />}</g>;
      })}
    </g>
  );
};
export const Roof: React.FC<{b: B; draw?: number; fill?: number}> = ({b, draw = 1, fill = 1}) => {
  if (draw < 0.02) return null;
  const d = {pathLength: 1, strokeDasharray: draw < 1 ? `${draw} 1` : undefined};
  return <path d={`M${-b.w / 2 - 10} 0 v-20 l${SIDE} -18 h${b.w + 20} l${0} 20 l${-SIDE} 18Z`} fill={b.side} fillOpacity={fill} {...st(7)} {...d} />;
};
export const Sign: React.FC<{b: B}> = ({b}) => { const w = b.name.length * 36 + 60; return <g><path d={`M${-w / 4} 0 v-34 M${w / 4} 0 v-34`} {...st(8)} /><rect x={-w / 2} y={-106} width={w} height={76} rx={10} fill="#fffdf6" {...st(7)} /><text y={-49} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={52} fill={b.sign}>{b.name}</text></g>; };
const Dust: React.FC<{w: number; u: number}> = ({w, u}) => u <= 0 || u >= 1 ? null : <g opacity={(1 - u) * 0.8}>{[-1, -0.6, 0.6, 1].map((q, i) => <circle key={i} cx={q * (w / 2 + 20 + 60 * u)} cy={-10 - 26 * u * (1 + (i % 2) * 0.5)} r={16 + 22 * u} fill="#f3ead9" stroke="#b9ad98" strokeWidth={4} />)}</g>;
/** 0 → 1, slows as it lands; no overshoot, or the building would leave the ground. */
const settle = (u: number) => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.pow(1 - u, 3);

const Building: React.FC<{b: B; t: number; mode: 1 | 2 | 3}> = ({b, t, mode}) => {
  const n = b.floors, H = n * FH;
  const lit = (q: number) => clamp((t - 738.0 - ((q * 7) % (n * b.cols)) * 0.035 - (b.x - 840) / 2500) / 0.12) * ((q * 5) % 7 < 5 ? 1 : 0);
  let body: React.ReactNode, sign = 0, dust = 0;
  if (mode === 1) {
    const u = (t - (b.at - 0.3)) / 0.55; if (u <= 0) return null;
    sign = 1; dust = (t - b.at + 0.15) / 0.6;
    body = <><clipPath id={`gr${b.x}`}><rect x={-600} y={-1500} width={1200} height={1500} /></clipPath><g clipPath={`url(#gr${b.x})`}><g transform={`translate(0 ${(1 - settle(u)) * (H + 170)})`}>{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(0 ${-i * FH})`}><Floor b={b} i={i} lit={lit} /></g>)}<g transform={`translate(0 ${-H})`}><Roof b={b} /><g transform="translate(16 -24)"><Sign b={b} /></g></g></g></g></>;
  } else if (mode === 2) {
    const t0 = b.at - 0.3, step = 0.6 / n, f = (i: number) => clamp((t - t0 - i * step) / 0.13);
    if (t < t0) return null;
    dust = (t - t0 - 0.1) / 0.5; sign = clamp((t - t0 - (n + 1.5) * step) / 0.16);
    const drop = (u: number) => -(1 - u * u) * 90;
    body = <>{Array.from({length: n}, (_, i) => f(i) > 0 && <g key={i} transform={`translate(0 ${-i * FH + drop(f(i))})`}><Floor b={b} i={i} lit={lit} /></g>)}{f(n) > 0 && <g transform={`translate(0 ${-H + drop(f(n))})`}><Roof b={b} /></g>}{sign > 0 && <g transform={`translate(16 ${-H - 24 + drop(sign)})`}><Sign b={b} /></g>}</>;
  } else {
    const t0 = b.at - 0.35; if (t < t0) return null;
    const dr = (i: number) => seg(t, t0 + i * 0.04, t0 + i * 0.04 + 0.45), fl = (i: number) => clamp((t - t0 - 0.42 - i * 0.05) / 0.2);
    sign = clamp((t - t0 - 0.6) / 0.2);
    body = <>{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(0 ${-i * FH})`}><Floor b={b} i={i} draw={dr(i)} fill={fl(i)} lit={lit} /></g>)}<g transform={`translate(0 ${-H})`}><Roof b={b} draw={dr(n)} fill={fl(n)} /><g transform="translate(16 -24)" opacity={sign}><Sign b={b} /></g></g></>;
  }
  return <g transform={`translate(${b.x} ${GY})`}>{body}<Dust w={b.w} u={dust} /></g>;
};

const Tree: React.FC<{x: number; s: number}> = ({x, s}) => <g transform={`translate(${x} ${GY + 6}) scale(${s})`} {...st(7)}><path d="M-9 0 L-6 -90 H8 L10 0Z" fill="#8a5a3c" /><path d="M-70 -110 Q-96 -170 -44 -196 Q-20 -256 36 -226 Q92 -210 74 -150 Q80 -96 20 -88 Q-40 -78 -70 -110Z" fill="#79b665" /></g>;
const asml = company('asml');
const Scene: React.FC<{mode: 1 | 2 | 3}> = ({mode}) => {
  const t = useCurrentFrame() / 30;
  const cam = move({x: 700, y: 640, zoom: 1.42}, {x: 960, y: 560, zoom: 1.02}, t, 735.7, 738.3);
  return (
    <AbsoluteFill style={{background: '#cfe8f6'}}>
      <CharacterLook.Provider value="sticker3"><Camera cam={cam}>
        <defs><linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9d8f2" /><stop offset="1" stopColor="#fdf1dc" /></linearGradient></defs>
        <Layer depth={0.6}><rect x={-800} y={-600} width={3600} height={2200} fill="url(#sky3)" /><g fill="#b9d3e2">{[180, 300, 230, 380, 260, 340, 210, 300, 250, 360, 220].map((h, i) => <rect key={i} x={-300 + i * 230} y={860 - h} width={190} height={h + 200} />)}</g></Layer>
        <Layer>
          <rect x={-800} y={GY - 6} width={3600} height={60} fill="#d9d4c8" {...st(7)} /><rect x={-800} y={GY + 54} width={3600} height={600} fill="#8f939c" {...st(7)} />
          <path d="M-800 1046 H2800" stroke="#fff" strokeWidth={10} strokeDasharray="90 70" />
          <Tree x={620} s={1} />
          {BLD.map((b) => <Building key={b.name} b={b} t={t} mode={mode} />)}
          <Tree x={1025} s={0.8} /><Tree x={1392} s={0.75} />
          <ellipse cx={420} cy={990} rx={95} ry={15} fill="#14121c" opacity={0.2} />
          <Character def={asml} x={420} y={985} scale={0.95} turn={0.7} pose="idle" bodyDy={breath(t, 1)} blink={blink(t, 2)} prop={null} />
        </Layer>
      </Camera></CharacterLook.Provider>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 62%, rgba(10,8,20,0.22) 100%)'}} />
    </AbsoluteFill>
  );
};
export const Step3a: React.FC = () => <Scene mode={1} />;
export const Step3b: React.FC = () => <Scene mode={2} />;
export const Step3c: React.FC = () => <Scene mode={3} />;
