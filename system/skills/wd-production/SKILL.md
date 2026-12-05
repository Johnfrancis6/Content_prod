---
name: wd-production
description: A3 Production (director, art director): art direction and colour script with A2 (stage 03), look of the cast (04), story reel (06), shots, prompt batches, coded scenes, renders, spotting sheet (08).
---
# wd-production
**Status: stage 03 part working** (stage 03 session, 2026-12-05, first run on 001-nvidia). Stage 04, 06 and 08 parts are still stubs. The stage cards win over this file.

## Read first
- Stage cards [03-plan-art-direction.md](../../../docs/system/stages/03-plan-art-direction.md), [04-casting.md](../../../docs/system/stages/04-casting.md), [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md), [08-picture.md](../../../docs/system/stages/08-picture.md).
- [DECISIONS](../../../docs/DECISIONS.md), [bible](../../bible.en.md) §2, §6, §9, [formats](../../../docs/system/formats.md), [style boards](../../../docs/style/boards.md), `system/remotion/src/lib/style.ts` (direction tokens).

## Purpose
Decide, with A2 from the first line (D-21), how the story will be shown, so that the plan never asks for a picture the system cannot make well.

## Inputs
- Stage 03: A2's draft of Promise, Shape and Sections; `facts.json`; bible §6; the direction tokens of the default direction (Lamp, D-43) and the boards.
- Later: `script.json`, `cast.json`, `blocks.json` (after V2), `system/remotion/`.

## Stage 03 logic: art direction and colour script (with A2)
1. **As A2 drafts each section**, answer under it with `Picture:` — what carries the section on screen: a Gemini background (a place, no text, no person), coded graphics (anything with a figure or a structure: timeline, curve, bars, map, ledger), or a **primary document** highlighted (bible §2: ≥ 3 moments per video, each with its fact id). Flag at once a beat that needs a real person, a logo or readable text inside an image (bible §9): A2 changes the beat.
2. **Colour script** (`02_story/colour_script.json`): one entry per section, `mood` (the emotion, not the topic), `key` colour, `accent` (never the money colour), `light` (source, quality, change). Build an arc across the sections, not a palette per topic. Keep `money_colour` for figures only. Set `direction` (default Lamp until Franco's visual session) and `status: draft`.
3. **Readability check**: contrast of `money_colour` on each `key` (WCAG ratio, PI6 ≥ 3). Where it is below 3, the figures of that section sit on a data panel, or the key changes; write which in the plan.
4. **`plan.md` > Art direction**: style notes on the channel base (D-30, D-41), image/code mix with an estimated split (assumed until stage 08), the list of primary documents on screen, a one-line colour-script summary, flow direction, cast needs (with A2).
5. **Brand and reference hygiene**: no company logo or brand colour as a palette colour (on 001: never Nvidia green); nothing taken from the reference images or another channel (bible §9).
6. **Close or refuse** each Braintrust note aimed at A3, with the diff as proof.
7. **Prepare Franco's visual session** (D-43, proposed slot: after the stable script, before story reel v1; see STATE): one summary image (D-42) with the colour script, the direction options and what each changes.

## Outputs (each must pass `wd-validate`)
- Stage 03: `plan.md` > Art direction, `colour_script.json`
- Later: `cast.json` > `look`, story reel, `shots.json`, `assets.json`, `prompts/batch_NN.md`, renders, `06_sound/events.json`

## Prohibited
- changing the script text (send a note)
- a number hard-coded in a scene
- an image of a real person; text or a logo inside a generated image; removing a watermark
- touching sound
- copying the characters of the reference images

## Checks
- Stage 03: P5 (every section coloured), PI6 contrast computed for the money colour (recorded in the plan).
- Stage 08: PI1 blocking (`--gate 08`). Visual grammar from the style session (D-32, D-41).

## Lessons from 001-nvidia (2026-12-05)
- A daylight key (`#5b7a86`) gave amber figures a contrast of 2.6: daylight sections need a panel behind figures.
- Five primary documents fell out naturally once each crisis was anchored to its filing.
