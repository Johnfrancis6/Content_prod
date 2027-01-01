// Mascot D: vector redraw of Franco's Gemini picture 4 (2027-01-01), arms tapering from the middle to the fingertips.
// node mascot_d.mjs OUTDIR [GEMINI_PICTURE for a side by side]
import {createRequire} from 'module'; import {writeFileSync, readFileSync, mkdirSync} from 'fs'; import {extname} from 'path';
const {chromium} = createRequire('/')('playwright'), K = '#161616', [, , out, ref] = process.argv; mkdirSync(out, {recursive: true});
const P = (d, w = 7, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// tapered limb along a cubic curve: full width w0 until t=hold, then eases down to w1, round tip
const limb = (b, w0, w1, hold = 0) => {
  const L = [], R = [], n = 48; let end;
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t, c = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3], d = [-3 * u * u, 3 * u * u - 6 * u * t, 6 * u * t - 3 * t * t, 3 * t * t];
    const s = (k, a) => k.reduce((z, q, j) => z + q * b[2 * j + a], 0), x = s(c, 0), y = s(c, 1), dx = s(d, 0), dy = s(d, 1), m = Math.hypot(dx, dy) || 1;
    const e = t < hold ? 0 : (t - hold) / (1 - hold), w = (w0 + (w1 - w0) * e * e * (3 - 2 * e)) / 2;
    L.push([x - dy / m * w, y + dx / m * w]); R.unshift([x + dy / m * w, y - dx / m * w]); end = [x, y];
  }
  return `<path d="M${[...L, ...R].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z" fill="${K}"/><circle cx="${end[0]}" cy="${end[1]}" r="${w1 / 2}" fill="${K}"/>`;
};
const finger = (x, y, mx, my, ex, ey, w = 10) => limb([x, y, mx, my, mx, my, ex, ey], w, 6.5, .2);
const LEGS = P('M384 766 L400 1018 Q362 1026 361 1040 Q362 1048 378 1047 L408 1036 Q416 1032 415 1022 L408 766Z', 3, K) + P('M476 766 L469 1022 Q468 1032 476 1036 L506 1047 Q522 1048 523 1040 Q522 1026 485 1018 L502 766Z', 3, K);
const BODY = P('M419 462 V506 H466 V462', 7, '#fff') + P('M398 503 H487 L444 640Z', 5, '#fff')
  + P('M398 504 Q358 508 358 552 V755 Q358 766 369 766 H427 L441 750 L455 766 H515 Q526 766 526 755 V552 Q526 508 487 504 L441 640Z', 8, '#6f543f') + P('M441 642 V750', 6)
  + P('M400 503 L377 522 L387 592 L415 586 L441 640 M484 503 L507 522 L497 592 L470 586 L441 640', 5.5) + P('M433 527 L441 519 L450 527 L447 541 L458 604 L441 631 L427 604 L437 541Z', 5, '#86233a')
  + `<circle cx="453" cy="672" r="5.5" fill="${K}"/><circle cx="453" cy="711" r="5.5" fill="${K}"/>`;
const ARMS = limb([372, 552, 292, 534, 232, 466, 220, 372], 25, 14, .4) + limb([514, 540, 562, 596, 586, 664, 587, 752], 25, 14, .4);
const COIN = `<circle cx="214" cy="281" r="59" fill="#fdb528" stroke="${K}" stroke-width="8"/><circle cx="214" cy="281" r="43" fill="none" stroke="#a86f0c" stroke-width="3.5"/>` + P('M180 261 Q188 241 206 235', 7, 'none', '#fff3cd');
const palm = (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="13" transform="rotate(${a} ${x} ${y})" fill="${K}"/>`;
const HOLD = palm(219, 359, -6) + finger(214, 358, 200, 350, 199, 332) + finger(219, 354, 216, 338, 217, 318) + finger(224, 357, 236, 347, 236, 328);
const LOW = palm(587, 761, 0) + finger(582, 758, 571, 768, 569, 782) + finger(584, 768, 580, 784, 580, 798) + finger(588, 768, 590, 786, 591, 801) + finger(591, 764, 599, 780, 601, 794);
const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="13.5" ry="20" fill="${K}"/><circle cx="${x - 4}" cy="${y - 8}" r="5" fill="#fff"/>`;
const HEAD = P('M304 338 Q284 322 276 348 Q274 374 298 377', 7, '#fff') + P('M580 338 Q600 322 608 348 Q610 374 586 377', 7, '#fff')
  + `<ellipse cx="442" cy="330" rx="141" ry="138" fill="#fff" stroke="${K}" stroke-width="9"/>` + P('M306 294 A141 138 0 0 1 578 294 Q530 262 482 248 Q440 276 362 274 Q328 280 306 294Z', 4, K)
  + `<circle cx="385" cy="347" r="45" fill="#fff" stroke="${K}" stroke-width="7"/><circle cx="499" cy="347" r="45" fill="#fff" stroke="${K}" stroke-width="7"/>` + P('M430 341 Q442 334 454 341 M340 341 L304 331 M544 341 L580 333', 5.5)
  + eye(388, 347) + eye(495, 347) + P('M351 297 Q382 281 413 293 M470 293 Q500 281 532 297', 9) + P('M404 410 Q442 444 480 410', 7) + P('M465 190 C456 146 480 130 496 139 Q504 143 505 151', 6.5);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 864 1152" width="864" height="1152"><rect width="864" height="1152" fill="#ebecee"/>${LEGS}${ARMS}${BODY}${HEAD}${COIN}${HOLD}${LOW}</svg>`;
writeFileSync(`${out}/mascot_D.svg`, svg);
const at = (s, vb, w, h) => s.replace('viewBox="0 0 864 1152" width="864" height="1152"', `viewBox="${vb}" width="${w}" height="${h}"`);
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 864, height: 1152}, deviceScaleFactor: 2});
await p.setContent(`<body style="margin:0">${svg}</body>`); await p.screenshot({path: `${out}/mascot_D.png`});
if (ref) {
  const img = `data:image/${extname(ref).slice(1)};base64,${readFileSync(ref).toString('base64')}`, old = `<svg viewBox="0 0 864 1152" width="864" height="1152"><image href="${img}" width="864" height="1152"/></svg>`;
  const col = (s, t) => `<div><div style="text-align:center;padding:14px">${t}</div><div style="display:flex">${at(s, '120 110 540 960', 450, 800)}<div>${at(s, '140 210 200 200', 395, 395)}<div style="height:10px"></div>${at(s, '490 640 200 200', 395, 395)}</div></div></div>`;
  await p.setViewportSize({width: 1720, height: 875}); await p.setContent(`<body style="margin:0;background:#ebecee;display:flex;gap:30px;font:700 30px sans-serif">${col(old, 'Avant')}${col(svg, 'Après')}</body>`);
  await p.screenshot({path: `${out}/mascotte_avant_apres.png`});
}
await b.close();
