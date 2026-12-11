// Per-video data alias (@video/…), picked by WD_VIDEO (default 001-nvidia): see video_alias.mjs.
// JavaScript, not TypeScript: a .ts config needs a tsconfig.json, which this project does not have.
import {Config} from '@remotion/cli/config';
import {videoAliases} from './video_alias.mjs';

Config.overrideWebpackConfig((c) => ({...c, resolve: {...c.resolve, alias: {...(c.resolve && c.resolve.alias), ...videoAliases()}}}));
