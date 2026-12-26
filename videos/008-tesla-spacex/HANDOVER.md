# 008-tesla-spacex — handover (V4 approved 2026-12-26, published 2026-12-26 19:30 UTC, https://youtu.be/BsDWBM60WhE)

**Resumed by Franco, 2026-12-26 (N0028): « Reprendre SpaceX ». Rules D-132 to D-140 are applied in v3 of the script and v2 of the animatic; steps in `views/reprise_fr.md`. Shorts asked for on 2026-12-26: « a la fin prepare les shorts ».**

## Franco's words (copy into every handover)
- 2026-12-25, style review session (N0018, transcript checked): « je valide . […] le  processus  de cette  video peut continuer je validerai l'animatique . » Read as: go on through voice to the animatic (V3). Later: « Créer Denholm. je valide le script. » (N0022): V1 and V2 recorded; gate P is not.
- Story « note 4/5 » (N0017); ellipses, flash-forwards; dynamic but calmer, take time on discussions and key scenes.
- Angle 2, part of angle 3 in some chapters; scenes like real studio shots, drawn; the camera moves; narration less stiff (N0015, N0016).
- 2D base with 3 to 5 short 3D passages (D-136, N0027; replaces N0013). No paid tool.
- Thumbnail (N0014): Musk standing left, facing us, arms crossed, in a jacket, faithful drawing; the two companies on the right with chains breaking between them.

## Done
- Script v3 = v2 (approved) + hook D-134, three calls D-135, one relaunch (S10). Reader test of the hook: who, what is strange and the main question understood; it found one question too many (« How did the most powerful man… ») and the call right after a question a risk. New lines fact-checked (relaunch reworded).
- Voices v3, EN 9 min 53 s and FR same length: unchanged lines kept, new lines and men's replies new takes (D-138). `fr/carry.py` moves the kept French lines. Checked by Whisper only.
- Animatic v2: the scenes keep the clock of voice v1; `system/remotion/src/v008/clock.ts` maps it to today's voice; additions in `extra.tsx` (hook questions, calls, 3D clips). S07 and the end of S12 livelier, price tag in S10.
- 3D (`06_tests/blender/`): `link3d.py` 6.4 s, `chair3d.py` 1:44, `vote3d.py` 6:51; 10 s in all. Frames, the student and the profile picture must be in `system/remotion/public/v3/008-tesla-spacex/` (Drive `05_production/public_v2.tar`).
- Final sound: `06_sound/final_mix.py` (4 tracks, ambiences, 91 effects), EN and FR; the inputs are on Drive (paths in its docstring).
- Sets: those of the animatic, refined in code (`v008/sets.tsx`); no generated sets (Franco, N0030). Denholm and the French voice approved (N0030).
- End screen: 9 s of calm wall added after the last word (film 10:01); everything before it keeps the timing of V3.
- Package: `07_publish/build.py` writes the description, chapters, sources and publish.json; guide `upload_guide.md`.
- Shorts: three, S1 to S3, `v008/shorts.tsx` + `shorts.json` (pieces of the film, own vertical camera, captions word by word, call near the start); sound `06_sound/shorts_mix.py`; render with `COMP=S1 node system/v3/a008.mjs final`.

## Open for Franco
1. V4 and the three Shorts approved: « Valider vidéo et Shorts » (N0031), no score. Main thumbnail: « Garder MUSK vs MUSK » (N0032).
2. Open by hand: the SEC filing and the Quartz link (they refuse automated access).

## Next step
1. Nothing to correct. Final file = parts of `a008.mjs final` joined, plus the mix; all on Drive `00_PUBLISH/`.
2. Publication by Franco with `upload_guide.md`; re-check the news that day.

## Watch
- Never say or show: a record loss for Tesla, who walked away, the price gap, China as the cause, that Musk used his veto. The two folders close together, unlabelled.
- $30-40 billion is our estimate: always said as such.
- SEC filings read through copies only: open the two 8-Ks and SpaceX's 10-Q by hand before publication.
- No restart of talks found on 2026-12-25. Re-check before publication.
- Free images: about 5 a day, shared with other sessions.
