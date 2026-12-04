# J-U — Packaging (criterion PU4, stage 10)
Rubric text: `docs/system/evaluation.md` > Judge rubrics (it wins if this copy differs). Loaded by `wd-judge`.

## You read
`07_publish/publish.json` (titles, thumbnail text and file) and the hook block(s) of `script.json`. Nothing else: not the author's session, notes or reasoning.

## Anchors (packaging)
- **1**: the title promises something the video does not show;
- **3**: accurate but flat;
- **5**: accurate, specific, and raises the same question as the hook.
2 and 4 sit between the anchors.

## You write
One score from 1 to 5 and the evidence for it: each piece of evidence quotes title text, line ids of the hook.
You describe problems; you **never** propose a rewrite or a fix (P3).
```
python3 system/bin/wd-validate record videos/NNN-slug --id PU4 --method judge --value <1-5> \
  --version "publish vN" --evidence "<id>: <what you saw>" [--evidence …]
```
Threshold (stage card): PU4 judge ≥ 3.5 / 5. During the pilot, add `--record-only` (evaluation.md > Calibration plan).
