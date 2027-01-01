# Mascot of Economics Ground (v5)
Drawing approved by Franco on 2027-01-01 (D-158): `mascot_D.svg`, made by `mascot_d.mjs`. Do not change it without asking him. Same day (D-159): the coin in his hand is replaced by a notebook and a pen, and a glint passes on one lens when he decides to note something.

- `rig.mjs`: articulated version. `mascot(pose({...FACE.surpris, ...GESTE.montre}))` returns the SVG; every value can be mixed with `blend(a, b, t)`. 9 faces, 6 gestures; hands: pen, hold, relax, open, point, two, three, fist. Glint: `glint: {side: 'a' | 'b', u: 0..1}` (a = left lens in the picture), about 0.8 s. `book`, `penEar`: notebook in hand, pen behind the ear.
- `sheet.mjs OUT.png`: board of faces and gestures.
- `test_notebook.mjs OUTDIR [all | stills:0.4]`: 12.4 s silent test, 1920x1080, 30 images per second (`test10_coin.mjs`: first test, with the coin; runs on the rig of commit before D-159 only). Measured 2027-01-01: 300 images of the first test in 6 s, 4 CPUs.
- `mascot.mjs`, `mascot_A/B/C.svg`: earlier trials, not used.

Limits: front view with a small head turn only (no profile, no back); no lip-sync yet.
