---
name: wd-production
description: A3 Production (director, art director): art direction and colour script with A2 (stage 03), look of the cast (04), story reel (06), shots, prompt batches, coded scenes, renders, spotting sheet (08).
---
# wd-production
**Status: stage 03, 04 and 06 parts working** (stage 03, 04 and 06 sessions, 2026-12-05, first runs on 001-nvidia). Stage 08 part is still a stub. The stage cards win over this file.

## Read first
- Stage cards [03-plan-art-direction.md](../../../docs/system/stages/03-plan-art-direction.md), [04-casting.md](../../../docs/system/stages/04-casting.md), [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md), [08-picture.md](../../../docs/system/stages/08-picture.md).
- [DECISIONS](../../../docs/DECISIONS.md), [bible](../../bible.en.md) §2, §6, §9, [formats](../../../docs/system/formats.md), [style boards](../../../docs/style/boards.md), `system/remotion/src/lib/style.ts` (direction tokens).

## Purpose
Decide, with A2 from the first line (D-21), how the story will be shown, so that the plan never asks for a picture the system cannot make well.

## Inputs
- Stage 03: A2's draft of Promise, Shape and Sections; `facts.json`; bible §6; the direction tokens of the default direction (Lamp, D-43) and the boards.
- Later: `script.json`, `cast.json`, `blocks.json` (after G2 voice lock), `system/remotion/`.

## Stage 03 logic: art direction and colour script (with A2)
1. **As A2 drafts each section**, answer under it with `Picture:` — what carries the section on screen: a Gemini background (a place, no text, no person), coded graphics (anything with a figure or a structure: timeline, curve, bars, map, ledger), or a **primary document** highlighted (bible §2: ≥ 3 moments per video, each with its fact id). Flag at once a beat that needs a real person, a logo or readable text inside an image (bible §9): A2 changes the beat.
2. **Colour script** (`02_story/colour_script.json`): one entry per section, `mood` (the emotion, not the topic), `key` colour, `accent` (never the money colour), `light` (source, quality, change). Build an arc across the sections, not a palette per topic. Keep `money_colour` for figures only. Set `direction` (default Lamp until Franco's visual session) and `status: draft`.
3. **Readability check**: contrast of `money_colour` on each `key` (WCAG ratio, PI6 ≥ 3). Where it is below 3, the figures of that section sit on a data panel, or the key changes; write which in the plan.
4. **`plan.md` > Art direction**: style notes on the channel base (D-30, D-41), image/code mix with an estimated split (assumed until stage 08), the list of primary documents on screen, a one-line colour-script summary, flow direction, cast needs (with A2).
5. **Brand and reference hygiene**: logos the story needs are drawn in the channel's line and placed in code to identify the company, never suggesting a partnership, never inside a Gemini image (D-55); no brand colour as a palette colour outside the logo itself (on 001: never Nvidia green); nothing taken from the reference images or another channel (bible §9).
6. **Close or refuse** each Braintrust note aimed at A3, with the diff as proof.
7. **Prepare Franco's visual session** (D-43, proposed slot: after the stable script, before story reel v1; see STATE): one summary image (D-42) with the colour script, the direction options and what each changes.

## Stage 04 logic: the look of the cast (model sheets)
1. **Medium**: coded component (Remotion), not generated images: the base style is the coded cast v2 line (D-30, D-41), and a real person must never come from an image generator (bible §9.1). Revisit only if a direction needs painted characters (D-22), after a retest of the image models.
2. **One look per role and era** in `system/remotion/src/cast/<video>.ts`: outfit (`hoodie` / `jacket`), wardrobe colours, hair colour and `hairStyle` (`side`, `bun`, `long`, `short`, `bald`), `glasses`, `bodyW` (from `look.build.body_w`), `scale` for a child. Characters that age on screen keep their cut and change hair colour or outfit.
3. **Head shape per character (D-50)**: `head` (`w`, `h`, `square`, `taper`); key characters recognisable at a glance by head shape, hair and clothes.
4. **Distinct at a glance**: two characters who share a scene differ in at least two of outfit type, wardrobe colour family, hair style. Never the brand colour of the company, never the money colour (`#ffb627` on Lamp).
5. **Real people (D-48, D-50)**: a light resemblance from public traits of the era shown (hair style and colour, glasses, clothes, head shape), never an exaggerated feature or a mocking expression, always the caption card. A reference picture from Franco guides the shape only; never copy another channel's drawing (bible §9.8). Unnamed real people and crowds of them are `faceless`.
6. **Sheet** (`ModelSheet.tsx`, composition `Sheet-<id>`): 5 poses, 6 mouths, 5 brows, the looks by era; extras share one sheet. Render to `videos/<video>/03_cast/sheets/` and fill `cast.json` > `look` (`style`, `build`, `outfit`, `sheet`, `component`, `poses`, `mouths`, `brows`, `status: draft`). CA4 counts it.
7. **Check by eye** one combined image of the sheets (labels overlapping, hair reading on the face) before showing Franco.

## Stage 06 logic: Franco's visual session, then the story reel
1. **Visual session (D-43, slot D-49: stable script, before reel v1)**: one image (D-42) with 2–3 look options on the same 2–3 real frames of the video (`LookFrame` composition: a workshop scene, a dialogue scene, a figure), and what each choice changes. Franco chooses; `colour_script.json` > `direction` (first word = option id, read by the reel) and `status: franco_chosen`; plan > Art direction updated.
2. **Reel data**: `system/remotion/src/reel/make_reel_data.py --video … --timeline OUT/timeline.json --out src/reel/reel_<video>.json`. Everything on a frame comes from `script.json`, `facts.json`, `cast.json`, `colour_script.json`: no authored text or number (PI1). Timing is the table read's (measured); without it, estimated at the script rate. Sets are chosen from `where` by keyword (rough coded stand-ins until stage 08); a `where` with two places (`…; then …`) gets one scene per place: people go to the place whose set is the only one they appear in elsewhere, the second place starts after the last line of someone of the first. The scene year (cast looks) comes from years written in the block's own lines and `where`.
3. **Check by eye before rendering the reel**: render the stills (`ReelStills --sequence`, all blocks in one render, ≈ 6 s at 540p) and look at a contact sheet: people where `where` puts them (on or below a stage), bubbles not over a head or a card, figures inside their panel and not over the narration, one panel per fact, the right look per era, faceless where the cast says so.
4. **Render** `StoryReel` at `--scale=0.5` (540p) with the table-read MP3 in `public/reel/`; the annotations (English) show block, time, facts on screen, sensitive facts and silences.
5. **Board**: `make_board.py --video … --reel … --stills … --version N --render MP4 --render-s S --out DIR` → `board.html` (English labels; per block: time, still, where and provisional set, every line with speaker and facts, figures with value and source, sensitive facts, reconstruction card) and `05_production/storyreel.json` (T1r). MP4, board and stills to Drive `videos/VIDEO/storyreel/vN/`; a small enough MP4 also to `docs/previews/`.

## Franco's standing picture rules (D-53, D-54, bible §6)
- **Speech text (D-54)**: every text that shows speech (speech and thought bubbles, subtitles, hook sentences) sits in a slightly deformed, carefully drawn bubble, white fill, black text; figures keep the accent as an amber marker under black text.
- **Hook (D-55, stage 08 with Franco)**: animated scenes of the company and its current moments of glory behind the narrator; no full-screen narration text, only an optional caption at the bottom that never hides the scene. *Superseded preview (D-53, D-54)*: `components/HookReveal.tsx`: the bubble opens in the middle of the screen from the centre, then the words are written one by one at the frame the voice says them (word times from faster-whisper on the take, `src/preview/make_hook_timeline.py`), each with a short digital grain. Note it in the hook block as `> show:` / `> sound:` at stage 05.
- **Objects**: sets, props and scribbled documents are slightly deformed (perspective and proportions a little off) and carefully finished (clean fills, soft shading); Gemini prompts say so, coded objects use the hand-line helpers plus a small shape distortion. Characters keep the clean cast v2 line (D-41).
- **Calm breaths**: the script marks short voiceless moments (journey, arrival, a pause) with `> silence:` and `> sound:`; give each a picture that can hold 2–4 s (a landscape, a street, a room settling), never a real person in an undocumented situation.

## Outputs (each must pass `wd-validate`)
- Stage 03: `plan.md` > Art direction, `colour_script.json`
- Stage 04: `cast.json` > `look`, `system/remotion/src/cast/<video>.ts`, sheets in `03_cast/sheets/`
- Stage 06: `colour_script.json` (`franco_chosen`), reel data, story reel MP4 + board on Drive, `05_production/storyreel.json`
- Later: `shots.json`, `assets.json`, `prompts/batch_NN.md`, renders, `06_sound/events.json`

## Prohibited
- changing the script text (send a note)
- a number hard-coded in a scene
- an image of a real person; text or a logo inside a generated image; removing a watermark
- touching sound
- copying the characters of the reference images

## Checks
- Stage 03: P5 (every section coloured), PI6 contrast computed for the money colour (recorded in the plan).
- Stage 04: model-sheet counts are lint warnings (ex CA4); Franco judges the sheets at G1 (T5r).
- Stage 06: reel coverage log (ex T1r); Franco watches the animatic in full at G2 (T5r).
- Stage 08: PI1 blocking (`--gate G3`); PI2, PI3, FR1 lint; MO1 is a tool (D-84 Q14), overruns listed for Franco at G3. Visual grammar from the style session (D-32, D-41).

## Lessons from 001-nvidia (2026-12-05)
- A daylight key (`#5b7a86`) gave amber figures a contrast of 2.6: daylight sections need a panel behind figures.
- Five primary documents fell out naturally once each crisis was anchored to its filing.
- Stage 06 (session 06c): story reel v1 of 688.6 s rendered at 540p in **369 s** (4 CPU, concurrency 3; 36.6 MB, too big for `docs/previews/`); the 45 board stills in one `ReelStills --sequence` render in 6 s. The contact sheet caught what the code did not: people standing on a stage set 'below the stage', the counter pair placed on the GTC stage of a two-place block, a bubble over a head on a stage, figures spilling over the narration, one fact shown twice, a source label adding words the fact's source does not have.
