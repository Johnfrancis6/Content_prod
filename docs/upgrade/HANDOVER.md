# Session 12 upgrade — handover

## Last worker: worker 3, lot U3 Evaluation v2 — DONE (2026-12-08)
- Done: evaluation v2 (D-84 Q2, Q14). `docs/system/evaluation.md` rewritten (4 layers + system, principles, logs, retired rows); Evaluation tables of the 10 cards → **34 rows** (9 gate: R1 K1 CA1 CA5 S1 PI1 SO1 SO4 PU1 · 16 lint · 6 eye and ear: P3 T5r VO4 PI6 SO5 PU4 · 2 audience: PU5 K4 · SY1). One judge row (PU4, independent, shown before Franco's pick); v1 rubrics archived to `docs/archive/rubrics_v1/`. MO1 = non-blocking tool.
- Code: `wd-validate` merges R2→R1, K2/K3→K1, P6→P1, T4r→PU1; CA4 → warning; VO1/2/3/5 and T1r → `LOG` lines; P8 (`plan.p8`) and S7 (`script_eval.s7`, `hook_sha256` in the hook `franco_pick` note) computed; `--gate` now refuses a missing `facts.json` and any open blocking note; CA1 is `pass: null` "provisional until G1"; scorecard skips retired ids, SY1 from `validations.json` minutes.
- Evidence: `docs/upgrade/U3.md` (14 items with file + line; all 34 rows run on 001; 23 retired rows with reasons).
- wd-ci: **80 tests OK** (5 new in `system/tests/test_evaluation_v2.py`).

## Next step: lot U4 Look and camera (ends at **gate U4**, Franco watches)
Read the brief's U4 row, `docs/audit/L5_synthesis.md` §1 and §10 (Q9, Q10, Q12), `docs/audit/L3_art.md`, `docs/audit/L3c_benchmark_crayon.md`, `docs/next_video_improvements.md` (stages 06 and 08), card 08 and `system/remotion/`. Create `docs/upgrade/U4.md` (checklist) first.
Notes for U4:
- Add the safe-area / overlap check on rendered frames to **FR1** (lint, non-blocking; L5 #20) and update card 08's FR1 row + `evaluation.md` if its text changes (D-28).
- Proof render: 2 scenes of 001 (one Lamp, one dialogue), before/after side by side, rendered by segment (`-ss/-t`; 4 CPU, ≈ 15 GB RAM). Then send `WAITING FRANCO: <question>` — the chain waits at gate U4.
- Any image generation: describe it to Franco first and wait for his OK.

## Notes for later lots
- U6: clearance item "The title promises what the video delivers" duplicates PU4 (L2 F1.3): drop it or point it at PU4 in `system/publish/clearance.py`.
- U7: V1–V3b wording in skills (`wd-sound`, `wd-production`, `wd-publish`, `wd-braintrust`); `wd-research` SKILL lines 13, 33 (central question "from the brief"; now a working question by A1); CLAUDE.md "Nothing is built yet" is stale.

## Open questions (for Franco, via the coordinator; none blocks the chain)
- D-43 ("one dedicated visual session per video") kept as a step; confirm at gate U7.
- D-73 stays for gate U5.
- SY1 target: L2 asked whether Franco wants his time measured at all; v2 keeps SY1 (≤ 16 h for 002, L5 §4) from the gate records. Confirm at gate U7.

## Worker prompt
"You are an upgrade worker of session 12. Read CLAUDE.md, docs/briefs/session_12_upgrade.md and docs/upgrade/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."
