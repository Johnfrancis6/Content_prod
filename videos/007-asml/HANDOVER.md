# 007-asml — handover (block C done, V3 approved: final picture next, 2026-12-24)

## Standing instruction from Franco (copy into every handover)
2026-12-23, verbatim: « ouvre une autre session chargee de la video d'asml :https://youtu.be/KTY7TnGIVNY?si=brcyacBxwVpKrsRf.  elle peut  suivre les etapes  jusqu'au choix des sons ».
Reading: v3 blocks A, B, C, then the picture of block D; **stop at the choice of sounds**: present the plan (music, effects, their places) and wait for his choice before the mix. Keep and stop at gates P, V1, V2, his scenes, his script edits, V3. Between gates, continue and open the next session yourself.
2026-12-24, verbatim (N0042): « on  s'auccupe de ASML  et open  AI.   Veille  a ce que leur animations correspondes au rythme , mecanisme de crayon capital , bien  expliquer , design  clair et intuitif .  L'animation doit s'inspirer  du syle de montage de crayon capital .  Rassure toi que les video  soient reprises et amelioree ». Style only, nothing copied.
2026-12-24 08:09 UTC (N0043): refine narration and animation, « inspire toi des conseils de grands youtubeurs », « veille a la coherence du timing », « Fait de meme pour les autres contenus ».
Taste from 006: everyday comparison as hook; humour in the words; for the scenes, offer him a first draft to correct, do not assume it. Read D-110 to D-119.
Limits: French with Franco; files in English; branch `claude/zealous-hopper-deag6z` only, no pull request, `git pull --rebase` before each push; write only in `videos/007-asml/`, its research notes and the shared files a step needs; never touch 003, 004, 006, do not work on 005; no paid tool; no secret in the repo; heavy files on Drive + `media.json`.

2026-12-24 (N0045, V3): « les  video resemble a des seance de pop hup. On finalise  ces videos a la fin je changerai de style pour » (cut off), then « Valider, moins de pop ». His change of style is for later videos.

## Done
- P, V1, V2, V3, script v6, English voice approved. Current voice **v2** (1,066 s); he never chose between pauses v1 and v2: v2 stays unless he says otherwise.
- **Animatic v2, 540p** (`media.json`, link in `views/V3_review_fr.md`): 280 shots, script, voice and cuts of v1; pops 553 → 56 (`05_production/direction/calm.py`, key figures only), effects 523 → 353.
- Direction: `05_production/direction/s01.py` … `s15.py`. Own objects: `system/remotion/src/v3/ext007.tsx`; 006 unchanged.
- E7 pass; no text cut; no event later than 0.10 s after its word; 4 stretches of 3.1–3.2 s without an event, kept. Seen on frames, never listened to.

## Next step (session "007-asml · D 1", `docs/v3/blocks/D.md`)
1. Final picture at 1080p from the same shot list, no timing change (`Final-007` exists in `Root.tsx`). Keep the calm arrivals: no new pops. Sets and objects are still simple: raise them to the final look; frame check of texts (E3), E7.
2. Then the sound **plan only**: present music, effects and their places, **stop and wait for his choice**.
3. When he approves the French text: integrate his Doc edits, then the French voice (`channel/narrator_fr/`, `female_fr/`). None before.

New container: voice.mp3 / voice.wav from Drive `04_audio/` and the effects into `system/remotion/public/v3/007-asml/` (git-ignored; names in `autosfx.py`).

## Open for Franco
French text OK (https://docs.google.com/document/d/1T6MG_vxyQPPKffI5VNf4-mcnOo8EV7HKQ_vuU2Yc9lI/edit)?

## Watch
- "Can't copy" is true today for EUV only.
- MATCH Act (S14): checked 2026-12-24, no signature or veto; deadline 1 Jan. Re-check before publication; a signature makes L14.01.02 to be redone. S14 can be removed (second version of the last line of B13.03 in a comment).
- The "Bob" badge and the journalist are invented; never link them to a real person.
