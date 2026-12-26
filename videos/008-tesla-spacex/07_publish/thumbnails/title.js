// "NO DEAL" set in code on a generated thumbnail (Inter 900, LIC-FONT, channel font). 1280x720 + a 160 px check next to it.
//   node title.js RAW.png OUT.png '{"x":860,"y":130,"size":170,"color":"#ffffff","lines":["NO DEAL"],"align":"center","dim":0}'
// x, y: middle of the first line. dim: 0-1 dark fade under the title.
const fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const [raw, out, opt] = process.argv.slice(2);
const o = {x: 860, y: 130, size: 170, color: '#ffffff', stroke: 22, lines: ['NO DEAL'], dim: 0, colors: null, ...JSON.parse(opt || '{}')};
const font = fs.readFileSync(path.resolve(__dirname, '../../../../system/remotion/node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2')).toString('base64');
const img = fs.readFileSync(raw).toString('base64');
const html = `<style>@font-face{font-family:T;src:url(data:font/woff2;base64,${font})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative}
img{width:1280px;height:720px;object-fit:cover;display:block}svg{position:absolute;inset:0}</style><img src="data:image/png;base64,${img}">
<svg viewBox="0 0 1280 720" width="1280" height="720"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-opacity="${o.dim}"/><stop offset="1" stop-opacity="0"/></linearGradient></defs>
<rect width="1280" height="360" fill="url(#g)"/>${o.lines.map((t, i) => `<text x="${o.x}" y="${o.y + i * o.size * 0.92}" text-anchor="middle" dominant-baseline="central" font-family="T" font-size="${o.size}" letter-spacing="${-0.03 * o.size}" fill="${(o.colors || [])[i] || o.color}" stroke="#0b0b0f" stroke-width="${o.stroke}" stroke-linejoin="round" paint-order="stroke">${t}</text>`).join('')}</svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1280, height: 720}});
  await p.setContent(html); await p.evaluate(() => document.fonts.load('10px T').then(() => document.fonts.ready));
  await p.screenshot({path: out});
  await p.setViewportSize({width: 160, height: 90});
  await p.setContent(`<style>*{margin:0}</style><img width=160 height=90 src="data:image/png;base64,${fs.readFileSync(out).toString('base64')}">`);
  await p.screenshot({path: out.replace(/\.png$/, '_160.png')}); await b.close();
})();
