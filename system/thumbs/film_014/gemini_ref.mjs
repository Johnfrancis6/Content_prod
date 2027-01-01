// 014: clean sheet of the approved mascot (detective, hat A) to attach in Gemini. node system/thumbs/film_014/gemini_ref.mjs OUT.png
import {createRequire} from 'module'; import {mascot, pose, FACE} from '../../characters/mascot_v5/rig.mjs';
const {chromium} = createRequire('/')('playwright');
const arms = {book: 0, hat: 'fedora', l: {at: [292, 740], a: 190, h: 'relax', bend: .4}, r: {at: [592, 740], a: 170, h: 'relax', bend: -.4}};
const heads = [FACE.surpris, FACE.rire, FACE.mefiant, {...FACE.triste, tilt: 2, strand: 0}];
const html = `<body style="margin:0;background:#eceef1;display:flex;align-items:center;justify-content:center;gap:30px"><svg viewBox="170 70 545 1000" width="570" height="1046">${mascot(pose({...arms}))}</svg><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${heads.map((f) => `<svg viewBox="222 40 454 454" width="510" height="510">${mascot(pose({...arms, ...f}))}</svg>`).join('')}</div></body>`;
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1700, height: 1080}}); await p.setContent(html); await p.screenshot({path: process.argv[2]}); await b.close();
