# 08 Picture (first stage of block D)
**Block**: D (picture + sound, 1–2 sessions) · **Gate**: internal picture lock (no Franco gate), then ◆ G3 picture lock + final mix approval at the end of stage 09 · **Owner**: A3 (`wd-production`) · **Franco**: any image generation is described to him first and waits for his OK (D-84 Q7) · **Practice**: P7, P13, dailies

> **D-64 (2026-12-06): no generated (Gemini) backgrounds for now.** Stage 08 builds on the coded sets of story reel v2 (`system/remotion/src/anim/Sets2–Sets4.tsx`) and rig v2; the Gemini flow below stays described but unused until Franco reopens it.

## Goal
Turn the locked script and voice into the locked picture:
- shot breakdown and camera, with a reason for each move;
- images (made by Franco) and coded scenes (Remotion), mixed per scene (D-14);
- rendering block by block, then assembly;
- `events.json`, the spotting sheet handed to sound.

## Inputs
`script.json` · `blocks.json` (locked at G2) · the animatic shots (stage 06) · `cast.json` (look) · `colour_script.json` · `facts.json` (displayed values) · bible §6 · `system/remotion/`.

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
- A3 has locked the picture (`picture_lock.mp4` hashed in `media.json`, `events.json` carries its `lock_sha256`); Franco judges it with the mix at G3. A picture note from G3 reopens only the blocks concerned, then their sound zone.

## Evaluation
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| PI1 | On-screen figures linked to a fact (component props `fact`, `facts`, `*_fact`; no digits in free text) | 100 % | auto — blocking |
| PI2 | Camera intent: moves with a `why`; hold after each impact | 100 %; hold ≥ 0.8 s | auto (`shots.json`: a `why` on every camera or frame; hold measured from each impact, counter landing, ledger stamp or bar filled, to the cut) |
| PI3 | Primary documents shown on screen, highlighted, source named | ≥ 3 moments | auto (`source_on_screen` on a shot with a document layer; the page shows the fact's own `quote`, its source and locator, session 08) |
| PI4 | Dailies: after each render batch, the judge rates each block against its `intent` and the colour script | median ≥ 3.5 / 5; blocks scored ≤ 2 are redone | judge, rubric J-V (sampled frames + shots) |
| PI5 | Render cost: wall time for 12 min | ≤ 1 h (target from T3) | log |
| PI6 | Picture quality and consistency (style, characters on model, figures and graphics readable at first view) | Franco ≥ 4 / 5 | Franco at G3 |
| MO1 | Motion speed (D-61): per actor and shot, peak speed of hands, feet, head (body heights / s), head nod and turn, body turn; per shot camera pan and zoom; lamp level change | hand ≤ 1.1, foot ≤ 1.25, head ≤ 0.5 BH/s; nod ≤ 60 px/s; turn ≤ 2.4 /s; body turn ≤ 3.6 /s; pan ≤ 120 px/s; zoom ≤ 0.12 ×/s; light ≤ 0.4 /s (starting points, 06e) | auto, `check_reel` — **non-blocking until Franco calibrates**; overruns listed and explained |
| FR1 | Framing (D-62): wide = whole bodies and floor; medium = waist up; close-up = eyes in the upper third; no cut at neck, hips, knees, ankles; look room; face in the 90 % safe area; bubbles clear of faces; zoom in range for the size (scaled for small figures); shot ≥ 1.5 s | 0 fails, or each fail explained | auto, `check_reel` + contact sheet by eye |
