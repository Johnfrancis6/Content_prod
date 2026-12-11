// Bundles check_reel.ts (TypeScript, JSON imports) with esbuild and runs it with the given arguments.
import {build} from 'esbuild';
import {spawnSync} from 'child_process';
import path from 'path';
import os from 'os';
import {fileURLToPath} from 'url';
import {videoAliases} from '../../video_alias.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(os.tmpdir(), `check_reel_${process.pid}.cjs`);
await build({entryPoints: [path.join(here, 'check_reel.ts')], bundle: true, platform: 'node', format: 'cjs', outfile: out, logLevel: 'error', alias: videoAliases(),
  loader: {'.woff': 'empty', '.woff2': 'empty', '.ttf': 'empty', '.css': 'empty'}});
const r = spawnSync(process.execPath, [out, ...process.argv.slice(2)], {stdio: 'inherit'});
process.exit(r.status ?? 1);
