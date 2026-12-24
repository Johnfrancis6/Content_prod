# 007-asml — handover (block C, session 1: script approved, voice next, 2026-12-24)

## Standing instruction from Franco (copy into every handover)
2026-12-23, verbatim: « ouvre une autre session chargee de la video d'asml :https://youtu.be/KTY7TnGIVNY?si=brcyacBxwVpKrsRf.  elle peut  suivre les etapes  jusqu'au choix des sons ».
Reading: v3 blocks A, B, C, then the picture of block D; **stop at the choice of sounds**: present the plan (music, effects, their places) and wait for his choice before the mix, although D-105 normally has no stop there. Keep and stop at gates P, V1, V2, his scenes, his script edits, V3. Between gates, continue without a go-ahead and open the next session yourself (`docs/v3/sessions.md`).
Taste from 006: hook from a simple everyday comparison; humour in the words (short absurd dialogues, dry narrator remarks); for the scenes, offer him a first draft to correct, do not assume it. Read D-110 to D-119.
Limits: French with Franco, short and simple; files in English; branch `claude/zealous-hopper-deag6z` only, no pull request, `git pull --rebase` before each push; write only in `videos/007-asml/`, its research notes and the shared files a step needs; never touch 003, 004, 006, do not work on 005; no paid tool; no secret in the repo; heavy files on Drive + `media.json`.

## Done
- P, V1, V2, scenes and characters approved (`validations.json`): title "Why China Can't Copy ASML", thumbnail A with black hair (C possible for an A/B test), angle 1, central image the brick box with three holes.
- **Script approved 2026-12-24** (« Script OK », no edit; locked): `02_story/script.md` (`script.json` v6, 177 lines, 2,783 words; about 19 min estimated at 160 wpm with 57 s of silences; at the real rate of 006 about 17-18 min, so measure on the voice, target 18-22). French: `script_fr.md`. Changes and refusals: `script_changes_fr.md`.
- Checks: fact-check twice (0 blocking, 0 major open), Braintrust once; notes N0017 on, all closed. `facts.json` v6 (F084-F101 added).
- Google Docs: French https://docs.google.com/document/d/1Ts3xiwIcTxfl7gGoEPxu4AlbTWJtIlSx6bWY5s_nCsU/edit ; English https://docs.google.com/document/d/1YMUN2Shj85kNi0E62UC2k8O9yTpgAwhutRT1fKhHDEI/edit

## Next step (session "007-asml · C 2", block C step 2: voice)
1. Re-check the MATCH Act (S14). If signed, vetoed or law: propose the new line to Franco before recording it.
2. English voice, one reference clip per tone, male lines lowered 1.5 semitones, journalist = female voice: do as 006 (`04_audio/make_voice.py`, `qwen_takes.py --batch 10 --dtype bfloat16 --line-voices`). Whisper check (E6), total length (E4: 18-22 min).
3. French spoken text `02_story/script_fr_voice.md`, same ids, as a Google Doc for Franco. No French voice before his OK.
4. Give Franco the voice to listen to; his OK, then the animatic (C 3).

## Open for Franco
Nothing before the voice.

## Watch
- "Can't copy" is true today for EUV only. China reportedly started making older DUV machines in July 2026: say it early.
- MATCH Act (S14): checked 2026-12-24, no signature or veto; deadline 1 Jan. Re-check before the voice and before publication. Without S14, the last line of B13.03 has its second version in a comment.
- Say "yet" in the first minute. Export controls are part of the answer. ASML's CEO has an interest in "10 to 15 years". The 2012 share money went back to shareholders (separate R&D fund: 1.38bn euros): do not say it paid for EUV.
- Prototype story rests on anonymous Reuters sources: attribute. No accusation against a named person.
- The reference video was not watched (public data only); do not work around YouTube's bot check.
- F080 (Zeiss 1945): sources disagree on the number; say "dozens of key employees" and "important documents". F077-F078 concern High NA mirrors only. F028: 100-150 W is other Chinese laboratories, not the prototype.
- The "Bob" badge and the journalist are invented; she represents no real reporter.
- Never link "Bob" to a real recruit named in the press.
