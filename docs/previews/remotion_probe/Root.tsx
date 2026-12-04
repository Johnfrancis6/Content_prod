import React from 'react';
import {Composition} from 'remotion';
import {Founder} from './Founder';
import {Standing} from './Standing';
import {Cast} from './Cast';
import {CastV2} from './Cast_v2';
export const Root: React.FC = () => (
  <>
    <Composition id="Founder" component={Founder} durationInFrames={150} fps={30} width={1920} height={1080} />
    <Composition id="Standing" component={Standing} durationInFrames={120} fps={30} width={1920} height={1080} />
    <Composition id="Cast" component={Cast} durationInFrames={120} fps={30} width={1920} height={1080} />
    <Composition id="CastV2" component={CastV2} durationInFrames={120} fps={30} width={1920} height={1080} />
  </>
);
