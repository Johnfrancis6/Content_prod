# J-P — Hook and promise strength (criterion P3, stage 03)
Rubric text: `docs/system/evaluation.md` > Judge rubrics (it wins if this copy differs). Loaded by `wd-judge`.

## You read
`02_story/plan.md` (Promise, Shape) and the hook block(s) of `script.json` (`hook: true`) when they exist. Nothing else: not the author's session, notes or reasoning.

## Anchors (hook and promise)
- **1**: no question raised;
- **3**: a question exists, but is generic ("how did X fail?");
- **5**: a specific, surprising question that the first 40 s pay off with a concrete stake.
2 and 4 sit between the anchors.

## You write
One score from 1 to 5 and the evidence for it: each piece of evidence quotes plan headings, block and line ids.
You describe problems; you **never** propose a rewrite or a fix (P3).
```
python3 system/bin/wd-validate record videos/NNN-slug --id P3 --method judge --value <1-5> \
  --version "plan vN" --evidence "<id>: <what you saw>" [--evidence …]
```
Threshold (stage card): P3 judge ≥ 3.5 / 5. During the pilot, add `--record-only` (evaluation.md > Calibration plan).
