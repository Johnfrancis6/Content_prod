# 007-asml — handover (script v7 and voice v3 done, animatic v3, 2026-12-24)

## Standing instruction from Franco (copy into every handover)
2026-12-23, verbatim: « ouvre une autre session chargee de la video d'asml :https://youtu.be/KTY7TnGIVNY?si=brcyacBxwVpKrsRf.  elle peut  suivre les etapes  jusqu'au choix des sons ».
Reading: v3 blocks A, B, C, then the picture of block D; **stop at the choice of sounds**: present the plan (music, effects, their places) and wait for his choice before the mix. Keep and stop at gates P, V1, V2, his scenes, his script edits, V3. Between gates, continue and open the next session yourself.
2026-12-24, verbatim (N0042): « on  s'auccupe de ASML  et open  AI.   Veille  a ce que leur animations correspondes au rythme , mecanisme de crayon capital , bien  expliquer , design  clair et intuitif .  L'animation doit s'inspirer  du syle de montage de crayon capital .  Rassure toi que les video  soient reprises et amelioree ». Style only, nothing copied.
2026-12-24 08:09 UTC (N0043): refine narration and animation, « inspire toi des conseils de grands youtubeurs », « veille a la coherence du timing », « Fait de meme pour les autres contenus ».
Taste from 006: everyday comparison as hook; humour in the words; for the scenes, offer him a first draft to correct, do not assume it. Read D-110 to D-119.
Limits: French with Franco; files in English; branch `claude/zealous-hopper-deag6z` only, no pull request, `git pull --rebase` before each push; write only in `videos/007-asml/`, its research notes and the shared files a step needs; never touch 003, 004, 006, do not work on 005; no paid tool; no secret in the repo; heavy files on Drive + `media.json`.

2026-12-24 (N0045, V3): « Valider, moins de pop ». (N0046): « adapter la redaction a un recit sans sons. Une narration captivante, des partie expliquer clairement ».

## Done
- P, V1, V2, V3 approved. **Script v7**: 20 lines reworded for a story without sound (N0046, his OK « Valider les 20 phrases », 2026-12-24), 157 unchanged. French spoken text updated (`script_fr_voice.md` and the Google Doc).
- **Voice v3**: 1,096 s (18 min 16 s), only these 20 lines re-voiced, pauses in `rhythm.txt`; takes on Drive `04_audio/takes/` (`n46_*`, `rhythm_v3`). Whisper writes "Simon" for "Cymer" (L05.02.01), as in the approved voice.
- **Animatic v3** 540p: 283 shots, calm arrivals (0.5 s, `calm.py`), pops on key figures only. E7 pass; no text cut; 4 stretches of 3.1–3.2 s without an event. Seen on frames, never listened to.
- Direction: `05_production/direction/s01.py` … `s15.py`. Own objects: `system/remotion/src/v3/ext007.tsx`; 006 unchanged.

## Next step
1. Animatic v3 (`media.json`, link in `views/V3_review_fr.md`): waiting for his look; his remarks go into the final picture.
2. **Sound (N0047, 2026-12-24)**: « Voix seule », then « non les bruitages sont authoriser. il doivent etre fin et bien integrer » → voice + fine effects, **no music**. 359 → 82 effects, one per action seen, ≈ 17 dB under the voice (`direction/fine.txt`). Final: voice −14 LUFS, ≤ −1 dBTP. The stop at the choice of sounds is settled.
3. Then "007-asml · D 1" (`docs/v3/blocks/D.md`): final picture 1080p, same shot list, no new pops. He publishes himself; 006 and 007 do not wait for each other.
4. French voice only after his OK on the French text.

New container: voice.mp3 / voice.wav from Drive `04_audio/` and the effects into `system/remotion/public/v3/007-asml/` (git-ignored; names in `autosfx.py`).

## Open for Franco
French text OK (https://docs.google.com/document/d/1T6MG_vxyQPPKffI5VNf4-mcnOo8EV7HKQ_vuU2Yc9lI/edit)?

## Watch
- "Can't copy" is true today for EUV only.
- MATCH Act (S14): checked 2026-12-24, no signature or veto; deadline 1 Jan. Re-check before publication; a signature makes L14.01.02 to be redone. S14 can be removed (second version of the last line of B13.03 in a comment).
- The "Bob" badge and the journalist are invented; never link them to a real person.
