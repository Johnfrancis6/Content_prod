import React from 'react';
import {Composition} from 'remotion';
import {D006, Step1A, Step1B, Step1C} from './Step1';
import '../fonts';

const C: [string, React.FC][] = [['R1-A', Step1A], ['R1-B', Step1B], ['R1-C', Step1C]];
export const ReviewRoot: React.FC = () => <>{C.map(([id, c]) => <Composition key={id} id={id} component={c} durationInFrames={Math.ceil(D006.duration * 30)} fps={30} width={1920} height={1080} />)}</>;
