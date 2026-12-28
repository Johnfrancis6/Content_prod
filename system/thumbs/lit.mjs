// Models with the shadows of a dark scene: our sticker character, lit from below by a coloured light.  node system/thumbs/lit.mjs FRAMES OUTDIR who:mood:colour ...
import {readFileSync, mkdirSync} from 'fs'; import {WHO, headSvg, shot} from './faces.mjs';
const [dir, out, ...jobs] = process.argv.slice(2); mkdirSync(out, {recursive: true});
await shot(jobs.map((j) => { const [who, mood, col] = j.split(':'), f = `data:image/png;base64,${readFileSync(`${dir}/element-${String(WHO[who].n * 6).padStart(2, '0')}.png`).toString('base64')}`;
  const bg = `<radialGradient id="b" cx=".5" cy=".95" r=".95"><stop offset="0" stop-color="${col}" stop-opacity=".75"/><stop offset=".4" stop-color="${col}" stop-opacity=".25"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;
  return [`<body style="margin:0;background:#070b16"><svg width="1200" height="1200" viewBox="0 0 1200 1200"><defs>${bg}
<filter id="w"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter><mask id="m"><image href="${f}" width="1200" height="1200" filter="url(#w)"/></mask>
<linearGradient id="d" x2="0" y2="1"><stop offset="0" stop-color="#0a0d22" stop-opacity=".80"/><stop offset=".42" stop-color="#0a0d22" stop-opacity=".42"/><stop offset=".72" stop-color="#0a0d22" stop-opacity=".05"/><stop offset="1" stop-color="#0a0d22" stop-opacity="0"/></linearGradient>
<radialGradient id="side" cx=".5" cy=".62" r=".46"><stop offset=".55" stop-color="#090b1c" stop-opacity="0"/><stop offset="1" stop-color="#090b1c" stop-opacity=".88"/></radialGradient>
<linearGradient id="u" x2="0" y2="1"><stop offset=".55" stop-color="${col}" stop-opacity="0"/><stop offset=".80" stop-color="${col}" stop-opacity=".42"/><stop offset=".86" stop-color="${col}" stop-opacity=".14"/><stop offset="1" stop-color="${col}" stop-opacity=".06"/></linearGradient>
<filter id="rim" x="-.2" y="-.2" width="1.4" height="1.4"><feDropShadow dx="0" dy="10" stdDeviation="16" flood-color="${col}" flood-opacity=".85"/></filter></defs>
<rect width="1200" height="1200" fill="url(#b)"/><g filter="url(#rim)">${headSvg(dir, who, mood)}</g>
<g mask="url(#m)"><rect width="1200" height="1200" fill="url(#side)" style="mix-blend-mode:multiply"/><rect width="1200" height="1200" fill="url(#d)" style="mix-blend-mode:multiply"/><rect width="1200" height="1200" fill="url(#u)" style="mix-blend-mode:screen"/></g></svg>`, 1200, 1200, `${out}/sticker_${who}_${mood}.png`]; }));
