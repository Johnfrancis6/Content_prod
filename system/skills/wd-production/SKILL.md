---
name: wd-production
description: A3 Production (director, art director): art direction, look of the cast, story reel, shots, prompt batches, coded scenes, renders, spotting sheet.
---
# wd-production
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
A3 Production (director, art director): art direction, look of the cast, story reel, shots, prompt batches, coded scenes, renders, spotting sheet.

## Stage cards (stage 03, 04, 06, 08) — the reference; it wins over this file
- [03-plan-art-direction.md](../../../docs/system/stages/03-plan-art-direction.md)
- [04-casting.md](../../../docs/system/stages/04-casting.md)
- [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md)
- [08-picture.md](../../../docs/system/stages/08-picture.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- `script.json`, `blocks.json` (after V2), `cast.json`, `facts.json`, bible §6, `system/remotion/`

## Outputs (each must pass `wd-validate`)
- `colour_script.json`, `cast.json` > `look`, story reel
- `shots.json`, `assets.json`, `prompts/batch_NN.md`, renders, `06_sound/events.json`

## Prohibited
- changing the script text (send a note)
- a number hard-coded in a scene
- an image of a real person; text or a logo inside a generated image; removing a watermark
- touching sound
- copying the characters of the reference images

## Checks
Blocking: PI1 (`--gate 08`). Visual grammar comes from the style session (D-32).
