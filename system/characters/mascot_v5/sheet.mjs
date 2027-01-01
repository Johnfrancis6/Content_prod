// Board of expressions and gestures for Franco. node sheet.mjs OUT.png
import {createRequire} from 'module'; import {mascot, pose, FACE, GESTE} from './rig.mjs';
const {chromium} = createRequire('/')('playwright');
const F = [['Content', 'content'], ['Parle', 'parle'], ['Rit', 'rire'], ['Surpris', 'surpris'], ['Méfiant', 'mefiant'], ["L'éclair (verre droit)", 'mefiant', {side: 'b', u: .62}], ["L'éclair (verre gauche)", 'mefiant', {side: 'a', u: .42}], ['Fâché', 'fache']];
const G = [['Carnet en main', 'carnet', 'content'], ['Prend des notes', 'note', 'note'], ['Montre avec le stylo', 'montre', 'parle'], ['Compte', 'compte', 'content'], ['Hausse les épaules', 'epaules', 'triste'], ['Réfléchit', 'menton', 'pense']];
const cell = (t, p, vb, w, h) => `<div style="width:${w}px;text-align:center"><svg viewBox="${vb}" width="${w}" height="${h}">${mascot(p)}</svg><div>${t}</div></div>`;
const html = `<body style="margin:0;background:#ebecee;font:700 24px sans-serif"><div style="display:flex;flex-wrap:wrap;padding:20px 40px 0">${F.map(([t, f, glint = null]) => cell(t, pose({...FACE[f], glint}), '242 110 400 450', 385, 400)).join('')}</div><div style="display:flex;padding:20px 20px">${G.map(([t, g, f]) => cell(t, pose({...FACE[f], ...GESTE[g]}), '120 110 710 960', 263, 356)).join('')}</div></body>`;
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1620, height: 1400}, deviceScaleFactor: 1.5}); await p.setContent(html); await p.screenshot({path: process.argv[2]}); await b.close();
