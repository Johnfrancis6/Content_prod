import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {useStyle} from '../lib/style';

// Hook on screen (D-53, bible §6): each hook sentence appears in the middle of the screen and unrolls
// from the centre towards the edges while it is spoken, with a light digital glitch during the spread
// (the matching sound is sfx/digital_noise.py, placed at `from`). Figures keep the accent colour.
export type HookSentence = {
  text: string;
  from: number; // frame where the voice starts
  to: number; // frame where the sentence leaves (the next one starts, or the hook ends)
  accent?: string[]; // exact substrings shown in the accent colour (figures only)
};

export const REVEAL_FRAMES = 16; // ≈ 0.53 s at 30 fps, the length of the digital noise
const OUT_FRAMES = 6;

const Words: React.FC<{text: string; accent: string[]; color: string; accentColor: string}> = ({text, accent, color, accentColor}) => {
  if (!accent.length) return <span style={{color}}>{text}</span>;
  const rx = new RegExp(`(${accent.map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`);
  return (
    <>
      {text.split(rx).map((part, i) => (
        <span key={i} style={{color: accent.includes(part) ? accentColor : color}}>{part}</span>
      ))}
    </>
  );
};

export const HookReveal: React.FC<{sentences: HookSentence[]; fontSize?: number}> = ({sentences, fontSize = 66}) => {
  const frame = useCurrentFrame();
  const s = useStyle();
  const cur = sentences.find((x) => frame >= x.from && frame < x.to);
  if (!cur) return null;
  const t = frame - cur.from;
  const p = interpolate(t, [0, REVEAL_FRAMES], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(frame, [cur.to - OUT_FRAMES, cur.to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const glitch = 1 - p; // the grain lives only while the line spreads
  const jitter = (random(`j${cur.from}-${frame}`) - 0.5) * 10 * glitch;
  const side = 50 * (1 - p);
  const base: React.CSSProperties = {
    fontFamily: s.bodyFont, fontWeight: 800, fontSize, lineHeight: 1.22, textAlign: 'center', maxWidth: 1480,
    letterSpacing: 0.5,
  };
  const accent = cur.accent ?? [];
  const layer = (dx: number, color: string, opacity: number, key: string) => (
    <div key={key} style={{...base, position: 'absolute', transform: `translateX(${dx}px)`, opacity, mixBlendMode: 'screen'}}>
      <Words text={cur.text} accent={[]} color={color} accentColor={color} />
    </div>
  );
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: out}}>
      {/* soft dark band so the sentence reads over any picture (PI6) */}
      <div style={{position: 'absolute', left: 0, right: 0, height: fontSize * 4.2, background: 'linear-gradient(90deg, transparent, rgba(20,14,10,0.72) 18%, rgba(20,14,10,0.72) 82%, transparent)', clipPath: `inset(0 ${side * 0.6}% 0 ${side * 0.6}%)`}} />
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', clipPath: `inset(-30% ${side}% -30% ${side}%)`, transform: `translateX(${jitter}px)`}}>
        {glitch > 0.02 && layer(6 * glitch, '#ff5a4a', 0.55 * glitch, 'r')}
        {glitch > 0.02 && layer(-6 * glitch, '#46d8ff', 0.55 * glitch, 'c')}
        <div style={{...base, textShadow: `0 3px 0 ${s.ink}`}}>
          <Words text={cur.text} accent={accent} color="#f6efe4" accentColor={s.accent} />
        </div>
        {/* thin scan lines that flicker during the spread */}
        {glitch > 0.02 && (
          <div style={{position: 'absolute', inset: 0, opacity: 0.35 * glitch, background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0 2px, transparent 2px ${5 + Math.round(random(`s${frame}`) * 4)}px)`}} />
        )}
      </div>
      {/* the two edges of the reveal, moving outwards from the centre */}
      {p < 1 && [-1, 1].map((d) => (
        <div key={d} style={{position: 'absolute', top: '50%', height: fontSize * 2.6, marginTop: -fontSize * 1.3, width: 3, left: `${50 + d * (50 - side) * 0.78}%`, background: s.accent, opacity: 0.8 * glitch, boxShadow: `0 0 12px ${s.accent}`}} />
      ))}
    </AbsoluteFill>
  );
};
