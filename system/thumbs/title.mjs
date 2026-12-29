// Giant name behind a hand-traced head, for the inked pictures (hard shadows kept, no glow over the drawing).  node system/thumbs/title.mjs JOB.json
// JOB = [{raw, out, w, h, name, base, size, width, sub, subBase, subSize, subWidth, light, lift, head:"path of the hair and head", patch:"svg under the name", over:"svg on top"}]
import {readFileSync} from 'fs'; import {shot} from './faces.mjs';
const b64 = (f, m = 'image/png') => `data:${m};base64,${readFileSync(f).toString('base64')}`;
const inter = b64(new URL('../remotion/node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2', import.meta.url).pathname, 'font/woff2');
await shot(JSON.parse(readFileSync(process.argv[2])).map((j) => { const W = j.w, H = j.h, k = W > H ? 1920 / W : 1080 / W, [z, zx, zy] = j.zoom ?? [1, 0, 0];
  const img = `<image href="${b64(j.raw)}" width="${W}" height="${H}" filter="url(#lift)" transform="translate(${zx} ${zy}) scale(${z})"/>`;
  const txt = (s, y, size, width, fill, sw) => `<text x="${W / 2 + size * .02}" y="${y + size * .045}" text-anchor="middle" font-size="${size}" textLength="${width}" lengthAdjust="spacingAndGlyphs" fill="#000" stroke="#000" stroke-width="${sw}">${s}</text><text x="${W / 2}" y="${y}" text-anchor="middle" font-size="${size}" textLength="${width}" lengthAdjust="spacingAndGlyphs" fill="${fill}" stroke="#04050b" stroke-width="${sw}" paint-order="stroke">${s}</text>`;
  const g = 1 / (j.lift ?? 1.15);
  return [`<style>@font-face{font-family:I;font-weight:900;src:url(${inter})}body{margin:0;background:#000}text{font-family:I;font-weight:900;stroke-linejoin:round}</style><svg width="${W * k}" height="${H * k}" viewBox="0 0 ${W} ${H}"><defs>
<filter id="lift" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="gamma" exponent="${g}" amplitude="1.04"/><feFuncG type="gamma" exponent="${g}" amplitude="1.04"/><feFuncB type="gamma" exponent="${g}" amplitude="1.04"/></feComponentTransfer><feColorMatrix type="saturate" values="1.22"/></filter>
<radialGradient id="g"><stop offset="0" stop-color="${j.light}"/><stop offset=".5" stop-color="${j.light}" stop-opacity=".35"/><stop offset="1" stop-color="${j.light}" stop-opacity="0"/></radialGradient>
<clipPath id="up"><rect width="${W}" height="${j.base + 14}"/></clipPath><clipPath id="hd"><path d="${j.head ?? 'M0 0Z'}"/></clipPath></defs>${img}${j.patch ?? ''}
${txt(j.name, j.base, j.size, j.width, '#fff', j.size * .075)}${j.sub ? txt(j.sub, j.subBase, j.subSize, j.subWidth, j.light, j.subSize * .16) : ''}
${j.head ? `<g clip-path="url(#up)" transform="translate(${zx} ${zy}) scale(${z})"><path d="${j.head}" fill="#04050b" stroke="#04050b" stroke-width="12" stroke-linejoin="round"/></g><g transform="translate(${zx} ${zy}) scale(${z})"><g clip-path="url(#hd)"><image href="${b64(j.raw)}" width="${W}" height="${H}" filter="url(#lift)"/></g></g>` : ''}${j.over ?? ''}</svg>`, Math.round(W * k), Math.round(H * k), j.out]; }));
