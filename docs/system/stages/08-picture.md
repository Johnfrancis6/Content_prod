# 08 Picture → V3a
**Owner**: A3 (`wd-production`) · **Franco**: generates the Gemini images from prompt batches · **Gate**: ✋ V3a · **Practice**: P7, P13, dailies

## Goal
Turn the locked script and voice into the locked picture:
- shot breakdown and camera, with a reason for each move;
- images (made by Franco) and coded scenes (Remotion), mixed per scene (D-14);
- rendering block by block, then assembly;
- `events.json`, the spotting sheet handed to sound.

## Inputs
`script.json` · `blocks.json` (after V2; estimated timing before it) · `cast.json` (look) · `colour_script.json` · `facts.json` (displayed values) · bible §6 · `system/remotion/`.

## Outputs
- `05_production/shots.json`, `assets.json`, `prompts/batch_NN.md`.
- Block renders in Drive `renders/blocks/`, then `renders/picture_lock.mp4`.
- `06_sound/events.json`.

## Image loop
Prompt batch → Franco generates in the Gemini app → drops `Annnn_*.png` in `inbox/` → ingestion (size, framing, cut-out on a flat background, hash) → Franco approves on a board → `locked`. There are no seeds. The model name shown in the app is noted. Watermarks are never removed.

## Tools
- Remotion 4.0.548 with headless Chromium. Measured 2026-12-04: 5 s at 1080p30 renders in 18 s; a coded character scene renders 4 s in 7 s.
- ffmpeg.

## Prohibited
- Changing the script text (send a note instead).
- A number hard-coded in a scene (values come from `facts.json` through `[F]` ids).
- An image of a real person; text or a logo inside a generated image (logos needed are drawn and placed in code, D-55); removing a watermark.
- Touching sound.

## Done when (blocking)
- Every asset is `locked` and its sha256 matches `media.json`.
- Every on-screen figure links to a fact.
- `events.json` passes its schema.
- Franco has recorded his V3a verdict.

## Evaluation
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| PI1 | On-screen figures linked to a fact (component props, no digits in free text) | 100 % | auto — blocking |
| PI2 | Camera intent: moves with a `why`; hold after each impact | 100 %; hold ≥ 0.8 s | auto (`shots.json`) |
| PI3 | Primary documents shown on screen, highlighted, source named | ≥ 3 moments | auto (`source_on_screen`) |
| PI4 | Dailies: after each render batch, the judge rates each block against its `intent` and the colour script | median ≥ 3.5 / 5; blocks scored ≤ 2 are redone | judge, rubric J-V (sampled frames + shots) |
| PI5 | Render cost: wall time for 12 min | ≤ 1 h (target from T3) | log |
| PI6 | Picture quality and consistency (style, characters on model, figures and graphics readable at first view) | Franco ≥ 4 / 5 | Franco at V3a |
