import React from 'react';
import {Thumbnail} from './publish/Thumbnail';
import {Avatar, AVATAR_DEFAULT, Watermark} from './channel/Avatar';
import {Banner} from './channel/Banner';
import {Composition, continueRender, delayRender} from 'remotion';
import {StyleBoardMotion, StyleBoardSheet, BOARD_FRAMES} from './boards/StyleBoard';
import {Reference} from './boards/Reference';
import {ModelSheet, SHEET_IDS} from './cast/ModelSheet';
import {ModelSheetV3, SHEET_V3_IDS} from './anim/ModelSheetV3';
import {ExtrasSheet002} from './anim/ExtrasSheet002';
import {HookPreview160, HookPreview150, HOOK_160_FRAMES, HOOK_150_FRAMES} from './preview/HookPreview';
import {StoryReel, ReelStill, ReelStills, LookFrame, REEL} from './reel/StoryReel';
import {RigTest, RIGTEST_FRAMES} from './anim/RigTest';
import {StoryReelV2AV, REEL2_FRAMES} from './anim/StoryReelV2';
import {HookOpen, HOOK_OPEN_FRAMES} from './videos/002/HookOpen';
import {Frame002, FRAME002_IDS} from './videos/002/Frames';
import {LossTest, LOSS_TEST_FRAMES} from './videos/002/LossTest';
import {Perso4s, PERSO_FRAMES} from './videos/002/Perso4s';
import './fonts';

// Wait for the embedded fonts before any frame is captured
const fontHandle = delayRender('fonts');
document.fonts.ready.then(() => continueRender(fontHandle));

const ids = ['A', 'B', 'C'] as const;

export const Root: React.FC = () => (
  <>
    {ids.map((id) => (
      <Composition key={`m${id}`} id={`Board${id}`} component={StyleBoardMotion} defaultProps={{styleId: id}} durationInFrames={BOARD_FRAMES.total} fps={30} width={1920} height={1080} />
    ))}
    {ids.map((id) => (
      <Composition key={`s${id}`} id={`Sheet${id}`} component={StyleBoardSheet} defaultProps={{styleId: id}} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {ids.map((id) => (
      <Composition key={`r${id}`} id={`Reference${id}`} component={Reference} defaultProps={{styleId: id}} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {SHEET_IDS.map((id) => (
      <Composition key={`sheet-${id}`} id={`Sheet-${id}`} component={ModelSheet} defaultProps={{id}} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {SHEET_V3_IDS.map((id) => (
      <Composition key={`sheetv3-${id}`} id={`SheetV3-${id}`} component={ModelSheetV3} defaultProps={{id}} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    <Composition id="Extras002" component={ExtrasSheet002} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="HookPreview160" component={HookPreview160} durationInFrames={HOOK_160_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="StoryReel" component={StoryReel} durationInFrames={REEL.total} fps={30} width={1920} height={1080} defaultProps={{option: REEL.look}} />
    <Composition id="ReelStill" component={ReelStill} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{block: 'B03.02', option: REEL.look}} />
    <Composition id="ReelStills" component={ReelStills} durationInFrames={REEL.blocks.length} fps={30} width={1920} height={1080} defaultProps={{option: REEL.look}} />
    <Composition id="LookFrame" component={LookFrame} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{block: 'B03.02', line: 'L03.02.04', option: 'A' as const}} />
    <Composition id="HookPreview150" component={HookPreview150} durationInFrames={HOOK_150_FRAMES} fps={30} width={1920} height={1080} />
    {/* 002 on (block C): the story reel of the video picked by WD_VIDEO, look v2, final voice */}
    <Composition id="StoryReel002" component={StoryReelV2AV} durationInFrames={REEL2_FRAMES} fps={30} width={1920} height={1080} defaultProps={{v2: true}} />
    <Composition id="StoryReelV2" component={StoryReelV2AV} durationInFrames={REEL2_FRAMES} fps={30} width={1920} height={1080} defaultProps={{v2: false}} />
    {/* look v2 (session 12, D-84 Q9 Q10 Q12): the default for new videos; on 001 only for the gate U4 proof */}
    <Composition id="StoryReelLookV2" component={StoryReelV2AV} durationInFrames={REEL2_FRAMES} fps={30} width={1920} height={1080} defaultProps={{v2: true, proof: true}} />
    <Composition id="Thumbnail" component={Thumbnail} durationInFrames={1} fps={30} width={1280} height={720} defaultProps={{variant: 'A' as const}} />
    <Composition id="ChannelAvatar" component={Avatar} durationInFrames={60} fps={30} width={800} height={800} defaultProps={AVATAR_DEFAULT} />
    <Composition id="ChannelBanner" component={Banner} durationInFrames={1} fps={30} width={2560} height={1440} defaultProps={{guides: false}} />
    <Composition id="ChannelWatermark" component={Watermark} durationInFrames={1} fps={30} width={300} height={300} />
    {/* 002-anthropic: hook 0–5 s animation test (2026-12-11) */}
    {FRAME002_IDS.flatMap((sc) => ([1, 2] as const).map((o) => (
      <Composition key={`f002-${sc}-${o}`} id={`Frame002-${sc}-${o}`} component={Frame002} defaultProps={{scene: sc, opt: o}} durationInFrames={sc === 'S01' ? HOOK_OPEN_FRAMES : 1} fps={30} width={1920} height={1080} />
    )))}
    <Composition id="LossTest002-V3" component={LossTest} defaultProps={{variant: 'motion' as const}} durationInFrames={LOSS_TEST_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="Perso4s" component={Perso4s} durationInFrames={PERSO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="HookOpen002" component={HookOpen} durationInFrames={HOOK_OPEN_FRAMES} fps={30} width={1920} height={1080} defaultProps={{audio: true}} />
    <Composition id="RigTest" component={RigTest} durationInFrames={RIGTEST_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
