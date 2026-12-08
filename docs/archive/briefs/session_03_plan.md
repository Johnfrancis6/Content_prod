# Session — Stage 03 Plan & art direction (D-29)

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md`. D-01…D-46 override everything; above all D-13, D-14, D-21, D-28, D-30, D-37, D-38, D-42, D-43, D-45, D-46.
- `docs/system/overview.md`, `docs/system/stages/03-plan-art-direction.md` (the reference), `orchestration.md` (where Braintrust round 1 sits), `evaluation.md` (P1–P5, rubric J-P).
- `docs/system/formats.md`: `plan.md`, `colour_script.json`, `cast.json`, `notes.json`.
- Bible §1–§6 (`docs/bible.md` in French wins; `system/bible.en.md` for agents).
- Skills (stubs): `system/skills/wd-script`, `wd-production`, `wd-braintrust`; `system/schemas/colour_script.schema.json`, `cast.schema.json`.
- Pilot inputs: `videos/001-nvidia/00_brief/brief.md`, `01_research/facts.json` **v2**, `01_research/dossier.md`, `01_research/counter_check.md`, `notes.json`.
  - Stage 03 may read the dossier. Only the fact-check had to avoid it.

## Goal
Turn the `wd-script` (A2: plan) and `wd-production` (A3: art direction) stubs into a working stage 03. The goal is to choose how the Nvidia story is told and shown before any script prose. Run it on `001-nvidia`, with Braintrust round 1 (`wd-braintrust`) as the review.

## Where we are (2026-12-04)
**Decided**
- Pilot = Nvidia (D-44).
- Central question (D-45): *How did a graphics-chip start-up that nearly failed become the company the AI industry depends on?*
- Stages 01 and 02 are approved (D-45, D-46).
- **The story stops before November 2026** (D-46). Huang's resignation and reinstatement and the board investigation stay out, and the video states on screen the date it stops at.
- **CUDA → AI dominance is told as interpretation, not fact** (D-46).
- Visual direction: varies per video, with a dedicated Franco visual session per video (D-43). Lamp (A) is the default for now, mixed image/code system (D-14), characters' base style D-30.
- Variety rule against the last 4 videos withdrawn (D-13). P2 informs only.

**Measured (2026-12-04)**
- `facts.json` v2: 63 facts, 21 sources.
- Checks: K1 100 %, K2 100 %, K3 0, R1 100 %, R2 100 %, R6 100 %. `wd-ci`: 51 tests pass.
- Key-fact verdicts: F006 and F032 corrected; F059 and F060 contested. Use their `wording` field, e.g. "nearly $600 billion" for the DeepSeek day.
- `channel/fingerprints.jsonl` is empty (first video), so P2 has nothing to compare against.

**Not verified**
- A reported settlement of the investors' crypto suit (24 Nov 2026, one aggregator only). It falls after the D-46 cut-off; do not use it.

**Open**
- Exact slot of Franco's per-video visual session in the chain (stage 03 card). Propose it in this session.

## Do first, and why
1. Run `system/bin/wd-validate video videos/001-nvidia --gate 02` and check that it passes. The plan must rest on the approved facts v2 only.
2. Write the story in 3 sentences (criterion S6, D-39) and choose the cut-off date (D-46) from the facts' `as_of` values. Every later choice depends on these two.

## In this session
1. **Stage logic** in the `wd-script` (plan part) and `wd-production` (art-direction part) SKILL files: how A2 and A3 build the plan together from the first line (D-21).
2. **The pilot plan:** `videos/001-nvidia/02_story/plan.md` with its four headings:
   - Promise;
   - Shape;
   - Sections: each one names its relaunch, every 60–90 s over 10–12 min;
   - Art direction.
   Also:
   - `02_story/colour_script.json`, covering every section;
   - the first draft of the `story` part of `03_cast/cast.json`.
   Each figure in the plan cites an `F` id.
3. **Braintrust round 1** (`wd-braintrust`): at least 3 notes in problem → effect → cause form in `notes.json`. A2 and A3 close or refuse each one.
4. **Checks:** run `wd-validate video videos/001-nvidia --write-evals` to compute P1, P2 and P5. Record P3 (J-P judge) if run, otherwise mark it pending. If the criteria change, update the Evaluation table of `03-plan-art-direction.md` (D-28).
5. Propose the slot of Franco's visual session (D-43) and record it in STATE as a proposal.

## Out of this session
- Script prose (stage 05), casting voices and looks (stage 04), images, Remotion components.
- New research: a missing fact becomes a note to A1, not an addition.

## Acceptance criteria (Franco)
- P1 100 % and P5 100 %, measured by `wd-validate`.
- Braintrust round 1: at least 3 notes, 100 % in problem → effect → cause form, each closed or refused with a reason.
- Every figure in `plan.md` cites a fact of facts v2. Nothing dated after the D-46 cut-off.
- Franco reads one summary image (D-42), in French: promise, hook, sections with their relaunches, art direction and colour script. He approves it or asks for changes.
- `system/bin/wd-ci` passes, STATE is updated, and everything is committed and pushed.

## Constraints
- In French with Franco: one summary image or a short text (D-42). System files in English.
- Budget: 0 €.
- List any third-party content (font, image) with its source and licence.
- Never print or commit `RCLONE_CONFIG_WDDRIVE_*` values; check names only.
- Run `git pull --rebase` before each commit. Do not touch the rclone sections of STATE.

## Deliver, then stop
- A working stage 03 and the 001-nvidia plan, colour script, cast draft and Braintrust notes.
- Updated STATE and a short self-critique.
- After Franco's explicit approval, open the next session (04 Casting or the visual session, per the proposed slot) the same way.

## Session
Branch `claude/sharp-brown-6vnjf6` (continue on it, or the branch the session is given).
