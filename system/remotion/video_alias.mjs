// Per-video data for the story reel (block C, 002 session 1): one set of compositions and checks, the video picked by
// the environment variable WD_VIDEO (default 001-nvidia, so 001's renders are unchanged). Used by remotion.config.js
// (webpack alias) and check_reel.mjs / contact_sheet.mjs (esbuild alias).
//   WD_VIDEO=002-anthropic npx remotion render src/index.ts StoryReel002 …
import path from 'path';

// run from system/remotion (the remotion config is bundled to CJS, where import.meta.url is not set)
const here = process.cwd();
const repo = path.resolve(here, '..', '..');
const CAST_FILE = {'001-nvidia': 'nvidia001', '002-anthropic': 'anthropic002'};

export const VIDEO = process.env.WD_VIDEO || '001-nvidia';

export function videoAliases(video = VIDEO) {
  if (!CAST_FILE[video]) throw new Error(`WD_VIDEO=${video}: no cast file mapped in video_alias.mjs`);
  return {
    '@video/shots.json': path.join(repo, 'videos', video, '05_production', 'shots.json'),
    '@video/facts.json': path.join(repo, 'videos', video, '01_research', 'facts.json'),
    '@video/voice.json': path.join(here, 'src', 'anim', `voice_${video}.json`),
    '@video/reel.json': path.join(here, 'src', 'reel', `reel_${video}.json`),
    '@video/cast': path.join(here, 'src', 'cast', `${CAST_FILE[video]}.ts`),
  };
}
