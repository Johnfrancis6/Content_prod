# 010-sony-sensor — handover (autonomous, D-143; updated 2026-12-28)

One session goes from block A to V4. Franco approved only the subject (N0001) and the angle (N0002); every other choice before V4 is delegated, one reason each in `notes.json`. Stop for the D-143 list and at V4 only.

## Done
- A, B: `01_research/facts.json` (90 facts), titles and thumbnails chosen (N0004), brief.
- C: script v3 (105 lines, 10 scenes), fact-check, hook test, Braintrust, judge applied; French text; pauses `04_audio/timing.txt`.
- D, voice: English voice assembled (11:33), real `words.json`.
- D, picture: ten scenes, four 3D passages wired, E7 pass, two independent reviews applied (D-144, E3).
- D, sound: English mix done (-14.3 LUFS, E8 pass). Completed after D-145: 143 to 229 cues (188 to 289 effects), `src/v010/cues.ts`, N0022; same picture, voice and timing.
- V4 round of corrections (D-148, D-149; N0023, N0024), done 2026-12-28: characters react, quotes written letter by letter with the keyboard, no crowd effect left, mix on `system/sound_v3/effects.py`. Same voice, texts, timing and cameras. Franco: 4/5 (`evals.json`).
- D, French: 105 lines, track placed and mixed, `subtitles_fr.srt`.
- D, package: `07_publish/` complete.

## Finished, waiting for V4
- Film 11:41, 1080p, -14.5 LUFS, true peak -1.9 dBTP: Drive `00_PUBLISH/010-sony-sensor_final.mp4` (id 1OrJaBACEmg1ooiPqml6M9vNZPwWKoSBG), with thumbnails, titles, description, sources, subtitles EN/FR, French audio, upload guide.
- Second judge: 4.1/5 average (`02_story/judge.md`). Clearance: 10 pass, 1 warning. One session, no false start.

## Next
1. V4 is scored 4/5 (2026-12-28, redesign session; second judge 4.1). No sentence, no pick of title or thumbnail, no go-ahead to publish: `validations.json` is written only when he gives it. Do not change the film before he answers on the hook and the thumbnails.
2. His corrections if any, then he uploads himself (`07_publish/upload_guide.md`), private first.
3. If his Gemini thumbnails arrive, compare them with N1 to N3.

## Known by design
S7 (Franco's OK of the hook) fails until V4, never faked. S2 (dialogue share) fails: narrator-only film, as 009. Clearance shows one warning, not a failure: the keyboard (LIC-FS-0120, grey zone accepted by Franco, D-149). S4: 89.0 s on the real voice, pass.

## Waiting for Franco
Go-ahead to publish, title and thumbnail, hook and thumbnails redone or not. The lit 3D sets trial (`system/remotion/src/review/bakery3d/`) has no answer from him: not used here.
