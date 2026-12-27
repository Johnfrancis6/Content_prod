// Texts set in code on the thumbnails (Inter 900, LIC-FONT). 1280x720 + a 160 px check next to it.
//   node title.js RAW.png OUT.png '[{"x":300,"y":100,"size":130,"rot":0,"lines":["SOLD AT","A LOSS"],"colors":["#fff","#ff2d2d"]}]'
// One entry per block; x, y: middle of the first line. A company name: add "plate":"#colour","w":400,"stroke":0.
const fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const [raw, out, opt] = process.argv.slice(2);
const font = fs.readFileSync(path.resolve(__dirname, '../../../../system/remotion/node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2')).toString('base64');
const uri = (f) => `data:image/png;base64,${fs.readFileSync(f).toString('base64')}`;
const block = (o) => `<g transform="rotate(${o.rot || 0} ${o.x} ${o.y})">${o.plate ? `<rect x="${o.x - o.w / 2}" y="${o.y - o.size * 0.62}" width="${o.w}" height="${o.size * 1.24}" rx="12" fill="${o.plate}" stroke="#0b0b0f" stroke-width="9"/>` : ''}${o.lines.map((t, i) => `<text x="${o.x}" y="${o.y + i * o.size * 0.95}" text-anchor="middle" dominant-baseline="central" font-family="T" font-size="${o.size}" letter-spacing="${-0.03 * o.size}" word-spacing="${0.1 * o.size}" fill="${(o.colors || [])[i] || '#ffffff'}" stroke="#0b0b0f" stroke-width="${o.stroke ?? 22}" stroke-linejoin="round" paint-order="stroke">${t}</text>`).join('')}</g>`;
const html = `<style>@font-face{font-family:T;src:url(data:font/woff2;base64,${font})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative}
img{width:1280px;height:720px;object-fit:cover;display:block}svg{position:absolute;inset:0}</style><img src="${uri(raw)}"><svg viewBox="0 0 1280 720" width="1280" height="720">${JSON.parse(opt).map(block).join('')}</svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1280, height: 720}});
  await p.setContent(html); await p.evaluate(() => document.fonts.load('10px T').then(() => document.fonts.ready));
  await p.screenshot({path: out});
  await p.setViewportSize({width: 160, height: 90});
  await p.setContent(`<style>*{margin:0}</style><img width=160 height=90 src="${uri(out)}">`);
  await p.screenshot({path: out.replace(/\.png$/, '_160.png')}); await b.close();
})();
