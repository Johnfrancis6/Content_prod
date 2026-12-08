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

## Look v2 and shot vocabulary (D-84 Q9, Q10, Q12; session 12 U4)
New videos render with look v2 (`StoryReelV2` prop `v2`, default `LOOK_V2_DEFAULT` in `lib/look.ts`; 001 stays on v1): Lamp floor, narration bubble only in hook blocks and on `key: true` lines, deformation pass on the coded sets. In `shots.json`, each shot names its size and one move from `CAMERA_MOVES` (`push-in`, `pull-back`, `hold`, `drift`, `snap-zoom` with `snap_at`), with a `why`. Rules (bible §6): cut on action, hold on impact ≥ 0.8 s, ≥ 1 close-up per dialogue scene, cutting rate ≈ 2× 001 (12 shots/min). Proof on 001 (gate U4): `StoryReelLookV2`, `src/anim/proof_u4_shots.json` (B04.01 re-cut, 5 → 7 shots).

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

## Evaluation (evaluation v2, D-84 Q2)
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| PI1 | On-screen figures linked to a fact (component props `fact`, `facts`, `*_fact`; no digits in free text) | 100 % | auto — **gate, blocking** |
| PI2 | Camera intent: moves with a `why`; hold after each impact | 100 %; hold ≥ 0.8 s | lint (`shots.json`), non-blocking |
| PI3 | Primary documents shown on screen, highlighted, source named | ≥ 3 moments | lint (`source_on_screen` on a shot with a document layer), non-blocking |
| FR1 | Framing (D-62) and safe area (L5 #20): wide = whole bodies and floor; medium = waist up; close-up = eyes in the upper third; no cut at neck, hips, knees, ankles; look room; face in the 90 % safe area; **no half character at a frame edge**; bubbles clear of faces and cards, **inside the frame**; shot ≥ 1.5 s; **≥ 1 close-up per dialogue scene; hold on impact ≥ 0.8 s**; Lamp frames median luma ≥ 40/255 | 0 fails, or each fail explained | lint (`check_reel [--v2]` → `framing.json`; luma on the rendered segments with ffmpeg), non-blocking |
| PI6 | Picture quality and consistency (style, characters on model, figures readable at first view), from the contact sheet and the render | Franco ≥ 4 / 5 | Franco, eye and ear at G3 (MO1 overruns listed for him) |

Tool (not a criterion, D-84 Q14): MO1 motion speed, `check_reel` → `motion.json`, non-blocking; the animator runs it and lists the overruns for Franco at G3 (starting points D-61, 06e). Log: render wall time (ex PI5).
