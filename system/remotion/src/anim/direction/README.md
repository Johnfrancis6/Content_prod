# system/remotion/src/anim/direction (sessions 06d, 06e; stage 08)
The direction of each video as Python data, one file per group of sections (`s01_s03.py`, `s04_s06.py`, ...).
`make_shots.py` executes every `s*.py` here, in name order, with its helpers in scope:
`scene` (a staged set: cast, props, items, set switches), `actor`, `A` (an action at a time), `shot` (explicit camera
`from`/`to`), `fshot` (automatic framing from size + who is on screen), `cam`, `chars`, `T` (a time from a block,
line or word id, e.g. `"L01.01.01:selling+0.8"`), `S` / `G` (scale and ground of the wide frame).
Output: `videos/<id>/05_production/shots.json` (formats.md > shots.json, with its 06d/06e extension).
Rules: every move has a `why` (PI2); figures only through fact ids (PI1); real people drawn, silent unless the
line is their own quoted words (D-48); then run `check_reel.mjs` (FR1 framing, MO1 motion).
