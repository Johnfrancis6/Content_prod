Thumbnails in the D-153 style (`lit.mjs`: models lit from below in a dark scene, to join to the prompts): strong faces over our characters (`faces.mjs`), one page per video that sets the picture, the face, the glow and the name (`nvidia.mjs`), cut-out of the generated picture (`cut_nvidia.py`, run next to `raw.png`); `head_mask.py` cuts the main head so the name can go behind it (used by `nvidia2.mjs`). The frames come from `system/remotion/src/thumbs/ref.tsx` (`ref-clear`). Pictures stay on Drive. Name in Inter (OFL).
`musk2.mjs`: second drawing of Elon Musk for thumbnails (young smooth face, swept-up hair, small oval eyes, rocket pin).

Last step for every picture: `name.mjs JOB.json` (giant name behind the head, lights lifted); example: `job_010_sony.json` (paths relative to the picture folder).

`title.mjs JOB.json`: name behind a hand-traced head for the inked pictures, 16:9 or 9:16 with a second line (example `job_008_012.json`: SpaceX, its three Shorts, Nintendo). `ink.py`: takes the airbrushed look off a generated picture. `musk2.mjs OUT mood:colour:ink`: models with hard shadows.

`place.py RAW OUT zoom dx dy`: shrinks or moves the picture first so that the head never hides the name (then `bg` and `zoom` in the `title.mjs` job).

`hook_013.mjs OUT WORDS.json [seconds|cues]`: 013, hook « Rosa » (28 s, about 25 s to draw), with `rosa.mjs` (Rosa, Penny) and `night.mjs` (street props).

`schw.mjs`: Steve Schwarzman in the thumbnail style, animated; `schw_models.mjs OUT`: his models for Gemini; `street_013.mjs OUT [frames]`: 8 s style test of the films (D-154), 240 frames in about 10 s.

`scenes/`: film look drawn by hand (2026-12-30, not approved yet): `kit.mjs` (line, light, faces, props), `rosa_hook.mjs OUT [1,2,..]` (six scenes of the hook of 013).

`film_014/sketches.mjs OUTDIR [CHECK.png]`: 014 Uber, one sketch per thumbnail pair with the v5 mascot, `board.png`, and a 160 px check; then reduce the PNG to 256 colours.
