# 007-asml — handover (block C, session 2: English voice approved, animatic next, 2026-12-24)

## Standing instruction from Franco (copy into every handover)
2026-12-23, verbatim: « ouvre une autre session chargee de la video d'asml :https://youtu.be/KTY7TnGIVNY?si=brcyacBxwVpKrsRf.  elle peut  suivre les etapes  jusqu'au choix des sons ».
Reading: v3 blocks A, B, C, then the picture of block D; **stop at the choice of sounds**: present the plan (music, effects, their places) and wait for his choice before the mix, although D-105 normally has no stop there. Keep and stop at gates P, V1, V2, his scenes, his script edits, V3. Between gates, continue without a go-ahead and open the next session yourself (`docs/v3/sessions.md`).
2026-12-24, verbatim (typed in the coordination session, N0042): « on  s'auccupe de ASML  et open  AI.   Veille  a ce que leur animations correspondes au rythme , mecanisme de crayon capital , bien  expliquer , design  clair et intuitif .  L'animation doit s'inspirer  du syle de montage de crayon capital .  Rassure toi que les video  soient reprises et amelioree ». Style only: no copied scene, object or line.
2026-12-24 08:09 UTC (N0043): refine narration and animation, « inspire toi des conseils de grands youtubeurs », « veille a la coherence du timing », « Fait de meme pour les autres contenus ». Full text in `notes.json`.
Taste from 006: hook from a simple everyday comparison; humour in the words (short absurd dialogues, dry narrator remarks); for the scenes, offer him a first draft to correct, do not assume it. Read D-110 to D-119.
Limits: French with Franco, short and simple; files in English; branch `claude/zealous-hopper-deag6z` only, no pull request, `git pull --rebase` before each push; write only in `videos/007-asml/`, its research notes and the shared files a step needs; never touch 003, 004, 006, do not work on 005; no paid tool; no secret in the repo; heavy files on Drive + `media.json`.

## Done
- P, V1, V2, script v6 (locked) approved.
- **English voice approved** (« Voix anglaise OK », N0044, on v1): takes locked. Current voice **v2 = the same takes** with pauses that have a reason (N0043, `04_audio/rhythm.txt`), 4 key lines slightly slower: **1,066 s = 17 min 46 s**. Franco has the link and may prefer v1 (`listen/007_voice_v1.mp3`). 46/46 blocks at −16 LUFS. Whisper: 173/177 lines at WER ≤ 3 %; the 4 others are spelling (Cymer, "And", Hawryluk, "$6.5 billion"), confirmed by wav2vec2.
- Routing `04_audio/make_voice.py` (30 male lines −1.5 semitones, journalist = female clips).
- Drive `videos/007-asml/04_audio/`: voice.mp3 / wav, lines, blocks (in `media.json`), all takes in `takes/`. A line to remake: `qwen_takes.py` with another `--seed`, `final_voice.py check`, then `rhythm.py apply` (it reads `take_file` of `takes/lines_v1.json`) and `rhythm.py assemble`. Listen: https://drive.google.com/file/d/1aDPDp88Yomjr8xdds_DrgyXphzt-pADS/view
- French spoken text `02_story/script_fr_voice.md`, same 177 ids, about 972 s estimated (+7 % on voice v2; some lines will need a faster tempo). Google Doc: https://docs.google.com/document/d/1T6MG_vxyQPPKffI5VNf4-mcnOo8EV7HKQ_vuU2Yc9lI/edit
- Direction on paper for the animatic: `05_production/direction_plan.md`.

## Next step
1. Session "007-asml · C 3": animatic at full length (540p) on the real timing, from `direction_plan.md` (timing rules included) and the two notes of 2026-12-24 in `research_notes/concurrence/`; reuse the engine and lessons of 006 (read only), test the four mechanisms as stills first; `check_reel` (E7); then `views/V3_review_fr.md` and V3.
2. When he approves the French text: integrate his Doc edits, then the French voice (`channel/narrator_fr/`, male lines `NARRATOR_FR_male_line`, journalist `female_fr/`; the tools are English only today).

## Open for Franco
French text OK?

## Watch
- "Can't copy" is true today for EUV only. China reportedly started making older DUV machines in July 2026: say it early.
- MATCH Act (S14): checked 2026-12-24, no signature or veto; deadline 1 Jan. Checked again for the voice the same day: still neither. Re-check before publication; a signature makes L14.01.02 to be redone. Without S14, the last line of B13.03 has its second version in a comment.
- The "Bob" badge and the journalist are invented; she represents no real reporter.
- Never link "Bob" to a real recruit named in the press.
