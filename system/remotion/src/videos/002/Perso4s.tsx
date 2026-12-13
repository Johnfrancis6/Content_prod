// 4 s animation test of a character drawing Franco sent (2026-12-13). Cut-out from one raster drawing:
// body plate + head layer (public/perso/, git-ignored, cut with PIL, x4 Lanczos), eyes, brows and mouth erased from
// the head and redrawn as vectors so they can act (blink, skeptical brow, silent talk), head on a neck pivot,
// breathing, a sigh, and a slow push-in. Coordinates below are in the cropped drawing's pixels (389 × 434).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

export const PERSO_FRAMES = 120;
const BG = '#f9f2e2';
const INK = '#1b1b1b';
const CW = 389;
const CH = 434;
const K = 2.32; // crop px → screen px (≈ 1007 px tall)
const LEFT = (1920 - CW * K) / 2;
const TOP = 1080 + 10 - CH * K;
const PIVOT: [number, number] = [215, 250];

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const io = (t: number) => {
  const u = clamp(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};
const seg = (t: number, a: number, b: number) => io((t - a) / (b - a));
// a key that eases in on [a0, a1] and out on [b0, b1]
const hold = (t: number, a0: number, a1: number, b0: number, b1: number) => seg(t, a0, a1) * (1 - seg(t, b0, b1));
const blinkAt = (t: number, c: number) => {
  const d = Math.abs(t - c);
  return d > 0.09 ? 1 : 0.12 + 0.88 * (d / 0.09);
};

export const Perso4s: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const breath = Math.sin((2 * Math.PI * t) / 2.2);
  const look = hold(t, 0.65, 1.0, 3.15, 3.6); // eyes and head toward his left, skeptical brow
  const talk = hold(t, 1.35, 1.5, 2.65, 2.8);
  // silent talk: syllables (open amounts) at ~6/s
  const syl = [0.2, 0.9, 0.4, 1, 0.3, 0.8, 0.15, 0.95, 0.5, 0.7];
  const sp = (t - 1.4) * 6.2;
  const i = Math.max(0, Math.floor(sp));
  const fr = sp - i;
  const open = talk * Math.max(0, (syl[i % syl.length] * (1 - fr) + syl[(i + 1) % syl.length] * fr) * Math.sin(Math.PI * Math.min(1, fr * 1.1 + 0.1)));
  const sighUp = hold(t, 2.95, 3.25, 3.35, 3.85); // shoulders rise, then drop
  const sighDown = seg(t, 3.45, 3.95);
  const blink = Math.min(blinkAt(t, 0.52), blinkAt(t, 3.05));
  // head: tilt and nods
  const rot = -4.2 * look + talk * 1.6 * Math.sin(t * 9.5) + 2.5 * sighDown * (1 - look);
  const headDy = -6 * sighUp + 3 * sighDown - 1.2 * breath;
  const bodyDy = -5 * sighUp + 2.5 * sighDown - 1.0 * breath;
  const eyeDx = 3.5 * look;
  const browR = -10 * look + talk * 2 * Math.sin(t * 7);
  const browL = talk * -3 * Math.max(0, Math.sin(t * 7 + 1)) + 2 * sighDown * (1 - look);
  const cam = 1 + 0.06 * io(t / 4);
  const stem = (x: number, y0: number, y1: number) => {
    const m = (y0 + y1) / 2;
    const h = ((y1 - y0) / 2) * blink;
    return <path d={`M ${x + eyeDx} ${m - h} L ${x + eyeDx} ${m + h}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />;
  };
  const mw = 47 - 8 * open;
  const mh = 1 + 22 * open;
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 30%'}}>
        <div style={{position: 'absolute', left: LEFT, top: TOP, width: CW, height: CH, transform: `scale(${K})`, transformOrigin: '0 0'}}>
          {/* body plate: breathing and the sigh */}
          <Img src={staticFile('perso/body.png')} style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH, transform: `translateY(${bodyDy}px) scaleY(${1 + 0.004 * breath})`, transformOrigin: '50% 100%'}} />
          {/* head group on the neck pivot */}
          <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: 254, transform: `translateY(${headDy}px) rotate(${rot}deg)`, transformOrigin: `${PIVOT[0]}px ${PIVOT[1]}px`}}>
            <svg viewBox={`0 0 ${CW} 254`} width={CW} height={254} style={{position: 'absolute', inset: 0}}>
              {/* brows */}
              <path d={`M 129 ${131 + browL} L 172 ${130 + browL}`} stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
              <path d={`M 193 ${126 + browR * 0.6} L 239 ${124 + browR}`} stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
              <path d={`M 187.5 ${123 + browR * 0.5} L 188.5 ${128 + browR * 0.5}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
              {/* eyes: the stems of the T */}
              {stem(157, 134, 157)}
              {stem(209, 129, 155)}
              {/* mouth: a line that opens into a dark shape */}
              {open < 0.04 ? (
                <path d={`M 168 ${205.5} Q 192 ${204 - 1.5 * look} 215 ${203.5 - 2 * look}`} stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
              ) : (
                <ellipse cx={191.5} cy={205 + mh * 0.25} rx={mw / 2} ry={mh / 2 + 3.5} fill={INK} />
              )}
            </svg>
            <Img src={staticFile('perso/head.png')} style={{position: 'absolute', left: 0, top: 0, width: CW, height: 254}} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
