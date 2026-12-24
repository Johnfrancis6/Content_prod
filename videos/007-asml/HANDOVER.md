# 007-asml — handover (block D session 1 done → V4, 2026-12-24)

## Standing instruction from Franco (copy into every handover)
2026-12-23, verbatim: « ouvre une autre session chargee de la video d'asml :https://youtu.be/KTY7TnGIVNY?si=brcyacBxwVpKrsRf.  elle peut  suivre les etapes  jusqu'au choix des sons ».
Reading: v3 blocks A, B, C, then the picture of block D; the stop at the choice of sounds is settled (N0047). Keep and stop at gates P, V1, V2, his scenes, his script edits, V3. Between gates, continue and open the next session yourself.
2026-12-24, verbatim (N0042): « on  s'auccupe de ASML  et open  AI.   Veille  a ce que leur animations correspondes au rythme , mecanisme de crayon capital , bien  expliquer , design  clair et intuitif .  L'animation doit s'inspirer  du syle de montage de crayon capital .  Rassure toi que les video  soient reprises et amelioree ». Style only, nothing copied.
2026-12-24 08:09 UTC (N0043): refine narration and animation, « inspire toi des conseils de grands youtubeurs », « veille a la coherence du timing », « Fait de meme pour les autres contenus ».
Read D-110 to D-119.
Limits: French with Franco; files in English; branch `claude/zealous-hopper-deag6z` only, no pull request, `git pull --rebase` before each push; write only in `videos/007-asml/`, its research notes and the shared files a step needs; never touch 003, 004, 006, do not work on 005; no paid tool; no secret in the repo; heavy files on Drive + `media.json`.

2026-12-24 (N0045, V3): « Valider, moins de pop ». (N0046): « adapter la redaction a un recit sans sons. Une narration captivante, des partie expliquer clairement ».

## Done
- P, V1, V2, V3 approved. Script v7, voice v3 (18 min 16 s).
- **Final v1**, 1080p, 18 min 19 s, only copy: Drive `00_PUBLISH/007-asml_final.mp4`. Same shots and timing as animatic v3; look in `fin007.tsx` (007 only; 006 frames compared, unchanged).
- Voice + 82 fine effects, no music (N0047): `06_sound/final_mix.py`.
- E3, E7, E8, E9 pass (`evals.json`, `05_production/checks/E3.md`). Nobody has listened to the mix.
- Packaging in `07_publish/`, copied to `00_PUBLISH/`.

## Next step
1. **V4 is Franco's**: `views/V4_review_fr.md`. He uploads himself.
2. **French voice done** (N0048, D-124): `04_audio/fr/` (README), text unchanged, mixed with the same effects; `audio_fr.m4a`, `subtitles_fr.srt` and a guide section are in `00_PUBLISH/`. Franco has not listened yet (`04_audio/fr/007-asml_FR_ecoute.mp4`).
3. Shorts: not started, for another D session.
4. After publication: his numbers at D+2, D+7, D+28.

If a scene changes: edit `direction/sNN.py`, run `build.py`, render only its frames of `Final-007` and splice; then mix, `subtitles.py`, `package.py`, `clearance.py`. New container: voice.wav from Drive `04_audio/` and the effects into `system/remotion/public/v3/007-asml/` (git-ignored).

## Open for Franco
- V4 verdict.
- A closing line sending viewers to another video: suggested, no answer, **not added**. Only the last scene would change.

## Watch
- "Can't copy" is true today for EUV only.
- MATCH Act (S14, 17:04 to 17:35): checked 2026-12-24, no signature or veto; deadline 1 Jan. **Re-check before publication**; a signature or veto makes L14.01.02 to be redone. S14 can be removed.
- The "Bob" badge and the journalist are invented; never link them to a real person.
