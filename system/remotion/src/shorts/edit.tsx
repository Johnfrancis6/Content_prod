// The edit shared by the Shorts from S3 on: shot list, whip pans, key figures, captions, foreground audience.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ease} from '../characters/anim';
import {CharacterLook} from '../characters/look';
import {Captions, Figure, Guide, HOME, Line, VCam, VCamera, VH, VW, onWord} from './kit';
import {Audience} from './sets';

export type Timing = {fps: number; duration: number; lines: Line[]};
/** start of a line, start of a word in a line (`on('L1', 'dollar', -0.1)`), end of a line */
export const cues = (tm: Timing) => {
  const ln = (id: string) => tm.lines.find((l) => l.id === id)!;
  return {at: (id: string) => ln(id).start, on: (id: string, word: string, d = 0) => onWord(ln(id), word, d), end: (id: string) => ln(id).end};
};
export type Shot = {from: number; C: React.FC<{t: number}>; cam?: (t: number) => VCam; whip?: boolean};
export type Fig = {from: number; to: number; big: string; sub?: string; color?: string; size?: number; y?: number; at?: number}; // at: start of the pop when it is not `from`
export const ShortEdit: React.FC<{tm: Timing; shots: Shot[]; figs: Fig[]; hits?: number[]; guide?: boolean}> = ({tm, shots, figs, hits, guide}) => {
  const t = useCurrentFrame() / tm.fps;
  let i = 0;
  while (i + 1 < shots.length && t >= shots[i + 1].from) i++;
  const s = shots[i], n = shots[i + 1], H = 0.15;
  let offset = 0, blur = 0;
  if (n?.whip && t > n.from - H) { const k = ease((t - n.from + H) / H); offset = -VW * 0.9 * k; blur = 50 * k; }
  if (s.whip && t < s.from + H) { const k = 1 - Math.pow(1 - (t - s.from) / H, 3); offset = VW * 0.9 * (1 - k); blur = 50 * (1 - k); }
  return (
    <AbsoluteFill style={{background: '#222'}}>
      <CharacterLook.Provider value="sticker3">
        <svg viewBox={`0 0 ${VW} ${VH}`} width={VW} height={VH}>
          <defs><filter id="whip" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${blur} 0`} /></filter></defs>
          <g filter={blur > 0.5 ? 'url(#whip)' : undefined}><VCamera cam={s.cam ? s.cam(t) : HOME} offset={offset}><s.C t={t} /></VCamera><Audience t={t} hits={hits} /></g>
          {figs.map((f, k) => t >= f.from && t < f.to && <Figure key={k} t={t} at={f.at ?? f.from} big={f.big} sub={f.sub} color={f.color} size={f.size} y={f.y ?? 385} />)}
          <Captions t={t} lines={tm.lines} />
          {guide && <Guide />}
        </svg>
      </CharacterLook.Provider>
    </AbsoluteFill>
  );
};
