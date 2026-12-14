// 6 s acting test of the base: the founder walks in, waves and pitches; Elon Musk listens, doubts, then laughs.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from './Character';
import {byId} from './cast';
import {blink, breath, keys, mixPose, seg, talk, walk, walkArms} from './anim';

export const DEMO_FRAMES = 180;
export const CharDemo: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const fo = byId('founder'), mu = byId('elon-musk');
  // founder: walk in 0–1.5 s, wave 1.6–2.4, pitch 2.5–4.4 (talk + explain), smile after
  const walking = t < 1.5;
  const w = walk(Math.min(t, 1.5), 460);
  const fx = -60 + w.x;
  const fPose = walking ? walkArms(w.arms) : t < 2.5 ? mixPose('idle', 'wave', seg(t, 1.5, 1.75) * (1 - seg(t, 2.25, 2.5))) : mixPose('idle', 'explain', seg(t, 2.5, 2.75) * (1 - seg(t, 4.3, 4.6)));
  const waveWiggle = t > 1.75 && t < 2.25 ? Math.sin((t - 1.75) * 28) * 14 : 0;
  if (!walking && t < 2.5) fPose.R = {...fPose.R, b: fPose.R.b + waveWiggle};
  const fTalk = talk(t, [[1.7, 2.2], [2.6, 3.3], [3.45, 4.3]], 5);
  // Musk: blasé, turns to her, skeptic brow at 3.0, laughs at 4.5 with a shrug-cheer
  const mPose = mixPose('idle', 'crossed', seg(t, 2.6, 2.8));
  const mLaugh = t > 4.5;
  const mPose2 = mLaugh ? mixPose('idle', 'shrug', seg(t, 4.5, 4.75)) : mPose;
  const mTalk = talk(t, [[4.6, 5.6]], 9) * 0.8;
  const laughBob = mLaugh ? Math.abs(Math.sin((t - 4.5) * 12)) * -6 : 0;
  return (
    <AbsoluteFill style={{background: '#fbf3e4'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <rect x={0} y={880} width={1920} height={200} fill="#efe2c8" />
        <path d="M0 880 H1920" stroke="#161616" strokeWidth={6} />
        <Character def={fo} x={fx} y={900} scale={1.15} pose={fPose} prop={walking || t > 2.5 ? null : null}
          expr={t < 2.5 ? 'happy' : t < 4.4 ? 'neutral' : 'laugh'} talk={fTalk} blink={blink(t, 2)} turn={0.45}
          legs={walking ? w.legs : [4, 5]} bodyDy={walking ? w.bob : breath(t)} tilt={walking ? 0 : keys(t, [[2.5, 0], [2.8, -4], [3.4, 3], [4.0, -2], [4.4, 0]])} />
        <Character def={mu} x={1240} y={900} scale={1.15} flip pose={mPose2} turn={keys(t, [[0, 0], [1.2, 0.5]])}
          expr={mLaugh ? 'laugh' : t > 3.0 ? 'skeptic' : 'blase'} talk={mTalk} blink={blink(t, 7, [1.25])}
          look={keys(t, [[0, 0], [1.0, 1]])} bodyDy={breath(t, 1) + laughBob} tilt={mLaugh ? keys(t, [[4.5, 0], [4.8, 6]]) : keys(t, [[2.9, 0], [3.2, 5]])} />
      </svg>
    </AbsoluteFill>
  );
};
