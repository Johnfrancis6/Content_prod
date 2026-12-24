import React from 'react';
import {Composition} from 'remotion';
import '../fonts';
import {byLang} from './lang';
import {Short006S1} from './Short006S1';
import {Short006S2} from './Short006S2';
import {Short006S3} from './Short006S3';
import {Short006S4} from './Short006S4';
import {Short006S5} from './Short006S5';
import {Short006S6} from './Short006S6';
import s1 from './Short006S1.timing.json';
import f1 from './Short006S1.fr.timing.json';
import s2 from './Short006S2.timing.json';
import f2 from './Short006S2.fr.timing.json';
import s3 from './Short006S3.timing.json';
import f3 from './Short006S3.fr.timing.json';
import s4 from './Short006S4.timing.json';
import f4 from './Short006S4.fr.timing.json';
import s5 from './Short006S5.timing.json';
import f5 from './Short006S5.fr.timing.json';
import s6 from './Short006S6.timing.json';
import f6 from './Short006S6.fr.timing.json';

const ALL = [['S1', Short006S1, byLang(s1, f1)], ['S2', Short006S2, byLang(s2, f2)], ['S3', Short006S3, byLang(s3, f3)], ['S4', Short006S4, byLang(s4, f4)], ['S5', Short006S5, byLang(s5, f5)], ['S6', Short006S6, byLang(s6, f6)]] as const;
/** Short-006-S1 … S6; ShortGuide-… shows the safe area. */
export const ShortsRoot: React.FC = () => (
  <>{ALL.flatMap(([id, C, t]) => ['Short', 'ShortGuide'].map((k) => <Composition key={k + id} id={`${k}-006-${id}`} component={C as any} defaultProps={{guide: k === 'ShortGuide'}} durationInFrames={Math.round(t.duration * t.fps)} fps={t.fps} width={1080} height={1920} />))}</>
);
