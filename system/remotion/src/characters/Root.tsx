import React from 'react';
import {Composition, Still} from 'remotion';
import {CharDemo, DEMO_FRAMES} from './CharDemo';
import {CaricatureCompare, CaricatureViews, CastLineup, CastSheet} from './Sheets';
import {WalkTest, WALK_TEST_FRAMES} from './WalkTest';
import {LipTest, LIP_TEST_FRAMES} from './LipTest';
import {CAST} from './cast';
import {PointsSheet} from './PointsSheet';
import {BADGE_DEMO_FRAMES, BadgeDemo, BadgeSheet, CompanySheet, CompanySheet007, PlainDemo, PlainSheet, PLAIN_DEMO_FRAMES} from './PlainDemo';
import {InkDemo, INK_DEMO_FRAMES} from './InkDemo';
import {SceneTest, SCENE_TEST_FRAMES} from '../camera/SceneTest';
import {Thumb004T1} from '../publish/ThumbV3';

export const CharactersRoot: React.FC = () => (
  <>
    <Composition id="CharDemo" component={CharDemo} durationInFrames={DEMO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WalkTest" component={WalkTest} durationInFrames={WALK_TEST_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LipTest" component={LipTest} durationInFrames={LIP_TEST_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="SceneTest30" component={SceneTest as any} defaultProps={{onTwos: false}} durationInFrames={SCENE_TEST_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="SceneTest15" component={SceneTest as any} defaultProps={{onTwos: true}} durationInFrames={SCENE_TEST_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="Thumb004-T1" component={Thumb004T1} width={1280} height={720} />
    <Still id="PointsSheet" component={PointsSheet} width={1920} height={1080} />
    <Still id="CastLineup" component={CastLineup} width={1920} height={1080} />
    {/* D-112 base v2 "ink" (from 005): same characters, look 'ink' */}
    {/* D-113 sticker retouched (study, from 005 after Franco's OK) */}
    <Still id="CastLineupS2" component={CastLineup as any} defaultProps={{look: 'sticker2'}} width={1920} height={1080} />
    {CAST.map((c) => (
      <Still key={`s2-${c.id}`} id={`CastSheetS2-${c.id}`} component={CastSheet as any} defaultProps={{id: c.id, look: 'sticker2'}} width={1920} height={1080} />
    ))}
    {/* stronger caricature, study 2026-12-22 (look sticker3, waiting for Franco's OK) */}
    {([['1', ['jensen-huang', 'donald-trump', 'engineer']], ['2', ['warren-buffett', 'founder', 'investor']], ['3', ['sam-altman', 'ilya-sutskever', 'sarah-friar']], ['4', ['cn-engineer', 'hiroo-kinoshita', 'christophe-fouquet']], ['5', ['robyn-denholm']]] as [string, string[]][]).map(([n, ids]) => (
      <Still key={n} id={`CaricatureViews${n}`} component={CaricatureViews as any} defaultProps={{ids}} width={1920} height={1080} />
    ))}
    {([['1', ['jensen-huang', 'donald-trump', 'elon-musk', 'warren-buffett', 'tim-cook']], ['2', ['blase', 'founder', 'ceo', 'investor', 'engineer', 'journalist']], ['3', ['colette-kress', 'harvey-jones', 'chris-malachowsky', 'curtis-priem', 'seabury-stanton']]] as [string, string[]][]).map(([n, ids]) => (
      <Still key={n} id={`CaricatureCompare${n}`} component={CaricatureCompare as any} defaultProps={{ids}} width={1920} height={1080} />
    ))}
    {CAST.map((c) => (
      <Still key={`s3-${c.id}`} id={`CastSheetS3-${c.id}`} component={CastSheet as any} defaultProps={{id: c.id, look: 'sticker3'}} width={1920} height={1080} />
    ))}
    {/* D-117: anonymous people in black and white, contact with objects */}
    <Still id="BadgeSheet" component={BadgeSheet} width={1920} height={1080} />
    <Composition id="BadgeDemo" component={BadgeDemo} durationInFrames={BADGE_DEMO_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="CompanySheet" component={CompanySheet} width={1920} height={1080} />
    <Still id="CompanySheet007" component={CompanySheet007} width={1920} height={1080} />
    <Still id="PlainSheet" component={PlainSheet} width={1920} height={1080} />
    <Composition id="PlainDemo" component={PlainDemo} durationInFrames={PLAIN_DEMO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="InkDemo" component={InkDemo} durationInFrames={INK_DEMO_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="CastLineupInk" component={CastLineup as any} defaultProps={{look: 'ink'}} width={1920} height={1080} />
    {CAST.map((c) => (
      <Still key={`ink-${c.id}`} id={`CastSheetInk-${c.id}`} component={CastSheet as any} defaultProps={{id: c.id, look: 'ink'}} width={1920} height={1080} />
    ))}
    {CAST.map((c) => (
      <Still key={c.id} id={`CastSheet-${c.id}`} component={CastSheet as any} defaultProps={{id: c.id}} width={1920} height={1080} />
    ))}
  </>
);
