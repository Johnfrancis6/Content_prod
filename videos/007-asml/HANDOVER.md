# 007-asml — handover (block C, session 2: English voice waiting for Franco, 2026-12-24)

## Standing instruction from Franco (copy into every handover)
2026-12-23, verbatim: « ouvre une autre session chargee de la video d'asml :https://youtu.be/KTY7TnGIVNY?si=brcyacBxwVpKrsRf.  elle peut  suivre les etapes  jusqu'au choix des sons ».
Reading: v3 blocks A, B, C, then the picture of block D; **stop at the choice of sounds**: present the plan (music, effects, their places) and wait for his choice before the mix, although D-105 normally has no stop there. Keep and stop at gates P, V1, V2, his scenes, his script edits, V3. Between gates, continue without a go-ahead and open the next session yourself (`docs/v3/sessions.md`).
2026-12-24, verbatim (typed in the coordination session, N0042): « on  s'auccupe de ASML  et open  AI.   Veille  a ce que leur animations correspondes au rythme , mecanisme de crayon capital , bien  expliquer , design  clair et intuitif .  L'animation doit s'inspirer  du syle de montage de crayon capital .  Rassure toi que les video  soient reprises et amelioree ». Style only: no copied scene, object or line.
Taste from 006: hook from a simple everyday comparison; humour in the words (short absurd dialogues, dry narrator remarks); for the scenes, offer him a first draft to correct, do not assume it. Read D-110 to D-119.
Limits: French with Franco, short and simple; files in English; branch `claude/zealous-hopper-deag6z` only, no pull request, `git pull --rebase` before each push; write only in `videos/007-asml/`, its research notes and the shared files a step needs; never touch 003, 004, 006, do not work on 005; no paid tool; no secret in the repo; heavy files on Drive + `media.json`.

## Done
- P, V1, V2, script v6 (locked) approved.
- **English voice made, not yet approved**: 177 lines, `04_audio/lines.json`, `blocks.json`; **1,019 s = 16 min 59 s** (877 s of speech), under the 18-22 min target of V2. 46/46 blocks at −16 LUFS. Whisper: 174/177 lines at WER ≤ 3 %; the 3 others (L05.02.01 Cymer, L05.03.02 "And", L08.02.01 Hawryluk) were read right by a second model (wav2vec2, no spelling bias). Nobody has judged the acting yet.
- Routing `04_audio/make_voice.py` (30 male lines −1.5 semitones, journalist = female clips).
- Drive `videos/007-asml/04_audio/`: voice.mp3 / wav, lines, blocks (in `media.json`), all takes in `takes/`. Listen: https://drive.google.com/file/d/1aDPDp88Yomjr8xdds_DrgyXphzt-pADS/view
- French spoken text `02_story/script_fr_voice.md`, same 177 ids, about 972 s estimated (+11 %; some lines will need a faster tempo). Google Doc: https://docs.google.com/document/d/1T6MG_vxyQPPKffI5VNf4-mcnOo8EV7HKQ_vuU2Yc9lI/edit
- Direction on paper for the animatic: `05_production/direction_plan.md`.

## Next step
1. Franco's OK on the English voice (and on its 17 min). Lines to remake: `qwen_takes.py` with another `--seed`, then `final_voice.py check` and `assemble`. Then lock audio.
2. New session "007-asml · C 3": animatic at full length (540p) on the real timing, from `direction_plan.md`; reuse the engine and lessons of 006 (read only), test the four mechanisms as stills first; `check_reel` (E7); then `views/V3_review_fr.md` and V3.
3. When he approves the French text: integrate his Doc edits, then the French voice (`channel/narrator_fr/`, male lines `NARRATOR_FR_male_line`, journalist `female_fr/`; the tools are English only today).

## Open for Franco
English voice OK? 17 min OK? French text OK?

## Watch
- "Can't copy" is true today for EUV only. China reportedly started making older DUV machines in July 2026: say it early.
- MATCH Act (S14): checked 2026-12-24, no signature or veto; deadline 1 Jan. Checked again for the voice the same day: still neither. Re-check before publication; a signature makes L14.01.02 to be redone. Without S14, the last line of B13.03 has its second version in a comment.
- The "Bob" badge and the journalist are invented; she represents no real reporter.
- Never link "Bob" to a real recruit named in the press.
