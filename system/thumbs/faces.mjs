// Strong thumbnail faces (D-153) drawn over our characters.  node system/thumbs/faces.mjs DIR_OF_CLEAR_FRAMES OUTDIR
// DIR = `npx remotion render src/thumbs/ref.tsx ref-clear DIR --sequence --image-format=png` (frame = person * 6 + expression).
// Also exports faceSvg(who, mood), used by the thumbnail pages. 1200 x 1200 units, head centred on x = 600.
import {readFileSync, mkdirSync} from 'fs'; import {createRequire} from 'module'; import {pathToFileURL} from 'url';
const INK = '#14110f';
export const WHO = {musk: {n: 0, skin: '#f3c4a2', y: 0, brow: '#3a2212'}, huang: {n: 1, skin: '#f3c9a2', y: 0, brow: '#4b4e55', glasses: true}, iwata: {n: 2, skin: '#f1cba5', y: 0, brow: '#14110f', glasses: true}, sony: {n: 3, skin: '#f1cba5', y: -55, brow: '#14110f'}};
const P = (d, f = 'none', w = 16, s = INK) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const eye = (x, y, rx, ry, px, py, pr) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${INK}" stroke-width="14"/><circle cx="${x + px}" cy="${y + py}" r="${pr}" fill="${INK}"/><circle cx="${x + px - pr * .3}" cy="${y + py - pr * .35}" r="${pr * .28}" fill="#fff"/>`;
const teeth = (id, d, lines) => `<clipPath id="${id}"><path d="${d}"/></clipPath>${P(d, '#fff', 18)}<g clip-path="url(#${id})">${lines}</g>${P(d, 'none', 18)}`;
export const faceSvg = (who, mood) => {
  const w = WHO[who], k = w.skin, dark = '#c98f66', b = (d) => P(d, 'none', 34, w.brow); let s = '';
  if (mood === 'grin') { // sly, victorious
    s += eye(480, 610, 80, 72, 14, 14, 34) + eye(720, 610, 80, 72, -14, 14, 34);
    s += P('M385 520 H580 V618 L385 560Z M815 520 H620 V618 L815 560Z', k, 0, 'none') + P('M392 560 L570 612 M808 560 L630 612', 'none', 14);
    s += b('M375 500 L575 590 M825 500 L625 590');
    s += teeth('t' + who, 'M385 740 Q600 830 815 725 Q800 925 600 930 Q410 925 385 740Z', P('M385 830 Q600 895 815 820', 'none', 9) + [450, 510, 570, 630, 690, 750].map((x) => P(`M${x} 730 V940`, 'none', 8)).join(''));
    s += P('M368 715 Q352 745 372 775 M830 700 Q848 732 828 765', 'none', 12);
  } else if (mood === 'sly') { // the level Franco chose for Nvidia (version A): half-closed eyes, one brow up, toothy side smile
    s += eye(480, 620, 88, 84, 10, 10, 40) + eye(720, 620, 88, 84, 10, 10, 40) + P(who === 'sony' ? 'M412 530 H560 L590 598 H370Z M640 530 H788 L830 592 H610Z' : 'M370 500 H590 V598 H370Z M610 490 H830 V592 H610Z', k, 0, 'none') + P('M384 598 H576 M624 592 H816', 'none', 15) + P(`M385 ${who === "sony" ? 540 : 520} Q470 ${who === "sony" ? 520 : 490} 565 ${who === "sony" ? 572 : 545}`, 'none', 26, w.brow) + P(`M630 ${who === "sony" ? 540 : 492} Q710 ${who === "sony" ? 475 : 420} 815 ${who === "sony" ? 505 : 455}`, 'none', 26, w.brow);
    s += teeth('t' + who, 'M440 800 Q600 835 770 745 Q745 895 600 900 Q470 895 440 800Z', P('M455 850 Q610 880 760 800', 'none', 6, '#9a9794')) + P('M752 728 Q772 738 790 764', 'none', 12);
  } else if (mood === 'stubborn') { // annoyed, teeth clenched, still natural
    s += eye(478, 625, 86, 80, 16, 6, 34) + eye(722, 625, 86, 80, -16, 6, 34) + P('M372 520 H580 V612 L380 575Z M828 520 H620 V612 L820 575Z', k, 0, 'none') + P('M384 572 L578 612 M816 572 L622 612', 'none', 15) + P('M388 505 L574 562 M812 505 L626 562', 'none', 27, w.brow);
    s += teeth('t' + who, 'M455 800 Q600 765 745 800 Q765 850 738 890 Q600 865 462 890 Q435 850 455 800Z', P('M448 845 Q600 815 752 845', 'none', 7) + [520, 573, 627, 680].map((x) => P(`M${x} 770 V900`, 'none', 5)).join(''));
  } else if (mood === 'worry') { // surprised and worried, still natural
    s += eye(480, 610, 88, 96, 8, 4, 36) + eye(720, 610, 88, 96, -8, 4, 36) + P('M382 500 Q455 440 560 455', 'none', 25, w.brow) + P('M818 500 Q745 440 640 455', 'none', 25, w.brow);
    s += P('M505 810 Q600 760 695 810 Q712 900 600 905 Q488 900 505 810Z', '#4a0f12', 17) + P('M524 812 Q600 778 676 812 L670 832 Q600 806 530 832Z', '#fff', 7) + `<path d="M545 882 Q600 845 655 882 Q600 905 545 882Z" fill="#ee5a52"/>` + P('M868 560 q26 38 0 54 q-26 -16 0 -54Z', '#7fd0ff', 9);
  } else if (mood === 'smile') { // warm and proud
    s += eye(480, 600, 78, 82, 4, 2, 40) + eye(720, 600, 78, 82, -4, 2, 40) + P('M392 470 Q470 430 556 462', 'none', 25, w.brow) + P('M808 470 Q730 430 644 462', 'none', 25, w.brow);
    s += teeth('t' + who, 'M430 770 Q600 815 770 770 Q745 895 600 900 Q455 895 430 770Z', P('M450 835 Q600 870 750 835', 'none', 6, '#9a9794')) + P('M414 760 Q424 776 440 776 M786 760 Q776 776 760 776', 'none', 12);
  } else if (mood === 'rage') { // furious, teeth clenched
    s += eye(470, 610, 92, 86, 26, 6, 24) + eye(730, 610, 92, 86, -26, 6, 24) + P('M360 480 L585 600 V500Z M840 480 L615 600 V500Z', k, 0, 'none') + b('M362 490 L582 606 M838 490 L618 606');
    s += P('M590 520 V560 M612 520 V560', 'none', 10, dark) + P('M400 690 Q470 725 540 695 M800 690 Q730 725 660 695', 'none', 9, dark);
    s += teeth('t' + who, 'M415 790 Q600 735 785 790 Q812 860 775 912 Q600 870 425 912 Q388 860 415 790Z', P('M400 850 Q600 805 800 850', 'none', 9) + [470, 535, 600, 665, 730].map((x) => P(`M${x} 750 V930`, 'none', 8)).join(''));
    s += `<g stroke="#d62828" stroke-width="15" fill="none" stroke-linecap="round"><path d="M790 440 q22 22 0 46 M838 434 q-20 26 2 48 M786 462 h-1"/></g>`;
  } else if (mood === 'panic') { // eyes out, screaming
    s += eye(470, 590, 104, 118, 6, 6, 24) + eye(730, 590, 104, 118, -6, 6, 24) + b('M365 470 Q430 415 535 425 M835 470 Q770 415 665 425');
    s += P('M480 765 Q600 715 720 765 Q765 945 600 955 Q435 945 480 765Z', '#4a0f12', 18) + P('M505 768 Q600 735 695 768 L688 798 Q600 772 512 798Z', '#fff', 8) + `<path d="M520 915 Q600 850 680 915 Q600 955 520 915Z" fill="#ee5a52"/>`;
    s += [[330, 640], [872, 560]].map(([x, y]) => P(`M${x} ${y} q30 44 0 62 q-30 -18 0 -62Z`, '#7fd0ff', 9)).join('');
  } else { // joy: huge open laugh
    s += eye(480, 590, 84, 94, 0, -6, 44) + eye(720, 590, 84, 94, 0, -6, 44) + b('M385 465 Q470 415 555 455 M815 465 Q730 415 645 455');
    s += P('M400 735 Q600 785 800 735 Q800 955 600 960 Q400 955 400 735Z', '#4a0f12', 18) + P('M412 742 Q600 790 788 742 L782 800 Q600 838 418 800Z', '#fff', 9) + `<path d="M480 925 Q600 840 720 925 Q600 975 480 925Z" fill="#ee5a52"/>`;
  }
  const g = w.glasses ? `<g fill="rgba(255,255,255,.10)" stroke="${INK}" stroke-width="15"><rect x="345" y="${['joy', 'panic', 'smile'].includes(mood) ? 478 : 505}" width="235" height="215" rx="42"/><rect x="620" y="${['joy', 'panic', 'smile'].includes(mood) ? 478 : 505}" width="235" height="215" rx="42"/><path d="M580 590 H620"/></g>` : '';
  const cover = who === 'sony' ? `<ellipse cx="600" cy="742" rx="275" ry="212" fill="${k}"/><rect x="328" y="700" width="544" height="172" rx="50" fill="${k}"/>` : `<ellipse cx="600" cy="705" rx="272" ry="245" fill="${k}"/><rect x="405" y="445" width="390" height="120" rx="30" fill="${k}"/><rect x="342" y="515" width="516" height="120" rx="20" fill="${k}"/><rect x="322" y="560" width="556" height="250" rx="60" fill="${k}"/>`;
  return `<g transform="translate(0 ${w.y})">${cover}${`<ellipse cx="372" cy="745" rx="44" ry="26" fill="#ee5a52" opacity=".28"/><ellipse cx="828" cy="745" rx="44" ry="26" fill="#ee5a52" opacity=".28"/>`}${s}${g}${P('M578 690 Q560 722 600 724 Q640 722 622 690', 'none', 11, '#b07a55')}</g>`;
};
export const headSvg = (dir, who, mood) => `<image href="data:image/png;base64,${readFileSync(`${dir}/element-${String(WHO[who].n * 6).padStart(2, '0')}.png`).toString('base64')}" width="1200" height="1200"/>${faceSvg(who, mood)}`;
export const shot = async (jobs) => { const {chromium} = createRequire('/')('playwright'); const b = await chromium.launch(); await Promise.all(jobs.map(async ([html, w, h, out, clear]) => { const p = await b.newPage({viewport: {width: w, height: h}}); await p.setContent(html); await p.waitForTimeout(400); await p.screenshot({path: out, omitBackground: !!clear}); })); await b.close(); };
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [dir, out] = process.argv.slice(2); mkdirSync(out, {recursive: true});
  await shot([['huang', 'grin'], ['sony', 'grin'], ['musk', 'rage'], ['musk', 'grin'], ['musk', 'panic'], ['iwata', 'joy']].map(([w, m]) => [`<body style="margin:0;background:#d9dee6"><svg width="1200" height="1200" viewBox="0 0 1200 1200">${headSvg(dir, w, m)}</svg>`, 1200, 1200, `${out}/model_${w}_${m}.png`]));
}
