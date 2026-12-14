// 13 s acting test (v2): the founder walks in (planted feet, 8 steps), waves, pitches, opens wide;
// Elon Musk watches, crosses his arms, says "stop", then laughs and shrugs. Gestures use perform()
// (anticipation, eased move, overshoot, hold ≥ 0.8 s, slow return).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from './Character';
import {byId} from './cast';
import {Beat, blink, breath, keys, perform, talk, walkPath} from './anim';

export const DEMO_FRAMES = 390;
const F_BEATS: Beat[] = [{t: 4.9, pose: 'wave', hold: 0.9}, {t: 6.6, pose: 'present', hold: 1.4}, {t: 8.8, pose: 'wide', hold: 1.2}];
const M_BEATS: Beat[] = [{t: 7.2, pose: 'crossed', hold: 2.2}, {t: 10.3, pose: 'stop', hold: 0.9}, {t: 11.6, pose: 'shrug', hold: 1.0}];

export const CharDemo: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const fo = byId('founder'), mu = byId('elon-musk');
  const S = 1.15;
  const w = walkPath(t, 0.2, 8);
  const fx = -40 + w.adv * S;
  const fp = perform(t, F_BEATS);
  const mp = perform(t, M_BEATS);
  const fExpr = t < 5 ? 'happy' : t < 8.8 ? 'neutral' : t < 10.4 ? 'happy' : t < 11.6 ? 'surprised' : 'laugh';
  const mExpr = t < 7.2 ? 'blase' : t < 10.3 ? 'skeptic' : t < 11.6 ? 'angry' : 'laugh';
  const mLaugh = t > 11.75 ? Math.abs(Math.sin((t - 11.75) * 11)) * -5 : 0;
  return (
    <AbsoluteFill style={{background: '#fbf3e4'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <rect x={0} y={880} width={1920} height={200} fill="#efe2c8" />
        <path d="M0 880 H1920" stroke="#161616" strokeWidth={6} />
        <Character def={fo} x={fx} y={900} scale={S} prop={null}
          pose={w.walking || t < 4.9 ? w.arms : fp.pose} feet={w.feet} narrow={w.narrow}
          bodyDy={w.bodyDy + (w.walking ? 0 : breath(t))} headDy={w.headDy + fp.headDy} tilt={w.tilt + fp.tilt}
          expr={fExpr} talk={talk(t, [[5.2, 5.9], [6.9, 8.2], [9.0, 10.0]], 5)} blink={blink(t, 2)} turn={0.5} />
        <Character def={mu} x={1150} y={900} scale={S} flip prop={null}
          pose={mp.pose} bodyDy={breath(t, 1) + mLaugh} headDy={mp.headDy} tilt={mp.tilt + (t > 7.2 && t < 10.3 ? keys(t, [[7.4, 0], [7.8, 4]]) : 0)}
          turn={keys(t, [[1.4, 0], [1.9, 0.5]])} look={keys(t, [[1.2, 0], [1.5, 1]])}
          expr={mExpr} talk={talk(t, [[10.45, 11.2], [11.8, 12.6]], 9) * 0.85} blink={blink(t, 7, [1.35])} />
      </svg>
    </AbsoluteFill>
  );
};
