// 014 Uber: one sketch per thumbnail pair (not final thumbnails), plus board.png and a 160 px check.
// node system/thumbs/film_014/sketches.mjs OUTDIR [CHECK.png]
import {createRequire} from 'module'; import {readFileSync} from 'fs';
import {mascot, pose, FACE, K} from '../../characters/mascot_v5/rig.mjs'; import {person, LEO} from '../../characters/mascot_v5/extras.mjs';
const {chromium} = createRequire('/')('playwright'), OUT = process.argv[2], CHECK = process.argv[3];
const inter = readFileSync(new URL('../../remotion/node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2', import.meta.url)).toString('base64');
const P = (d, w = 7, f = 'none', s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T = (x, y, size, t, fill = '#fff', o = '') => `<text x="${x}" y="${y}" font-family="I" font-weight="900" font-size="${size}" text-anchor="middle" fill="${fill}" ${o}>${t}</text>`;
const at = (x, y, s, h, o = '') => `<g transform="translate(${x - 442 * s} ${y - 345 * s}) scale(${s})" ${o}>${h}</g>`; // x, y = centre of the head
const RED = '#ff4d4d', GREEN = '#3fd67a', YEL = '#ffd23f';
// phone centred on x, y; price fills the screen
const phone = (x, y, s, rot, inside) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-130" y="-190" width="260" height="380" rx="34" fill="#0d1017" stroke="#fff" stroke-width="18"/><rect x="-130" y="-190" width="260" height="380" rx="34" fill="#15181f" stroke="${K}" stroke-width="6"/><rect x="-112" y="-170" width="224" height="340" rx="18" fill="#f6f8fb"/>${inside}</g>`;
const route = `<rect x="-112" y="-170" width="224" height="150" rx="18" fill="#cfe6ee"/>` + P('M-80 -50 C-60 -130 -10 -40 10 -100 S60 -140 76 -140', 10, 'none', '#1d2430') + `<circle cx="-80" cy="-50" r="13" fill="#1d2430"/><circle cx="76" cy="-140" r="16" fill="#1d2430"/>`;
const price = (t, c) => route + T(0, 96, 92, t, c, 'letter-spacing="-4"');
// fingers in front of the phone: side -1 = hand comes from the left
const grip = (x, y, side, n = 4) => [...Array(n)].map((_, i) => P(`M${x} ${y + i * 27} h${-side * 34}`, 31, 'none', '#fff') ).join('') + [...Array(n)].map((_, i) => P(`M${x} ${y + i * 27} h${-side * 34}`, 21)).join('');
const band = (t, size, fill = YEL) => `<g transform="rotate(-1.2 640 650)"><rect x="-40" y="592" width="1360" height="150" fill="${fill}" stroke="${K}" stroke-width="8"/>${T(640, 592 + 62 + size * .36, size, t, K, 'letter-spacing="-2"')}</g>`;
const city = (c) => `<rect width="1280" height="720" fill="#0a0f1e"/><rect width="1280" height="720" fill="url(#g)"/>` + [[0, 300, 150], [140, 240, 130], [262, 330, 120], [900, 290, 130], [1020, 230, 120], [1130, 320, 160]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="480" fill="#111a30"/>` + [...Array(12)].map((_, k) => (k * 7 + i * 3) % 4 ? '' : `<rect x="${x + 18 + (k % 3) * 34}" y="${y + 24 + Math.floor(k / 3) * 56}" width="18" height="26" fill="${c}" opacity=".55"/>`).join('')).join('');
const page = (light, body) => `<svg width="1280" height="720" viewBox="0 0 1280 720"><defs><style>@font-face{font-family:I;font-weight:900;src:url(data:font/woff2;base64,${inter})}</style>
<radialGradient id="g" cx=".5" cy=".62" r=".62"><stop offset="0" stop-color="${light}" stop-opacity=".75"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
<filter id="st" x="-.2" y="-.2" width="1.4" height="1.4"><feMorphology in="SourceAlpha" operator="dilate" radius="8" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feDropShadow in="w" dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity=".7" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<clipPath id="hat"><rect x="-900" y="124" width="2700" height="1200"/></clipPath><filter id="dark"><feColorMatrix values=".16 0 0 0 .05  0 .16 0 0 .08  0 0 .2 0 .2  0 0 0 1 0"/></filter></defs>${body}</svg>`;
const name = `<text x="640" y="176" font-family="I" font-weight="900" font-size="212" text-anchor="middle" textLength="880" lengthAdjust="spacingAndGlyphs" fill="#fff" stroke="#02050c" stroke-width="18" paint-order="stroke">UBER</text>`;
const st = (h) => `<g filter="url(#st)">${h}</g>`, M = (o) => `<g clip-path="url(#hat)">${mascot(pose({hat: 'fedora', strand: 0, book: 0, ...o}))}</g>`; // clip: the strand over the hat would show inside the letters
const sleeve = (d, c) => P(d, 92, 'none', '#fff') + P(d, 76, 'none', K) + P(d, 64, 'none', c);

const SK = {
  A: ["Why Is Your Neighbor's Uber Cheaper Than Yours?", page('#3b6fd8', city('#ffd98a') + st(at(640, 455, 1.24, M({...FACE.surpris, open: 1, mw: 26, eye: 1.4, look: [12, 4], l: {at: [262, 480], a: -30, h: 'hold', bend: -.8}, r: {at: [610, 720], a: 170, h: 'relax', bend: -.3}})))
    + phone(262, 462, 1.18, -6, price('$89', '#d81f2a')) + grip(434, 480, 1)
    + sleeve('M1330 640 L1190 600', '#3f8f6a') + phone(1022, 462, 1.18, 6, price('$66', '#0f8a45')) + grip(1196, 480, 1) + name)],
  B: ["Your Uber Discount Isn't Always a Good Deal", page('#c8362e', city('#ff9a7a') + at(1010, 405, 1.0, person({...LEO, smile: 1, l: {at: [300, 720], a: 190, h: 'relax', bend: .4}, r: {at: [590, 560], a: 10, h: 'relax', bend: .7}}), 'filter="url(#dark)"')
    + phone(1158, 440, .78, 8, price('$66', '#0f8a45')) + st(at(330, 446, 1.2, M({...FACE.fache, lid: .24, smile: -1.1, mw: 42, r: {at: [620, 540], a: 20, h: 'hold', bend: .7}})))
    + phone(678, 420, 1.02, 4, price('$89', '#d81f2a')) + `<g transform="translate(700 262) rotate(-7)">${P('M-150 -38 H120 L160 0 L120 38 H-150Z', 16, GREEN, '#fff') + P('M-150 -38 H120 L160 0 L120 38 H-150Z', 6, GREEN)}${T(-12, 20, 56, '10% OFF', K, 'letter-spacing="-2"')}</g>` + grip(528, 450, -1, 3) + name + band('$23 MORE THAN HIM', 112))],
  C: ['How Uber Decides What You Pay', page('#c98a1e', city('#ffe3a0')
    + st(`<g transform="translate(20 272)">${P('M30 210 Q24 130 110 118 L176 34 Q190 16 220 16 H400 Q428 16 444 36 L510 114 Q580 124 580 190 V250 H30Z', 9, '#1c2230')}${P('M150 116 L204 50 H300 V116Z M322 50 H396 L452 116 H322Z', 7, '#8fc6dd')}<circle cx="150" cy="250" r="54" fill="#333" stroke="${K}" stroke-width="9"/><circle cx="150" cy="250" r="22" fill="#c9ced3"/><circle cx="466" cy="250" r="54" fill="#333" stroke="${K}" stroke-width="9"/><circle cx="466" cy="250" r="22" fill="#c9ced3"/>${T(306, 196, 66, 'Uber')}<rect x="556" y="150" width="26" height="34" rx="8" fill="#ffe28a" stroke="${K}" stroke-width="6"/></g>`)
    + st(at(1030, 446, 1.2, M({...FACE.surpris, browL: [-20, -8], browR: [-20, 8], look: [-14, 6], open: .25, mw: 18, l: {at: [256, 560], a: -40, h: 'hold', bend: -.7}})))
    + P('M560 440 Q590 250 668 300', 9, 'none', '#fff') + st(`<g transform="translate(690 430) rotate(8)">${P('M-120 -90 L-60 -160 H60 L120 -90 V150 H-120Z', 9, '#fff6df')}<circle cx="0" cy="-118" r="17" fill="#0a0f1e" stroke="${K}" stroke-width="6"/><rect x="-84" y="-50" width="168" height="150" rx="10" fill="none" stroke="#cdb98a" stroke-width="8" stroke-dasharray="22 18"/></g>`) + grip(828, 430, 1, 3) + name + band('NO FIXED PRICE', 122))],
  D: ['Uber Tests Its Prices on Random Rides', page('#6a46c8', `<rect width="1280" height="720" fill="#0c0a1a"/><rect width="1280" height="720" fill="url(#g)"/>` + P('M40 560 V300 Q40 216 130 216 H1150 Q1240 216 1240 300 V560Z', 16, '#1b2448', '#2b2350') + [[150, 300], [250, 380], [330, 280], [1120, 300], [1190, 400], [1050, 260]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${22 + i * 3}" fill="${['#ffcf6b', '#ff7d7d', '#8fd0ff'][i % 3]}" opacity=".55"/>`).join('') + P('M190 720 V470 Q190 400 270 400 H690 Q770 400 770 470 V720Z', 9, '#4b3a86')
    + st(at(470, 446, 1.2, M({...FACE.triste, tilt: 2, strand: 0, eye: 1.25, smile: -1, mw: 34, look: [14, 6], browL: [-8, -22], browR: [-8, 22], r: {at: [640, 560], a: 20, h: 'hold', bend: .7}})))
    + phone(880, 440, 1.2, 6, P('M-58 100 V-20 H-96 L-46 -110 L4 -20 H-34 V100Z', 7, RED) + P('M34 -110 V10 H-4 L46 100 L96 10 H58 V-110Z', 7, GREEN)) + grip(716, 480, -1, 3) + name + band('PICKED BY CHANCE', 116))],
};
const b = await chromium.launch(), pg = await b.newPage({viewport: {width: 1280, height: 720}});
const shot = async (html, w, h, path) => { await pg.setViewportSize({width: w, height: h}); await pg.setContent(`<body style="margin:0;background:#16181d">${html}</body>`); await pg.evaluate(() => document.fonts.ready); await pg.screenshot({path}); return readFileSync(path).toString('base64'); };
const img = {}; for (const [k, [, s]] of Object.entries(SK)) img[k] = await shot(s, 1280, 720, `${OUT}/${k}.png`);
await shot(`<div style="font:700 22px sans-serif;color:#fff;padding:20px;width:1240px;display:grid;grid-template-columns:1fr 1fr;gap:20px"><div style="grid-column:1/3;color:#aab">014 Uber : croquis, pas les miniatures finales</div>${Object.entries(SK).map(([k, [t]]) => `<div><img src="data:image/png;base64,${img[k]}" width="610" style="border-radius:12px"><div style="margin-top:8px">${k}. ${t}</div></div>`).join('')}</div>`, 1280, 880, `${OUT}/board.png`);
if (CHECK) await shot(Object.values(img).map((i) => `<img src="data:image/png;base64,${i}" width="160" style="margin:8px">`).join(''), 720, 110, CHECK);
await b.close();
