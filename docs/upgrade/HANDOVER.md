# Session 12 upgrade — handover

## NEXT STEP NOW: gate U7 again, with U7b included (coordinator)
Lot U7b is **done** (worker 9, 2026-12-09): launch skill `/wd-video` — evidence `docs/upgrade/U7b.md` items 1–6 ✓, wd-ci 87 tests OK.
- Files: `.claude/skills/wd-video/SKILL.md`, `system/bin/wd-next` + `system/wdlib/launch.py` (read only: picks the next block), `system/tests/test_launch.py`; launch point named in `block_prompt.md:5-7` and §1.1, `overview.md:74`, `CLAUDE.md:9`, `wd-producer/SKILL.md`, `U7_resume_fr.md` § « Pour lancer la 002 ».
- **On Franco's "go 002"**: add the line `Readiness: production may start (gate U7 signed off by Franco, YYYY-MM-DD)` (alone, at line start, real date) under "Where we are" in `docs/STATE.md` (read by `wd-next` and block_prompt §1.1), then tell Franco to open a session on `claude/zealous-hopper-deag6z` and type `/wd-video 002` (fallback: the pasted prompt).
- Not verified: that `/wd-video` appears in a fresh cloud session (docs say committed `.claude/skills/` load in cloud sessions, 2026-12-09). Option for later, not built: automatic chaining of blocks / event triggers (Franco decides).

## Last worker: worker 8, lot U7 — WAITING FRANCO (gate U7)
- Done: sweep (old briefs → `docs/archive/briefs/`, V1–V3b → G1–G4 in skills, `wd-research` working central question, CLAUDE.md line 4, card 06 shot vocabulary pointer); `next_video_improvements.md` reduced to 5 items; block A prompt for 002; French summary `docs/upgrade/U7_resume_fr.md` + image `docs/previews/u7_resume_fr.png` (coded diagram, not AI).
- Evidence: `docs/upgrade/U7.md` items 1–7 ✓; wd-ci 82 tests OK.

## Next step: gate U7
The coordinator relays `docs/upgrade/U7_resume_fr.md` and the image to Franco and records his answer. On "go 002": add a D-number in DECISIONS only if he changes a rule (D-43 step, SY1); record the Test & compare answer in STATE; add the readiness line of block_prompt §1.1 to STATE "Where we are"; give Franco the block A prompt (in the summary). If he names gaps: one worker per gap, then gate U7 again.

## Open questions (gate U7, in the summary)
- D-43 kept as a step inside block B (card 03:10, picked at G1) — confirm.
- Test & compare: « Advanced features » enabled in Studio?
- SY1: measure Franco's time from gate minutes (≤ 16 h for 002) — confirm.

## Worker prompt
"You are an upgrade worker of session 12. Read CLAUDE.md, docs/briefs/session_12_upgrade.md and docs/upgrade/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."

## Coordinator note (2026-12-08 13:15 UTC, after worker 5's handoff) — done by worker 6
- Seen on `docs/previews/u5_sheet_v3_CH01.png`: the **back and 3/4-back views still draw the hoodie pocket and strings** (front details), and the "Lamp (light from the lamp side)" label sits on the panel's bottom edge. Fix both in `ModelSheetV3.tsx` / the rig (check the other 3 sheets too) and re-render before gate U5.
- Freesound: `curl https://freesound.org/apiv2/search/text/?query=paper` → HTTP 401 `{"detail":"Invalid token"}` (2026-12-08 13:14 UTC, coordinator). Openverse stays the route; for each Freesound sound, the licence must still be read on the sound's own Freesound page (CC0 only) and recorded in `channel/licences.json`.

## Franco's brief for video 002 (verbatim, given in the coordinator session, 2026-12-09)
> I want to make a video about the anthropic IPO. The main question is : How they raise 81billions . l’lle talk a Little bit about the story ( before creation ( Dario story) , the creation of antropic , Claude code event, and their fight again competitors

Block A of 002 writes this text **unchanged** into `videos/002-<slug>/00_brief/brief.md` (block_prompt §2) instead of asking the brief question again. Facts in it (IPO, "81 billions") are Franco's words, not verified: block A checks them. Production starts only after the readiness line is in STATE (gate U7 "go").
