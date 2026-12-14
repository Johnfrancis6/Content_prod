# Handover — session 16, sound base v3 (2026-12-14)

## Done (evidence)
- Studio practice research, French, sourced: `docs/v3/channel/sound_research_fr.md` (commit 6970845).
- Franco's answers (one round): mixed effects (realistic gestures, soft cartoon on symbols), one music cue per turn + silences on reveals, no code-made sounds, no sonic signature for now.
- Mixer `system/sound_v3/mix_v3.py` (stems, ducking with look-ahead, gap lift, −14 LUFS + 4x limiter, mux on the picture) and `plan_fr.py` (French table). Test scene: −14.1 LUFS, −1.3 dBTP, mixed in ≈ 11 s (Drive `channel/sound_v3/v1/`). 7 CC0 sounds registered (LIC-OV-0057…0063), 1 refused (LIC-OV-0064: Openverse said CC0, Freesound page said CC BY).
- Franco judged the agent's sounds not good enough → **he brings every sound and the voices** (D-94). The plan is now "where sounds go"; `mix_v3.py` uses his file `<line>.*` when present (tested with a stand-in file). Table for the test scene: `docs/v3/channel/sound_test_plan_fr.md`; Drive `inbox/sounds/scene_test/` (empty).
- Found: 002's narrator = 115 lines all generated from one reference clip; the tone tag was never used (62 % calm, 4 % irony). Block C now asks one reference per tone.
- D-94 in `docs/DECISIONS.md`; card `docs/v3/channel/sound.md`; overview (length, rule 8, sessions), evaluation E4, blocks B, C, D; `channel/sound_lessons.md` (8 lines). `wd-ci` green.

## Not done / open
- No score from Franco on the sound (he moved to bringing his own sounds; the test scene with his sounds is not mixed yet).
- A v3 voice tool that picks the reference clip by tone does not exist yet (002's `qwen_takes.py` must not change while 002 runs): first job of 003 block C session 2.
- Session target ≤ 12 is for ≈ 15 min; longer videos (D-94: no upper limit) → re-measure on 003.
- Cleanup of v2 files: waits for 002's publication (002 is in block E, waiting for Franco's thumbnail OK); list proposed to Franco in chat.

## Next step
Video 003 on v3: block A (`docs/v3/blocks/A.md`), title `003-<slug> · A 1`, starts when Franco gives the subject + angle (5 lines).

## Prompt for the next session
"You are the first session of Whose Dime video 003 (v3, block A). Run `bash docs/v3/setup.sh`, read CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md and docs/v3/blocks/A.md, then Franco's subject and angle. Talk to Franco in French. Do not touch the files video 002 still uses."
