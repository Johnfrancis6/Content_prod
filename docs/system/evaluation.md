# Evaluation (D-28, D-34)

Goal: to know, video after video, how good each stage and the whole system are. The criteria for each stage are in its stage card (`stages/NN-*.md`, "Evaluation" table). This file defines the methods, the storage and the scorecard.

## Principles
- **Only facts and technique block** (D-34). Criteria marked "blocking" hold the gate; every other criterion informs and is calibrated.
- **Studio grounding**:
  - dailies: each render batch is reviewed against its intent (P12);
  - notes are tracked until closed (P12);
  - the Braintrust and the judge describe problems and never impose fixes (P3);
  - the showrunner scores at the gates (P4).
- **Every threshold has a status.** It is either **decided** (D-xx), **measured**, or a **starting guess**. A starting guess is recalibrated after the pilot, and again after 5 videos.
- No criterion may say "good", "clean" or "natural" without a number, a rubric anchor, or a pass/fail test.

## Three methods
| Method | Used for | How |
|---|---|---|
| **auto** | Schemas, counts, timings, loudness, sha256, links between files | Code in `wd-validate` or ffmpeg; it writes its result to `evals.json` and never hand-edits it |
| **judge** | Qualities that need reading or watching (story pull, hook, dossier usefulness, dailies, packaging) | A **separate session** (`wd-judge`) that has never seen the author's reasoning. It scores 1–5 against the rubric below, quotes the evidence for each score (line ids, timestamps), and never proposes a rewrite. |
| **Franco** | Creative verdicts at the gates (D-34) | A 1–5 score plus one sentence, given at G1, G2, G3 and G4 (V1, V2, V3a, V3b for 001): about 4–6 scores per video, ≤ 2 min per gate |

**Franco's scale** (the same for every score):
- 1 = unusable
- 2 = needs rework
- 3 = acceptable, would not publish as is
- 4 = publishable
- 5 = would show it as an example

## Judge rubrics (anchors for 1 / 3 / 5; the judge loads them from `system/skills/wd-judge/rubrics/`, a test keeps the anchors identical)
- **J-R, dossier** (R5):
  - 1: the answer to the central question is missing or unsourced;
  - 3: present, but the turning point or the disputed points are missing;
  - 5: the answer, the turning points and the disputes are all there, each with fact ids, readable in 5 min.
- **J-P, hook and promise** (P3):
  - 1: no question raised;
  - 3: a question exists, but is generic ("how did X fail?");
  - 5: a specific, surprising question that the first 40 s pay off with a concrete stake.
- **J-S, story pull** (S6), read as a viewer with no finance background:
  - 1: lost by S02;
  - 3: follows, but at least one section has no reason to keep watching;
  - 5: every section ends on a question; the company's story can be retold in 3 sentences (D-39).
- **J-V, dailies** (PI4), per block, from sampled frames, `shots.json` and the block `intent`:
  - 1: the image contradicts the intent or the colour script;
  - 3: neutral illustration;
  - 5: the image carries the intent (framing, move and colour serve the emotion), characters on model.
- **J-U, packaging** (PU4):
  - 1: the title promises something the video does not show;
  - 3: accurate but flat;
  - 5: accurate, specific, and raises the same question as the hook.

**Judge calibration (on the pilot):** Franco scores the same items blind. The judge is accepted if its score is within ±1 of Franco's on ≥ 80 % of items. Otherwise the rubric is rewritten and the test repeated.

## Storage: `videos/NNN-slug/evals.json`
```json
{"video": "001-example", "results": [
  {"id": "S2", "stage": "05", "version": "script v7", "value": 0.17, "threshold": "0.10-0.25", "pass": true, "method": "auto", "date": "2026-12-08"},
  {"id": "S6", "stage": "05", "version": "script v7", "value": 4, "threshold": ">=3.5", "pass": true, "method": "judge",
   "evidence": ["L03.02.04: the relaunch lands", "S04 has no question at its end"], "date": "2026-12-08"},
  {"id": "T5r", "stage": "06", "value": 4, "threshold": ">=4", "pass": true, "method": "franco", "note": "clear answer, S04 slow", "date": "2026-12-09"}],
 "system": {"franco_minutes": 340, "gates_first_pass": 3, "gates_total": 4, "notes_open_at_gates": 0, "days_brief_to_upload": 4}}
```
Only the latest result per criterion, version and method counts (Franco's blind calibration score of a judge criterion is kept beside the judge's). History stays in Git. Written only by `wd-validate video --write-evals` (auto) and `wd-validate record` (judge, Franco); `--record-only` keeps `pass: null` during the pilot.

## Scorecard (one screen, read in 2 minutes)
The producer generates `views/scorecard.md` (`wd-validate scorecard`) before each gate and at the end of the video:
```
Whose Dime 001 — scorecard (2026-12-12)          BLOCKING: all pass ✔
Stage           criteria  pass  below   worst item
01 Research         6       5     0     — (1 not measured)
05 Script           6       5     1     S5 mean sentence 23 words (≤ 20)
08 Picture          6       6     0     —
...
Franco scores: V1 4·4  V2 4  V3a 3  V3b 4      Judge vs Franco gap: 0.5
System: Franco 5h40 (target ≤ 6h) · 3/4 gates first pass · 4 days brief→upload
Trend (last 5 videos): S6 3.6→4.0 ↑   PU5 31 %→38 % ↑
```

## System-level criteria
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| SY1 | Franco's time per video | ≤ 6 h (starting guess, from the orchestration estimates) | Franco logs minutes per moment |
| SY2 | Cadence | 2 videos per week (decided, BRIEF) | dates in `validations.json` |
| SY3 | Gates passed first time | ≥ 3 of 4 (starting guess) | `validations.json` |
| SY4 | Escaped errors: public corrections | 0 per video | `errors.jsonl` |
| SY5 | Judge reliability | ±1 of Franco on ≥ 80 % of items | calibration above |

## Calibration plan
1. **Pilot**: run every criterion and record the values. Starting guesses are **not** applied as pass/fail during the pilot, only recorded. The exception is blocking criteria, which always apply.
2. **After the pilot**: Franco and the architect set each threshold from the pilot values. Each change is logged as a decision.
3. **Every 5 videos**: look at the trends. A criterion that never fails, or never moves, is removed or tightened.
