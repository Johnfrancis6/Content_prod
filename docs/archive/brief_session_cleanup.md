# Session — Cleanup & coherence of the Whose Dime design

## Read first
CLAUDE.md, docs/STATE.md, docs/DECISIONS.md (D-01…D-29; Franco's decisions override every other file), docs/phase4_specification.md, docs/bible.md, docs/research_studio_practices.md. Background only when needed: docs/phase0_bilan.md … docs/phase3_solutions.md, inputs/.

## Goal
Turn the design documents into **one clean, consistent, lean reference** that the build sessions and the production agents can follow without hesitation. Whose Dime is a **new** production system (D-27): faceless English YouTube channel, 10–12 min corporate-finance stories answering "who paid?", built as a chain of AI agents with Franco as showrunner. Its design follows the methods of top animation studios and clear pipeline design (D-16, D-23), and **every stage is evaluated** so we know the system's quality (D-28).

## Where we are (2026-12-04)
- Phases 0–4 written; phase 4 approved (D-26). Nothing is built.
- Session 4 (parallel) is running test 2 (rclone Drive ⇄ container). It also writes docs/STATE.md: `git pull --rebase` before each commit; do not touch the rclone sections of STATE.
- Documents grew phase by phase: ~2,100 lines across 12 Markdown files, partly in French, with superseded content left in place (examples: phase0 says "plus des Shorts" vs D-09 no Shorts; phase1/2 describe a fixed voice troupe vs D-15 per-video casting; BRIEF.md still describes "between phase 3 and 4"; phase 4 build order "least-proven first" vs D-29 "research first").

## Measured / decided / assumed
Keep the existing "Measured", "Verified by reading official sources" and "Not verified" sections of STATE intact; re-label nothing without proof. Do not re-run probes in this session.

## Do first, and why
Build an **inconsistency register** (`docs/cleanup/register.md`): every contradiction, duplicate, obsolete statement or vague rule across all docs, with file:line, the decision that settles it (D-xx) or "needs Franco". Why: fixing before inventorying loses items. Show Franco the "needs Franco" items grouped and numbered, each with a recommended default, and wait for his answers before resolving them.

## In this session
1. Resolve every register item (Franco's decisions win; never drop one of his choices without asking).
2. **Lean structure**: archive phase 0–3 analysis documents under `docs/archive/` (kept, not deleted); the living reference becomes:
   - `docs/system/overview.md` — purpose, roles, pipeline diagram, gates (≤ 2 pages)
   - `docs/system/stages/<nn>-<stage>.md` — one card per stage: goal, inputs, outputs, owner agent, tools, prohibitions, done criteria, **evaluation** (≤ 1 page each)
   - `docs/system/formats.md` — the exchanged file formats with one example each
   - `docs/system/orchestration.md` — triggers, parallel work, failures, fact changes mid-way
   - `docs/bible.md` (French, Franco's) + `docs/system/bible.en.md` (English, for agents)
   - `docs/DECISIONS.md`, `docs/STATE.md`, CLAUDE.md, docs/BRIEF.md updated to point to the new structure.
3. **Evaluation framework** (D-28) in `docs/system/evaluation.md`: for each stage, 3–6 criteria, each with a threshold and a measurement method (automatic check, independent LLM judge with a written rubric, or Franco's score on a 1–5 scale), where results are stored (`evals.json` per video), and a per-video scorecard Franco can read in 2 minutes. Ground the methods in studio practice (dailies, notes tracked to closure, Braintrust) and say for each threshold whether it is a starting guess to calibrate on the pilot.
4. Improvements: only where a stage card would otherwise be vague, unmeasurable or contradictory; list each one in the register with its reason.

## Out of this session (→ open points in STATE)
- Any code, skill, schema file or folder skeleton (that is the next session: restructuring).
- New research, new probes, pilot topic choice.
- Reusing or adapting skills from old systems (D-27).

## Acceptance criteria (checked by Franco)
- Register: every item has a status (resolved by D-xx / resolved by Franco on <date> / open); zero "open" at the end.
- A cold reader can find, for any stage, its inputs, outputs, done criteria and evaluation in **one** file of ≤ 1 page.
- No living document contradicts DECISIONS.md (the register lists the checks made).
- Living docs total ≤ 60 % of today's line count (archive excluded); measured with `wc -l`.
- Every evaluation criterion has a threshold and a method; none uses "good", "clean" or "natural" without a measure.

## Constraints
Talk to Franco in French; system files for agents in English. Budget 0 € except paid ElevenLabs. Claude Code cloud container (4 CPU, no GPU, temporary): commit and push to branch `claude/sharp-brown-6vnjf6` after each meaningful change. Never write a secret into the repo (rclone variables live in the environment).

## Deliver, then stop
The register, the new `docs/system/` structure, archived old docs, updated STATE (log line + next step), and a short self-critique (what remains fragile). Ask Franco to approve. **After his explicit approval**, open the next session (restructuring) with `create_session` on this repo and branch, giving it a brief in this same format (read first / goal / measured / do first / in / out / acceptance / deliver-then-stop), and write that brief to `docs/archive/briefs/session_restructuring.md`.
