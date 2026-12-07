# Audit session 11 — handover

Last update: 2026-12-07, worker 2 (`session_01Cw13LdtC9b8Mp4rmNxuThL`), reason: **LOT L1 DONE** (stopped before L2 to respect the 27 % context rule).

## Done
- **L1 complete**: `docs/audit/L1_flow_performance.md` (§0–§8) and `docs/audit/img/L1_summary.png` (French), line in `docs/STATE.md`.
- Worker 2 added §7 (Franco rounds per stage, proxy from DECISIONS: ≈ 41, 7 corrected later, 27 of 41 on ear/eye judgements) and §8 (limits); corrected §3 (D-53–D-55 are three layered feedback rounds on the hook, not reversals; reversal count 15 → 13).
- Measured: reading `user` events from old transcripts is not viable (the `user` kind carries every tool result: 3 events ≈ 10 k tokens). **Do not mine transcripts in later lots**; use git, DECISIONS and the repo files.

## Findings so far
L1: F1.1 22 sessions · F2.1 stage 09 bottleneck · F2.2 waiting for Franco · F2.3 reel v1 approved before watched · F2.4 hook 3 rounds · F2.5 12 thumbnail options · F3.1 rules added 3× more than removed · F3.2 37 D-xx for one video · F3.3 rounds cluster where no default existed · F4.1 STATE is a ledger · F4.2 two bibles (ask Franco) · F4.4 briefs duplicate stage cards · F7.1 ear/eye gates dominate · F7.3 title "Nvidia explained in 11 minutes" is generic, not the central question (→ L4).

## Next step (worker 3): lot L2 — verification and evaluation
File `docs/audit/L2_verification.md`. Inputs: the 57 evaluation rows in `docs/system/stages/*.md` (count with grep), `docs/system/evaluation.md`, `videos/001-nvidia/evals.json`, `system/skills/wd-validate` and `system/bin/` validators, tests.
1. Table of all 57 criteria: stage, id, blocking or not, computed or not on 001, result on 001 (pass/fail/not run), did a failure ever change a decision (cross with DECISIONS), duplicates (same thing measured twice).
2. Which checks never ran, never failed, or measure the same thing → merge / make non-blocking / remove.
3. Separate **legitimate constraints** (facts, rights, licences, YouTube rules) from **self-imposed style constraints** that limit creativity (bible rules, D-xx style rules); list each with its source.
4. Cost of verification: time, files, tests count (run the test suite once and time it).
5. French summary (≤ 10 lines) + `docs/audit/img/L2_summary.png`, a line in STATE, mark L2 done here, send `LOT L2 DONE` to `@parent`.
Keep context low: read stage cards with `grep`/`sed` on the Evaluation tables, not whole files.

## Open questions for Franco (none blocking)
- F4.2: may the English bible become the single source, with a French summary for you? (for L5)

## Prompt for the next worker
"You are an audit worker of session 11. Read CLAUDE.md, docs/briefs/session_11_audit.md and docs/audit/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."
