// ASML-style thumbnails (Franco, 2026-12-27): slanted red banner top left, company names large on the objects. 1280x720 + 160 px check.
//   node banner.js SPEC RAW.png OUT.png     SPEC: V1 | V2 | V3 (below)
const fs = require('fs'), path = require('path'), {chromium} = require('playwright');
const [spec, raw, out] = process.argv.slice(2);
const font = fs.readFileSync(path.resolve(__dirname, '../../../../system/remotion/node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2')).toString('base64');
const img = `data:image/png;base64,${fs.readFileSync(raw).toString('base64')}`;
// text fitted to width w, centred on (x, y), rotated r, letters z px high (font size)
const t = (s, x, y, z, w, f, o = {}) => `<g transform="translate(${x} ${y}) ${o.m || ''} rotate(${o.r || 0})"><text text-anchor="middle" dominant-baseline="central" font-family="T" font-size="${z}" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${f}" ${o.st ? `stroke="${o.sc || '#0b1230'}" stroke-width="${o.st}" stroke-linejoin="round" paint-order="stroke"` : ''}>${s}</text></g>`;
const banner = (s, w, h = 126, y = 26) => `<path d="M0 ${y} H${w} L${w - 36} ${y + h} H0Z" fill="#e5322d"/>${t(s, (w - 30) / 2 + 4, y + h / 2 + 3, h * 0.92, w - 100, '#fff')}`;
const im = (x, y, w, h) => `<image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
const S = {
  V1: () => `<rect width="640" height="720" fill="#ffd902"/><rect x="640" width="640" height="720" fill="#0040a8"/>${im(0, 112, 1280, 720)}
    <rect width="640" height="122" fill="#ffd902"/><rect x="640" width="640" height="122" fill="#0040a8"/>
    ${banner('MUSK vs MUSK', 660, 118, 18)}${t('TESLA', 482, 232, 106, 290, '#e5322d', {st: 18, sc: '#fff'})}${t('SPACEX', 797, 232, 104, 278, '#fff', {st: 18})}`,
  V2: () => `${im(0, 0, 1280, 720)}${banner('WHY NOT?', 440, 118, 22)}${t('TESLA', 275, 235, 120, 320, '#ff4a40', {st: 20, sc: '#fff'})}${t('SPACEX', 1000, 520, 150, 470, '#fff', {r: -26, st: 20, sc: '#1d4fc4'})}`,
  V3: () => `${im(0, 0, 1280, 720)}<path d="M396 24 H1050 L1014 150 H360Z" fill="#e5322d"/>${t('NO DEAL', 705, 90, 118, 540, '#fff')}${t('TESLA', 735, 500, 118, 370, '#e5322d', {r: 17, st: 20, sc: '#fff'})}${t('SPACEX', 1138, 385, 84, 370, '#fff', {r: -90, st: 14, sc: '#1d4fc4'})}`,
};
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1280, height: 720}});
  await p.setContent(`<style>@font-face{font-family:T;src:url(data:font/woff2;base64,${font})}*{margin:0}svg{display:block}</style><svg viewBox="0 0 1280 720" width="1280" height="720">${S[spec]()}</svg>`);
  await p.evaluate(() => document.fonts.load('10px T').then(() => document.fonts.ready)); await p.screenshot({path: out});
  await p.setViewportSize({width: 160, height: 90});
  await p.setContent(`<style>*{margin:0}</style><img width=160 height=90 src="data:image/png;base64,${fs.readFileSync(out).toString('base64')}">`);
  await p.screenshot({path: out.replace(/\.png$/, '_160.png')}); await b.close();
})();
