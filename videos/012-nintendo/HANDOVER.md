# 012-nintendo — handover (autonomous, D-143)
**Waiting for V4** (Franco: score 1–5 and one sentence). Franco approved the subject and the angle only (N0001); the rest is delegated, reasons in `notes.json`.
- Final film: 8:49, 1080p, −14.3 LUFS, −1.6 dBTP; Drive `videos/012-nintendo/00_PUBLISH/` (video, 3 thumbnails, texts, subtitles EN/FR, French audio, guide). What he reads: `views/V4_review_fr.md`.
- Checks: E3 (still every 2 s + 38 enlarged), E7 pass (217 shots, 24.6/min), E8, E9 11/11, `wd-ci` and unit tests green. Nobody has listened to the whole film.
- Picture: `system/remotion/src/v012/`, driver `system/v3/a012.mjs` (`final OUT from to`, in seconds; 40 s pieces, then concat). Three 3D passages: `06_tests/blender/passages.py`, frames on Drive `05_production/passages3d.tar`.
- Sound: `06_sound/final_mix.py DIR OUT.wav [VOICE]`, on the engine of 010 (effects measured against the music, lifted if masked). Voices: Drive `04_audio/`. French: `04_audio/fr/` (`make_fr.py`, `place.py`, `check_track.py`).
- Known weak points: no single reason for the GameCube's defeat (none sourced), monotone short sentences, news part before the end, two close mid calls.
- After V4: record his score in `validations.json`, one row in `docs/v3/montage_progress.md`, lessons if he gives any; on upload day check the news again (Switch 2 price, sales; Nintendo results on 4 February 2027).
- Rights: only our drawings; plain invented boxes; no character, logo, music, sound or traced console of Nintendo.
