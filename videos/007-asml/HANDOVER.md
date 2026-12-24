# 007-asml — handover (block B, V2 approved, waiting for his scenes and P, 2026-12-24)

## Standing instruction from Franco (copy into every handover)
2026-12-23, verbatim: « ouvre une autre session chargee de la video d'asml :https://youtu.be/KTY7TnGIVNY?si=brcyacBxwVpKrsRf.  elle peut  suivre les etapes  jusqu'au choix des sons ».
Reading: v3 blocks A, B, C, then the picture of block D; **stop at the choice of sounds**: present the plan (music, effects, their places) and wait for his choice before the mix, although D-105 normally has no stop there. Keep and stop at gates P, V1, V2, his scenes, his script edits, V3. Between gates, continue without a go-ahead and open the next session yourself (`docs/v3/sessions.md`).
Taste from 006: hook from a simple everyday comparison; humour in the words (short absurd dialogues, dry narrator remarks); for the scenes, offer him a first draft to correct, do not assume it. Read D-110 to D-119.
Limits: French with Franco, short and simple; files in English; branch `claude/zealous-hopper-deag6z` only, no pull request, `git pull --rebase` before each push; write only in `videos/007-asml/`, its research notes and the shared files a step needs; never touch 003, 004, 006, do not work on 005; no paid tool; no secret in the repo; heavy files on Drive + `media.json`.

## Done
- Folder, `00_brief/brief.md` (patterns, truth check of the title), `07_publish/packaging_fr.md`, thumbnail prompts A, B, C.
- Title kept by Franco 2026-12-20: "Why China Can't Copy ASML"; 3 thumbnail ideas approved the same day.
- Research: `facts.json` v2 (71 facts, 26 sources, quotes matched to the copies on Drive); independent check: 1 blocking, 8 major, minor points, all closed (`notes.json` N0001-N0010).
- `story_fr.html`, `summary_fr.md` (3 angles; recommended: 1, copy the machine piece by piece). CI green.

- **V1 approved 2026-12-24** (« Valider avec angle 1 »). Angle 1: China tries to copy the machine piece by piece; at each piece a wall, and we tell how ASML got over it. Score and minutes not given.

- **V2 approved 2026-12-24** (« Valider et faire un jet »): `02_story/synopsis_fr.md` (about 20 min; central image: a toy brick set without a manual) and the characters. `facts.json` v3 (F072-F083 added and independently checked).
- **Scenes**: first draft `02_story/scenes_franco_fr.md`, his to correct.
- **Characters drawn** (look `sticker3`): cn-engineer ("Bob"), hiroo-kinoshita, christophe-fouquet; companies asml, zeiss, intel, canon, nikon. Sheets: Drive `channel/characters/v12-asml/`. In `characters.json` they are `proposed` until he approves the sheets, then set `franco_ok`.

## Next step (same session, "007-asml · B 1")
1. Record his answer on the sheets and his corrections to the scenes.
2. P: Cloudflare 4006 at 00:22 UTC on 24 Dec. Retry about hourly: `system/bin/wd-image gen 007-asml --kind thumb --prompt <path of A.txt> --out <file>` (`--prompt` takes a file path), or `wd-image import` his Gemini images. Check letters, `wd-image check`, 168 px test, show him, record P.
3. When scenes and P are in: open "007-asml · C 1" (script, block C).

## Open for Franco
Character sheets; scenes; P.

## Watch
- "Can't copy" is true today for EUV only. China reportedly started making older DUV machines in July 2026: say it early.
- MATCH Act: passed 21 Dec 2026; Trump undecided on 23 Dec, deadline 1 Jan. Re-check before script and publication.
- Say "yet" in the first minute. Export controls are part of the answer. ASML's CEO has an interest in "10 to 15 years". The 2012 share money went back to shareholders (separate R&D fund: 1.38bn euros): do not say it paid for EUV.
- Prototype story rests on anonymous Reuters sources: attribute. No accusation against a named person.
- The reference video was not watched (public data only); do not work around YouTube's bot check.
- F080 (Zeiss 1945): sources disagree on the number; say "dozens of key employees" and "important documents". F077-F078 concern High NA mirrors only. F028: 100-150 W is other Chinese laboratories, not the prototype.
- The "Bob" badge and the journalist are invented; she represents no real reporter.
