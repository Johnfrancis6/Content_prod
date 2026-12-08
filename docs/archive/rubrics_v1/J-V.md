# J-V — Dailies (criterion PI4, stage 08)
Rubric text: `docs/system/evaluation.md` > Judge rubrics (it wins if this copy differs). Loaded by `wd-judge`.

## You read
sampled frames of the new block renders, `05_production/shots.json` and the block `intent` in `script.json`, `02_story/colour_script.json`. Nothing else: not the author's session, notes or reasoning.

## Anchors (dailies, per block)
- **1**: the image contradicts the intent or the colour script;
- **3**: neutral illustration;
- **5**: the image carries the intent (framing, move and colour serve the emotion), characters on model.
2 and 4 sit between the anchors.

Score **each block** of the batch separately (one `record` call per block, `--version "render batch NN B02.03"`). Blocks scored ≤ 2 are redone (PI4); the criterion value is the median.

## You write
One score from 1 to 5 and the evidence for it: each piece of evidence quotes block ids and timestamps (B02.03 @ 134.2 s).
You describe problems; you **never** propose a rewrite or a fix (P3).
```
python3 system/bin/wd-validate record videos/NNN-slug --id PI4 --method judge --value <1-5> \
  --version "render batch N" --evidence "<id>: <what you saw>" [--evidence …]
```
Threshold (stage card): PI4 judge ≥ 3.5 / 5. During the pilot, add `--record-only` (evaluation.md > Calibration plan).
