# Brief — session 17: system v3.1 "packaging first", applied to video 004 (Warren Buffett)

Written 2026-12-18 by the 003 C2 session, from Franco's chat. Talk to Franco in French.

## Franco's request (2026-12-18, his words)
« Je vais faire une vidéo sur Warren Buffett ("the one rule that make him succeed"). Ouvre une nouvelle session qui va appliquer le reformatage du système en l'appliquant sur cette vidéo. »
- Subject: Warren Buffett / Berkshire Hathaway. Working title from Franco: *The one rule that made him succeed* (his wording "make"; keep his intent, fix the grammar in English).
- Context checked 2026-12-18: Buffett died on 1 Dec 2026 at 96 (Berkshire announcement; Axios, CNN). He left the CEO job end 2025 (Greg Abel), the chair in Sept 2026.
- Warning: the generic Buffett biography is saturated. Big Bet's "The Entire History of Warren Buffett" (3 Dec 2026, two days after his death) got 850 views, its worst video. The "one rule" angle must be a sharp, provable promise, not a biography.

## The redesign to apply (v3.1), from `research_notes/concurrence/chaines_a_succes_2026-12-18_fr.md`
Franco asked for it to be applied; record it as a decision (next free D-number) with his words above. Keep every existing D-rule unless it conflicts; list any conflict for Franco.
1. **Packaging first** (biggest lever). Before the script, and before research goes deep:
   - 10–30 English titles + 2–3 thumbnail concepts (2–3 words, one face/object, glance test), from the angle;
   - choose 1 title + 1 thumbnail with Franco (new short stop, or folded into V1);
   - an idea that cannot be packaged is dropped or re-angled;
   - the hook (first 30 s) is written to deliver the title's promise, and checked against it.
2. **Demand check** at subject choice: competitor outliers on the same topic (views vs channel median), noted in the brief.
3. **Lighter fact-check on details that do not change the story** (overview rule 2 already allows it; make it explicit): full check on what the video states as true about money, dates, who did what, quotes; no extra passes on decor.
4. **Block D additions**: 3 thumbnails (and titles if the account allows) for YouTube Studio "Test & Compare"; 2–3 Shorts cut from the long video's strongest moments with a link to it; end screen + playlist.
5. **Measurement loop**: after publication, record CTR, 30-s retention, mid-point retention, traffic sources at D+2, D+7, D+28 (Franco reads YouTube Studio; a template he fills in) into the video's `evals.json`; start with 001 and 002 if Franco can give the numbers.
6. Not in scope now (mention only): dubbing in other languages, Shorts-only cadence, licences (Franco set them aside, N0061).

## Steps for this session
1. Start as `docs/v3/sessions.md` (setup, pull, `wd-ci`). Read CLAUDE.md, `docs/v3/overview.md`, `sessions.md`, `blocks/A.md`, `blocks/D.md`, `evaluation.md`, the research note above and `research_notes/concurrence/bigbet_2026-12-16_fr.md`.
2. Propose the system changes to Franco in French (short list: which file changes, what). On his OK: edit `overview.md` (pipeline), `blocks/A.md`–`D.md`, `evaluation.md` (packaging criterion, measurement), DECISIONS. Keep the reading budget (≤ 3,000 words at start). `wd-ci` green; commit, push.
3. Create `videos/004-buffett/` from `_template`; `00_brief/brief.md` = Franco's subject + angle unchanged; stage `A_running`.
4. Packaging pass first (step 1 of the redesign), then block A research on the chosen promise: what is "the one rule" (Buffett's own words: shareholder letters, Berkshire meetings, interviews), with primary sources; what is contested.
5. Stop at V1 (and the packaging choice) for Franco.

## Not to touch
003-nvidia is at `V3_pending` in session "003-nvidia · C 3": do not edit `videos/003-nvidia/`.

## Branch
Work and push on `claude/zealous-hopper-deag6z` (`git pull --rebase` before each push; another session may push there).
