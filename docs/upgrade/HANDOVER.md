# Session 12 upgrade — handover

## DONE: gate U7 "go" recorded (worker 10, 2026-12-09) — the upgrade chain is finished
- Readiness line in `docs/STATE.md` "Where we are"; D-87 in DECISIONS; Franco-facing language switched to English (list in `docs/upgrade/U7.md` item 8); `videos/002-anthropic/` set up with Franco's brief unchanged and open note N0001 (balanced sources, Franco decides at G1).
- Evidence: `wd-next 002` → ready:true, block A, no warning; `wd-validate video videos/002-anthropic` OK; wd-ci 89 tests OK.
- **Next step (coordinator)**: tell Franco, in English, to open a new session on `claude/zealous-hopper-deag6z` and type `/wd-video 002` (fallback: the prompt at the top of `docs/system/block_prompt.md`, block A, video 002-anthropic). Then the coordinator stops (brief, "Deliver, then stop").

## (history) record gate U7 "go" — instructions given to worker 10
Franco answered « Go » to the coordinator's question, which bundled the "go 002" with four proposed answers. Record (coordinator's reading, say so):
1. **Readiness line** in `docs/STATE.md`, alone, under "Where we are": `Readiness: production may start (gate U7 signed off by Franco, 2026-12-09)`; mark U7 and U7b done; STATE ≤ 450 words. Check `system/bin/wd-next 002` → ready:true.
2. **One new decision D-87** in DECISIONS (system rules only), with Franco's word verbatim and the proposals he accepted:
   - D-43: the visual-style step is a step **inside block B**; Franco picks the look at G1 from real frames (no separate session unless he asks).
   - SY1: Franco's time per video is measured from the minutes noted at each gate (target ≤ 16 h for 002).
   - Test & compare: "advanced features" not checked yet; Franco checks in YouTube Studio before G4; non-blocking until then.
   - **Language: every session talks to Franco in English from now on** (he asked the coordinator « desormais tu t'addressera a moi en anglais », then accepted English for all sessions). Change "Talk to Franco in French" → English in `CLAUDE.md`, `docs/system/block_prompt.md`, `.claude/skills/wd-video/SKILL.md`, the system skills and cards that say French for Franco (grep "French" / "en français"; keep "channel content is in English"); the French summary `U7_resume_fr.md` stays as history. Franco-facing files written from now on (guides, summaries) are in English.
3. **Video 002 folder, setup only (block_prompt §2), no production:** slug `anthropic` → `videos/002-anthropic/` from `videos/_template/` with its root files, and `00_brief/brief.md` = Franco's brief below, **unchanged**. Then `wd-next 002` must say block A (brief present: no question to ask). The balanced-sources suggestion (competitors' and critics' sources weighed like Anthropic's own; Claude/Anthropic conflict of interest) was **not** answered by Franco: do not add it to the brief; add one open note in `videos/002-anthropic/notes.json` (severity minor, stage 01) so block A sees it and Franco can decide at G1.
4. Tick U7 item 8 (Franco's answer) in `docs/upgrade/U7.md`; wd-ci; commit, pull --rebase, push; `send_message` @parent: `LOT U7 DONE`.

## (history) gate U7 again, with U7b included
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
"You are an upgrade worker of session 12. Read CLAUDE.md, docs/briefs/session_12_upgrade.md and docs/upgrade/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in English."

## Coordinator note (2026-12-08 13:15 UTC, after worker 5's handoff) — done by worker 6
- Seen on `docs/previews/u5_sheet_v3_CH01.png`: the **back and 3/4-back views still draw the hoodie pocket and strings** (front details), and the "Lamp (light from the lamp side)" label sits on the panel's bottom edge. Fix both in `ModelSheetV3.tsx` / the rig (check the other 3 sheets too) and re-render before gate U5.
- Freesound: `curl https://freesound.org/apiv2/search/text/?query=paper` → HTTP 401 `{"detail":"Invalid token"}` (2026-12-08 13:14 UTC, coordinator). Openverse stays the route; for each Freesound sound, the licence must still be read on the sound's own Freesound page (CC0 only) and recorded in `channel/licences.json`.

## Franco's brief for video 002 (verbatim, given in the coordinator session, 2026-12-09)
> I want to make a video about the anthropic IPO. The main question is : How they raise 81billions . l’lle talk a Little bit about the story ( before creation ( Dario story) , the creation of antropic , Claude code event, and their fight again competitors

Block A of 002 writes this text **unchanged** into `videos/002-<slug>/00_brief/brief.md` (block_prompt §2) instead of asking the brief question again. Facts in it (IPO, "81 billions") are Franco's words, not verified: block A checks them. Production starts only after the readiness line is in STATE (gate U7 "go").
