// Board of the fairy trial for Franco. node sheet.mjs OUT.png
import {createRequire} from 'module'; import {mascot, pose, FACE, FAIRY, FLY} from './rig.mjs';
const {chromium} = createRequire('/')('playwright');
const F = [['Content', 'content'], ['Surpris', 'surpris'], ['Méfiant', 'mefiant'], ["L'éclair", 'mefiant', {side: 'b', u: .62}]];
const fee = (o = {}) => ({...FAIRY, ...o, l: {...FAIRY.l, ...o.l}, r: {...FAIRY.r, ...o.r}});
const G = [['Debout', fee(), 'content'], ['Vole', fee({...FLY, y: -60, flap: .5, l: {at: [230, 610], a: -60, h: 'open', bend: -.6}}), 'rire'], ['Jette un sort', fee({r: {at: [690, 590], a: 78, bend: .7}}), 'parle'], ['Hausse les épaules', fee({shrug: 16, l: {at: [222, 588], a: -40, h: 'open', bend: -1}, r: {at: [668, 590], a: 40, bend: 1}}), 'triste'], ['Détective, pour comparer', {}, 'content']];
const cell = (t, p, vb, w, h) => `<div style="width:${w}px;text-align:center"><svg viewBox="${vb}" width="${w}" height="${h}">${mascot(p)}</svg><div>${t}</div></div>`;
const html = `<body style="margin:0;background:#ebecee;font:700 24px sans-serif"><div style="display:flex;flex-wrap:wrap;gap:20px;padding:20px 40px 0">${F.map(([t, f, glint = null]) => cell(t, pose({...FACE[f], ...fee(), glint}), '217 75 450 475', 365, 386)).join('')}</div><div style="display:flex;padding:20px 20px">${G.map(([t, g, f]) => cell(t, pose({...FACE[f], ...g}), '30 20 850 1050', 312, 385)).join('')}</div></body>`;
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1620, height: 950}, deviceScaleFactor: 1.5}); await p.setContent(html); await p.screenshot({path: process.argv[2]}); await b.close();
