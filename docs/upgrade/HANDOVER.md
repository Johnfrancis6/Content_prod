# Session 12 upgrade — handover

## NEXT STEP NOW: lot U7b — launch skill (Franco, 2026-12-09: « creer une skill de lancement »)
Gate U7 stays open (its 4 questions wait); do U7b first, then the coordinator shows gate U7 again with U7b included.
Franco asked (coordinator session): does the pipeline have a launch point (skill, event)? Measured: no — a block starts only when Franco pastes the block prompt; `system/skills/wd-*` are instruction files, not installed Claude Code skills (no `.claude/skills/` in the repo); `wd-producer` is a stub. Franco chose: **create a launch skill**. Not asked for: automatic chaining of blocks or event triggers (do not build them; list them as an option in U7b.md).
Do:
1. Create `docs/upgrade/U7b.md` (checklist with evidence) first.
2. Verify, from the official Claude Code docs, how a project skill is found (folder, `SKILL.md` front matter, how it is invoked with `/name` and arguments) and whether cloud sessions load skills from the repo; date it (2026-12-09). Keep decided / measured / assumed apart.
3. Create the project skill `.claude/skills/wd-video/SKILL.md` (invoked as `/wd-video 002` or `/wd-video 002 B`): it reads `CLAUDE.md`, finds or creates the video folder, works out the **next block** from the folder (`00_brief/brief.md`, `state.json` > `locks.facts`, gates G1–G4 in `validations.json`; an explicit block argument overrides), states it to Franco in French in one line, then follows `docs/system/block_prompt.md` for that block. It must keep every rule of block_prompt.md (readiness check: refuse while STATE says the upgrade is not signed off; one question in block A; hook owned by Franco; no image before Franco's OK; handoff at 35 %). No rule copied twice: the skill points to block_prompt.md and the cards.
4. Make block_prompt.md, `overview.md`, CLAUDE.md (read order: a production session starts with `/wd-video`), `wd-producer/SKILL.md` and `docs/upgrade/U7_resume_fr.md` § « Pour lancer la 002 » name the skill as the launch point (the pasted prompt stays as the fallback). Add a test or a wd-ci check that the skill file exists and its front matter parses, if simple.
5. Dry run without producing anything: on a scratch copy, show which block the skill picks for 001 (all gates done → "nothing to start") and for an empty 002 (block A, asks the one question); write the result in U7b.md.
6. wd-ci green, STATE line (≤ 450 words), commit, pull --rebase, push, then `send_message` @parent: `LOT U7b DONE` (or HANDOFF).

## Last worker: worker 8, lot U7 — WAITING FRANCO (gate U7)
- Done: sweep (old briefs → `docs/archive/briefs/`, V1–V3b → G1–G4 in skills, `wd-research` working central question, CLAUDE.md line 4, card 06 shot vocabulary pointer); `next_video_improvements.md` reduced to 5 items; block A prompt for 002; French summary `docs/upgrade/U7_resume_fr.md` + image `docs/previews/u7_resume_fr.png` (coded diagram, not AI).
- Evidence: `docs/upgrade/U7.md` items 1–7 ✓; wd-ci 82 tests OK.

## Next step: gate U7
The coordinator relays `docs/upgrade/U7_resume_fr.md` and the image to Franco and records his answer. On "go 002": add a D-number in DECISIONS only if he changes a rule (D-43 step, SY1); record the Test & compare answer in STATE; set STATE "Where we are" to "upgrade done, 002 may start" (block_prompt §1.1 readiness check reads it); give Franco the block A prompt (in the summary). If he names gaps: one worker per gap, then gate U7 again.

## Open questions (gate U7, in the summary)
- D-43 kept as a step inside block B (card 03:10, picked at G1) — confirm.
- Test & compare: « Advanced features » enabled in Studio?
- SY1: measure Franco's time from gate minutes (≤ 16 h for 002) — confirm.

## Worker prompt
"You are an upgrade worker of session 12. Read CLAUDE.md, docs/briefs/session_12_upgrade.md and docs/upgrade/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."

## Coordinator note (2026-12-08 13:15 UTC, after worker 5's handoff) — done by worker 6
- Seen on `docs/previews/u5_sheet_v3_CH01.png`: the **back and 3/4-back views still draw the hoodie pocket and strings** (front details), and the "Lamp (light from the lamp side)" label sits on the panel's bottom edge. Fix both in `ModelSheetV3.tsx` / the rig (check the other 3 sheets too) and re-render before gate U5.
- Freesound: `curl https://freesound.org/apiv2/search/text/?query=paper` → HTTP 401 `{"detail":"Invalid token"}` (2026-12-08 13:14 UTC, coordinator). Openverse stays the route; for each Freesound sound, the licence must still be read on the sound's own Freesound page (CC0 only) and recorded in `channel/licences.json`.
