# 03 Plan and art direction
**Block**: B (promise + plan + hook workshop + script, 1–2 sessions) · **Gate**: ◆ G1 story lock (at the end of stage 05) · **Owners**: A2 (plan) with A3 (art direction), working together from the first line (D-21) · **Feeds**: 04, 05 · **Practice**: P1, P8, P14, P3 (Braintrust round 1)

## Goal
Choose how this story will be told and shown, **in this order**:
1. **The promise sentence, first** (D-84 Q1; L4 F1.1): one sentence that says what the viewer will get, built on a contrast or a bet ("…bet everything on X; here is who was right"). The title idea, the thumbnail idea and the first 5 s of the hook are **derived from it** and cite it; the central question (D-37, D-38) is the open loop it opens.
2. The shape: structure device, hook type, point of view, ending; the sections, each with the re-hook it carries.
3. The storyboard **by dramatic moment, not by sentence**: each scene names its event, and that event is **played** by characters on screen; key figures get a visual analogy placed inside the scene (D-83 list).
4. The art direction: style notes on top of the channel base (D-30, D-32), image/code mix (D-14), colour script, cast needs (3–4 named characters on screen, D-84 Q11).
- **Franco's visual choice (D-43)**: the per-video look (direction A/B/C or a mix, palette, light, fonts) is prepared by A3 here and **picked by Franco at G1**, from the real frames of the plan's key scenes (not a summary image alone). If Franco asks for a dedicated visual session, it is added to block B.

## Inputs
`facts.json` (stage 02 may still be running: only non-sensitive facts can be relied on until then) · `dossier.md` · bible · `channel/fingerprints.jsonl` (to vary on purpose; no blocking rule, D-13) · Franco's brief.

## Outputs
- `02_story/plan.md`, with four mandatory headings: Promise · Shape · Sections · Art direction. The **Promise** section opens with the promise sentence, alone on its line, then `- Title idea:`, `- Thumbnail idea:` and `- First 5 s:`, each derived from it.
- `02_story/colour_script.json` (A3).
- Cast needs, as the first draft of the `story` section of `03_cast/cast.json` (A2).

## Prohibited
- Reusing a structure, palette or character from another channel (bible §9).
- Writing script prose (stage 05).

## Done when
- `plan.md` has its four headings and passes its check.
- The colour script covers every section.
- Every Braintrust round-1 note (independent subagent, inside block B) is closed or refused with a reason.
- The promise sentence is written and the title idea, thumbnail idea and first 5 s derive from it.

## Evaluation
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| P1 | Structure: the 4 headings are present; every section names its relaunch and its estimated time; times run from 0:00 without gaps; no section is longer than 90 s (a relaunch at least every 90 s, bible §4); planned runtime 10–12 min | 100 % | auto (`wdlib/plan.py`, since stage 03 session) |
| P2 | Variety: fields of the planned fingerprint (`### Planned fingerprint` in `plan.md`) that differ from each of the last 4 videos; value = the smallest count | ≥ 3 of 8 (information only, D-13) | auto vs `fingerprints.jsonl` (recorded, never pass/fail) |
| P3 | Hook and promise strength: does the promise create a question the viewer wants answered, and does the hook pay it within 40 s? | judge ≥ 3.5 / 5 | judge, rubric J-P |
| P8 | Promise first (D-84 Q1, added by lot U2): the Promise section opens with one promise sentence (≤ 30 words) and its `Title idea`, `Thumbnail idea` and `First 5 s` lines follow it | present, 100 % | auto (`plan.md`), information only; from 002 |
| P4 | Braintrust round 1: notes of stage `braintrust_1` with `problem`, `effect` and `suspected_cause` filled in | ≥ 3 notes, 100 % in that form | auto |
| P5 | Colour script: sections of the plan (then of the script) that have a colour entry with mood, key colour, accent and light | 100 % | auto (schema + coverage) |
| P6 | Facts in the plan: every line holding a figure or date cites an `F` id of `facts.json`; no cited fact is dated after the plan's cut-off (D-46) | 100 % | auto (informs; at the script, S1 holds the gate) |
| P7 | Dialogue budget (D-19, D-49): planned dialogue words ÷ spoken words, from the `### Dialogue budget` subsection of `plan.md` (`- Spoken words: N` and one row per section with lines and words); P6 skips that subsection | 10–25 % (pilot target ≈ 20 %, D-49) | auto (`wdlib/plan.py`, since stage 04 session), information only; the converter measures the real share at stage 05 |
