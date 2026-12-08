# Session 08: picture of 001-nvidia (stage 08, gate V3a)

## Why (Franco, 2026-12-06, D-66)
Franco passed V2 at 4/5: **the audio of 001-nvidia is locked** (final voice of script v6, 686.95 s). Stage 08 turns the locked voice and story reel v2 into the locked picture. No generated (Gemini) backgrounds for now (D-64): the picture builds on the coded sets (`Sets2–Sets4.tsx`) and rig v2 of story reel v2.

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (most relevant: D-14 images and coded scenes per scene, D-30/D-41/D-53 drawing style, D-48/D-50 real people, D-55 drawn logos, D-58 look "Lamp, then day", D-60–D-62 animation, framing and motion speed, D-64 coded sets, D-65/D-66 voice).
- Card `docs/system/stages/08-picture.md` (outputs, Evaluation PI1–PI6, MO1, FR1), `docs/system/formats.md` (`shots.json` and its 06d/06e extension, `events.json`), skill `wd-production`.
- What exists: `system/remotion/src/anim/` (README, `make_shots.py`, `direction/s*.py`, `reel2.ts`, `check_reel.mjs`), `videos/001-nvidia/05_production/shots.json` (137 shots, **already timed on the final voice**), `storyreel.json`, reel v2 on Drive `storyreel/v2/`.
- The locked voice: `04_audio/blocks.json` and `lines.json` (block, line and keyword times), Drive `videos/001-nvidia/audio/voice.wav` and `audio/blocks/`. Word times for the mouths: `system/remotion/src/anim/voice_001-nvidia.json` (built with `make_anim_data.py --final`).

## Decided (do not reopen)
Script v6 and the locked voice (D-66); coded sets, no Gemini backgrounds (D-64); rig v2, action library, framing and motion checks as the base (D-61, D-62); look "Lamp, then day" (D-58); figures only from `facts.json`.

## Open points to settle here
- **Framing debts**: two borderline FR1 fails after the voice was re-timed, CH03's hips 29 px from the bottom edge (rule 30 px): SH03.02.02 and SH06.03.03. Fix in the direction or the camera, not by loosening the rule.
- **Contract debts from 06e** (not from session 07): `shots.json` uses fields beyond `shots.schema.json` (`scenes[]`, `frame`, `scene`, `from`/`to`, `fg`, top-level `version`, `scope`, `covered`, `excerpt`); `05_production/reports/` has files with no schema and no README; `src/anim/direction/` has no README; the criteria registry finds MO1 but `test_repo` does not expect it. Result: `wd-ci` shows 304 errors and 4 repo tests fail. Bring the schema and the formats up to the 06e extension (D-28: update the card and formats.md), then `wd-ci` must pass.
- MO1's 20 small overruns: still non-blocking until Franco calibrates; list them with their reason.
- Picture quality at full resolution (PI6 for Franco at V3a): reel v2 was a story reel; check readability of figures and documents at 1080p.

## Build, in this order
1. Pay the contract debts above (schemas, READMEs, registry test), `wd-ci` green. Commit.
2. Fix the two framing fails; re-run `make_shots.py` and `check_reel.mjs` (framing 0 fails or each one explained).
3. Picture pass block by block on the locked voice: the remaining stand-ins named in STATE (simulated document pages, B11.03's cold curve, B12.04 bars), PI1 (every figure from a fact), PI2 (each move has a `why`, hold ≥ 0.8 s after impacts), PI3 (≥ 3 primary documents shown with their source).
4. Render at 1080p30 block by block in the background, then assemble `renders/picture_lock.mp4` with the locked voice; push to Drive `renders/` as you go (the container is temporary). Log the wall time (PI5).
5. `06_sound/events.json` (spotting sheet for stage 09, with Franco per D-63).
6. V3a for Franco: the video sent in the conversation (SendUserFile), a short French guide with timecodes, one summary image in French (D-42). STATE, commit, push. **Stop for Franco's verdict (PI6).**

## Context handover
Commit and push after each step. If the context grows large (or the conversation has been summarised once), write a short "Handover 08" entry in `docs/STATE.md` (done, last commit, next, open issues), commit and push, then create a new session on the same repository and branch with the prompt: "Lis docs/archive/briefs/session_08_picture.md et la section Handover 08 de docs/STATE.md, puis continue la session 08. Parle à Franco en français."

## Constraints
4 CPU, no GPU; long renders in the background; `npm ci` in `system/remotion` first. Never print `RCLONE_CONFIG_WDDRIVE_*` values (rclone static binary from downloads.rclone.org into the scratchpad). Never change the script text or the locked audio (send a note). List any new package, font or asset in `channel/licences.json`. Talk to Franco in French, short answers, one image per presentation. System files in English. Branch `claude/zealous-hopper-deag6z` (`git pull --rebase` before each push).
