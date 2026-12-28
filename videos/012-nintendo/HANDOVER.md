# 012-nintendo — handover (autonomous, D-143)
**V4 corrected on 2026-12-28 (D-148, D-149); waiting for his score** (1–5 and one sentence, given in the redesign session; none recorded). Franco approved the subject and the angle only (N0001); the rest is delegated, reasons in `notes.json`.
- Final film: 8:49, 1080p, −14.1 LUFS, −1.5 dBTP; light copy Drive `06_tests/012_v4_corrections_720p.mp4`; Drive `videos/012-nintendo/00_PUBLISH/` (video, 3 thumbnails, texts, subtitles EN/FR, French audio, guide). What he reads: `views/V4_review_fr.md`.
- Checks: E3 (still every 2 s + 38 enlarged), E7 pass (217 shots, 24.6/min), E8, E9 11/11, `wd-ci` and unit tests green. Nobody has listened to the whole film.
- Picture: `system/remotion/src/v012/`, driver `system/v3/a012.mjs` (`final OUT from to`, in seconds; 40 s pieces, then concat). Three 3D passages: `06_tests/blender/passages.py`, frames on Drive `05_production/passages3d.tar`.
- Acting: `src/v012/act.tsx` wraps Person and Crowd (a change of mood moves head and body, a crowd answers one after the other); gestures and symbols are in the scenes.
- Sound: `06_sound/final_mix.py DIR OUT.wav [VOICE]` (tables) + `06_sound/engine.py` (method D-149); `BY` gives each "object down" or "plate" its own sound. DIR also needs `kb/KEYBOARD.mp3`. Voices: Drive `04_audio/`. French: `04_audio/fr/` (`make_fr.py`, `place.py`, `check_track.py`).
- Known weak points: no single reason for the GameCube's defeat (none sourced), monotone short sentences, news part before the end, two close mid calls.
- After V4: record his score in `validations.json`, one row in `docs/v3/montage_progress.md`, lessons if he gives any; on upload day check the news again (Switch 2 price, sales; Nintendo results on 4 February 2027).
- 2026-12-28, evening: the near dark shapes (`*Fore` in `sets.tsx`) read as black strips at the edges and are gone; a sixth shop closes the street (1:18). Same sound, same length. Hook and thumbnails stay (D-152).
- Rights: only our drawings; plain invented boxes; no character, logo, music, sound or traced console of Nintendo.
