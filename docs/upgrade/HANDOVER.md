# Session 12 upgrade — handover

## Last worker: worker 2, lot U2 Pipeline v2 — DONE (2026-12-08)
- Done: pipeline v2 (5 blocks A–E, gates G1 story lock · G2 voice lock · G3 picture lock + final mix approval · G4 packaging) in `docs/system/overview.md`, `orchestration.md` and the header of all 10 stage cards; generic prompt `docs/system/block_prompt.md` (pointed from CLAUDE.md); card 03 promise sentence first (+ row P8); card 04 casting of new characters only; card 05 hook workshop, Franco owns the hook (+ row S7) and date card / breather after the first bet from 002; card 06 = animatic on the final voice, judged in full at G2 (voice stage 07 runs first in block C); bible v2.1 (§4, §7, §11, glossary, log) + copy; code: `--gate G1…G4`, schemas accept G1–G4 and `block_X_*` states; `wd-script`, `wd-producer`, `wd-factcheck` skills aligned. Old pipeline archived (`docs/archive/overview_pipeline_v1.md`, `orchestration_v1.md`).
- Evidence: `docs/upgrade/U2.md` (13 items, each with file + line; cold-read table: 9 gaps found by an independent subagent, all fixed in the files).
- wd-ci: 75 tests OK (4 new in `system/tests/test_pipeline_v2.py`).

## Next step: lot U3 Evaluation v2
Read the brief's U3 row, `docs/audit/L5_synthesis.md` §3, `docs/audit/L2*` §5, `docs/system/evaluation.md` and the Evaluation tables of the 10 cards. Create `docs/upgrade/U3.md` (checklist) first.
Notes for U3:
- Rows now: 64 from `wd-validate criteria` (57 + P8, S7 added by U2 + system rows). P8 (promise first) and S7 (hook workshop) are information only and **not yet computed** — implement or merge them; keep them in the ≈ 30.
- Gate enforcement gaps (cold read): `wd-validate --gate 01/02` passes when `facts.json` is missing, and an open `blocking` note only warns (`system/wdlib/checks.py` ≈ 315). Make both fatal at the facts gate if the row stays.
- `wd-judge` skill is still a stub (judge rows R5, P3, S6, PI4, PU4).
- Table parser (`criteria.py` RE_ROW) reads any card table row whose first cell looks like an ID (`G1`, `P8`): don't put gate tables in cards.
For U7: `wd-research` SKILL lines 13, 33 (central question "from the brief"; now a working question by A1, block_prompt §2); V1–V3b wording in `wd-production`, `wd-sound`, `wd-publish`, `wd-braintrust` skills; CLAUDE.md line "Nothing is built yet" is stale.

## Open questions (for Franco, via the coordinator; none blocks the chain)
- D-43 ("one dedicated visual session per video") is kept as a step: A3 prepares the look in block B, Franco picks it at G1 from real frames; a dedicated session is added only if he asks (card 03). Confirm at gate U7.
- D-73 stays for gate U5.

## Worker prompt
"You are an upgrade worker of session 12. Read CLAUDE.md, docs/briefs/session_12_upgrade.md and docs/upgrade/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."
