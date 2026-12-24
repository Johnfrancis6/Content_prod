import React from 'react';
import {Composition} from 'remotion';
import '../fonts';
import {Short006S6} from './Short006S6';
import {Short006S1} from './Short006S1';
import s1 from './Short006S1.timing.json';
import s6 from './Short006S6.timing.json';

export const ShortsRoot: React.FC = () => (
  <>
    <Composition id="Short-006-S1" component={Short006S1 as any} defaultProps={{guide: false}} durationInFrames={Math.round(s1.duration * s1.fps)} fps={s1.fps} width={1080} height={1920} />
    <Composition id="ShortGuide-006-S1" component={Short006S1 as any} defaultProps={{guide: true}} durationInFrames={Math.round(s1.duration * s1.fps)} fps={s1.fps} width={1080} height={1920} />
    <Composition id="Short-006-S6" component={Short006S6 as any} defaultProps={{guide: false}} durationInFrames={Math.round(s6.duration * s6.fps)} fps={s6.fps} width={1080} height={1920} />
    <Composition id="ShortGuide-006-S6" component={Short006S6 as any} defaultProps={{guide: true}} durationInFrames={Math.round(s6.duration * s6.fps)} fps={s6.fps} width={1080} height={1920} />
  </>
);
