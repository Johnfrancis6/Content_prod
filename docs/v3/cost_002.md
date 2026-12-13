# Where video 002's cost went (measured 2026-12-13)

Method: session list (`list_sessions`, titles and timestamps), `git log` (commit subjects naming 002 or a block), `videos/002-anthropic/notes.json`, `evals.json`, `validations.json`, `wc -w` on the files a session reads at start. Session spans include waiting for Franco.

## By block
| Block | Sessions | Commits | Notes | Rework (versions) | What drove it |
|---|---|---|---|---|---|
| A research + fact-check | 3 (+1 false start, 12-09) | 4 | 10 | facts v1→v2 | fine |
| B plan, cast, script → G1 | **8** | ≈ 55 | ≈ 95 | plan v1→v3, facts v2→v6, script v1→v14, hook v1→v4 | Franco's new biography-led outline after plan v2 (N0081) → research and plan redone; Franco's scenes FS1–FS5 arrived mid-block → script redone; 3 Braintrust rounds (1, 1b, 1c: 45 notes); 4 voice samples |
| C voice + animatic → G2 | **10** (s1–s9 + 1 parallel duplicate) | 33 | ≈ 20 | script v15, voice v15→v15b, animatic v1→v4 | **G2 rejected** (more dialogue, show places): script, 33 lines re-voiced, re-direction; Boris's voice changed again; Braintrust 2 |
| D picture + mix → G3 | 2 | 6 | 1 | picture lock v1 | fine (G3 first time, score 4) |
| E clearance + packaging → G4 | 2 (running) | 5 | 6 | final v1→v2 | final-cut check found a blocking card text (N0182) → 1080p re-render of segments |
| **Total** | **25** (target was 6–8; 001: 22) | ≈ 108 | 152 | | calendar 12-10 21:15 → 12-13, not finished |

## Cross-cutting costs
| Cost | Measured | Cause |
|---|---|---|
| Words read before work starts | **≈ 25,000–28,000** per session: DECISIONS 6,295 · HANDOVER 11,068 (appended, never overwritten) · overview 1,423 · orchestration 1,411 · block_prompt 1,332 · stage cards 1,300–1,900 · bible sections (of 4,398) · CLAUDE 559 · STATE 414 · D-83 list 441 | every rule read every time; history kept in place |
| Handoff at 35 % | 25 sessions for ≈ 10–12 real work units | context full of rules, not work |
| Setup per session | npm ci, pip, rclone download, Drive pulls, written as step 1 of every handover | no setup script |
| Reviews | 152 notes: Braintrust 54 (4 rounds), fact-check 52, clearance/legal 14, Franco 23 picks, others 9; 96 minor · 54 major · 2 blocking | review rounds repeated after each rewrite |
| Evaluation | 34 criteria; 24 used on 002, 59 results, **0 recorded fails** | the errors were caught by notes (fact-check, clearance frame check, Braintrust), `check_reel` and Franco (G2), not by the scorecard |
| Franco's time (SY1) | recorded at G3 only (15 min) | field not filled at G1, G2 |
| Questions to Franco | asked inside blocks at ≈ 15 stops (outline, hook ×4, scenes, 5 voice samples, looks, frames, notes, music, thumbnails) | Franco's creative input came late and piecemeal |

## What v3 changes because of it
1. Franco's input comes **before** writing: synopsis validated, then his scenes, then the script (rework of B and C).
2. Script and animatic validated **together**, with the voice (one review instead of G1 + G2 + reject).
3. Braintrust **once**; fact-check once on facts and once on the final script text (cards and labels included, so N0182 is caught before render).
4. Start reading ≤ 3,000 words; handover overwritten, ≤ 600 words; handoff at 50 %; one setup script.
5. ≈ 10 criteria, the ones tied to real errors.
