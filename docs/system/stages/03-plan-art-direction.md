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

## Evaluation (evaluation v2, D-84 Q2)
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| P1 | Plan lint: the 4 headings; every section names its relaunch and its estimated time; times run from 0:00 without gaps; no section longer than 90 s; planned runtime 10–17 min (D-88); every line holding a figure or date cites an `F` id, none dated after the cut-off (D-46; includes ex P6) | 100 % | lint (`wdlib/plan.py`), non-blocking |
| P2 | Variety: fields of the planned fingerprint (`### Planned fingerprint`) that differ from each of the last 4 videos; value = the smallest count | ≥ 3 of 8 (information only, D-13) | lint vs `fingerprints.jsonl` (recorded, never pass/fail) |
| P8 | Promise first (D-84 Q1): the Promise section opens with one promise sentence (≤ 30 words, alone on its line), then `- Title idea:`, `- Thumbnail idea:` and `- First 5 s:` | 100 % | lint (`wdlib/plan.py` p8), non-blocking; pass/fail from 002 |
| P5 | Colour script: sections of the plan (then of the script) with a colour entry (mood, key colour, accent, light) | 100 % | lint (schema + coverage), non-blocking |
| P3 | Hook workshop (D-84 Q4): Franco OKs the hook intentions before any hook line is written, then the written hook; his score of the hook and promise | Franco ≥ 4 / 5 | Franco, eye and ear (workshop in block B, score at G1), one score + one sentence |
