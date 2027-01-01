// Board of expressions and gestures for Franco. node sheet.mjs OUT.png
import {createRequire} from 'module'; import {mascot, pose, FACE, GESTE} from './rig.mjs';
const {chromium} = createRequire('/')('playwright');
const F = [['Content', 'content'], ['Parle', 'parle'], ['Rit', 'rire'], ['Surpris', 'surpris'], ['Méfiant', 'mefiant'], ['Fâché', 'fache'], ['Triste', 'triste'], ['Réfléchit', 'pense']];
const G = [['La pièce', 'piece', 'content'], ['Montre', 'montre', 'parle'], ['Compte', 'compte', 'content'], ['Hausse les épaules', 'epaules', 'triste'], ['Réfléchit', 'menton', 'pense']];
const cell = (t, p, vb, w, h) => `<div style="width:${w}px;text-align:center"><svg viewBox="${vb}" width="${w}" height="${h}">${mascot(p)}</svg><div>${t}</div></div>`, none = {coin: null, l: {at: [300, 752], a: 180, h: 'relax'}};
const html = `<body style="margin:0;background:#ebecee;font:700 24px sans-serif"><div style="display:flex;flex-wrap:wrap;padding:20px 40px 0">${F.map(([t, f]) => cell(t, pose({...FACE[f], ...none}), '242 110 400 450', 385, 400)).join('')}</div><div style="display:flex;padding:20px 20px">${G.map(([t, g, f]) => cell(t, pose({...FACE[f], ...GESTE[g]}), '110 110 730 960', 316, 416)).join('')}</div></body>`;
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1620, height: 1400}, deviceScaleFactor: 1.5}); await p.setContent(html); await p.screenshot({path: process.argv[2]}); await b.close();
