// Lip-sync + line weight test: Musk says a real 002 line (CH41 voice), then the founder answers (CH11 voice).
// The camera pushes in to 2.2× on the founder: the outline must keep the same thickness on screen.
// Audio and .lips.json are git-ignored in public/chartest/ (see its README).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Character} from './Character';
import {byId} from './cast';
import {blink, breath, keys, lipsAt, perform} from './anim';
import {useLips} from './useLips';

export const LIP_TEST_FRAMES = 255;
const A = {file: 'chartest/L05.01.01', at: 0.5};
const B = {file: 'chartest/L10.02.02', at: 4.2};

export const LipTest: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const la = useLips(`${A.file}.lips.json`), lb = useLips(`${B.file}.lips.json`);
  const ma = lipsAt(la, t - A.at), fb = lipsAt(lb, t - B.at);
  const zoom = keys(t, [[3.7, 1], [4.4, 2.2]]);
  const [cx, cy] = [700, 560];
  const mp = perform(t, [{t: 0.6, pose: 'cheer', hold: 1.6}]);
  const fp = perform(t, [{t: 4.3, pose: 'explain', hold: 2.2}]);
  return (
    <AbsoluteFill style={{background: '#fbf3e4'}}>
      <Sequence from={Math.round(A.at * 30)}><Audio src={staticFile(`${A.file}.wav`)} /></Sequence>
      <Sequence from={Math.round(B.at * 30)}><Audio src={staticFile(`${B.file}.wav`)} /></Sequence>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>
          <rect x={-2000} y={880} width={6000} height={800} fill="#efe2c8" />
          <path d="M-2000 880 H4000" stroke="#161616" strokeWidth={6 / Math.pow(zoom, 0.8)} />
          <Character def={byId('founder')} x={620} y={900} scale={1.15} zoom={zoom} prop={null} pose={fp.pose} tilt={fp.tilt} headDy={fp.headDy}
            expr={t < 4.2 ? 'happy' : 'neutral'} talk={fb.talk} lip={fb.lip} blink={blink(t, 2)} turn={0.5} bodyDy={breath(t)} />
          <Character def={byId('elon-musk')} x={1250} y={900} scale={1.15} zoom={zoom} flip prop={null} pose={mp.pose} tilt={mp.tilt} headDy={mp.headDy}
            expr={t < 4.2 ? 'laugh' : 'skeptic'} talk={ma.talk} lip={ma.lip} blink={blink(t, 7)} turn={0.5} bodyDy={breath(t, 1)} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
