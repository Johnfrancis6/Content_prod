# 008-tesla-spacex — handover (block C session 3: animatic v1 made, V3 open, 2026-12-26)

**PAUSED by Franco, 2026-12-26 (N0023): « Met  le processus  de cette video en pause et ouvre une nouvelle session je vais   effectuer une refonte  du systeme ». Start nothing until he says to resume. Read the redesigned system first.**
**Exception (N0024, D-132): 008 is the pilot of the redesign. The redesign session works on its packaging (`07_publish/packaging_v2_fr.md`); everything else stays paused.**

## Franco's words (copy into every handover)
- 2026-12-25, style review session (N0018, transcript checked): « je valide . […] le  processus  de cette  video peut continuer je validerai l'animatique . » Read as: go on through voice to the animatic (V3). Later: « Créer Denholm. je valide le script. » (N0022): V1 and V2 recorded; gate P is not.
- Story « note 4/5 » (N0017); ellipses, flash-forwards; dynamic but calmer, take time on discussions and key scenes.
- Angle 2, part of angle 3 in some chapters; scenes like real studio shots, drawn; the camera moves; narration less stiff (N0015, N0016).
- 2D only, no Blender shot (N0013). No paid tool.
- Thumbnail (N0014): Musk standing left, facing us, arms crossed, in a jacket, faithful drawing; the two companies on the right with chains breaking between them.

## Done
- Script v2 (EN, FR), fact-check and braintrust closed (N0019, N0020), voices v1 EN and FR (`04_audio/`, checked by Whisper only).
- **Animatic v1**, 9 min 25 s, 540p, English voice, no music or effects: `05_production/008_animatic_v1.mp4` on Drive (`media.json`). Page for Franco: `views/V3_review_fr.md`. E7 pass, on data and on the render. Checked on stills and on frame-by-frame jumps; nobody has watched it at speed or listened to it.
- Scenes in code: `system/remotion/src/v008/` (README there); tool `system/v3/a008.mjs` (`sheet`, `render`, `data`). `voice.wav` must be in `system/remotion/public/v3/008-tesla-spacex/` (git-ignored, on Drive).
- `05_production/`: `shot_list.md`, `sound_events.tsv` (64 cues for sound, D-130), set prompts `prompts/P1` to `P9` and `prompts/decors_gemini_fr.md`.

## Open for Franco
0. **V3**: verdict, score 1 to 5, one sentence, minutes to change; is the hook clear in 30 s?
1. The voice, EN and FR (sent 2026-12-25): no answer yet.
2. Robyn Denholm's sheet (sent 2026-12-25): no answer yet. On his OK only: `status: "franco_ok"` in `characters.json`.
3. Gate P: pick thumbnail B1, B2 or B3 (shown to him on 2026-12-26).

## Next step
1. Thumbnails: `thumb_B1` to `B3` on Drive, made on 26 December from `B1b`, `B2b`, `B3` raws. B3 has defects: a NASA shuttle, arms not crossed, white panel; its corrected prompt B3b was refused by the service's output filter (3030). If he picks B3, remake it (his Gemini, then `wd-image import`). `wd-image gen --prompt` takes a file path.
2. Franco's V3 notes: record his exact words, change the scenes, `data`, render, E7 again.
3. After V3 OK: illustrated sets (slots `IMG` in `v008/sets.tsx`), final picture, sound.
4. A line to redo: change `timing.txt` or the script, make its takes, assemble (docstring of `make_voice.py`), then `fr/place.py`; the scenes follow `words.json`, but fixed times in the scenes and `camKeys` must be checked.

## Watch
- Never say or show: a record loss for Tesla, who walked away, the price gap, China as the cause, that Musk used his veto. The two folders close together, unlabelled.
- $30-40 billion is our estimate: always said as such.
- SEC filings read through copies only: open the two 8-Ks and SpaceX's 10-Q by hand before publication.
- No restart of talks found on 2026-12-25. Re-check before publication.
- Free images: about 5 a day, shared with other sessions.
