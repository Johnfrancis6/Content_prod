# Mascot of Economics Ground (v5)
Drawing approved by Franco on 2027-01-01 (D-158): `mascot_D.svg`, made by `mascot_d.mjs`. Do not change it without asking him.

- `rig.mjs`: articulated version. `mascot(pose({...FACE.surpris, ...GESTE.montre}))` returns the SVG; every value can be mixed with `blend(a, b, t)`. 8 faces, 5 gestures, hands: relax, hold, open, point, two, three, fist.
- `sheet.mjs OUT.png`: board of faces and gestures.
- `test10.mjs OUTDIR [all | stills:0.4]`: 10 s silent test, 1920x1080, 30 images per second. Measured 2027-01-01: 300 images in 6 s, 4 CPUs.
- `mascot.mjs`, `mascot_A/B/C.svg`: earlier trials, not used.

Limits: front view with a small head turn only (no profile, no back); no lip-sync yet.
