---
name: wd-braintrust
description: Braintrust: peer review of the plan (round 1) and of the story reel + table read (round 2). Separate session.
---
# wd-braintrust
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
Braintrust: peer review of the plan (round 1) and of the story reel + table read (round 2). Separate session.

## Stage cards (stage 03, 06) — the reference; it wins over this file
- [03-plan-art-direction.md](../../../docs/system/stages/03-plan-art-direction.md)
- [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- round 1: `plan.md`, `colour_script.json`
- round 2: story reel v2 and the table read

## Outputs (each must pass `wd-validate`)
- notes in `notes.json` (author `braintrust`), each written as problem → effect → suspected cause

## Prohibited
- imposing a solution
- `blocking` notes (only `major` or `minor`, P3)

## Checks
Measured by P4 (round 1) and T3r (notes loop).
