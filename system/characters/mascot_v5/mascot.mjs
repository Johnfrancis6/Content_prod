// Mascot v5, rebuilt in vector from Franco's Gemini picture of 2027-01-01 (body kept; face and hands vary). node mascot.mjs OUTDIR
import {createRequire} from 'module'; import {writeFileSync, mkdirSync} from 'fs';
const {chromium} = createRequire('/')('playwright'), K = '#161616', out = process.argv[2]; mkdirSync(out, {recursive: true});
const P = (d, w = 7, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye = (x, y, dx, dy, r = 1) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="${10.5 * r}" ry="${15 * r}" fill="${K}"/><circle cx="${x + dx + 3.5 * r}" cy="${y + dy - 6 * r}" r="${4 * r}" fill="#fff"/>`;
const BODY = P('M384 766 L400 1018 Q362 1026 361 1040 Q362 1048 378 1047 L408 1036 Q416 1032 415 1022 L408 766Z', 3, K) + P('M476 766 L469 1022 Q468 1032 476 1036 L506 1047 Q522 1048 523 1040 Q522 1026 485 1018 L502 766Z', 3, K)
  + P('M419 462 V506 H466 V462', 7, '#fff') + P('M398 503 H487 L444 640Z', 5, '#fff')
  + P('M398 504 Q358 508 358 552 V755 Q358 766 369 766 H427 L441 750 L455 766 H515 Q526 766 526 755 V552 Q526 508 487 504 L441 640Z', 8, '#6f543f')
  + P('M441 642 V750', 6) + `<path d="M500 512 Q522 520 522 552 V755 Q522 762 515 762 H492 Q508 640 500 512Z" fill="#000" opacity=".13"/>`
  + P('M400 503 L377 522 L387 592 L415 586 L441 640 M484 503 L507 522 L497 592 L470 586 L441 640', 5.5) + P('M433 527 L441 519 L450 527 L447 541 L458 604 L441 631 L427 604 L437 541Z', 5, '#86233a')
  + `<circle cx="453" cy="672" r="5.5" fill="${K}"/><circle cx="453" cy="711" r="5.5" fill="${K}"/>`;
const COIN = (x, y) => `<circle cx="${x}" cy="${y}" r="59" fill="#fdb528" stroke="${K}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="43" fill="none" stroke="#a86f0c" stroke-width="3.5"/>` + P(`M${x - 34} ${y - 20} Q${x - 26} ${y - 40} ${x - 8} ${y - 46}`, 7, 'none', '#fff3cd');
const ARMS = P('M358 551 C288 532 234 470 221 372', 8) + P('M526 552 C562 606 586 660 587 752', 8);
// hands: fingers in black line, same weight as the arms. hold = behind and in front of the coin
const H = {
  twig: {back: P('M255 374 L246 346', 7), front: P('M255 374 L229 336 M255 374 L256 322 M255 374 L281 338', 7), low: P('M587 750 L574 786 M587 750 L586 794 M587 750 L600 788 M587 750 L611 768', 7)},
  small: {back: '', front: P('M255 378 Q238 372 234 352 M255 378 Q250 352 252 334 M255 378 Q270 366 274 346', 8) + `<circle cx="255" cy="377" r="9" fill="${K}"/>`, low: `<circle cx="587" cy="757" r="10" fill="${K}"/>` + P('M583 758 Q574 774 576 788 M587 760 Q586 780 588 794 M592 758 Q600 774 600 786 M594 752 Q608 756 612 768', 7.5)},
};
const strand = P('M465 190 C456 146 480 130 496 139 Q504 143 505 151', 6.5);
const head = (rx = 141) => `<ellipse cx="442" cy="330" rx="${rx}" ry="138" fill="#fff" stroke="${K}" stroke-width="9"/>`;
const ear = (s) => s > 0 ? P('M580 338 Q600 322 608 348 Q610 374 586 377', 7, '#fff') : P('M304 338 Q284 322 276 348 Q274 374 298 377', 7, '#fff');
const glass = (y = 347, r = 46, a = 384, b = 500) => `<circle cx="${a}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="7"/><circle cx="${b}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="7"/>` + P(`M${a + r} ${y - 5} Q442 ${y - 14} ${b - r} ${y - 5} M${a - r} ${y - 6} L306 ${y - 16} M${b + r} ${y - 6} L578 ${y - 14}`, 5.5);
const cheeks = '<ellipse cx="342" cy="408" rx="17" ry="9" fill="#f3a08f" opacity=".55"/><ellipse cx="542" cy="408" rx="17" ry="9" fill="#f3a08f" opacity=".55"/>';
const hairA = P('M305 296 Q318 196 442 192 Q560 196 578 290 Q530 272 482 246 Q440 276 372 276 Q330 282 305 296Z', 4, K);
const hairB = P('M302 322 Q296 190 442 190 Q588 190 582 322 Q572 318 566 296 Q560 270 544 258 Q470 268 410 232 Q384 262 336 268 Q322 282 318 304 Q312 320 302 322Z', 4, K);
const hairC = P('M308 286 Q322 194 442 192 Q558 194 575 280 Q534 250 484 232 Q440 264 372 266 Q332 272 308 286Z', 4, K);
const V = {
  A: {t: 'A', hand: 'twig', face: ear(1) + head() + hairA + glass(350, 50, 382, 500) + eye(382, 352, -8, 0, 1.3) + eye(500, 352, -8, 0, 1.3) + P('M352 290 Q382 272 412 286 M470 286 Q500 272 530 290', 10) + P('M396 418 Q440 456 486 416', 7)},
  B: {t: 'B', hand: 'small', face: ear(-1) + ear(1) + head() + hairB + cheeks + glass(352, 49, 384, 500) + eye(384, 354, 4, 0, 1.45) + eye(500, 354, -4, 0, 1.45) + P('M352 294 Q380 276 410 292 M474 292 Q504 276 532 294', 12) + P('M406 420 Q442 450 480 420', 7)},
  C: {t: 'C', hand: 'twig', face: ear(1) + head() + hairC + glass(352, 48, 384, 500) + eye(384, 356, -10, 0, 1.25) + eye(500, 356, -10, 0, 1.25) + P('M350 298 Q382 292 414 302 M470 286 Q502 264 533 284', 11) + P('M400 428 Q452 446 488 418 M482 411 Q492 412 496 422', 7)},
};
const svg = (v) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 864 1152" width="864" height="1152"><rect width="864" height="1152" fill="#e9eaec"/>${ARMS}${BODY}<g transform="translate(-34 0)">${H[v.hand].back}</g>${v.face}${strand}<g transform="translate(-34 0)">${COIN(254, 281)}${H[v.hand].front}</g>${H[v.hand].low}</svg>`;
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1500, height: 760}, deviceScaleFactor: 2});
for (const v of Object.values(V)) writeFileSync(`${out}/mascot_${v.t}.svg`, svg(v));
await p.setContent(`<body style="margin:0;background:#e9eaec;display:flex;font:700 34px sans-serif">${Object.values(V).map((v) => `<div style="width:500px;text-align:center"><div style="padding-top:16px">${v.t}</div>${svg(v).replace('width="864" height="1152"', 'width="500" height="667"')}</div>`).join('')}</body>`);
await p.screenshot({path: `${out}/mascot_ABC.png`}); await b.close();
