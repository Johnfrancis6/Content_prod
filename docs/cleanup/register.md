# Inconsistency register — cleanup & coherence session (2026-12-04)

Scope: every Markdown file in the repo at commit `489f6c1` (CLAUDE.md, docs/*.md, docs/briefs/, inputs/).
Line numbers refer to that commit. Rule: Franco's decisions (DECISIONS.md) win over every other file.
Status values: `resolved by D-xx` · `resolved by Franco on <date>` (Qn) · `open`.
Kinds: **C** contradiction · **O** obsolete · **D** duplicate · **V** vague / unmeasurable · **I** improvement made in this session (with reason).

## A. Living documents (CLAUDE, BRIEF, STATE, DECISIONS, bible, phase 4)

| # | Kind | Where | Problem | Settled by | Status |
|---|---|---|---|---|---|
| A01 | O | CLAUDE.md:4 | "between phase 3 and phase 4 of the design" | D-26 (phase 4 approved), D-29 (session order) | resolved by D-26/D-29 |
| A02 | O | CLAUDE.md:16 | "Build nothing before phase 4 is approved" — approved; the real rule is now the D-29 session order | D-29 | resolved by D-29 |
| A03 | O | CLAUDE.md:6-12 | Reading order points to phase3/phase4 files that become archive | D-29 (cleanup session) | resolved by D-29 |
| A04 | O | BRIEF.md:21-22,32 | Phase 3 "open points remain"; phase 4 "once Franco has settled phase 3"; "build nothing before phase 4" | D-23, D-26, D-29 | resolved by D-26/D-29 |
| A05 | C | STATE.md:18-19 | Heading says "settled — kept for history" but text says "Still open: 1, 2, 3, 4, 5b" | points 1→D-17, 2→D-18, 3→D-19, 4→D-20, 5→D-14/D-22, 6→D-15 | resolved by D-17…D-22 + Franco on 2026-12-04 (Q1, D-30) |
| A06 | C | STATE.md:4,16 ; phase4:750 | Build order "least-proven link first" (voice, Drive, image, then research…) | D-29: cleanup → restructuring → one session per stage starting with research; tests 1-2 run in parallel | resolved by D-29 + Franco on 2026-12-04 (Q2, D-31) |
| A07 | O | phase4:4 | "décisions D-01 à D-24" | DECISIONS now D-01…D-29 | resolved by D-29 |
| A08 | C | phase4:253,308 | Drive folder named `Whose Dime/`; the real folder is `WhoseDime` (root id in STATE, measured 2026-12-04) | D-25 + STATE measured | resolved by D-25 |
| A09 | O | phase4:260 | `system/` "built in phase 5" — no phase 5 exists; D-29 says "restructuring session" | D-29 | resolved by D-29 |
| A10 | V | phase4:273,308,328 + all examples | Example slug `001-uber-who-paid` reads like the pilot; the pilot subject is not chosen (D-13) | D-13 | resolved by D-13 (examples marked invented; tree uses `NNN-slug`) |
| A11 | O | phase4:51,770,793 | "rclone (à tester)", "jeton OAuth à prévoir" | D-25; test 2 run by session 4 | resolved by D-25 (status kept in STATE, owned by session 4) |
| A12 | D | phase4:789-797 vs STATE.md:42-45 | "Not verified" list kept in two places | — | **I**: one copy, in STATE (it changes with probes) → resolved by D-29 (cleanup mandate) |
| A13 | D | phase4:774-785 | Third-party register lives in phase 4; will be `channel/licences.json` at build | CLAUDE rule "list third-party content" | **I**: one table in `docs/system/overview.md` until `licences.json` exists → resolved by D-29 |
| A14 | V | phase4:190 | "écart toléré Whisper à définir" — no number | D-28 | **I**: starting threshold WER ≤ 3 % per line, calibrate on pilot (stage card 07) → resolved by D-28 |
| A15 | V | phase4:758 ; D-14 "qualité au niveau" | "Franco juge le rendu au niveau" — no measure | D-28 | **I**: Franco score ≥ 4/5 on a written 1–5 scale at dailies/gates → resolved by D-28 |
| A16 | V | phase4:687 | "voix de secours de niveau chaîne" — which voice? | phase4 §7.2 fallback column (ElevenLabs direct within paid quota) | resolved by D-26 (approved fallback reused) |
| A17 | C | bible.md:80-81 | Two style references in force: D-11 (brown irregular outlines, warm light cone, `founder_v2.png`) vs `standing_reference_02.png` + cast v2 (thick black outline, flat pale blue-grey) | D-11 vs D-22 — not settled | resolved by Franco on 2026-12-04 (Q1, D-30) |
| A18 | V | bible.md:86-88 | "session de style" (drawing grammar, palette, fonts) has no place in the D-29 session order | D-29 silent | resolved by Franco on 2026-12-04 (Q3, D-32) |
| A19 | O | bible.md:6 and 12 items | Status "[proposé] à valider" — D-20 says proposed items are kept as starting points | D-20 | resolved by D-20 (label becomes "[point de départ]") |
| A20 | C | bible.md:100 | "Cette liste est la seule acceptée" (tones) vs D-20 "lists are starting points" | D-20 + phase4 §4.2 (list closed for the converter, changed only in the bible) | resolved by D-20 |
| A21 | O | bible.md:3 | "translated into English at build time" | brief of this session (bible.en.md now) | resolved by D-29 |
| A22 | C | phase4:187 vs research_studio_practices:121 | "no sound before picture lock" vs "music choice can start before lock" | D-08 says sound added after production; shortlisting not addressed | resolved by Franco on 2026-12-04 (Q4, D-33) |
| A23 | V | phase4 whole | No quality evaluation per stage | D-28 | **I**: `docs/system/evaluation.md` + Evaluation section in each stage card → resolved by D-28 |
| A24 | V | D-28 | Who scores, and how much of Franco's time it costs (2 videos/week) | D-04, D-28 | resolved by Franco on 2026-12-04 (Q5, D-34) |
| A25 | O | DECISIONS.md:16 (D-12) | D-12 says the choice mixed / all-code / Gemini "remains open" | D-14 (mixed), D-22 (cast v2 for now) | resolved by D-14/D-22; note added (D-35) |
| A26 | O | DECISIONS.md:17 (D-13) | "interprétation… à confirmer" | D-20 "retrait confirmé" | resolved by D-20; note added (D-35) |
| A27 | D | phase4 §1, §4, §5 (797 lines, French) | One file mixes roles, formats, orchestration; agents need English | D-29 cleanup goal | **I**: split into `docs/system/` (overview, stages, formats, orchestration, evaluation) → resolved by D-29 |
| A28 | V | phase4:4-5 vs bible statuses | Two status vocabularies ([décidé]/[mesuré]/[supposé] vs [décidé]/[proposé]/[à définir]) | CLAUDE rule "measured / decided / assumed" | **I**: system docs use `decided` / `measured <date>` / `assumed (calibrate on pilot)` / `starting point (D-20)` → resolved by D-20 |
| A29 | V | phase4:471 | "Supposé : un échantillon par ton utilisé" | test 1 measures it | resolved by D-26 (stays *assumed*, flagged in stage card) |
| A30 | C | phase4 §7.2 test 3 | Test 3 (mixed image block) is not in D-29's list of parallel probes (only 1 and 2) | D-29 silent on test 3 | resolved by Franco on 2026-12-04 (Q2, D-31) |
| A31 | V | phase4 §5.4 "Braintrust… Franco tranche" vs §1.7 | Braintrust notes have no severity rule → can block nothing or everything | P3 (no decision power) + principle 7 (blocking only on facts/tech) | **I**: Braintrust notes are `major`/`minor` only, never `blocking` → resolved by D-23 |
| A32 | V | phase4 principle 7 vs D-28 | Do evaluation scores block a gate? | phase0 "à garder" #2 + principle 7: blocking only on facts and technique | **I**: automatic fact/tech checks block; quality scores inform and are calibrated → resolved by D-28 + phase0 |
| A33 | I | overview, evaluation | Judge scoring needs an owner that is independent of the authors | D-28, P3 | **I**: new skill `wd-judge`, run as a separate session → resolved by D-28 |
| A34 | I | formats (script syntax) | S3/S4 (hook timing, relaunch rhythm) can't be measured without markers | D-28 | **I**: block header `> hook: yes` and line flag `relaunch` → resolved by D-28 |
| A35 | I | formats (`lines.json`, `blocks.json`, `mix.json`, `cast.json`) | Fields needed by the criteria are missing | D-28 | **I**: `wer` (replaces `whisper_match`), block `lufs`, `skipped[]` events with a reason, voice `fallback` → resolved by D-28 |
| A36 | I | formats (`notes.json`) | Who may raise `blocking` notes was undefined | principle 6, D-34 | **I**: only fact-check, legal and validators → resolved by D-34 |
| A37 | C | bible.md §9 (item 9 struck through) vs bible.en.md §9 | Numbering differs (the French version keeps the struck item; the English one merges it) | D-13 | resolved by D-13 (French wins; numbers are not cross-referenced) |
| A38 | O | STATE.md rclone section, line "record as measured in STATE and phase4 §7.2" | phase 4 is archived; probe results now go to STATE and overview.md T2 | D-36 | resolved by D-36 — left untouched (section owned by the parallel rclone session, per brief) |
| A39 | C | bible §1–§2, §4–§7; overview; CLAUDE; BRIEF; stages 01, 02, 03, 06, 08; formats; evaluation; orchestration | Mission framed as "who paid?" + money-flow signature; Franco wants the companies' lived story (failures, successes, growth) and no "who paid?" in content | D-37, D-38 | resolved by Franco on 2026-12-04 (D-37, D-38): `who_paid` → `central_question`, `money_flows` optional, `timeline` added, money colour → accent colour for figures |

## B. Archived documents (moved to `docs/archive/`, kept as history, not reference)

| # | Kind | Where | Problem | Settled by | Status |
|---|---|---|---|---|---|
| B01 | O | phase0_bilan.md:23 | "2 vidéos longues par semaine, **plus des Shorts**" | D-09 (no Shorts) | resolved by D-09 |
| B02 | O | phase0_bilan.md:30-37 | Vigilance points (images, stickers vs puppets, validations) | D-02, D-10, D-04 | resolved by D-02/D-04/D-10 |
| B03 | O | phase1_synthese.md:160 | Troupe of 10–15 fixed voices | D-15 (casting per video) | resolved by D-15 |
| B04 | O | phase1_synthese.md:72,173,185,201,237,258 | Shorts 9:16, French versions | D-01, D-09 | resolved by D-01/D-09 |
| B05 | O | phase1_synthese.md:242 ; phase2:272 | Rhubarb lip-sync | phase3 E6 (mouths by volume), D-23 | resolved by D-23 |
| B06 | O | phase1_synthese.md:296 ; phase2:199 | Engraving / cream-and-navy style | D-10, D-11 | resolved by D-10/D-11 |
| B07 | O | phase2:14,208 | Lyria music | phase3 D6 (YouTube Audio Library), D-23 | resolved by D-23 |
| B08 | O | phase2:184-187 | Fixed 6-part structure, 4-part hook | D-13, D-20 | resolved by D-13/D-20 |
| B09 | O | phase2:172-177 | Narrator = Franco's voice? | D-06 (generated) | resolved by D-06 |
| B10 | O | phase3:24-28 | V1/V2/V3 (3 gates) vs phase 4 V1, V2, V3a, V3b | D-04 (3 validations; V3 split in picture + mix, approved D-26) | resolved by D-26 |
| B11 | O | phase3:195-206 | Preview launched again after V2 "without validation" | D-23 (story reel v1→v2 before V1) | resolved by D-23 |
| B12 | O | phase3:134 | Colour wording "from the bank validated by Franco" | D-20 (banks are not templates) | resolved by D-20 |
| B13 | O | phase3:186 | "Art judge postponed after the pilot" | D-28 (every stage evaluated) | resolved by D-28 |
| B14 | O | phase3:210-222 | Two questions for Franco; recommendation (b) ask ElevenLabs support | D-17, D-18 (chose a) | resolved by D-17/D-18 |
| B15 | O | research_studio_practices:115 | Audition of 2–3 ElevenLabs candidates per character | D-24 (no audition) | resolved by D-24 |
| B16 | O | research_studio_practices:112 | Story reel "round 1 on the plan, round 2 on the script" vs phase 4 (Braintrust round 1 on plan, story reel v1→v2 after script) | D-26 (phase 4 approved) | resolved by D-26 |
| B17 | O | research_studio_practices:5 | "propositions, à intégrer après accord" | D-23 | resolved by D-23 |
| B18 | O | inputs/brief_0*.md | Original stage briefs (Drive for all files, Shorts, French, troupe, Lyria…) | phase 4 header: phase 4 replaces them where they diverge; D-17, D-09, D-01, D-15 | resolved by D-26 (kept in `inputs/` as Franco's originals, marked historical) |

## C. Questions for Franco (Q1…Q6)

Asked in chat on 2026-12-04; Franco answered the same day: "OK pour tout", with one change on Q3. Recorded as D-30…D-36.

| Q | Item(s) | Recommended default | Franco's answer |
|---|---|---|---|
| Q1 | A17 | Characters: `standing_reference_02` + cast v2 proportions as the starting base (latest reference, D-22); D-11 traits kept as tools (expressive eyebrows, dramatic lamp/cone lighting for backgrounds); final look fixed per video (D-22) | OK (D-30) |
| Q2 | A30 | Keep test 3 (mixed image block) as a third parallel probe, run once Q1/Q3 are settled, before the production-stage session | OK (D-31) |
| Q3 | A18 | Style session = first part of the "art direction" stage session (plan + art direction), done once for the channel before the pilot's casting | **Changed**: a dedicated visual-style session before the first video (D-32) |
| Q4 | A22 | Music **shortlist** (3–5 candidate tracks, no placement, no edit) allowed from V1; placement and mix only after picture lock | OK (D-33) |
| Q5 | A24 | Franco scores only at the gates (V1, V2, V3a, V3b): about 6 scores on a 1–5 scale, ≤ 2 min per gate; everything else automatic or independent LLM judge | OK (D-34) |
| Q6 | A25, A26 | Add a short "→ see D-14/D-22" / "→ confirmed by D-20" note to D-12 and D-13, without changing their text | OK (D-35) |
| Q7 | archive scope | Archive phase 0–3 docs **and** `research_studio_practices.md` (its conclusions are in D-23 and the stage cards, which cite P1–P14); leave `inputs/` in place, marked historical | OK (D-36; phase 4 is archived too, as it is fully split into `docs/system/`) |

## D. Checks made against DECISIONS.md (2026-12-04)

Method: each decision was compared with the living documents (CLAUDE, BRIEF, STATE, DECISIONS, bible, bible.en, `docs/system/**`, `docs/briefs/`). Banned leftovers were also searched with grep: `Shorts`, `troupe`, `Whose Dime/`, `[proposé]`, `phase 5`, `least-proven`, links to the archived phases, `good|clean|natural`. Every hit left is consistent (e.g. "no Shorts", "no fixed troupe").

| D | Reflected in | OK |
|---|---|---|
| D-01, D-09 | overview Purpose; bible §1 | ✔ |
| D-02, D-14 | stage 08 image loop; bible §6 | ✔ |
| D-03, D-05, D-18 | overview Purpose + third-party table | ✔ |
| D-04 | overview gates (V1, V2, V3a+V3b) | ✔ |
| D-06, D-24 | stage 04; bible §3, §7 | ✔ |
| D-07 | stage 07 (blocks timed; keywords only) | ✔ |
| D-08, D-33 | stage 09; stage 06 (shortlist); bible §7 | ✔ |
| D-10, D-11, D-22, D-30 | bible §6 (FR and EN) | ✔ |
| D-12, D-13 | notes added (D-35); stage 03 P2 is information only | ✔ |
| D-15 | stage 04 (no troupe) | ✔ |
| D-16, D-23 | overview roles (P1–P14); orchestration notes loop | ✔ |
| D-17, D-25 | overview "Where files live"; formats tree (`WhoseDime/`) | ✔ |
| D-19 | stage 05 S2, prohibitions | ✔ |
| D-20 | bible statuses `[point de départ]`; tones rule | ✔ |
| D-21 | stage 03 (A2 + A3 from the first line) | ✔ |
| D-26 | content of the archived phase 4 fully carried into `docs/system/` (§1→stages, §3–4→formats, §5→orchestration, §7.2→overview probes, §8→overview table, §9→STATE) | ✔ |
| D-27 | CLAUDE; restructuring brief (out of scope: old skills) | ✔ |
| D-28, D-34 | evaluation.md; one Evaluation table per stage card; Franco scores only at gates (6 per video) | ✔ |
| D-29, D-31, D-32 | STATE session order; CLAUDE rules; overview Sessions | ✔ |
| D-36 | `docs/archive/` + README; `inputs/README.md` | ✔ |

**Line count** (`wc -l`, archive and this register excluded): the baseline at `489f6c1` was 2,185 lines (CLAUDE.md + every `docs/**/*.md`). The living documents now total 1,276 lines = **58 %** (target ≤ 60 %).
