# J-R — Dossier usefulness for the writer (criterion R5, stage 01)
Rubric text: `docs/system/evaluation.md` > Judge rubrics (it wins if this copy differs). Loaded by `wd-judge`.

## You read
`01_research/dossier.md` and `01_research/facts.json`. Nothing else: not the author's session, notes or reasoning.

## Anchors (dossier)
- **1**: the answer to the central question is missing or unsourced;
- **3**: present, but the turning point or the disputed points are missing;
- **5**: the answer, the turning points and the disputes are all there, each with fact ids, readable in 5 min.
2 and 4 sit between the anchors.

## You write
One score from 1 to 5 and the evidence for it: each piece of evidence quotes fact ids (F012) and dossier headings.
You describe problems; you **never** propose a rewrite or a fix (P3).
```
python3 system/bin/wd-validate record videos/NNN-slug --id R5 --method judge --value <1-5> \
  --version "facts vN" --evidence "<id>: <what you saw>" [--evidence …]
```
Threshold (stage card): R5 judge ≥ 3.5 / 5. During the pilot, add `--record-only` (evaluation.md > Calibration plan).
