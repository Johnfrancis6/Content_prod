import React from 'react';
import {Composition} from 'remotion';
import {D006, Step1A, Step1B, Step1C} from './Step1';
import {D007, Step2A, Step2N} from './Step2';
import {Step3a, Step3b, Step3c} from './Step3';
import {Step4} from './Step4';
import {Step5} from './Step5';
import '../fonts';

const C: [string, React.FC][] = [['R1-A', Step1A], ['R1-B', Step1B], ['R1-C', Step1C], ['R2-A', Step2A], ['R2-N', Step2N], ['R3-1', Step3a], ['R3-2', Step3b], ['R3-3', Step3c], ['R4', Step4], ['R5', Step5]];
export const ReviewRoot: React.FC = () => <>{C.map(([id, c]) => <Composition key={id} id={id} component={c} durationInFrames={Math.ceil(Math.max(D006.duration, D007.duration) * 30)} fps={30} width={1920} height={1080} />)}</>;
