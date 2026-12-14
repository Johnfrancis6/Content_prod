// Walk test: three characters cross the frame; ticks on the ground show the planted feet do not slide.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from './Character';
import {byId} from './cast';
import {blink, walkPath} from './anim';

export const WALK_TEST_FRAMES = 210;
export const WalkTest: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const row = (id: string, y: number, sc: number, t0: number, steps: number, x0: number, flip = false, rate?: number) => {
    const w = walkPath(t, t0, steps, {rate});
    const x = x0 + (flip ? -1 : 1) * w.adv * sc;
    return <Character def={byId(id)} x={x} y={y} scale={sc} flip={flip} pose={w.arms} feet={w.feet} narrow={w.narrow} bodyDy={w.bodyDy} headDy={w.headDy} tilt={w.tilt} prop={null}
      turn={0.6} blink={blink(t, id.length)} expr={id === 'elon-musk' ? 'smug' : 'neutral'} />;
  };
  return (
    <AbsoluteFill style={{background: '#fbf3e4'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {[360, 700, 1040].map((g) => <g key={g}><path d={`M0 ${g} H1920`} stroke="#161616" strokeWidth={4} />{Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60} ${g} v14`} stroke="#bbb" strokeWidth={3} />)}</g>)}
        {row('founder', 360, 0.55, 0.2, 10, 150)}
        {row('elon-musk', 700, 0.55, 0.5, 10, 1750, true)}
        {row('ceo', 1040, 0.55, 0.3, 8, 200, false, 1.6)}
      </svg>
    </AbsoluteFill>
  );
};
