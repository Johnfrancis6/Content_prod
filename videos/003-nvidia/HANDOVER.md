# 003-nvidia · handover (block C session 1 → session 2), 2026-12-16

## Done (block C, session 1: script)
- `02_story/script.md` **v2** (English, 2,527 words, dialogue 11 %, ≈ 963 s by `wd-validate convert` at 160 wpm, i.e. ≈ 16 min of voice + silences, ≈ 17 min with animatic holds). Built on Franco's scenes A–Fin + review fixes + part I. Narrator: curious storyteller, dry humour; playful ideas tagged (L01–L49) for Franco to accept or refuse.
- `02_story/script_changes_fr.md`: changes per part, 13 fact fixes, idea table L01–L49 and lines R01–R22 (cut ones crossed out), open questions.
- Reviews as subagents: `factcheck_C1.md` (1 blocking, 9 major, 30 minor: all handled in v2) and `braintrust_C1.md` (25 notes: 24 applied, 1 refused = cut part B to 60–90 s, because it is Franco's scene: put to him). Notes N0021–N0045 (Braintrust) and N0046–N0056 (fact-check) in `notes.json`; N0057 open minor for A1 (F027 quote says 16 %, claim 14 %; the script relies on F026 prices).
- `facts.json` v4: F080 (Oct 2022 US export controls, SRC38 BIS, URL fixed), confirmed by the fact-check.
- `evals.json`: R1 (E1) 1.0, K1 (E2) 0 open blocking/major, S1 (E4) 963 s estimate.
- System: `wd-validate convert` now lets real people speak freely in v3 casts (`system: "v3"`, `speech: free`, D-90/D-91) and ignores `(Lnn)` idea tags in the S1 figure check; test added (`test_convert.py`), `wd-ci` green (100 tests).
- Commits: b919bd7, dac322a, bbf0f9e, 12df96a (branch `claude/zealous-hopper-deag6z`).

## Franco's answer (2026-12-17, N0058)
"Garder les défauts": script v2 accepted as is; ideas L/R as in v2; part B kept; restaurant imagined; Kimberly Powell not named; Jensen voice = 001's CH05 sample.

V2 recorded 2026-12-17: approved, score 4, "bon script", 20 minutes (`validations.json`). Cast approved: the new characters still have to be added to `characters.json` (`franco_ok`) and drawn before block D (`docs/v3/channel/characters.md` steps 4–5).

## Still waiting for Franco
- Narrator tone references (`channel/narrator/`, one clip per tone) and the voices for Kress (V-F1) and V-M2.

## Asked on 2026-12-16 (answered above except 1 and 7)
1. V2 verdict (never given; N0020): score 1–5, one sentence, minutes → `validations.json`.
2. Accept/refuse ideas L01–L49 and lines R01–R22 (silence = kept).
3. Cut part B further (Braintrust) or keep?
4. Restaurant Jensen–Alice Huang 2023 (Wikipedia only): default = imagined scene, no date/place.
5. Name Kimberly Powell? Default = "a vice president who reported to him".
6. Reuse 001's Jensen voice (CH05 sample)?
7. For session 2 (voice): Franco's narrator tone references (`channel/narrator/`, one clip per tone) and the voices of Kress and V-M2.

## Next step
Block C session 2 (voice, `docs/v3/blocks/C.md` step 2). Characters still to draw for D (B's post-V2 step, `docs/v3/channel/characters.md` steps 4–5).

## Next session prompt
« Tu es la session bloc C, session 2 (voix) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/C.md, docs/v3/channel/sound.md et videos/003-nvidia/HANDOVER.md. Le script v2 est accepté tel quel (N0058) ; génère la voix ligne par ligne avec ses références de ton. Parle à Franco en français. »
