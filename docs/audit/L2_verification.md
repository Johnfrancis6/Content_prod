# L2 — Verification and evaluation (session 11 audit)

Worker 3, 2026-12-07. Report only (D-81): nothing in the system was changed.
Tags: **M** measured here (command or file named), **A** assumed / my reading, **F** Franco's statement.

## 0. Sources and method
- Criteria: the Evaluation tables of the 10 stage cards, parsed with `system/wdlib/criteria.py` (the same parser the validator uses). **57 stage criteria + 5 system criteria SY1–SY5 in `docs/system/evaluation.md` = 62 in the registry** (M).
- Results: `videos/001-nvidia/evals.json` (74 result rows, 2026-12-04…12-06), the check reports `05_production/reports/{motion,framing}*.json`, `07_publish/clearance.json`, `channel/errors.jsonl` (empty), `channel/fingerprints.jsonl` (1 line). No `validations.json` exists for 001 (M).
- Decisions: `docs/DECISIONS.md` D-50…D-80, and the L1 tags (`L1_flow_performance.md` §3).
- Test suite: `system/bin/wd-ci` run once on 2026-12-07 (M, §4).

## 1. The 57 criteria on 001-nvidia

Columns: **B** = blocking (parser: method says "blocking"); **Kind** auto / judge / Franco; **001** = what happened on 001 (from `evals.json` unless noted); **Changed a decision?** = a result that led to a decision or rework; **Dup** = measures the same thing as another row.

| ID | B | Kind | 001 | Changed a decision? | Dup / remark | Proposal |
|---|---|---|---|---|---|---|
| R1 | B | auto | pass ×3 (facts v1–v3) | no | core of R6, K1, S1 | **keep (gate)** |
| R2 | B | auto | pass ×3 | no | — | keep (gate) |
| R3 | | auto | **never run** | — | — | compute in `wd-validate` or remove |
| R4 | | auto | **never run** | — | — | compute or remove |
| R5 | | judge | 4/5 **self-score only** (author = judge) | no | — | merge into Franco's OK of the central question |
| R6 | | auto | pass | no | part of R1 (traceability) | merge into R1 |
| K1 | B | auto | **fail** (v1, fact-check not yet run), then pass ×2 | no (normal sequence) | — | keep (gate) |
| K2 | | auto | pass ×2 | no | same verdict set as K1 | merge into K1 |
| K3 | | auto | pass (0 reads) | no | — | keep as a line of K1's report |
| K4 | | auto | not due (0 lines in `errors.jsonl`) | — | **= PU6 = SY4** | merge the three |
| P1 | | auto | pass | no | runtime = T2r; relaunch ≤ 90 s = S4 | keep as lint, drop the duplicated parts |
| P2 | | auto | not computable (1st video) | — | information only (D-13) | keep (info) |
| P3 | | judge | **never run** | — | hook = S3 = PU4 | **make it real** (hook workshop, L4) |
| P4 | | auto | pass (19 notes in form) | no | measures note form, not effect | remove from the table |
| P5 | | auto | pass | no | — | lint |
| P6 | | auto | pass | no | **= S1** (the card says so) | merge into S1 |
| P7 | | auto | 0.199 (estimate) | no | **= S2** | remove (S2 measures it) |
| CA1 | B | auto | "pass" 1.0 with note "not locked yet: CH01…CH16" | no | — | keep; fix the record (see F1.4) |
| CA2 | | Franco | **not logged** (STATE) | — | — | remove (Franco's time → SY1) |
| CA3 | | Franco | **not recorded** | — | — | keep as a casting step, not a row |
| CA4 | | auto (info) | count pass; Franco's ≥ 4/5 **not recorded** (feedback came informally, D-50) | yes, informally (D-50 sheets v2) | — | fold into the casting gate |
| CA5 | | auto | pass | no | real people; also clearance | **keep (legal)**, make blocking |
| S1 | B | auto | pass ×4 versions | no | P6, PI1, clearance | keep (gate) |
| S2 | | auto | pass ×4 (18.8–19.6 %) | no | P7 | lint |
| S3 | | auto | pass ×4 (tipping 4.1–4.9 s) | no | P3, PU4 | lint; it times the hook, it does not judge it |
| S4 | | auto | pass ×4 (63.8–69.4 s) | no | P1 | lint |
| S5 | | auto | pass ×4 (0 multi-figure sentences) | no | — | lint |
| S6 | | judge | **never run** | — | — | merge into V1 (Franco) |
| T1r | | auto | **pass 100 %** on reel v1, which Franco then judged "very bad" (D-60) | no | coverage only | replace (F1.2) |
| T2r | | auto | pass (688.6 s) | no | P1, script `est_duration_s` | one runtime check |
| T3r | | auto | **never run** (Braintrust round 2 skipped, D-63) | — | P4 | remove or merge into notes report |
| T4r | B | auto | pass (0 open) — **vacuous**: the early legal review was skipped (D-63) | no | clearance PU1 | see F1.5 |
| T5r | | Franco | **not recorded**; V1 v1 accepted "sans remarque" (D-59) then reversed (D-60) | — | — | one score + one sentence at V1 |
| VO1 | | auto | fail v5 (148/149), pass v6 | rework of 1 line (loop by design) | — | keep as a tool loop, not a row |
| VO2 | | auto | pass ×2 | no | SO1 measures the final | tool step |
| VO3 | | auto | pass (4 %, 3.4 %) | no | — | log only |
| VO4 | | Franco | **3/5 fail → D-65 rewordings → 4/5 (D-66)** | **yes** | — | **keep** |
| VO5 | | auto | pass (3.1 h, 3.2 h CPU) | no | — | log only |
| PI1 | B | auto | not in `evals.json`; 100 % per `picture_guide.md` and clearance | no | S1, clearance | keep (gate), one place |
| PI2 | | auto | **not recorded** | — | — | lint |
| PI3 | | auto | **not recorded** (clearance counts 8 document shots) | no | clearance | lint |
| PI4 | | judge | **never run** | — | — | remove or replace by contact sheet for Franco |
| PI5 | | auto | pass (651 s) | no | — | log only |
| PI6 | | Franco | 4/5 (D-67) | no rework | — | keep |
| MO1 | non-bl. | auto | not in `evals.json`; reports: **55 → 8 → 20 overruns, 0 explained** | **yes**: drove the 06d retune | — | see F1.6 |
| FR1 | | auto | not in `evals.json`; `framing.json` 0 fails / 1 366 rows | no | — | lint |
| SO1 | B | auto | pass ×3 (−14.2/−14.3 LUFS) | no | clearance repeats it | keep (technical gate) |
| SO2 | | auto | n/a (no music), then 15.4 LU ×2 | no | — | lint |
| SO3 | | auto | pass (242 events, 115→146 skipped) | no | bookkeeping | remove (see F2.3) |
| SO4 | B | auto | pass ×3 | no | clearance "register" item | keep (legal gate) |
| SO5 | | Franco | **no score recorded**; Franco's ear removed the rain after the mix (D-77) | yes (informal) | — | one score + one sentence at V3b |
| PU1 | B | auto | 0 fail, **2 warn** (register; title/duration in v1) | partly (D-80 duration) | repeats PI1, SO1, SO4, PU4 | keep (final gate) |
| PU2 | | auto | pass | no | — | keep (bible §8) |
| PU3 | | auto | pass | no | — | keep (cheap) |
| PU4 | | judge | **3/5, below 3.5, self-score**, pass = null | only the duration (D-80) | clearance "title promises" = **pass** | **make independent, show before Franco's choice** (F1.3) |
| PU5 | | Franco | not due (day 7 = 2026-12-13) | — | — | keep (the only audience measure) |
| PU6 | | auto | not due | — | K4, SY4 | merge |

System rows (evaluation.md): **SY1** Franco's time — not logged; **SY2** cadence and **SY3** gates first time — `validations.json` does not exist, so **not measurable**; **SY4** = K4 = PU6; **SY5** judge reliability — **cannot be computed**: no independent judge pass ever ran (M).

### Counts (M, from the table)
- **Recorded on 001: 39 of 57.** Not recorded: 18 — of which **3 not yet due** (K4, PU5, PU6), **4 judge rows never run** (P3, S6, PI4 and the independent half of R5/PU4), **5 Franco rows never written** (CA2, CA3, T5r, SO5 and CA4's score), the rest auto rows nobody computed (R3, R4, T3r, PI2, PI3) or computed outside `evals.json` (PI1, MO1, FR1).
- **Ever failed: 3** — K1 (expected: fact-check had not run), VO1 (one line, fixed by the normal regeneration loop), VO4 (Franco 3/5). Plus MO1 overruns (non-blocking) and PU4 below threshold (non-blocking, pass = null).
- **Failures that changed a decision: 2–3** — VO4 (D-65/66), MO1 (the 06d retune), PU4 partly (duration in the title, D-80). **No blocking criterion ever stopped the pipeline for a real defect.**
- 10 blocking criteria (R1, R2, K1, CA1, S1, T4r, PI1, SO1, SO4, PU1): all legitimate (facts, real people, licences, technical delivery). None is a style rule (M, parser).

## 2. Findings

- **F1.1 (M, major) — The rework of 001 was caught by Franco's eye and ear, never by an automatic check.** Reel v1 "very bad" (D-60), voice 3/5 (D-65), rain hiss after the mix (D-77), thumbnail and title (12 options, then 342 impressions / 4 views, **F**), hook "not creative enough" (**F**). Every auto check passed on each of these versions. The auto layer protects **facts, rights and delivery** well; it says **nothing about quality**, and the judge layer meant to cover quality never ran independently. → Recommendation: **keep** the legal/fact gates, **stop adding numeric style criteria** as a response to quality problems, and put the effort on making Franco's gates quick and early (contact sheet, 60-s excerpt, A/B). Gain: fewer criteria to maintain, quality problems found one stage earlier.
- **F1.2 (M, major) — T1r measured coverage of a reel that was "very bad".** 100 % of blocks had a frame and a time; the reel was approved before being watched (D-59, L1 F2.3) and reversed the same day (D-60). → **replace** T1r by "Franco watched the reel in full: yes / no + one sentence" before V1. Gain: avoids the reel v1 → v2 round (A: the largest single rework of 001, L1 §5).
- **F1.3 (M, major) — The only check that pointed at the packaging problem was ignored, and two checks disagreed.** PU4 (self-scored) gave the title 3/5, below threshold, because it announced a duration and not the central question; `clearance.json` item "The title promises what the video delivers" marked the same title **pass**. Only the duration was corrected (D-80). → **make PU4 independent** (a separate judge pass, or Franco scoring with the rubric) and **show it to Franco before** he picks title and thumbnail; drop the clearance item that duplicates it. Feeds L4.
- **F1.4 (M, minor) — Records that say "pass" when the work is not done.** CA1 recorded `pass: true, value 1.0` with "not locked yet: CH01…CH16" (blocking only at V1, but written before V1); T1r "45 of 45 blocks of script v6; the reel is built on script v5". A reader of `evals.json` cannot trust a green row. → record **not run / provisional** instead of pass before the gate (simplify).
- **F1.5 (M, major) — T4r passed vacuously.** "0 blocking legal notes open at V1" was true because the early legal review was skipped (D-63, Franco's choice). The legal work moved to stage 10 clearance, which worked. → **merge** T4r into PU1 (one legal gate, at publish) and say in the card that the early review is optional. This **keeps** Franco's D-63 choice.
- **F1.6 (M, minor) — MO1 is a rule that neither Franco nor the system follows.** 20 overruns in the current `motion.json`, 0 with a `why`, while the card asks "overruns listed and explained"; thresholds "non-blocking until Franco calibrates", never calibrated; Franco saw the flagged fast gestures and made no remark (D-67). MO1 was useful **once** (06d retune: 55 → 8). → keep `check_reel` as a **tool** the animator runs, remove MO1 from the evaluation table, or ask Franco to calibrate it in one sitting (**Franco's choice D-61: ask him**).
- **F1.7 (M, major) — The judge layer does not exist in practice.** 5 judge criteria (R5, P3, S6, PI4, PU4) + SY5; 0 independent runs on 001; 2 self-scores. The rubrics exist (`wd-judge/rubrics/J-*.md`). → either run **one** independent judge pass at the two places where it changes a decision (hook/plan P3, packaging PU4) or remove the other three. Gain: fewer stale rows, and a judge that is used where 001 actually failed.
- **F1.8 (M, minor) — The system metrics cannot be computed.** `validations.json` was never written, Franco's minutes were never logged (CA2, SY1): SY1–SY3 and SY5 are empty. Gate dates exist in DECISIONS. → **simplify**: derive SY2/SY3 from DECISIONS (gate rows) or drop the file; ask Franco whether he wants SY1 at all.
- **F2.1 (M, major) — Duplicates.** Same thing measured 2–5 times:
  - fact links: R1, R6, P6, S1, PI1, clearance "on-screen facts" (6);
  - runtime: P1, script `est_duration_s`, T2r (3);
  - relaunch rhythm: P1, S4 (2); dialogue share: P7, S2 (2);
  - hook: P3, S3, PU4, clearance "title promises" (4);
  - escaped errors: K4, PU6, SY4 (3); licences: SO4, clearance (2); loudness: SO1, clearance (2);
  - notes bookkeeping: P4, T3r (2).
  → **merge** to one row each. The table goes from 57 to about **30** rows with nothing lost (detail in §5).
- **F2.2 (M, minor) — Rows re-written for every version.** S1–S5 were written 4 times (script v3–v6), SO1–SO4 3 times, R1/R2 3 times: 74 rows for 39 criteria. Each write is a session step. → `wd-validate` recomputes on demand; store only the value at each **gate** (simplify).
- **F2.3 (M, minor) — SO3 measures bookkeeping, not sound.** 242 spotting events, 146 skipped "with a reason" in the final mix (60 %). The spotting list is over-produced, then each skip is justified. → remove SO3; spot fewer events (link L3).
- **F2.4 (M, minor) — The bible contradicts practice on music.** Bible §7 and card 09 say YouTube Audio Library, downloaded by Franco; 001 used Freesound CC0 tracks (D-76, LIC-OV-0023…0026). → align the text (Franco decides which source is the rule).

## 3. Legitimate constraints vs self-imposed style constraints

**Legitimate** (law, rights, platform, factual integrity: keep, automate, block):
| Constraint | Source | Checked by |
|---|---|---|
| Every figure, name, date, quote traceable to a read source; calculations in code | bible §8, §9.6 (defamation and credibility risk) | R1, R2, R6, K1–K3, S1, PI1 |
| Real people: no realistic image, no caricature, no invented words, no imitating voice | bible §9.1, 9.2, 9.7, D-48; YouTube impersonation / synthetic-content rules (A: not re-checked today) | CA5, clearance |
| Licences of every sound, track, font, voice, logo use | bible §9.10, §9.8; copyright | SO4, clearance |
| No investment advice / no "expert" persona | bible §3, §9.5 (financial-promotion risk; YouTube scam/harmful policies, A) | clearance forbidden-phrases |
| AI disclosure | bible §10, YouTube policy | clearance (Franco chose "not ticked", D-79; bible says "tick whenever in doubt"; clearance has ElevenLabs voices `to_check` → **open point for Franco**, not judged here) |
| No watermark removal; primary documents over press screenshots | bible §9.9, §9.11 | clearance |
| Delivery: loudness −14 LUFS / −1 dBTP, YouTube field limits, subtitles in sync | technical convention (YouTube normalises loudness; A) | SO1, PU1, PU3 |

**Self-imposed style constraints** (choices; useful as defaults, they limit creativity when they are gates or are measured every version):
| Rule | Source | Checked by | Remark |
|---|---|---|---|
| Dialogue 10–25 % of running time | D-19, D-49 | P7, S2 | never near the limit (19–20 %) |
| A relaunch every 60–90 s | bible §4 | P1, S4 | lint |
| Tipping point ≤ 15 s, hook ≤ 40 s | card 05 | S3 | times the hook, does not judge it (hook judged not creative, **F**) |
| One figure per sentence; mean ≤ 20 words | bible §4 | S5 | lint |
| Runtime 10–12 min | D-37 | P1, T2r | — |
| Closed list of 6 tones; converter rejects others | bible §7 | converter | limits the script's emotional range; changes need a bible edit |
| Forbidden phrases: "in today's video", "smash that like button", "without further ado", "buckle up" | bible §3 | converter | **style**, listed together with the legal phrases ("you should invest", "guaranteed", "this stock will") → split the list |
| "Never talks about his own life" | bible §3, under "Never (YouTube policy)" | — | a channel choice, not a YouTube rule (A) → relabel |
| Motion speed caps | D-61 (Franco's request "not too fast"), numbers = starting points | MO1 | F1.6 |
| Framing grammar, shot ≥ 1.5 s | D-62 | FR1 | 0 fails: cheap lint |
| Every camera move has a `why`; hold ≥ 0.8 s after impact; flows keep one screen direction | bible §6, card 08 | PI2 | not recorded |
| ≥ 3 primary documents on screen | card 08 | PI3 | editorial habit, also a strength of the channel (A) |
| Colour entry for every section | D-43, card 03 | P5 | — |
| Line 10 px `#141414`, no wobble; fixed font list; bubbles white/black | D-41, D-43 | by eye | L3 judges the result |
| Silences = ambience only; hook digital noise; ≤ 3 SFX at once | D-40, D-53/54, D-73 | by ear | — |
| Music source and "never the same main track twice in a row" | bible §7 | — | F2.4 |
| Braintrust notes in problem → effect → cause form, ≥ 3 | D-21, card 03 | P4 | form check |

All style rules above are **Franco's choices or starting points**: the audit proposes to move them from "criteria" to "defaults + lint", **not** to drop them; each is listed for Franco to decide in L5.

## 4. Cost of verification (M)
- `system/bin/wd-ci` (validate all JSON + bible/rules sync + unit tests): **4.1 s wall** (2026-12-07); **71 tests in 2.6 s**, all OK; `wd-validate ci`: 25 files of 001 checked, OK. Machine cost is negligible.
- Code: `system/wdlib/` 2 200 lines (`checks.py` 708), `system/bin/` 145, `system/publish/` 289 → **≈ 2 630 lines** of validation/publish code; 11 test files; 10 skill files (541 lines); 5 judge rubrics.
- Records: `evals.json` 74 rows / 20.9 kB; `notes.json` 54 kB; `clearance.json` 11 items; 4 motion/framing reports (≈ 3 300 rows).
- The real cost is **upkeep and session time**, not CPU: every style decision added rows, schema fields, check code and tests (D-61 → MO1, D-62 → FR1, D-19/49 → P7, D-46 → P6), and each version re-wrote rows (F2.2). Measured in L1: rules added ≈ 3× more than removed (F3.1).

## 5. Proposed evaluation v2 (for L5; Franco decides)
1. **Gates (auto, blocking, ≈ 8)**: facts traceable (R1+R2+R6+K1–K3+S1+P6+PI1), real people (CA5), licences (SO4), delivery (SO1, PU3), final clearance (PU1 incl. T4r and AI disclosure). Run by `wd-ci`; failures stop the stage.
2. **Lint (auto, never blocking, one report per stage, value stored at the gate only, ≈ 12)**: P1 (structure), P2, P5, S2, S3, S4, S5, PI2, PI3, FR1, SO2, VO1/VO2 as tool loops.
3. **Eye and ear (Franco, 4 gates)**: one 1–5 score + one sentence per gate, recorded by the session: V1 (reel watched in full, ex T1r/T5r/S6/CA4), V2 (VO4), V3a (PI6, with MO1 overruns listed for him), V3b (SO5). Plus the hook workshop (P3) and packaging (PU4 independent, shown before the choice).
4. **Audience (after publish)**: PU5 (day 7), CTR and retention (screenshots from Franco), one escaped-errors row (K4+PU6+SY4).
5. **Remove**: R3, R4 (unless computed for free), R5, P4, P7, CA2, T3r, PI4, PI5/VO3/VO5 (become logs), SO3, SY2/SY3 file (derive from DECISIONS).

Expected gain (A): 57 → ≈ 30 rows; no row that cannot be computed; Franco's judgement recorded at 4 gates instead of scattered in DECISIONS; the effort freed goes to the hook and packaging, where 001 actually lost viewers (**F**).

## 6. Limits
- "Changed a decision" is read from DECISIONS and the notes in `evals.json`, not from transcripts (L1: mining transcripts is too costly).
- YouTube policy references are from the bible; I did not re-verify the current YouTube policies today (A).
- 001 is one video: criteria that never failed may still catch something on 002; the proposal keeps them as lint rather than deleting them where they are cheap.

## Résumé pour Franco (FR)
Sur les 57 critères, 39 ont été mesurés sur 001 ; 3 ont échoué une fois (K1, VO1, VO4) et seuls 2–3 ont changé une décision (voix 3/5 → reformulations, vitesse des gestes, durée dans le titre).
Toutes les reprises de 001 (reel v1, voix, pluie, miniature, hook) ont été trouvées par ton œil et ton oreille, aucune par un contrôle automatique.
Les 10 contrôles bloquants sont légitimes (faits, personnes réelles, licences, livraison) : à garder.
Le juge indépendant n'a jamais tourné ; le seul avis qui critiquait le titre (3/5) n'a pas été montré comme un signal.
Beaucoup de doublons (liens aux faits mesurés 6 fois, hook 4 fois) et des lignes « réussies » trompeuses (reel v1 à 100 %, T4r vide car la revue juridique précoce a été sautée).
Proposition pour L5 : ≈ 30 critères — portes légales automatiques, contrôles de style non bloquants, une note + une phrase à tes 4 portes, hook et emballage jugés avant ton choix.
Les règles de style restent tes choix : elles passeraient en « valeurs par défaut », rien n'est supprimé sans ton accord.
