# 008-tesla-spacex — handover (V3 approved 2026-12-26, block D started)

**Resumed by Franco, 2026-12-26 (N0028): « Reprendre SpaceX ». Rules D-132 to D-140 are applied in v3 of the script and v2 of the animatic; steps in `views/reprise_fr.md`. No Shorts now (D-139).**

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
- Draft sound: `06_sound/mix_animatic.py` (4 catalogue tracks, about 90 effects); ambiences and the final mix are for block D.

## Open for Franco
0. V3 approved: « je valide .  4,5/5 » (N0029); no timing change any more.
0b. Illustrated sets (9 prompts, `05_production/prompts/`): by him in Gemini, or by `wd-image gen` when the free daily quota is back (used up 2026-12-26; about 5 a day).
1. The voice, EN and FR (sent 2026-12-25): no answer yet.
2. Robyn Denholm's sheet (sent 2026-12-25): no answer yet. On his OK only: `status: "franco_ok"` in `characters.json`.
3. Gate P done 2026-12-26 (N0025): thumbnails N1, N2, N4.

## Next step
1. Sets in `05_production/sets/`, wired in `IMG` of `v008/sets.tsx`; 3D frames at 1920 px; then 1080p picture.
2. After V3 OK: illustrated sets (slots `IMG` in `v008/sets.tsx`), final picture, sound.
3. A line to redo: change `timing.txt` or the script, make its takes, assemble (docstring of `make_voice.py`), then `fr/carry.py`; a line whose words change in the middle of a scene may need an anchor in `clock.ts`.

## Watch
- Never say or show: a record loss for Tesla, who walked away, the price gap, China as the cause, that Musk used his veto. The two folders close together, unlabelled.
- $30-40 billion is our estimate: always said as such.
- SEC filings read through copies only: open the two 8-Ks and SpaceX's 10-Q by hand before publication.
- No restart of talks found on 2026-12-25. Re-check before publication.
- Free images: about 5 a day, shared with other sessions.
