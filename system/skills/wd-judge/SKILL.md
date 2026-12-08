---
name: wd-judge
description: Evaluation judge: scores the judge criteria against a written rubric, with evidence. Separate session that never saw the author's reasoning.
---
# wd-judge
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
Evaluation judge: scores the judge criteria against a written rubric, with evidence. Separate session that never saw the author's reasoning.

## Stage card (stage all) — the reference; it wins over this file
- [evaluation.md](../../../docs/system/evaluation.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- only the files named by the rubric (`rubrics/J-*.md`)

## Outputs (each must pass `wd-validate`)
- results in `evals.json` through `wd-validate record … --method judge` (score 1–5 + evidence)

## Prohibited
- proposing a rewrite or a fix
- reading the author's session or notes
- scoring without quoting evidence (line ids, timestamps)

## Checks
One rubric since evaluation v2 (D-84 Q2): J-U (PU4, packaging), run in a separate session and shown to Franco before he picks at G4. Calibrated against Franco's blind score of PU4 on the first 5 videos (evaluation.md > Judge calibration). The v1 rubrics J-R, J-P, J-S, J-V are in `docs/archive/rubrics_v1/`.
