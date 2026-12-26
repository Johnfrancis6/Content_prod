# 008-tesla-spacex — handover (block C session 2 done: voice EN and FR, Denholm drawn, 2026-12-26)

## Franco's words (copy into every handover)
- 2026-12-25, style review session (N0018, transcript checked): « je valide . […] le  processus  de cette  video peut continuer je validerai l'animatique . » Read as: go on through voice to the animatic (V3). Later: « Créer Denholm. je valide le script. » (N0022): V1 and V2 recorded; gate P is not.
- Story « note 4/5 » (N0017); ellipses, flash-forwards; dynamic but calmer, take time on discussions and key scenes.
- Angle 2, part of angle 3 in some chapters; scenes like real studio shots, drawn; the camera moves; narration less stiff (N0015, N0016).
- 2D only, no Blender shot (N0013). No paid tool.
- Thumbnail (N0014): Musk standing left, facing us, arms crossed, in a jacket, faithful drawing; the two companies on the right with chains breaking between them.

## Done
- `script.md` v2 (English, `script.json` generated), `script_fr.md` v2 (French), `script_changes_fr.md`. Hook = Franco's approved text (D-131).
- `factcheck_C1.md` and `braintrust_C1.md`: 0 blocking, all notes applied (N0019, N0020). Hook test passed.
- `facts.json`: F069-F072, F074, F075 added. `02_story/places.md`: sets to illustrate, about 6 to 10 images.
- About 10 min. Franco was told 11-12, then 10; no answer: keep it.

- **English voice v1**, 9 min 23 s: `04_audio/` (`make_voice.py`, `timing.txt` = every pause and held moment, `lines.json`, `blocks.json`, `words.json`). E6 97/97, hook question said by 27 s. Audio on Drive `04_audio/` (`media.json`).
- **French track**, same length: `04_audio/fr/` (README, `pick.txt`), text `02_story/script_fr_voice.md`. Checked by Whisper only.
- `spoken.py` fixed: "$30 to $40 billion" was said "thirty dollars to forty billion dollars".

## Open for Franco
0. The voice, sent to him on 2026-12-25: no answer yet.
1. Robyn Denholm: « Créer Denholm » (N0021). Drawn (`robyn-denholm`, short hair as on a public photo), sheet sent to him on 2026-12-25: waiting for his OK.
2. Gate P: pick a thumbnail once B1-B3 exist.

## Next step
1. Thumbnails B1-B3: Cloudflare still refused at 00:10 and 01:01 UTC on 26 December (code 4006), although the quota was expected back at 00:00. Franco has the prompts for Gemini (`07_publish/thumbnails/gemini_fr.md`). Try `wd-image gen` again later in the day (`--out 07_publish/thumbnails/B<n>_raw.png --kind thumb`) or `wd-image import` his files; look at each, set "NO DEAL" (`title.js`), 160 px check, show him the three.
2. The animatic, session C 3: block C step 3, on `words.json` and `blocks.json`; put `04_audio/voice.wav` from Drive in `system/remotion/public/v3/008-tesla-spacex/` (git-ignored). Style: D-125 to D-129 (`animation.md`); leave the list of events for sound (D-130). Denholm is in S08 and S12: in the base as `robyn-denholm`; on his OK set `status: "franco_ok"` in `characters.json`.
3. A line to redo: change `timing.txt` or the script, make its takes, assemble (docstring of `make_voice.py`), then `fr/place.py` again.

## Watch
- Never say or show: a record loss for Tesla, who walked away, the price gap, China as the cause, that Musk used his veto. The two folders close together, unlabelled.
- $30-40 billion is our estimate: always said as such.
- SEC filings read through copies only: open the two 8-Ks and SpaceX's 10-Q by hand before publication.
- No restart of talks found on 2026-12-25. Re-check before publication.
- Free images: about 5 a day, shared with other sessions.
