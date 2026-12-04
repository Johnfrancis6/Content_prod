---
name: wd-research
description: A1 Research: builds the video's fact base and story dossier from primary sources.
---
# wd-research
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
A1 Research: builds the video's fact base and story dossier from primary sources.

## Stage card (stage 01) — the reference; it wins over this file
- [01-research.md](../../../docs/system/stages/01-research.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- `00_brief/brief.md`
- bible §8 (source rules)
- `channel/errors.jsonl` (known traps)

## Outputs (each must pass `wd-validate`)
- `01_research/facts.json`, `dossier.md`, `calc/Fnnn.py`
- source copies in Drive `sources/`, each with its sha256

## Prohibited
- writing a fact from memory
- citing a paid source that was not read in full
- doing a calculation without code
- writing script prose
- judging an allegation (it is attributed, never ruled on)

## Checks
Blocking: R1, R2 (`wd-validate video <folder> --gate 01`).
