// What mix.py needs to know of the Shorts. node plan.mjs OUT.json
import {writeFileSync} from 'fs'; import {SHORTS} from './shorts.mjs';
writeFileSync(process.argv[2], JSON.stringify(Object.fromEntries(Object.entries(SHORTS).map(([k, s]) => [k, {src: s.src, seg: s.seg, cta: s.cta, music: s.music, n: Math.floor(s.seg.reduce((q, [a, b]) => q + b - a, 0) * 30 + 1e-6)}]))));
