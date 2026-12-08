# Session 09: sound and mix of 001-nvidia (stage 09, gate V3b), with Franco

## Why (Franco, 2026-12-06, D-67)
Franco passed V3a at 4/5: **the picture of 001-nvidia is locked** (`renders/picture_lock.mp4`, sha256 c6ec432daea91e909e90735bbeeccdf37b37747ada41a52751118aad1ea22c42, 686.95 s, 1080p30, locked voice v6). He also validated the curve's step back in time (9:07). Stage 09 adds ambience, sound effects and music on top of the locked picture, then mixes to the delivery standard. **D-63: this stage is done with Franco**: the session proposes, Franco chooses and listens; it does not decide sounds, music or the mix alone.

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (most relevant: D-08 sound after picture, D-33 music shortlist, D-40 silences, D-53 digital noise of the hook, D-63 with Franco, D-66 voice locked, D-67 picture locked).
- Card `docs/system/stages/09-sound-mix.md` (outputs, Evaluation SO1–SO5), `docs/system/formats.md` (`events.json`, `mix.json`), bible §7 (sound), skill `wd-sound`.
- What exists: `videos/001-nvidia/06_sound/events.json` (242 events: 79 ambience runs, 63 foley, 37 impacts, 24 paper, 16 highlights, 13 counts, 7 silences D-40, 2 moods, 1 money flow; `lock_sha256` = the picture lock), `system/remotion/src/anim/make_events.py`, `system/remotion/sfx/digital_noise.py` (channel-made), `channel/licences.json`.
- The locked inputs on Drive: `videos/001-nvidia/renders/picture_lock.mp4` (picture + voice), `audio/voice.wav` (sha 6da732a4…, −16 LUFS blocks), `renders/blocks/`.

## Decided (do not reopen)
Script v6, voice and picture locked (D-66, D-67): never change them (send a note). Sounds after picture (D-08). Silences are silences of voice, with ambience only (D-40). Every sound and track in the licence register before use (SO4, blocking).

## Open with Franco (ask, one question at a time, with something to hear)
- **Music**: no shortlist exists yet (D-33). Propose 3–5 tracks per mood of the colour script (crisis lamp, daylight, the curve, the ending) from the YouTube Audio Library ("attribution not required"); Franco listens and chooses; he downloads them (card 09). Never the same main track as a previous video (bible §7; first video, so no constraint yet).
- **Sound effects and ambiences**: where they come from. Options to put to Franco with their licence: made by code (like `digital_noise.py`, no third-party licence), YouTube Audio Library sound effects, CC0 libraries. Verify each licence and date it before proposing.
- **Density**: 242 events is a full spotting sheet; propose what to keep (impacts, paper, highlights, ambience) and what to skip, with a reason per skip (SO3).
- **Mix style**: music level under the voice (SO2 ≥ 12 LU below during speech, starting guess), ducking, the silences.

## Build, in this order
1. Check `events.json` `lock_sha256` against `picture_lock.mp4` on Drive; `wd-ci` green. Short French plan for Franco (one image), ask the music and sound-source questions.
2. With Franco's answers: register every sound and track in `channel/licences.json` (source, licence, date checked); copies in Drive `sound/`.
3. Spotting pass: each event used or `skipped` with a reason → `06_sound/mix.json` (formats.md). A short listening excerpt (≈ 1 min, e.g. the hook and the 9:07 curve) for Franco before the full mix.
4. Full mix with ffmpeg: voice stem unchanged, ambience, SFX, music with ducking; `loudnorm` to −14 LUFS ± 0.5, true peak < −1 dBTP (SO1); stems measured (SO2); SO3, SO4 computed in `wd-validate`.
5. Final video: picture lock + final mix → Drive `final/` (sha in `media.json`).
6. V3b for Franco: the video sent in the conversation (SendUserFile), a short French guide with timecodes, one summary image in French (D-42). STATE, commit, push. **Stop for Franco's verdict (SO5).**

## Context handover
Commit and push after each step. If the context grows large (or the conversation has been summarised once), write a short "Handover 09" entry in `docs/STATE.md` (done, last commit, next, open issues), commit and push, then create a new session on the same repository and branch with the prompt: "Lis docs/archive/briefs/session_09_sound.md et la section Handover 09 de docs/STATE.md, puis continue la session 09. Parle à Franco en français."

## Constraints
4 CPU, no GPU; long work in the background. rclone static binary from downloads.rclone.org into the scratchpad (Franco's OK, session 08); never print `RCLONE_CONFIG_WDDRIVE_*` values. A new npm package may be refused by the session's permission check: prefer ffmpeg and Python already installed. List any new sound, track or package in `channel/licences.json`. Talk to Franco in French, short answers, one image per presentation. System files in English. Branch `claude/zealous-hopper-deag6z` (`git pull --rebase` before each push).

## Final generation (09c), opened 2026-12-06 after D-74
State: every sound chosen and registered except the music (see STATE "Handover 09b"). Do, in order, with Franco (D-63):
1. Music: check Drive `inbox/` for `M1_…`–`M4_…` (+ `sources.txt`). If none, ask Franco (one question): wait for his tracks, or a first mix without music. Register each track (`licences.json`, item starting with its cue code) before use; `mix_plan.py --write` then fills `music`.
2. Build `system/sound/mix_render.py` (ffmpeg + numpy, no new package): voice stem = `audio/voice.wav` unchanged (sha 6da732a4…); ambience runs looped with 0.5 s crossfades at run edges (silence events: ambience only, D-40); SFX at event times (`offset_s`, `gain_db`); light sounds; music with ducking under the voice (sidechain or the voice-activity spans of `mix_plan.silences`); stems written separately.
3. Listening excerpt ≈ 1 min (0:00–0:36 and 8:20–9:20) for Franco before the full mix; adjust gains by ear.
4. Full mix: `loudnorm` two-pass to −14 LUFS ± 0.5, true peak < −1 dBTP (SO1); SO2 per-stem `ebur128` (music ≥ 12 LU below voice during speech); write `measured` in `mix.json`; `wd-validate video` SO1–SO4.
5. Final video: `renders/picture_lock.mp4` picture (sha c6ec432d…) + final mix → Drive `final/` (sha in `media.json`).
6. V3b: video sent in the conversation, short French guide with timecodes, one French summary image; STATE, commit, push; stop for Franco's SO5 score.
