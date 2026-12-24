# 007-asml — handover (block B, waiting for V2 and P, 2026-12-24)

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

- **Block B**: `02_story/synopsis_fr.md` (hook, 13 parts, ending, about 20 min; central image: a toy brick set without a manual), `03_cast/cast.json` + `personnages_fr.md`, `02_story/scenes_template_fr.md` (empty frames, built by `build_scenes.py`). `facts.json` v3: F072-F083 added (how ASML got over the light and mirror walls), independent check done, 2 majors corrected (N0012-N0014).

## Next step (same session, "007-asml · B 1")
1. V2: record Franco's verdict (synopsis, brick image, scene N, characters). After his OK, draw the new characters (`docs/v3/channel/characters.md`): cn-engineer, hiroo-kinoshita, christophe-fouquet (check public photos first), companies asml, zeiss, intel, canon, nikon; sheets on Drive, show him.
2. Scenes: he fills `scenes_template_fr.md`, or accepts the offer of a first draft to correct.
3. P: Cloudflare still 4006 at 00:19 UTC on 24 Dec. Retry about hourly: `system/bin/wd-image gen 007-asml --kind thumb --prompt <path of A.txt> --out <file>` (`--prompt` takes a file path), or `wd-image import` his Gemini images. Check letters, `wd-image check`, 168 px test, show him, record P.
4. Block C needs P, V2 and his scenes.

## Open for Franco
V2 (3 points at the end of the synopsis); P.

## Watch
- "Can't copy" is true today for EUV only. China reportedly started making older DUV machines in July 2026: say it early.
- MATCH Act: passed 21 Dec 2026; Trump undecided on 23 Dec, deadline 1 Jan. Re-check before script and publication.
- Say "yet" in the first minute. Export controls are part of the answer. ASML's CEO has an interest in "10 to 15 years". The 2012 share money went back to shareholders (separate R&D fund: 1.38bn euros): do not say it paid for EUV.
- Prototype story rests on anonymous Reuters sources: attribute. No accusation against a named person.
- The reference video was not watched (public data only); do not work around YouTube's bot check.
- F080 (Zeiss 1945): sources disagree on the number; say "dozens of key employees" and "important documents". F077-F078 concern High NA mirrors only. F028: 100-150 W is other Chinese laboratories, not the prototype.
- The "Bob" badge and the journalist are invented; she represents no real reporter.
