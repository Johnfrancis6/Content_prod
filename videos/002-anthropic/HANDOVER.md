# HANDOVER · 002-anthropic · block A (handoff at ≈ 35 % context, D-85) · 2026-12-10

## Done (stage 01, A1)
- `01_research/facts.json` v1: 14 sources (SRC07 Bloomberg dropped, paywall), 80 facts, 7 calc scripts (`calc/F003…F054.py`), timeline 19 events, 6 money flows, central question (confidence `partial`).
- `01_research/dossier.md`: answer, turning points, key figures, disputed points, money flows, people, gaps.
- Evidence: `wd-research verify 002-anthropic` → "R6 self-check: clean"; `wd-validate video videos/002-anthropic --gate 01` → R1 pass (7 calcs re-run), K1 fail (expected: no verdicts yet).
- Source copies pushed to Drive `videos/002-anthropic/sources/` (`drive push` → R6 clean). rclone v1.76.0 from downloads.rclone.org into the scratchpad.
- Key finding for Franco: "$81 billion" = base IPO (980m × $83, F003); with option $93.5bn (F005); + $26.0bn placement by 7 chip/cloud partners (F006) → ≈ $119.5bn (F007).

## Next step (same session type: block A, stage 02 then the facts gate)
1. `git pull --rebase`; `system/bin/wd-ci`; `wd-research drive pull 002-anthropic --rclone <path>` (re-download rclone v1.76.0 to the scratchpad) — the cache is not in Git.
2. Start the **independent fact-check subagent** (block_prompt §2): follow `system/skills/wd-factcheck/SKILL.md` and `docs/system/stages/02-factcheck.md`; read DECISIONS, bible §4 and §8, formats.md, `facts.json`, the source copies; **never** `dossier.md` or this file's "Done" reasoning. Key facts = all `sensitive` + central_question facts (58 listed by K1). It writes `01_research/counter_check.md` and notes in `notes.json`.
3. As A1: answer each note (correct `facts.json`, re-run `verify` and calcs, write `counter_check` verdicts into facts), close or refuse notes.
4. Facts gate: `wd-validate video videos/002-anthropic --gate 02 --write-evals` green, no open `blocking` note → `state.json` `locks.facts` = facts version, `stage: "block_B_ready"`; update HANDOVER, STATE line, wd-ci, commit, push.

## Open questions for Franco (at G1, not now)
- N0001 (open): balance of sources. Working default applied: Anthropic claims worded as its account; adverse/outside sources sought for each thread (AP, Al Jazeera, Courthouse News, CNBC, TechCrunch, Fortune). Conflict of interest stated in the dossier.
- Which perimeter the title uses: $81bn (base, the brief's figure), $93.5bn or $119.5bn.
- Dario's backstory: only the CV (F060–F062) and his 2023 words (F065, F066) are sourced; no source found for a personal-motive story.

## Prompt for the next session
> /wd-video 002   (fallback: "You are the **block A** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English." — resume at HANDOVER.md "Next step" 1: stage 02 fact-check.)
