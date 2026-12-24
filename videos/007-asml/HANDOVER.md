# 007-asml — handover (block C, session 3: animatic v1 done, waiting for V3, 2026-12-24)

## Standing instruction from Franco (copy into every handover)
2026-12-23, verbatim: « ouvre une autre session chargee de la video d'asml :https://youtu.be/KTY7TnGIVNY?si=brcyacBxwVpKrsRf.  elle peut  suivre les etapes  jusqu'au choix des sons ».
Reading: v3 blocks A, B, C, then the picture of block D; **stop at the choice of sounds**: present the plan (music, effects, their places) and wait for his choice before the mix. Keep and stop at gates P, V1, V2, his scenes, his script edits, V3. Between gates, continue and open the next session yourself.
2026-12-24, verbatim (N0042): « on  s'auccupe de ASML  et open  AI.   Veille  a ce que leur animations correspondes au rythme , mecanisme de crayon capital , bien  expliquer , design  clair et intuitif .  L'animation doit s'inspirer  du syle de montage de crayon capital .  Rassure toi que les video  soient reprises et amelioree ». Style only, nothing copied.
2026-12-24 08:09 UTC (N0043): refine narration and animation, « inspire toi des conseils de grands youtubeurs », « veille a la coherence du timing », « Fait de meme pour les autres contenus ».
Taste from 006: everyday comparison as hook; humour in the words; for the scenes, offer him a first draft to correct, do not assume it. Read D-110 to D-119.
Limits: French with Franco; files in English; branch `claude/zealous-hopper-deag6z` only, no pull request, `git pull --rebase` before each push; write only in `videos/007-asml/`, its research notes and the shared files a step needs; never touch 003, 004, 006, do not work on 005; no paid tool; no secret in the repo; heavy files on Drive + `media.json`.

## Done
- P, V1, V2, script v6 (locked) approved. English voice approved (N0044, on v1); current voice **v2** = same takes, reasoned pauses (1,066 s). Franco may still prefer v1 (`listen/007_voice_v1.mp3`): then `rhythm.py` and all times move, rebuild the animatic. A line to remake: `qwen_takes.py --seed`, `final_voice.py check`, `rhythm.py apply` / `assemble`, `word_times.py`.
- **Animatic v1, full length, 540p** (link: `views/V3_review_fr.md`). 280 shots, 15.7 per minute, 46 blocks.
- Direction: `05_production/direction/s01.py` … `s15.py` (see its README). Own objects and sets: `system/remotion/src/v3/ext007.tsx`; 006 unchanged (29 frames identical).
- Checks (`05_production/checks/`): E7 pass; no event later than 0.10 s after its word; no text cut by the frame; 2 stretches of 3.1 s without an event (9:17, 9:45, kept). Remaining LATE lines of `check_timing.py`: earlier mentions of the same word, read one by one.
- Seen on extracted frames only, never listened to.

## Next step
1. Franco's answer to V3. Rejected: one note per point in `notes.json`, change only what he named, rebuild, render (`system/v3/render_animatic.mjs`, takes a range), upload, show again.
2. V3 approved: record it in `validations.json`, open "007-asml · D 1" (final picture). **Stop at the choice of sounds.**
3. When he approves the French text: integrate his Doc edits, then the French voice (`channel/narrator_fr/`, male lines `NARRATOR_FR_male_line`, journalist `female_fr/`; the tools are English only today). No French voice before.

New container: voice.mp3 / voice.wav from Drive `04_audio/` and the effects into `system/remotion/public/v3/007-asml/` (git-ignored; `autosfx.py` names them).

## Open for Franco
V3 (verdict, score, E5)? Pauses v2 or voice v1? French text OK (https://docs.google.com/document/d/1T6MG_vxyQPPKffI5VNf4-mcnOo8EV7HKQ_vuU2Yc9lI/edit)?

## Watch
- "Can't copy" is true today for EUV only.
- MATCH Act (S14): checked 2026-12-24, no signature or veto; deadline 1 Jan. Re-check before publication; a signature makes L14.01.02 to be redone. S14 can be removed (second version of the last line of B13.03 in a comment).
- The "Bob" badge and the journalist are invented; never link them to a real person.
