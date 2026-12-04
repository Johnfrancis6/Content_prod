# J-S — Story pull (criterion S6, stage 05)
Rubric text: `docs/system/evaluation.md` > Judge rubrics (it wins if this copy differs). Loaded by `wd-judge`.

## You read
`02_story/script.json` (text of the lines, in order). Nothing else: not the author's session, notes or reasoning.

## Anchors (story pull, read as a viewer with no finance background)
- **1**: lost by S02;
- **3**: follows, but at least one section has no reason to keep watching;
- **5**: every section ends on a question; the company's story can be retold in 3 sentences (D-39).
2 and 4 sit between the anchors.

## You write
One score from 1 to 5 and the evidence for it: each piece of evidence quotes line ids (L03.02.04) and section ids.
You describe problems; you **never** propose a rewrite or a fix (P3).
```
python3 system/bin/wd-validate record videos/NNN-slug --id S6 --method judge --value <1-5> \
  --version "script vN" --evidence "<id>: <what you saw>" [--evidence …]
```
Threshold (stage card): S6 judge ≥ 3.5 / 5. During the pilot, add `--record-only` (evaluation.md > Calibration plan).
