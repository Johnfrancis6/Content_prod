import React from 'react';
import {Composition} from 'remotion';
import {Founder} from './Founder';
export const Root: React.FC = () => (
  <Composition id="Founder" component={Founder} durationInFrames={150} fps={30} width={1920} height={1080} />
);
