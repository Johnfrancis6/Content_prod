// Thumbnail D ("big number", test 1 of docs/v3/tests.md): the machine of thumb_A_v2.png on the left, $250M on the right.
//   node number.js thumb_A_v2.png OUT.png   (1280x720, Inter 900, LIC-FONT; a 160 px check next to it)
const fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const [raw, out] = process.argv.slice(2);
const b64 = (f) => fs.readFileSync(f).toString('base64');
const font = b64(path.resolve(__dirname, '../../../../system/remotion/node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2'));
const text = (t, y, size, fill) => `<text x="932" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="T" font-size="${size}" letter-spacing="${-0.045 * size}" fill="${fill}" stroke="#0b0b0f" stroke-width="24" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
const html = `<style>@font-face{font-family:T;src:url(data:font/woff2;base64,${font})}*{margin:0}</style>
<svg viewBox="0 0 1280 720" width="1280" height="720" style="display:block"><defs><clipPath id="c"><path d="M0 0H625L545 720H0Z"/></clipPath></defs>
<rect width="1280" height="720" fill="#d3121b"/>
<g clip-path="url(#c)"><image href="data:image/png;base64,${b64(raw)}" x="-742" y="-18" width="1367" height="769"/></g>
<path d="M625 -5L545 725" stroke="#fff" stroke-width="14"/>
${text('$250M', 270, 172, '#ffd21f')}${text('NO COPY', 450, 122, '#fff')}</svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1280, height: 720}});
  await p.setContent(html); await p.evaluate(() => document.fonts.load('10px T').then(() => document.fonts.ready));
  await p.screenshot({path: out});
  await p.setViewportSize({width: 160, height: 90});
  await p.setContent(`<style>*{margin:0}</style><img width=160 height=90 src="data:image/png;base64,${b64(out)}">`);
  await p.screenshot({path: out.replace(/\.png$/, '_160.png')}); await b.close();
})();
