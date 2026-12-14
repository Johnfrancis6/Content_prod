// Session 15: comic symbols over a character's head (question, exclaim, sweat, anger, stars, idea).
// Drawn in the head's local units (head centre ≈ 200,172; top ≈ 60), so they follow tilt and scale.
// Each symbol takes `t` = seconds since it appeared (t < 0: hidden); `flip` keeps glyphs readable.
import React from 'react';
import {INK} from './style';
import {lw} from './parts';

export type SymbolKind = 'question' | 'exclaim' | 'sweat' | 'anger' | 'stars' | 'idea';
export type Fx = {kind: SymbolKind; t: number; until?: number}; // until: seconds after which it fades out
const clamp = (v: number) => Math.max(0, Math.min(1, v));
// pop in: 0 → 1.15 → 1 over 0.3 s
const pop = (t: number) => (t < 0.18 ? (t / 0.18) * 1.15 : t < 0.3 ? 1.15 - ((t - 0.18) / 0.12) * 0.15 : 1);
const halo = (d: string, w: number, color = INK) => (
  <>
    <path d={d} fill="none" stroke="#fff" style={{strokeWidth: lw(w + 8)}} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} style={{strokeWidth: lw(w)}} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
const star = (cx: number, cy: number, r: number) => {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) { const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; p.push(`${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)}`); }
  return `M${p.join(' L')}Z`;
};

const one = (fx: Fx, flip: boolean) => {
  const {kind, t} = fx;
  if (t < 0) return null;
  const fade = fx.until !== undefined ? clamp(1 - (t - fx.until) / 0.25) : 1;
  if (fade <= 0) return null;
  const at = (x: number, y: number, s: number, rot: number, body: React.ReactNode) => (
    <g opacity={fade} transform={`translate(${x} ${y}) ${flip ? 'scale(-1 1)' : ''} rotate(${rot}) scale(${s})`}>{body}</g>
  );
  switch (kind) {
    case 'question':
      return at(318, 40 + 4 * Math.sin(t * 3), pop(t), 12, <>{halo('M-16 -22 Q-16 -44 4 -44 Q24 -44 24 -26 Q24 -12 8 -6 Q0 -2 0 10', 11)}<circle cx={0} cy={28} r={8} fill={INK} stroke="#fff" style={{strokeWidth: lw(4)}} /></>);
    case 'exclaim':
      return at(318, 40, pop(t), 10, <>{halo('M0 -44 L0 8', 12, '#d62828')}<circle cx={0} cy={28} r={8} fill="#d62828" stroke="#fff" style={{strokeWidth: lw(4)}} /></>);
    case 'idea':
      return at(200, -20, pop(t), 0, <><path d="M-26 0 A30 30 0 1 1 26 0 Q16 14 14 26 L-14 26 Q-16 14 -26 0Z" fill="#ffd166" stroke={INK} style={{strokeWidth: lw(5)}} strokeLinejoin="round" /><path d="M-12 34 H12 M-9 42 H9" stroke={INK} style={{strokeWidth: lw(5)}} strokeLinecap="round" />{[-60, -20, 20, 60].map((a) => <path key={a} d="M0 -44 L0 -58" stroke={INK} style={{strokeWidth: lw(5)}} strokeLinecap="round" transform={`rotate(${a} 0 -2)`} opacity={0.5 + 0.5 * Math.sin(t * 8 + a)} />)}</>);
    case 'sweat': {
      const u = (t % 1.4) / 1.4; // a drop runs down the temple, again and again
      return <g opacity={fade * clamp((1 - u) * 4)}>{at(316, 104 + 50 * u * u, 1.6, 0, <path d="M0 -18 Q14 2 10 10 A10 10 0 1 1 -10 10 Q-14 2 0 -18Z" fill="#8ecae6" stroke={INK} style={{strokeWidth: lw(4)}} />)}</g>;
    }
    case 'anger': {
      const puff = (x: number, ph: number, dir: number) => {
        const u = ((t + ph) % 0.9) / 0.9;
        return <circle key={`${x}${ph}`} cx={x + dir * 26 * u} cy={70 - 70 * u} r={10 + 18 * u} fill="#f1f1f1" stroke={INK} style={{strokeWidth: lw(4)}} opacity={fade * (1 - u)} />;
      };
      return <>
        {puff(110, 0, -1)}{puff(110, 0.45, -1)}{puff(290, 0.2, 1)}{puff(290, 0.65, 1)}
        {at(272, 92, pop(t) * (1 + 0.08 * Math.sin(t * 14)), 0, <path d="M-14 -4 Q-4 -4 -4 -14 M4 -14 Q4 -4 14 -4 M14 4 Q4 4 4 14 M-4 14 Q-4 4 -14 4" fill="none" stroke="#d62828" style={{strokeWidth: lw(6)}} strokeLinecap="round" />)}
      </>;
    }
    case 'stars':
      return <g opacity={fade}>{[0, 1, 2, 3].map((i) => {
        const a = t * 4 + (i * Math.PI) / 2, x = 200 + 150 * Math.cos(a), y = 34 + 26 * Math.sin(a);
        return <path key={i} d={star(x, y, 17)} fill="#ffd166" stroke={INK} style={{strokeWidth: lw(4)}} strokeLinejoin="round" />;
      })}</g>;
  }
};

export const Symbols: React.FC<{fx?: Fx[]; flip?: boolean}> = ({fx, flip = false}) => <>{(fx ?? []).map((f, i) => <React.Fragment key={i}>{one(f, flip)}</React.Fragment>)}</>;
