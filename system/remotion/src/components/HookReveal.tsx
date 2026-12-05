import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {useStyle} from '../lib/style';
import {BUBBLE} from './Bubble';

// Hook on screen (D-53, revised after Franco's feedback in session 05b, D-54):
// - the sentence sits in the middle of the screen, inside a slightly deformed, carefully finished bubble,
//   white fill and black text (D-41: every text that shows speech is in such a bubble);
// - the bubble unrolls from the centre towards the edges just before the voice starts;
// - the words are then written one after the other, each at the frame the voice says it (Whisper word times),
//   with a short digital grain on each new word (the matching sound is sfx/digital_noise.py, one grain per word);
// - figures stay black on an accent marker (the accent colour is kept, the text stays black on white).
export type HookWord = {w: string; at: number}; // `at` = frame of the word, from the start of the line's voice
export type HookSentence = {
  text: string;
  from: number; // frame where the voice starts
  to: number; // frame where the sentence leaves (the next bubble opens, or the hook ends)
  words: HookWord[];
  accent?: string[]; // words drawn on the accent marker (figures only)
};

export const OPEN_FRAMES = 10; // the bubble unrolls in ≈ 0.33 s before the voice
const WORD_FRAMES = 5; // a new word settles in ≈ 0.17 s
const OUT_FRAMES = 6;

// A closed, slightly deformed bubble around a w × h box (deterministic per seed): a soft rounded shape whose
// sides bulge and lean a little (low-frequency deformation only, so the line stays smooth and polished).
const blobPath = (w: number, h: number, seed: string) => {
  const n = 72;
  const ph = [0, 1, 2].map((i) => random(`${seed}-p${i}`) * Math.PI * 2);
  const pts: [number, number][] = [];
  for (let k = 0; k < n; k++) {
    const t = (k / n) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    const e = 0.45; // between an ellipse (1) and a rectangle (0)
    const wob = 9 * Math.sin(2 * t + ph[0]) + 6 * Math.sin(3 * t + ph[1]) + 3 * Math.sin(5 * t + ph[2]);
    const x = Math.sign(c) * Math.pow(Math.abs(c), e) * (w / 2 + 18 + wob);
    const y = Math.sign(s) * Math.pow(Math.abs(s), e) * (h / 2 + 10 + wob * 0.7);
    pts.push([x, y]);
  }
  let d = '';
  for (let k = 0; k <= n; k++) {
    const [x0, y0] = pts[k % n];
    const [x1, y1] = pts[(k + 1) % n];
    d += k === 0 ? `M ${(x0 + x1) / 2} ${(y0 + y1) / 2} ` : `Q ${x0} ${y0} ${(x0 + x1) / 2} ${(y0 + y1) / 2} `;
  }
  return d + 'Z';
};

// A short curved tail under the bubble (the voice comes from off screen, below left).
const tailPath = (w: number, h: number) => {
  const x = -w * 0.22;
  const y = h / 2 + 4;
  return `M ${x - 34} ${y - 14} Q ${x - 30} ${y + 34} ${x - 78} ${y + 62} Q ${x + 6} ${y + 46} ${x + 26} ${y - 14} Z`;
};

// Box of the sentence at its final size (so the writing never shifts the layout): rough size from the text.
const boxFor = (text: string, fontSize: number, maxW: number) => {
  const charW = fontSize * 0.56;
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length * charW > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  lines.push(cur);
  const width = Math.max(...lines.map((l) => l.length * charW));
  return {w: Math.min(maxW, width) + fontSize * 1.6, h: lines.length * fontSize * 1.25 + fontSize * 1.3};
};

export const HookReveal: React.FC<{sentences: HookSentence[]; fontSize?: number}> = ({sentences, fontSize = 60}) => {
  const frame = useCurrentFrame();
  const s = useStyle();
  const cur = sentences.find((x) => frame >= x.from - OPEN_FRAMES && frame < x.to);
  if (!cur) return null;
  const t = frame - cur.from; // < 0 while the bubble opens
  const open = interpolate(t, [-OPEN_FRAMES, 0], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(frame, [cur.to - OUT_FRAMES, cur.to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const maxW = 1340;
  const box = boxFor(cur.text, fontSize, maxW);
  const side = 50 * (1 - open);
  const tilt = (random(`tilt${cur.from}`) - 0.5) * 2.4; // a slight, steady tilt per bubble
  const accent = cur.accent ?? [];
  const isAcc = (i: number) => accent.includes(cur.words[i].w.replace(/[,.]$/, ''));
  // words that must stay on one line: a figure and its unit ("$215.9 billion")
  const groups: number[][] = [];
  cur.words.forEach((_, i) => {
    const last = groups[groups.length - 1];
    if (last && isAcc(i) && isAcc(last[last.length - 1])) last.push(i);
    else groups.push([i]);
  });
  const W = box.w + 80;
  const H = box.h + 80;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: out}}>
      <div style={{position: 'relative', width: box.w, height: box.h, transform: `rotate(${tilt}deg)`, clipPath: `inset(-40px ${side}% -40px ${side}%)`}}>
        <svg width={W} height={H} viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} style={{position: 'absolute', left: -40, top: -40, overflow: 'visible'}}>
          <g transform="translate(10 12)" fill="rgba(0,0,0,0.28)"><path d={blobPath(box.w, box.h, `b${cur.from}`)} /><path d={tailPath(box.w, box.h)} /></g>
          <path d={tailPath(box.w, box.h)} fill={BUBBLE.fill} stroke="#000" strokeWidth={6} strokeLinejoin="round" />
          <path d={blobPath(box.w, box.h, `b${cur.from}`)} fill={BUBBLE.fill} stroke="#000" strokeWidth={6} strokeLinejoin="round" />
          {/* a second, thinner hand line slightly off the first: the drawn, artistic finish */}
          <path d={blobPath(box.w - 14, box.h - 10, `b${cur.from}`)} fill="none" stroke="#000" strokeWidth={2} opacity={0.4} transform="translate(4 -3) rotate(-0.6)" />
        </svg>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: `0 ${fontSize * 0.8}px`}}>
          <div style={{fontFamily: s.bodyFont, fontWeight: 700, fontSize, lineHeight: 1.25, textAlign: 'center', color: BUBBLE.text, maxWidth: maxW}}>
            {groups.map((g, gi) => (
              <React.Fragment key={gi}>
                <span style={{whiteSpace: 'nowrap'}}>
                  {g.map((i, k) => {
                    const w = cur.words[i];
                    const dt = t - w.at;
                    const shown = dt >= 0;
                    const p = interpolate(dt, [0, WORD_FRAMES], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                    const gr = shown ? 1 - p : 0; // digital grain while the word settles
                    const jx = (random(`x${cur.from}-${i}-${frame}`) - 0.5) * 8 * gr;
                    const isAccent = isAcc(i);
                    return (
                      <React.Fragment key={i}>
                        {k > 0 ? '\u00a0' : null}
                        <span
                          style={{
                            position: 'relative',
                            display: 'inline-block',
                            visibility: shown ? 'visible' : 'hidden',
                            opacity: 0.35 + 0.65 * p,
                            transform: `translate(${jx}px, ${(1 - p) * 6}px)`,
                            textShadow: gr > 0.05 ? `${3 * gr}px 0 rgba(255,60,60,${0.7 * gr}), ${-3 * gr}px 0 rgba(40,190,255,${0.7 * gr})` : 'none',
                            background: isAccent ? s.accent : undefined,
                            padding: isAccent ? '0 6px' : undefined,
                            margin: isAccent ? '0 -3px' : undefined,
                            borderRadius: isAccent ? 6 : undefined,
                          }}
                        >
                          {w.w}
                        </span>
                      </React.Fragment>
                    );
                  })}
                </span>{' '}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
