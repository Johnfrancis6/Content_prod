# Mascot of Economics Ground (v5)
Drawing approved by Franco on 2027-01-01 (D-158): `mascot_D.svg`, made by `mascot_d.mjs`. Do not change it without asking him. Same day (D-159): the coin in his hand is replaced by a notebook and a pen, and a glint passes on one lens when he decides to note something. Then (D-160): detective clothes, trench coat and hat, magnifying glass in the right hand, pen only when he writes.

- `rig.mjs`: articulated version. `mascot(pose({...FACE.surpris, ...GESTE.montre}))` returns the SVG; every value can be mixed with `blend(a, b, t)`. 9 faces, 6 gestures (`observe`: magnified eye, `zoom: 1`); `hat: 'fedora' | 'deer' | null`, `coat: 1 | 0`; hands: loupe, pen, hold, relax, open, point, two, three, fist. Glint: `glint: {side: 'a' | 'b', u: 0..1}` (a = left lens in the picture), about 0.8 s. `book`, `penEar`: notebook in hand, pen behind the ear.
- `sheet.mjs OUT.png`: board of faces and gestures.
- `test_detective.mjs OUTDIR [all | stills:0.4]`: 12.4 s silent test, 1920x1080, 30 images per second (`test10_coin.mjs`: first test, with the coin; `test_notebook.mjs`: second test, without the detective clothes; both need the rig of their own commit). Measured 2027-01-01: 300 images of the first test in 6 s, 4 CPUs.
- `mascot.mjs`, `mascot_A/B/C.svg`: earlier trials, not used.

Fairy trial (D-161): `pose({...FAIRY, ...FLY})`, `flap: 0..1` = wings; `sheet_fairy.mjs OUT.png`, `test_fairy.mjs OUTDIR` (11 s: the detective turns into a fairy).

Spirits trial (D-162): `spirit(pose({...MALIN, ...ruse}))`, `JUSTE`, `ferme`; `wav` = tail, `bal` = tilt of the scales; drawn around the head centre, scale .52 beside the mascot. `sheet_spirits.mjs OUT.png`, `test_spirits.mjs OUTDIR` (12 s).

Part in the films (D-163, rules in `docs/v4/mascot.md`): `ROLE.post`, `ROLE.plumb`, `MOUSE` with `mouse()`, `walk(d)`, `winkA` / `winkB`; `extras.mjs` = passers-by (`person({...ANNA})`, no glasses); `notebook.mjs` = handwriting, drawn lines and page turn in time; `test_roles.mjs OUTDIR` = 38 s demo with the time stop.

People of the first subjects (D-164, not approved yet): `SAM`, `ROSA`, `THEO` and `MOOD` in `extras.mjs`; `ROLE.waiter`; hands `phone`, `card`, `terminal`, `spoon`, `tray`; `sets.mjs` = street, café, counter. `sheet_cast.mjs OUT.png`, `test_cast.mjs OUTDIR` (15 s).

Limits: front view with a small head turn only (no profile, no back); no lip-sync yet.
