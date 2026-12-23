import React from 'react';
import {Composition} from 'remotion';
import '../fonts';
import {Short006S6} from './Short006S6';
import s1 from './Short006S6.timing.json';

export const ShortsRoot: React.FC = () => (
  <>
    <Composition id="Short-006-S6" component={Short006S6 as any} defaultProps={{guide: false}} durationInFrames={Math.round(s1.duration * s1.fps)} fps={s1.fps} width={1080} height={1920} />
    <Composition id="ShortGuide-006-S6" component={Short006S6 as any} defaultProps={{guide: true}} durationInFrames={Math.round(s1.duration * s1.fps)} fps={s1.fps} width={1080} height={1920} />
  </>
);
