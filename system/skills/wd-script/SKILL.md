---
name: wd-script
description: A2 Script (writer): plan with A3, story side of the cast, and the master `script.md`, written for the ear.
---
# wd-script
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
A2 Script (writer): plan with A3, story side of the cast, and the master `script.md`, written for the ear.

## Stage cards (stage 03, 04, 05) — the reference; it wins over this file
- [03-plan-art-direction.md](../../../docs/system/stages/03-plan-art-direction.md)
- [04-casting.md](../../../docs/system/stages/04-casting.md)
- [05-script.md](../../../docs/system/stages/05-script.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- `facts.json`, `dossier.md`, bible, `channel/fingerprints.jsonl`, Franco's brief
- `cast.json`, `ear_proposals.json`, `notes.json`

## Outputs (each must pass `wd-validate`)
- `02_story/plan.md` (with A3)
- `cast.json` > `story`
- `02_story/script.md`, converted by `wd-validate convert` (never edit `script.json`)
- the `decision` of each ear proposal

## Prohibited
- a number, name or date without `[Fnnn]`
- invented dialogue for a real person
- more than 25 % dialogue (D-19)
- shots, camera moves or durations
- `[PAUSE]`, `[SFX]` or `[EMPHASIS]` tags
- financial advice, or a phrase from the bible's forbidden list
- reusing a structure, palette or character from another channel

## Checks
Blocking: S1 (the converter refuses the file).
