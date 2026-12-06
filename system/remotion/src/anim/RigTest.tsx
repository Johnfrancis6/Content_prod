import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {StyleCtx, STYLES} from '../lib/style';
import {makeActor, poseOf, Voice} from './actor';
import {Figure} from './Figure';
import {solve, evaluate, standPose} from './rig';

// Rig v2 check sheet (session 06d): walk, sit, reach, point, cross arms, chin, shrug, nod, shake.
const A = [
  makeActor({id: 'CH01', cast: 'CH01', look: '1995–1999', x: 200, ground: 900, scale: 0.6, tw: 0, actions: [
    {do: 'walk', f: 10, to: 900, tw: 0.8}, {do: 'sit', f: 90, seat: 112}, {do: 'point', f: 130, at: [1500, 300], d: 30}, {do: 'stand', f: 180},
    {do: 'shrug', f: 215}, {do: 'nod', f: 250, n: 2, d: 26},
  ]}),
  makeActor({id: 'CH05', cast: 'CH05', look: '1993–99', x: 1450, ground: 900, scale: 0.6, tw: -0.4, actions: [
    {do: 'cross', f: 20, d: 60}, {do: 'chin', f: 100, d: 50}, {do: 'open', f: 170, d: 30}, {do: 'shake', f: 210}, {do: 'reach', f: 250, at: [1250, 700], d: 30, hand: 'L'},
  ]}),
];
const voice: Voice = {fps: 30, amp: [], lines: []};
export const RIGTEST_FRAMES = 300;
export const RigTest: React.FC = () => {
  const f = useCurrentFrame();
  const positions: Record<string, [number, number]> = {};
  A.forEach((a) => (positions[a.spec.id] = solve(evaluate(standPose(a.spec.x, a.spec.tw), a.clips, f, a.build), a.build).head));
  return (
    <StyleCtx.Provider value={STYLES.B}>
      <AbsoluteFill style={{background: '#c9d4d8'}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <rect x={0} y={900} width={1920} height={180} fill="#e6ebec" />
          <rect x={960} y={900 - 112 * 0.6 - 10} width={160} height={14} fill="#888" />
          {A.map((a) => {
            const {pose, joints, hairLag} = poseOf(a, f, {voice, positions, tones: {}});
            return <Figure key={a.spec.id} id={a.spec.id} pose={pose} j={joints} b={a.build} look={a.look} hairLag={hairLag} />;
          })}
          <text x={40} y={60} fontSize={40}>{f}</text>
        </svg>
      </AbsoluteFill>
    </StyleCtx.Provider>
  );
};
