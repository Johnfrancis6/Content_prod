# Audit session 11 — L5 Synthesis

Worker 6, 2026-12-08. Report only (D-81): nothing in the system was changed. Franco decides which proposals become decisions.
Sources: `L1_flow_performance.md`, `L2_verification.md`, `L3_art.md`, `L4_packaging_hook.md` (finding IDs below are prefixed by lot: L1-F2.1 = L1 finding F2.1), and a vocabulary grep of `docs/system`, `docs/bible.md`, `system/skills` (2026-12-08).
Tags: **M** measured (in the lot named), **A** assumed / auditor's reading, **F** Franco's figure or statement. Severity: blocking / major / minor. **⚑ Franco** = touches one of Franco's choices: a question, never a removal.

## 0. In one paragraph
001-nvidia took **≈ 44 h wall clock, 22 sessions, 37 Franco decisions and ≈ 41 rounds** from research to upload (L1, M). Rendering is not the cost (< 30 min). The time went to **waiting for Franco**, to **re-reading a large context** at each of 22 session starts, and to **rework that only Franco's eye and ear caught** (reel v1, voice, rain, title, thumbnails: L2-F1.1, M) because no default existed before production (sound source, hook, thumbnail: L1-F3.3). The automatic checks protect facts, rights and delivery well and should stay; they say nothing about quality. The quality and audience problems of 001 are concentrated **in the first 30 seconds and the packaging** (three different promises, a dark and slow hook, a thumbnail without tension: L4) and in **camera monotony and dark frames** (L3). No blocking defect was found in facts or rights.

## 1. Findings ranked (severity × gain)

| # | Finding | Evidence | M/A | Severity | Recommendation | Expected gain |
|---|---|---|---|---|---|---|
| 1 | Title, thumbnail and hook make three different promises; the strongest (near-bankruptcy → $215.9 bn, scored bet by bet) is seen only after the click | L4-F1.1, F1.2, F1.3; 342 impressions / 4 views (**F**) | M (files), A (effect) | **major** | **add**: one promise sentence written first at stage 03 (plan > Promise); title, thumbnail and first 5 s derived from it and judged together | CTR and retention (A; needs Franco's Analytics) |
| 2 | Hook opens dark, on a date, energy drops before bet one (1:23); the open loop "bet one is already lost" is said last | L4-F1.4, F1.5; L3-F4.1 (opening < 60/255) | M | **major** | **simplify**: contrast + open loop in the first 5 s, ledger on screen, cut straight into bet one. Hook method validated by Franco (intentions → his OK/retouches → writing) becomes the stage 05 rule. ⚑ moving the July 2026 card and the Kentucky childhood (D-53 breaths) | retention 0:00–1:30 (A) |
| 3 | Every rework of 001 was caught by Franco, none by an automatic check; the judge layer never ran independently | L2-F1.1, F1.2, F1.7 | M | **major** | **keep** fact/rights/delivery gates; **stop** answering quality problems with new numeric criteria; give Franco one finished thing to watch/listen to, early | one rework round less per gate (A) |
| 4 | No defaults before production: sound source changed 3× (D-68→70→71→72), hook 3 rounds, 12 thumbnails | L1-F2.1, F3.3, F2.5 | M | **major** | **add** before 002: a fixed sound-source policy + a channel sound kit (L3-F5.2), a hook method, a thumbnail method (one conflict image, 2–3 options) | ≈ 3 h and ≈ 4 decisions in stage 09; ≈ 1 h 30 in stage 10 (M on 001) |
| 5 | 22 sessions for one video; each re-reads ≈ 42 k tokens (STATE alone ≈ 17 k) and ends with STATE + brief + handover + image | L1-F1.1, F4.1, F4.3, F4.4 | M | **major** | **merge** stages into 5 blocks / 6–8 sessions (§2); **simplify** STATE to ≤ 1 page; generic stage prompt + card instead of a brief per session | ≈ 15 k tokens per session start; ≈ 1 h agent time per video; fewer merge conflicts |
| 6 | 37 Franco decisions logged as D-xx for one video, many of them per-video picks; rules added ≈ 3× more than removed | L1-F3.1, F3.2 | M / A | **major** | **simplify**: DECISIONS keeps system rules only; per-video picks go to the video folder (`notes.json` / `publish.json`). Every new rule names the rule it replaces or the criterion it retires | smaller log, clearer authority |
| 7 | Gates approved before watching (reel v1 accepted, rejected 9 min later); 5 of 7 corrections came after Franco saw/heard the real output | L1-F2.3, F7.2; L2-F1.2 (T1r 100 % on a "very bad" reel) | M | **major** | **simplify** every Franco gate to "watch/listen in full, then one score + one sentence" | avoids the largest rework of 001 (reel v1 ≈ 2 h) |
| 8 | Camera monotony: 90 % of shots static or slow push-in; 6 close-ups / 137 shots; ≈ 13/138 empty-set frames | L3-F2.2, F1.3, F2.3 | M | **major** | **add** a small shot vocabulary with variety targets (cut on action, match cut between eras, rack to document, hold on impact; ≥ 1 close-up per dialogue scene); no shot without a moving subject or changing figure | retention, readable acting (A) |
| 9 | Lamp acts too dark (39/138 frames < 60/255), including the hook | L3-F4.1 | M | **major** | **simplify**: lift the Lamp floor (background ≥ ~40/255, brighter cone), keep the Lamp ↔ Daylight story switch (D-58) | phone readability (A) |
| 10 | Duplicated and stale criteria: 57 rows, 18 never recorded, fact links measured 6×, hook 4×; "pass" rows on undone work (CA1, T4r) | L2-F2.1, F1.4, F1.5, F1.8 | M | **major** | **merge** to ≈ 30 rows: ≈ 8 blocking gates, ≈ 12 lint, 4 Franco gates, audience (§3); record "not run" instead of "pass" | upkeep, trust in `evals.json` |
| 11 | The only check that criticised the title (PU4 3/5, self-scored) was not shown as a signal; clearance said "pass" on the same title | L2-F1.3 | M | major | **make PU4 independent** and show it to Franco **before** he picks title and thumbnail | packaging (with #1) |
| 12 | Waiting for Franco dominates wall clock (04 Casting 15 h for ≈ 30 min of work) | L1-F2.2 | M | major | **simplify**: narrator voice fixed; per-video voice search only for new characters; batch Franco's reviews at 5 gates | ≈ 10–15 h wall clock (A) |
| 13 | Characters told apart by name tags; 17 cast entries in 11 min | L3-F1.2, F1.5 | M | major | **simplify** ⚑: 3–4 named characters on screen, one strong silhouette mark each (D-50 pushed further) | viewer follows the story (A) |
| 14 | Sets straight and geometric: D-53 deformed style not visible; graphics bare full-screen panels, blob map | L3-F3.1, F3.2 | M | major | ⚑ reopen D-64 (generated/hand-made backgrounds) **or** a deformation pass on coded sets; graphics placed inside scenes, real map outlines | visual identity |
| 15 | Mix flat (LRA 2.4 LU); 146 of 242 spotted events skipped (SO3 bookkeeping) | L3-F5.1, L2-F2.3 | M | minor | **simplify**: spot 10–20 events per video from the kit; let beds dip around silence beats (LRA ≈ 4–6 LU, A, to validate on 002); remove SO3 | less spotting time, more breath |
| 16 | Two bibles (FR wins, EN for agents) = drift and double upkeep | L1-F4.2 | M | minor | ⚑ English bible single source + French summary for Franco? | one file to maintain |
| 17 | Bible says YouTube Audio Library; 001 used Freesound CC0 | L2-F2.4, L3-F5.3 | M | minor | ⚑ align the text on Franco's chosen rule | coherence |
| 18 | Narration bubble on screen almost all the time + YouTube captions | L3-F4.2 | M / A | minor | ⚑ bubble only for hook and key lines? (D-55) | image impact (A) |
| 19 | Style and legal rules mixed in one list (forbidden phrases; "never talks about his own life" under "YouTube policy") | L2 §3 | M | minor | **split** legal vs style lists; relabel channel choices | clarity |
| 20 | Framing edges: half characters, bubble out of frame (9:55), overlapping label (5:40) | L3-F1.4 | M | minor | **add** an automatic safe-area / overlap check on rendered frames (a tool, not a written rule) | cheap fix |
| 21 | MO1: 20 motion overruns, none explained, thresholds never calibrated | L2-F1.6 | M | minor | ⚑ keep `check_reel` as a tool, remove MO1 from the table, or calibrate in one sitting (D-61) | upkeep |
| 22 | AI disclosure unticked (D-79) while the bible says "tick whenever in doubt" and clearance lists ElevenLabs voices `to_check` | L2 §3 | M | minor (legal, platform) | ⚑ confirm with Franco; align bible and clearance | platform-policy risk |

**Strengths to keep (M):** the drawing line and cast consistency (L3-F1.1); working lip-sync (L3-F1.3); the **Bet ledger** device (L3-F3.3) — candidate for hook, thumbnail and a recurring channel device; amber figures and the colour-script act switch; the 10 blocking legal/fact gates (L2); clearance at stage 10; fast and cheap CI (`wd-ci` 4.1 s, 71 tests).

## 2. Pipeline v2 (before → after)

```
BEFORE (001, measured)                              AFTER (proposal for 002)
10 stages · 22 sessions · ≈ 44 h · 37 D-xx           5 blocks · 6–8 sessions · 12–16 h (A) · ≤ 5 D-xx

01 Research ──┐                                      [A] Research + fact-check            (1 session)
02 Fact-check ┘                                          gate: facts (auto)
03 Plan + art direction ─┐                           [B] Promise + plan + hook workshop + script
04 Casting (15 h wait)   ├─ 6 sessions                    + casting of new characters only   (1–2)
05 Script (hook ×3)      ┘                               ◆ G1 Franco: promise, hook intentions, script
06 Table read + reel (6 sessions, reel v1 thrown)    [C] Story reel + voice                   (1–2)
07 Voice                                                 ◆ G2 Franco: watches the reel in full with voice
08 Picture ──┐                                       [D] Picture + sound (sound kit, fixed sources) (1–2)
09 Sound + mix (5 sessions, 4 source changes)            ◆ G3 Franco: watches the final cut, one note list
10 Publish (12 thumbnails)                           [E] Packaging + clearance + publish      (1)
                                                         ◆ G4 Franco: title + 2–3 thumbnails from the promise
                                                         (PU4 independent shown first)
                                                     After: day 7 — PU5, CTR, retention (Franco's screenshots)
```

What changes, block by block (all A until measured on 002):
- **Before 002, once**: sound-source policy and channel sound kit; hook method; thumbnail method; shot vocabulary; Lamp floor; STATE ≤ 1 page; evaluation v2. These are the "defaults" whose absence caused most rework (finding #4).
- **[B]** the promise is written before the plan; the hook is a workshop with Franco (method he validated 2026-12-08); casting only for new characters.
- **G1–G4**: Franco watches or reads the real thing, then gives one score and one sentence; the session records it. No approval on a summary image alone.
- **Sessions**: a generic stage-block prompt + the stage cards; a brief only for exceptions; per-video picks in the video folder, not in DECISIONS.
- Stage cards stay (agents keep their roles); only the **session cut** and the **gates** are merged.

## 3. Evaluation v2 (from L2 §5, summarised)
| Layer | Rows | Blocking | Who |
|---|---|---|---|
| Gates: facts traceable, real people, licences, delivery, final clearance (incl. AI disclosure) | ≈ 8 | yes | auto (`wd-ci`) |
| Lint: structure, relaunch rhythm, dialogue share, hook timing, sentence length, framing, safe area (new, #20), music level, voice loops | ≈ 12 | no; value stored at the gate only | auto |
| Eye and ear: G1–G4 (ex T1r/T5r/S6/CA4, VO4, PI6, SO5) + hook workshop (P3) + packaging (PU4 independent) | 4 + 2 | Franco's verdict | Franco, one score + one sentence |
| Audience | PU5, CTR, retention, escaped errors (K4+PU6+SY4) | no | Franco (Analytics) |
| Removed | R3, R4, R5, P4, P7, CA2, T3r, PI4, SO3, SY2/SY3 file; PI5/VO3/VO5 become logs; MO1 ⚑ | — | — |

57 → ≈ 30 rows; style rules move from criteria to defaults + lint, **none is deleted without Franco's OK**.

## 4. Realistic targets for 002 (proposal, Franco decides)
| | 001 (M) | 002 target (A) |
|---|---|---|
| Wall clock research → upload | ≈ 44 h | 12–16 h over 2 days |
| Sessions | 22 | 6–8 |
| Franco gates / rounds | ≈ 41 rounds | 4 gates + hook workshop; ≤ 1 correction per gate |
| D-xx for the video | 37 | ≤ 5 (system rules only) |
| Thumbnail options | 12 | 2–3 from one promise |
| Evaluation rows | 57 (18 never recorded) | ≈ 30, all computable |
| Thrown-away work | reel v1, 123 SFX, rain, 8 thumbnails | none at gate G2/G3 by design (watch before verdict) |

## 5. Decisions for Franco (to take before 002)
Each line is a proposal; nothing is applied until he says so. ⚑ = one of his earlier choices.

| # | Decision | Options | Audit's recommendation |
|---|---|---|---|
| Q1 | Adopt pipeline v2 (5 blocks, 6–8 sessions, gates G1–G4)? | yes / partly / no | yes |
| Q2 | Adopt evaluation v2 (≈ 30 rows, style rules → defaults + lint)? | yes / partly / no | yes |
| Q3 | DECISIONS for system rules only; per-video picks in the video folder; STATE ≤ 1 page? | yes / no | yes |
| Q4 | Hook method (intentions → your OK → writing) as the standing stage-05 rule; "one promise first" at stage 03? | yes / no | yes (you validated the method on 2026-12-08) |
| Q5 ⚑ | D-53: move the July 2026 card and the calm breath / childhood after bet one, or keep them in the hook? | move / keep / shorten | move (L4-F1.4) |
| Q6 ⚑ | Title format: keep "X explained" (D-79) or a contrast/bet title derived from the promise? | keep / change / test both | change, or test both if Test & compare is available |
| Q7 | Thumbnail method: one conflict image (crossed-out bet, readable emotion), 2–3 options, described to you before any generation; check YouTube Test & compare on the channel | yes / no | yes |
| Q8 ⚑ | Music source rule: YouTube Audio Library (bible) or Freesound CC0 (as on 001)? Then a channel sound kit approved once | YAL / Freesound / both | your choice; then the kit |
| Q9 ⚑ | Sets: reopen D-64 (generated or hand-made backgrounds) or a deformation pass on coded sets (D-53 style)? | reopen / deform / keep | deform first (no new tool), reopen if not enough |
| Q10 ⚑ | Narration bubble (D-55): all the way through, or hook + key lines only? | all / hook + key | hook + key lines |
| Q11 ⚑ | Fewer named characters on screen (3–4) with stronger silhouettes (D-50)? | yes / no | yes |
| Q12 | Lamp look floor lifted; shot vocabulary with ≥ 1 close-up per dialogue scene | yes / no | yes |
| Q13 ⚑ | Two bibles → English single source + French summary for you? | yes / no | yes |
| Q14 ⚑ | MO1 (D-61): calibrate in one sitting, or keep the motion check as a tool only? | calibrate / tool only | tool only |
| Q15 ⚑ | AI disclosure (D-79 unticked): confirm, or tick as the bible says "whenever in doubt"? | keep / tick | tick (lower risk; A, policy not re-verified today) |
| Q16 | Send Analytics screenshots (CTR by source, retention at 0:30 and 1:00) to rank the packaging findings with data | — | yes |

## 6. Glossary (brief question 6)
Grep 2026-12-08 over `docs/system`, `docs/bible.md`, `system/skills` (M): "crochet|accroche" = **10 lines**, all in the French `docs/bible.md` (the brief's 11 hits were measured 2026-12-06); 0 hits in `docs/system` and `system/skills`. Standard terms absent from the system (0 hits each): *cold open, open loop, payoff, pacing, retention, CTR, animatic, stems, B-roll, re-hook, rough cut, end screen*. Proposal (applies to new text; renaming in existing files only if Franco approves Q2/Q13):

| In-house / French term (where) | Standard production term | Note |
|---|---|---|
| accroche, crochet (bible FR l.21, 39, 72, 95, 113, 156–161) | **hook** (first 30–40 s); **cold open** when it starts in a scene before any intro | keep "hook" in FR too |
| point de bascule / tipping point (bible §4, card 05, S3) | **hook payoff** / **inciting moment** (the first surprising fact) | |
| relance / relaunch (bible §4, P1, S4; 11 hits) | **re-hook** / **pattern interrupt** (mid-video hook) | |
| question centrale / central question (21 hits) | **central question** + **open loop** (the unanswered question carried to the end) and **payoff** (its answer) | keep, add open loop / payoff |
| respiration / calm breath (bible §6–7, D-53) | **breather** / **beat** (a pause in the pacing) | |
| story reel (26 hits) | **animatic** (story reel is also used at Pixar; keep both, define once) | |
| table read (21 hits) | **table read** (standard) | keep |
| Braintrust (31 hits) | **story notes session** (Pixar's Braintrust; keep as house name, define it) | |
| spotting (6 hits) / spotting list | **spotting session** / **cue sheet** | standard |
| block B01.01 (script) | **beat** (unit of story) inside a **scene** / **sequence** | |
| V1, V2, V3a, V3b (gates, 71+28+11+11 hits) | **story lock** (V1), **voice lock** (V2), **picture lock** (V3a), **final mix approval** (V3b) | or G1–G4 if pipeline v2 |
| promise (16 hits) / packaging (7) | **packaging** = title + thumbnail + hook as one **promise** | standard on YouTube |
| clearance (10 hits) | **clearance** / **legal review** | standard |
| sticker (4 hits, D-10/11) | **lower third** / **badge** | |
| name tag above characters (L3) | **name super** / **character lower third** | |
| narration bubble (8 hits, D-55) | **burned-in captions** / **open captions** | |
| Lamp / Daylight (colour script) | **look** / **grade** (two looks of the **colour script**) | keep house names, define |
| ambience / room tone (bible §7) | **ambience (atmos)**, **room tone**, **music bed**, **stems** (dialogue / music / effects) | add *stems* |
| document insert | **insert shot** / **B-roll** (document) | |
| day-7 figures (PU5) | **CTR**, **impressions**, **average view duration**, **retention curve** | |

## 7. Limits
- Ranking is the auditor's reading (A) of measured findings; audience effects are assumed until Franco's Analytics are seen (Q16).
- Time targets come from one video (001) and are proposals.
- Benchmark: titles only (L4 §3); competitors' thumbnails and openings were not viewed.
- YouTube policies (AI disclosure, Test & compare availability) not re-verified on 2026-12-08.

## 8. Résumé pour Franco (FR)
- 001 a coûté ≈ 44 h, 22 sessions, 37 décisions et ≈ 41 allers-retours avec toi ; le rendu machine pèse moins de 30 min.
- Le temps part en attentes, en relectures de contexte à chaque session et en reprises que seuls ton œil et ton oreille ont trouvées.
- Ces reprises viennent surtout de l'absence de règles par défaut avant la production : son, hook, miniature.
- Les contrôles automatiques (faits, droits, livraison) sont bons, à garder ; ils ne disent rien de la qualité.
- Le vrai problème d'audience est dans les 30 premières secondes et l'emballage : trois promesses différentes, hook sombre et lent, miniature sans tension.
- À l'image : caméra monotone, peu de gros plans, actes trop sombres ; le « carnet des paris » est notre meilleur atout.
- Proposition : 5 blocs, 6–8 sessions, 4 portes où tu regardes la vraie chose, ≈ 30 critères au lieu de 57.
- 16 décisions à prendre avant 002 (§5), dont 9 touchent tes choix antérieurs : rien n'est changé sans ton accord.

## 9. Addendum (2026-12-08, at Franco's request)
`docs/audit/L3b_characters_sound.md`: causes of the unfinished look of the characters and the unrefined acting (C1–C8: code primitives, no set lighting, 7 brow presets, one easing curve and no anticipation, shots cut by sentence) and sound against the scenes (SD1–SD8: 63 foley events spotted, 0 used; night scenes without ambience after the rain removal, 2 % audible in S03; one music track for 57 % of the film; voice never pauses more than 5.6 s; no coin sound). Adds to findings #8, #13–#15 and to Q8 / D-73 (⚑ "3 SFX types" → "≤ 3 at once"?).
- `docs/audit/L3c_benchmark_crayon.md` (2026-12-08): benchmark of a same-genre animated channel (Crayon Capital, Escobar) analysed by Gemini from the public URL: ≈ 2× the cutting rate, ≈ 9 music cues, foley on gestures, music drop-outs before shocks, visual analogies for figures, emotional thumbnail. Supports findings #2, #8, #13, #15 and L3b.

## 10. Franco's answers (2026-12-08, D-84)
Asked live by the coordinator session. Q1 yes · Q2 yes · Q3 yes · Q4 yes, and Franco handles the hook himself in every detail (studio quality) · Q5 001 is only a reference; the fix applies from the next productions · Q6 change (contrast/bet title) · Q7 yes · Q8 both sources (YAL and Freesound CC0) · Q9 deform first · Q10 hook + key lines · Q11 yes · Q12 yes · Q13 English bible single source, **no** French summary · Q14 tool only · Q15 keep unticked · Q16 later. Still open: D-73 (L3b). Recorded only; applying them to stage cards, bible, code and CLAUDE.md is the job of a dedicated session.
