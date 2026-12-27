# 010-sony-sensor — handover (autonomous, D-143; updated 2026-12-27)

One session goes from block A to V4. Franco approved only the subject (N0001) and the angle (N0002); every other choice before V4 is delegated, one reason each in `notes.json`. Stop for the D-143 list and at V4 only.

## Done
- A, B: `01_research/facts.json` (90 facts), titles and thumbnails chosen (N0004), brief.
- C: script v3 (105 lines, 10 scenes), fact-check, hook test, Braintrust, judge applied; French text; pauses `04_audio/timing.txt`.
- D, voice: English voice assembled (11:33), real `words.json`.
- D, picture: ten scenes, four 3D passages wired, E7 pass, two independent reviews applied (D-144, E3).
- D, sound: English mix done (-14.3 LUFS, E8 pass).
- D, package: `07_publish/` complete except French subtitles; clearance 11/11.

## Running (this session's machine only)
- Final 1080p render; French voice takes (`04_audio/fr/make_fr.py`, seed 1235).

## Next
1. French: second seed for bad lines, `place.py`, `check_track.py`, French mix, `subtitles_fr.srt`.
2. Mux the film, look at it every 2 s, second independent judge, `06_sound/measure.py` on the file.
3. `00_PUBLISH/` and `docs/` on Drive, STATE, V4 message to Franco.

## Known by design
S7 (Franco's OK of the hook) fails until V4, never faked. S2 (dialogue share) fails: narrator-only film, as 009. S4: 89.0 s on the real voice, pass.

## Waiting for Franco
Nothing. The lit 3D sets trial (`system/remotion/src/review/bakery3d/`) has no answer from him: not used here.
