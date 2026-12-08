# Evaluation (D-28, D-34)

Goal: to know, video after video, how good each stage and the whole system are. The criteria for each stage are in its stage card (`stages/NN-*.md`, "Evaluation" table). This file defines the methods, the storage and the scorecard.

**Evaluation v2** (D-84 Q2, lot U3, 2026-12-08): 57 rows on 001 → **34 rows** in 4 layers. The 001 audit (`docs/audit/L2_verification.md`) measured that every rework of 001 was caught by Franco's eye and ear, never by an automatic check: the automatic layer protects **facts, rights and delivery**; quality is judged by Franco at the gates. Style rules are **defaults + non-blocking lint**, none deleted without Franco's OK.

## Principles
- **Only facts, rights and technical delivery block** (D-34). Gate rows hold the gate (`wd-validate video --gate G1…G4`); every other row informs.
- **Lint never blocks.** It is recomputed on demand (`wd-validate video`); its value is stored in `evals.json` only at a gate (`--write-evals` at the gate), not at every version.
- **Franco's verdict = one 1–5 score + one sentence per gate**, recorded by the session with `wd-validate record … --method franco`. No other creative row.
- **One judge row (PU4)**, run by an **independent** session and shown to Franco before he chooses. No self-scoring: a score written by the author is recorded as `--record-only`.
- **Tools are not criteria.** A tool loop (voice WER, voice level, MO1 motion speed) runs inside its step; `wd-validate video` prints its logs as `LOG` lines.
- **Every threshold has a status**: decided (D-xx), measured, or starting guess; recalibrated after 5 videos.
- **Studio grounding**: notes are tracked until closed; the Braintrust and the judge describe problems and never impose fixes (P3); the showrunner scores at the gates (P4).
- Before a gate, a row not yet measured is recorded as `pass: null` (not run / provisional), never as `pass` (L2 F1.4).

## The 34 rows (the cards hold the full text; `wd-validate criteria` lists them)
| Layer | Rows | Blocking | Who |
|---|---|---|---|
| **Gate** (facts, real people, licences, delivery, clearance) | R1, K1, CA1, CA5, S1, PI1, SO1, SO4, PU1 (9) | yes | auto (`wd-validate`, `wd-ci`) |
| **Lint** (structure, promise, variety, colour, dialogue, hook timing, relaunch, ear, hook OK trace, runtime, camera, documents, framing, music level, source sheet, subtitles) | P1, P2, P5, P8, S2, S3, S4, S5, S7, T2r, PI2, PI3, FR1, SO2, PU2, PU3 (16) | no | auto |
| **Eye and ear** | P3 hook workshop · T5r story at G1/G2 · VO4 voice at G2 · PI6 picture at G3 · SO5 mix at G3 · PU4 packaging (judge, independent) at G4 (6) | Franco's verdict | Franco (PU4: judge, then Franco) |
| **Audience** | PU5 day-7 retention · K4 escaped errors (2) | no | Franco (YouTube Studio), `errors.jsonl` |
| **System** | SY1 Franco's time (1) | no | below |

Safe-area / overlap check (L5 #20) is part of FR1 since lot U4 (2026-12-08): no half character at a frame edge, bubbles inside the frame and clear of cards, ≥ 1 close-up per dialogue scene, hold on impact, Lamp median luma ≥ 40/255; still lint, non-blocking (card 08).

## Three methods
| Method | Used for | How |
|---|---|---|
| **auto** | Gate and lint rows: schemas, counts, timings, loudness, sha256, links between files | Code in `wd-validate` or ffmpeg; it writes to `evals.json` only through `wd-validate video --write-evals` |
| **judge** | PU4 only (packaging) | A **separate session** (`wd-judge`) that has never seen the author's reasoning. It scores 1–5 against rubric J-U, quotes the evidence, and never proposes a rewrite. Its score is shown to Franco **before** he picks the title and thumbnail. |
| **Franco** | P3, T5r, VO4, PI6, SO5 (and his pick after PU4) | A 1–5 score plus one sentence at G1, G2, G3, G4: ≤ 2 min per gate |

**Franco's scale** (the same for every score):
- 1 = unusable
- 2 = needs rework
- 3 = acceptable, would not publish as is
- 4 = publishable
- 5 = would show it as an example

## Judge rubric (anchors for 1 / 3 / 5; the judge loads it from `system/skills/wd-judge/rubrics/`, a test keeps the anchors identical)
- **J-U, packaging** (PU4):
  - 1: the title promises something the video does not show;
  - 3: accurate but flat;
  - 5: accurate, specific, and raises the same question as the hook.

**Judge calibration:** Franco scores the same item blind once per video for the first 5 videos (`--method franco` on PU4, kept beside the judge's). The judge is trusted if it is within ±1 of Franco on ≥ 80 % of items (ex SY5); otherwise the rubric is rewritten. The four v1 rubrics (J-R, J-P, J-S, J-V) are in `docs/archive/rubrics_v1/`.

## Logs (not criteria; printed by `wd-validate video` as `LOG`)
Voice WER per line ≤ 3 % (regeneration loop, ex VO1) · voice level −16 LUFS ± 1 per block (ex VO2) · retakes (ex VO3) · voice CPU throughput (ex VO5) · story-reel coverage (ex T1r) · render wall time (ex PI5) · MO1 motion speed (`check_reel`, D-84 Q14, overruns listed for Franco at G3).

## Retired rows (v1 → v2; reasons in `docs/upgrade/U3.md`)
R2, R6 → R1 · K2, K3 → K1 · PU6, SY4 → K4 · P6 → P1 · P7 → S2 · T4r → PU1 · R5, S6, CA4, T1r → T5r (Franco) · CA3 → casting step (card 04) · VO1, VO2, VO3, VO5, PI5, MO1 → logs and tools · removed: R3, R4, P4, CA2, T3r, PI4, SO3, SY2, SY3, SY5 (into the judge calibration). Old ids stay readable in 001's `evals.json`; `wd-validate` no longer writes them and the scorecard skips them.

## Storage: `videos/NNN-slug/evals.json`
```json
{"video": "001-example", "results": [
  {"id": "S2", "stage": "05", "version": "script v7", "value": 0.17, "threshold": "0.10-0.25", "pass": true, "method": "auto", "date": "2026-12-08"},
  {"id": "PU4", "stage": "10", "version": "publish v1", "value": 4, "threshold": ">=3.5", "pass": true, "method": "judge",
   "evidence": ["title: names the bet", "L01.01.02: the hook asks the same question"], "date": "2026-12-08"},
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
Franco scores: G1 4·4  G2 4  G3 3·4  G4 4      Judge vs Franco gap: 0.5
System: Franco 5h40 (target ≤ 6h) · 3/4 gates first pass · 4 days brief→upload
Trend (last 5 videos): PI6 3.6→4.0 ↑   PU5 31 %→38 % ↑
```

## System-level criteria
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| SY1 | Franco's time per video: the sum of `minutes` of the gate records in `validations.json` (written by the session at each gate) | ≤ 16 h for 002 (target, L5 §4; then ≤ 6 h, starting guess) | Franco, minutes given at each gate |

Cadence and gates passed first time are read from the same gate records (`validations.json`, dates and verdicts), not separate rows (ex SY2, SY3). 001 has no gate records (pipeline v1); they start with 002.

## Calibration plan
1. **Pilot (001, done)**: every row was run and recorded; L2 measured which ones changed a decision (2–3 of 57) and evaluation v2 followed (D-84 Q2).
2. **After the pilot**: Franco and the architect set each threshold from the pilot values. Each change is logged as a decision.
3. **Every 5 videos**: look at the trends. A criterion that never fails, or never moves, is removed or tightened.
