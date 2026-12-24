// v3 compositions (block C/D). One entry per video: `npx remotion render src/v3/index.ts Animatic-003 out.mp4 --scale 0.5`.
import React from 'react';
import {Composition, Still} from 'remotion';
import {Animatic, AnimaticData, Final} from './Animatic';
import lips003 from '../../../../videos/003-nvidia/05_production/lips/voice.lips.json';
import {Lips} from '../characters/anim';
import data003 from '../../../../videos/003-nvidia/05_production/animatic.json';
import data006 from '../../../../videos/006-openai/05_production/animatic.json';
import data007 from '../../../../videos/007-asml/05_production/animatic.json';
import '../fonts';

const VIDEOS: Record<string, AnimaticData> = {'003': data003 as unknown as AnimaticData, '006': data006 as unknown as AnimaticData, '007': data007 as unknown as AnimaticData};
const LIPS: Record<string, Lips> = {'003': lips003 as unknown as Lips};

export const V3Root: React.FC = () => (
  <>
    {Object.entries(VIDEOS).map(([id, d]) => (
      <React.Fragment key={id}>
        <Composition id={`Animatic-${id}`} component={Animatic as any} defaultProps={{data: d, label: true}} durationInFrames={Math.ceil(d.duration * d.fps)} fps={d.fps} width={1920} height={1080} />
        <Composition id={`Final-${id}`} component={Final as any} defaultProps={{data: d, lips: LIPS[id] ?? null}} durationInFrames={Math.ceil(d.duration * d.fps)} fps={d.fps} width={1920} height={1080} />
        <Still id={`AnimaticStill-${id}`} component={Animatic as any} defaultProps={{data: d, label: true}} width={1920} height={1080} />
      </React.Fragment>
    ))}
  </>
);
