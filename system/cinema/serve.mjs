// Opens a page module in the pre-installed Chromium, with the repo served on localhost (no internet needed).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {createRequire} from 'node:module'; import {fileURLToPath} from 'node:url';
const require = createRequire(import.meta.url); export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const TYPE = {'.mjs': 'text/javascript', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.json': 'application/json', '.html': 'text/html'};
export const open = async (mod, {W = 1920, H = 1080, query = ''} = {}) => {
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end(`<!doctype html><body style="margin:0;background:#888"><script type="module">import * as m from '/${mod}';window.m=m;window.query=${JSON.stringify(query)};await document.fonts.ready;await m.init?.();window.ready=1</script>`); } const f = path.join(ROOT, u); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
  await new Promise((k) => srv.listen(0, '127.0.0.1', k));
  const {chromium} = require('playwright'), b = await chromium.launch(), pg = await b.newPage({viewport: {width: W, height: H}}); let bad = null; pg.on('pageerror', (e) => { bad = e.stack || e.message; }); pg.on('console', (m) => m.type() === 'error' && !/favicon/.test(m.text() + m.location().url) && console.error(m.text(), m.location().url));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/`); for (let i = 0; i < 300 && !bad && !(await pg.evaluate(() => window.ready)); i++) await new Promise((k) => setTimeout(k, 50)); if (bad) { await b.close(); srv.close(); throw new Error(bad); }
  return {pg, close: async () => { await b.close(); srv.close(); }};
};
