# Session 06e: story reel v2, the whole of 001-nvidia animated (rig v2), with the D-61 and D-62 fixes

## Why (Franco, 2026-12-06, D-61, D-62)
Franco judged the 06d animation test (S04–S06, 3 min) **better** (D-61), with one condition: **movements must not be too fast**. He then asked to go straight to the whole video (D-62), fixing the speed in the same pass, and added:
- **zooms, focal lengths and framing must be well adjusted** for a good result;
- **the light flickers** seen in the test must be **removed**;
- this session is dedicated to reel v2 and **hands over to a new session when its context grows** (rule below).

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-62; most relevant D-30, D-41, D-48, D-50, D-53, D-54, D-55 hook, D-58 look AB, D-60, D-61, D-62).
- `system/remotion/src/anim/README.md` and its code (rig v2, actions, actor, sets, inserts, `AnimTest.tsx`, `make_shots.py`, `make_anim_data.py`), the 06d summary `docs/previews/stage06d_anim_test.png`, brief `session_06d_animation_test.md`.
- `docs/system/formats.md` > `shots.json` (+ the `scenes[]` extension tested in 06d), card `stages/06-table-read-story-reel.md` and `08-picture.md` (Evaluation tables).
- Script v5 `videos/001-nvidia/02_story/script.md`/`script.json` (beats), `04_audio/table_read.json`; audio on Drive `videos/001-nvidia/audio/table_read/table_read.wav` (rclone: static binary from downloads.rclone.org into the scratchpad; never print the `RCLONE_CONFIG_WDDRIVE_*` values).

## Build, in this order
1. **Motion speed (D-61)**: an automatic check `src/anim/check_motion.py` (or a Remotion/Node script) that samples every frame and reports, per actor and per shot, the max speed of hands, feet, head (in body heights per second, so scale does not matter), head nod/turn rates, and per camera move the pan (px/s) and zoom (×/s). Starting guesses to calibrate on 06d, then by eye: gesture in/out ≥ 10–12 frames, a nod ≥ 0.7 s, a head shake ≥ 0.45 s per swing, walk ≥ 15 frames per step, beat gestures softer, camera zoom ≤ 0.12 ×/s, pan ≤ 120 px/s. Retune `actions.ts` defaults (eased ins and outs, overshoot small). Add the criterion to card 08's Evaluation table (`MO1` motion speed, auto, non-blocking until Franco calibrates).
2. **No light flicker (D-62)**: remove every random or fast light change (`lampLevel` 'flicker' / 'flicker-hard', the spotlight switch-on flicker, pulsing speaker cones, anything that changes brightness faster than ~1 s). Mood stays through steady level and slow changes only (e.g. a lamp dimming over 2–3 s). Light stays continuous across a cut in the same place.
3. **Framing (D-62)**: rules written into the shot builder and checked automatically on every shot: wide = whole bodies with floor; medium = from the waist up; close-up = head and shoulders, eyes near the upper third; never cut at a joint (knees, wrists, neck); look room on the side the character faces; head box inside the 90 % safe area; bubbles never cover a face or a speaking mouth; zoom range by size (starting guesses: wide 1.0–1.2, medium 1.5–1.9, close-up 2.3–2.8); camera moves slow and eased; no cut shorter than ~1.5 s (06d had a 0.5 s close-up, merged). A framing report per shot; check by eye on a contact sheet.
4. **Reel v2 = the whole video** (688.6 s, 45 blocks, S01–S13): extend `make_shots.py` (one direction per block, 2–5 shots, every kind of scene: acted dialogue, real people with restraint and their own words only (D-48), documents, figures, silences D-40, both looks D-58). Hook S01 per D-55: animated company scenes behind the narrator, narration text at the bottom only. New sets, props and inserts as the script needs (coded; D-53 slight deformation; drawn logos only to identify, never in a Gemini image). Values and dates only from facts (PI1). Composition `StoryReelV2` (rename/generalise `AnimTest`), audio = full table read (scratch voices, never published).
5. **Render and check**: section by section at half scale (fast checks), contact sheet one frame every 2 s per section, motion and framing reports green or explained; then the full render at 1080p30 in the background; measure the render time (06d: 146 s for 171 s on 4 CPU; 11.5 min assumed ≈ 10 min until measured).
6. **Deliver**: Drive `videos/001-nvidia/storyreel/v2/` (video, clips, board if useful); **send the video to Franco directly in the conversation** (SendUserFile; he could not open the Drive link, 2026-12-06); one summary image in French (D-42) with 4–6 frames, render time, what changed since 06d, what is still a stand-in; STATE; commit and push. **Stop for Franco's verdict.** Also ask him then whether stage 08 uses Gemini backgrounds (still open).

## Context handover (D-62)
The work is long. Commit and push after each section (S01, S02…). When the context gets large (as a rule: after about 3–4 sections, or as soon as the conversation is heavy or has been summarised once), stop starting new work and hand over:
1. write in `docs/STATE.md` a short "Handover 06e" entry: sections done, the last commit, what is next, open issues, thresholds chosen so far;
2. commit and push (`git pull --rebase` first);
3. create a new session on the same repository and branch (`mcp__claude-code-remote__create_session`, `source_url` https://github.com/Johnfrancis6/Content_prod, `source_revision` and `outcome_branch` = the branch in use) with the prompt: "Lis docs/archive/briefs/session_06e_reel_v2.md et la section Handover 06e de docs/STATE.md, puis continue la session 06e. Parle à Franco en français."; tell Franco in one French sentence that the work continues there, then stop.

## Decided (do not reopen)
Script v5, its timing and the table read (D-57, D-59); characters coded, never from an image generator (bible §9.1); D-30/D-41/D-50 style; look AB (D-58); rig v2 as the animation base (D-61).

## Constraints
4 CPU, no GPU; long renders in the background; commit between steps. List any new package or asset in `channel/licences.json`. Talk to Franco in French, short answers, one image per presentation (D-42). System files in English; channel content in English. Branch `claude/zealous-hopper-deag6z` (`git pull --rebase` before each push).
