# 010-sony-sensor — handover (autonomous, D-143; updated 2026-12-27)

One session goes from block A to V4. Franco approved only the subject (N0001) and the angle (N0002); every other choice before V4 is delegated, one reason each in `notes.json`. Stop for the D-143 list and at V4 only.

## Done
- A, B: `01_research/facts.json` (89 facts), titles and thumbnails chosen (N0004), brief.
- C: script v3 (105 lines, 10 scenes), fact-check, hook test, Braintrust, judge applied; French text; pauses `04_audio/timing.txt`.
- D, picture: ten scenes in `system/remotion/src/v010/`, driven by the word clock (`04_audio/words.json`); four 3D passages wired (`extra.tsx`, `06_tests/blender/passages.py`), final frames not rendered: the number of frames goes in `clips3d.json` (0 = the 2D picture shows).
- D, package: three thumbnails made in code (`07_publish/thumbnails/titles.sh`, images on Drive), `build.py` written, not run. Franco's five Gemini images had not arrived when last checked.
- D, sound: `06_sound/final_mix.py` written, not run (needs the real voice).

## Running
- English voice, take 1 (seed 1235), in this session's machine only.

## Next
1. Voice: `make_voice.py raise`, `final_voice.py check`, second seed for failing lines, assemble; real `words.json` (until then it is an uncommitted estimate), `lines.json`, `blocks.json`; E6. Then the French voice (`04_audio/fr/`).
2. Contact sheets on real times, 3D final frames, `a010.mjs data`, E7, E3; D-144 comparison with 009 by a fresh subagent.
3. New sounds to Drive and `channel/licences.json`; mix, E8.
4. Final render, description, chapters, subtitles, E9, `00_PUBLISH/`; second judge; V4 message.

## Known by design
S7 (Franco's OK of the hook) fails until V4, never faked. S2 (dialogue share) fails: narrator-only film, as 009. S4 to recheck on the real voice (90.6 s estimated, limit 90).

## Waiting for Franco
Nothing. The lit 3D sets trial (`system/remotion/src/review/bakery3d/`) has no answer from him: not used here.
