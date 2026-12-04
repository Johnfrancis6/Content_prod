---
name: wd-validate
description: Validators (code only): schemas, script converter, automatic fact check, blocking criteria, evals.json, scorecard, CI.
---
# wd-validate
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
Validators (code only): schemas, script converter, automatic fact check, blocking criteria, evals.json, scorecard, CI.

## Stage cards (stage all) — the reference; it wins over this file
- [formats.md](../../../docs/system/formats.md)
- [evaluation.md](../../../docs/system/evaluation.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- a video folder or `channel/`

## Outputs (each must pass `wd-validate`)
- error lines (file + JSON path or line number); automatic results in `evals.json` with `--write-evals`; `views/scorecard.md`

## Prohibited
- judging quality (that is the judge or Franco)
- editing any content file other than `script.json` (generated) and `evals.json`

## Checks
Code: `system/wdlib/`, entry `system/bin/wd-validate --help`; tests `system/bin/wd-ci`.
