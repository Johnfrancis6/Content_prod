// Final step of a D-153 thumbnail: name in giant letters behind the head, lights lifted.  node system/thumbs/name.mjs JOB.json
// JOB = [{raw, out, name, light:"#39a8ff", head:{x, y, rx, ry}, size, width, base, lift, glow:[[x, y, rx, ry, opacity]]}]   units: 1344 x 756; head = ellipse of the skull (top half used)
import {readFileSync} from 'fs'; import {shot} from './faces.mjs';
const b64 = (f, m = 'image/png') => `data:${m};base64,${readFileSync(f).toString('base64')}`;
const inter = b64(new URL('../remotion/node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2', import.meta.url).pathname, 'font/woff2');
await shot(JSON.parse(readFileSync(process.argv[2])).map((j) => { const h = j.head, img = `<image href="${b64(j.raw)}" width="1344" height="756" filter="url(#lift)"/>`;
  return [`<style>@font-face{font-family:I;font-weight:900;src:url(${inter})}body{margin:0;background:#000}</style><svg width="1920" height="1080" viewBox="0 0 1344 756"><defs>
<filter id="lift" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="gamma" exponent="${1 / j.lift}" amplitude="1.04"/><feFuncG type="gamma" exponent="${1 / j.lift}" amplitude="1.04"/><feFuncB type="gamma" exponent="${1 / j.lift}" amplitude="1.06"/></feComponentTransfer><feColorMatrix type="saturate" values="1.2"/></filter>
<filter id="tg" x="-.1" y="-.3" width="1.2" height="1.7"><feDropShadow dx="0" dy="4" stdDeviation="12" flood-color="${j.light}" flood-opacity=".6"/></filter>
<linearGradient id="tx" gradientUnits="userSpaceOnUse" x1="0" y1="${j.base - j.size * .73}" x2="0" y2="${j.base}"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="${j.tint ?? '#cfe9ff'}"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="${j.light}"/><stop offset=".5" stop-color="${j.light}" stop-opacity=".35"/><stop offset="1" stop-color="${j.light}" stop-opacity="0"/></radialGradient>
<radialGradient id="sh"><stop offset=".72" stop-color="#02060f" stop-opacity=".75"/><stop offset="1" stop-color="#02060f" stop-opacity="0"/></radialGradient>
<linearGradient id="rm" gradientUnits="userSpaceOnUse" x1="0" y1="${h.y - h.ry}" x2="0" y2="${h.y - h.ry * .42}"><stop offset="0" stop-color="${j.light}" stop-opacity=".8"/><stop offset="1" stop-color="${j.light}" stop-opacity="0"/></linearGradient><clipPath id="hd"><path d="M${h.x - h.rx} ${h.y} A${h.rx} ${h.ry} 0 0 1 ${h.x + h.rx} ${h.y} V756 H${h.x - h.rx}Z"/></clipPath><clipPath id="low"><rect y="${j.base + 14}" width="1344" height="756"/></clipPath></defs>
${img}<text x="672" y="${j.base}" text-anchor="middle" font-family="I" font-weight="900" font-size="${j.size}" textLength="${j.width}" lengthAdjust="spacingAndGlyphs" fill="url(#tx)" stroke="#02050c" stroke-width="18" paint-order="stroke" filter="url(#tg)">${j.name}</text>
<ellipse cx="${h.x}" cy="${h.y}" rx="${h.rx * 1.2}" ry="${h.ry * 1.22}" fill="url(#sh)"/><g clip-path="url(#low)">${img}</g><g clip-path="url(#hd)">${img}</g>
<path d="M${h.x - h.rx} ${h.y} A${h.rx} ${h.ry} 0 0 1 ${h.x + h.rx} ${h.y}" fill="none" stroke="url(#rm)" stroke-width="4"/>
${j.glow.map(([x, y, rx, ry, o]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#g)" opacity="${o}" style="mix-blend-mode:screen"/>`).join('')}</svg>`, 1920, 1080, j.out]; }));
