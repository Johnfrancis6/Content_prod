---
name: wd-factcheck
description: Independent fact-check: re-verifies every key fact from its source and searches for a contradicting source. Runs in a separate session.
---
# wd-factcheck
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
Independent fact-check: re-verifies every key fact from its source and searches for a contradicting source. Runs in a separate session.

## Stage card (stage 02) — the reference; it wins over this file
- [02-factcheck.md](../../../docs/system/stages/02-factcheck.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- `01_research/facts.json` and the source copies; **not** `dossier.md`, not A1's session

## Outputs (each must pass `wd-validate`)
- notes in `notes.json` (author `factcheck`)
- `01_research/counter_check.md`
- the verdict (`counter_check`) of each key fact, applied by A1 in reply to the notes

## Prohibited
- editing `facts.json` (only A1 corrects it)
- reading the dossier or A1's session

## Checks
Blocking: K1 (`--gate 02`).
