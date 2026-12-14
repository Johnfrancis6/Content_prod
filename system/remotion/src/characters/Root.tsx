import React from 'react';
import {Composition, Still} from 'remotion';
import {CharDemo, DEMO_FRAMES} from './CharDemo';
import {CastLineup, CastSheet} from './Sheets';
import {WalkTest, WALK_TEST_FRAMES} from './WalkTest';
import {LipTest, LIP_TEST_FRAMES} from './LipTest';
import {CAST} from './cast';

export const CharactersRoot: React.FC = () => (
  <>
    <Composition id="CharDemo" component={CharDemo} durationInFrames={DEMO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WalkTest" component={WalkTest} durationInFrames={WALK_TEST_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LipTest" component={LipTest} durationInFrames={LIP_TEST_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="CastLineup" component={CastLineup} width={1920} height={1080} />
    {CAST.map((c) => (
      <Still key={c.id} id={`CastSheet-${c.id}`} component={CastSheet as any} defaultProps={{id: c.id}} width={1920} height={1080} />
    ))}
  </>
);
