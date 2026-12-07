# L1 — Evidence base, flow, administrative weight, performance (session 11 audit)

Status: **L1 done** (worker 1 part 1, worker 2 part 2, 2026-12-07). Report only (D-81): nothing in the system was changed.
Legend: **M** = measured here (source given), **A** = assumed / my reading, to confirm.

## 0. Sources and access (tested 2026-12-07)

| Source | Result | |
|---|---|---|
| `list_sessions(mine)` | Works. 37 Whose Dime sessions listed from 2026-11-26 to 2026-12-07 (table §1), plus other projects (GOLDENPIECE…). | M |
| `list_events` on an old session | Works (tested on *Session 09 suite*). **Very costly in context**: one page of 4 `result` events ≈ 15 k tokens (each event carries full telemetry). Mining all 37 transcripts in one worker is not possible within the 27 % relay rule. | M |
| Git history | The container clone was shallow (51 commits); `git fetch --unshallow` gives the **full history: 191 commits**, 2026-12-04 05:49 → 2026-12-07 20:42. All timings below come from it. | M |
| Cost sample | *Session 09 suite* (12-06 12:18 → 15:23): cumulative list-price cost at its last turn **USD 11.57** (Opus), ≈ 37 M cache-read tokens, each request ≈ **300 k tokens of context**. | M (one session only) |

## 1. Session inventory (Whose Dime only, from `list_sessions`)

Origin "web" = opened by Franco; "seed" = opened by another session (parent).

| Created (UTC) | Session (title) | Opened by | Stage |
|---|---|---|---|
| 11-26 07:10 | YouTube investment channel analysis | Franco (desktop) | pre-project |
| 12-01 07:08 | Stratégie chaîne YouTube finance d'entreprise | Franco | pre-project |
| 12-01 11:13 | Brainstorming – nouveau système de production | seed | design |
| 12-01 20:59 | Brainstorming voix | seed | design |
| 12-01 23:44 | Brainstorming agent de recherche | seed | design |
| 12-02 00:33 | Script agent brainstorming | Franco (desktop) | design |
| 12-03 06:03 | Whose Dime production agent | Franco | design |
| 12-04 05:32 | Pipeline de production | Franco | design |
| 12-04 05:43 | Nouveau pipeline production (phases 0–3) | Franco | design |
| 12-04 05:45 | Architecture pipeline vidéo phase 0 | Franco | design (abandoned, 2 min) |
| 12-04 18:42 | Conception du pipeline (fin phase 3 → 4) | seed | design |
| 12-04 20:53 | Architecte session 3 (test rclone) | seed | design |
| 12-04 20:56 | Session 4 : test 2 Drive puis phase 4 | seed | design/cleanup |
| 12-04 21:38 | Restructuring | seed | restructuring |
| 12-04 21:59 | Session style visuel (D-32) | seed | style |
| 12-04 22:26 | 01 Research | seed | 01 |
| 12-04 23:29 | 02 Fact-check | seed | 02 |
| 12-05 00:00 | Session 03 plan | Franco | 03 |
| 12-05 00:32 | 03b Plan : coulisses et personnes réelles | seed | 03 |
| 12-05 05:16 | Session 04 casting | Franco | 04 |
| 12-05 20:23 | Session 05 script | Franco | 05 |
| 12-05 21:09 | 05b vérification indépendante + aperçu de l'accroche | seed | 05 |
| 12-05 21:53 | Session 05d sound rate | Franco | 05 |
| 12-05 22:34 | Session 06 table read | Franco | 06 |
| 12-05 23:02 | Session 06c table read reel | Franco | 06 |
| 12-06 01:45 | 06b Braintrust tour 2 + revue juridique | seed | 06 (**skipped**, D-63; 2 min) |
| 12-06 01:54 | 06d Test d'animation | seed | 06 |
| 12-06 02:33 | 06e Story reel v2 | seed | 06 |
| 12-06 02:50 | 06e (suite) reel v2 S07–S13 | seed | 06 |
| 12-06 03:54 | Session 07 voix finale | seed | 07 |
| 12-06 08:08 | Session 08 image | seed | 08 |
| 12-06 11:44 | Session 09 son et mix | seed | 09 |
| 12-06 12:18 | Session 09 suite | seed | 09 |
| 12-06 14:29 | 09c génération finale du son | seed | 09 (also used for 10 and S11 prep until 12-07 20:42) |
| 12-06 14:34 | 10 miniature, titre, description | seed | 10 |
| 12-06 15:23 | 09d rendu final avec la musique | seed | 09 |
| 12-06 15:25 | Rendu final avec musique | Franco (re-opened 09d by hand: lineage limit) | 09 |

**Findings**
- **F1.1 (M, major)** — 001 needed **22 sessions** from stage 01 to upload (plus 15 design/pre-project sessions). Stage 06 alone used 6 sessions, stage 09 five. Each session re-reads the whole context (§4) before working.
- **F1.2 (M, minor)** — Franco opened by hand **8** of the 22 production sessions, mostly because a brief told him to paste a prompt; the lineage limit (depth 8) forced one more (*Rendu final avec musique*, a duplicate of 09d).
- **F1.3 (M, minor)** — One session (06b) was created then skipped (D-63) and one design session was abandoned after 2 min: sessions are opened before the decision to need them is final.

## 2. Timeline of 001-nvidia (from git commits; wall clock, UTC)

| Stage | Start → approval | Wall clock | Active work (commit spans) | Sessions | Franco decisions | Rework / thrown away |
|---|---|---|---|---|---|---|
| Style (D-32) | 12-04 21:59 → 22:26 | 0 h 27 | 0 h 27 | 1 | D-41–D-43 | 3 board revisions |
| 01 Research | 22:26 → 23:29 | 1 h 03 | ≈ 50 min | 1 | D-44, D-45 | — |
| 02 Fact-check | 23:29 → 23:48 | 0 h 19 | ≈ 15 min | 1 | D-46 | — |
| 03 Plan + art dir. | 12-05 00:00 → 05:13 | 5 h 13 | ≈ 55 min (gap 00:36→04:51 = Franco away) | 2 | D-47–D-49 | plan v1→v3 |
| 04 Casting | 05:16 → 20:19 | **15 h 03** | ≈ 30 min (gap 05:40→20:16 = Franco searching voices on ElevenLabs) | 1 | D-50, D-51 | plan v4 |
| 05 Script | 20:22 → 22:33 | 2 h 11 | ≈ 2 h | 3 | D-52–D-57 (6) | hook form changed 3 times (D-53, D-54, D-55); rate 190→160 wpm |
| 06 Table read + reel | 22:34 → 12-06 03:54 | 5 h 20 | ≈ 4 h 30 | 6 | D-58–D-64 (7) | **story reel v1 thrown away** (D-59 accepted it, D-60 "très mauvais" 9 min later); 06b skipped |
| 07 Voice | 03:54 → 08:08 | 4 h 14 | ≈ 3 h 45 (04:07→06:19 = tool work) | 1 | D-65, D-66 | score 3/5 then 4/5 for an earlier take |
| 08 Picture | 08:08 → 11:44 | 3 h 36 | ≈ 30 min + render 651 s; ≈ 3 h Franco review | 1 | D-67 | — |
| 09 Sound + mix | 11:44 → 17:28 | **5 h 44** | ≈ 5 h 30 | 5 | **D-68–D-77 (10)** | 123 code-made SFX refused (D-70); Freesound key failed (D-71→D-72); 13 of 16 SFX types dropped (D-73); rain AMB_01 removed after the final mix (D-77) |
| 10 Publish (parallel to 09) | 14:34 → 18:47 | 4 h 13 | ≈ 2 h 30 + channel branding ≈ 1 h | 1 (+09c) | D-75, D-78–D-80 | **thumbnails A–H (9 files) + R1–R3** for one video; profile picture v1–v3; title corrected after D-79 |
| **Total 01 → upload** | 12-04 22:26 → 12-06 18:47 | **≈ 44 h** | **≈ 22 h machine/agent-active** (A: sum of spans) | **22** | **37 decisions (D-44–D-80)** | |

The design work before 001 (12-01 → 12-04 21:59, D-01–D-43) is not counted in the 44 h.

**Findings**
- **F2.1 (M, major)** — **Stage 09 is the main bottleneck**: 5 h 44, 5 sessions, 10 decisions, four changes of sound source in ≈ 2 h (D-68 YouTube Audio Library → D-70 code-made refused → D-71 Freesound → D-72 Openverse). The sound **source policy was decided during production** instead of once at system level. Recommendation: **add** a fixed sound-source policy and a pre-vetted library before video 002 (expected gain ≈ 3 h and 4 decisions per video).
- **F2.2 (M, major)** — **Waiting for Franco dominates wall clock**: 04 Casting is 15 h for ≈ 30 min of work (voice search on ElevenLabs, D-24); 03 has a 4 h gap; 08 a 3 h review. Recommendation: **simplify** — voices are now cast for the recurring narrator; keep per-video voice search only for new characters, and batch Franco's reviews (see F3.2).
- **F2.3 (M, major)** — **Late quality discovery in 06**: reel v1 was accepted (D-59) and rejected 9 minutes later after viewing (D-60). The animation standard (rig v2, D-61) was found during production of the pilot. Expected on a pilot; for 002 it is now a base, but the gate showed Franco approved before watching. Recommendation: **simplify** gates to "watch first, then one verdict" (no approval on a summary image alone).
- **F2.4 (M, major)** — **The hook was redesigned three times in 2 h** (D-53 → D-54 → D-55) and still judged "not creative enough" after release (brief). Hook = L4 workshop.
- **F2.5 (M, minor)** — **Thumbnail exploration: 12 options for one video** (A, B, C, D, E, E2, F, G, H, R1–R3), and the chosen one (H) gets 342 impressions / 4 views (Franco's figure, not measured). Volume of options did not buy a better promise → L4.

## 3. Decisions D-01…D-82 tagged (my reading, **A**)

Kind: **C** creative/editorial, **T** technical, **L** legal/rights, **P** process/admin. Effect: **+** adds a rule or a step, **−** removes or simplifies, **R** reverses or corrects an earlier decision, **·** a choice inside a stage (no rule), **G** a gate/approval record.

| Decisions | Kind | Effect |
|---|---|---|
| D-01, D-06, D-09, D-19, D-37, D-40 | C | + (D-09 is also −: no Shorts) |
| D-02 | T | + (Franco makes images in Gemini) — **in practice reversed** by D-14 and D-64 (no Gemini backgrounds) |
| D-03, D-05, D-18 | L/T | + budget, ElevenLabs paid plan, grey zone accepted |
| D-04, D-21, D-23, D-28, D-29, D-32, D-43 | P | **+** approvals, script–production duo, Braintrust, story reel in 2 rounds, evaluation of every stage, session order, style session, **a visual session per video** |
| D-07, D-08, D-14, D-17, D-25 | T | + |
| D-10 → D-11 | C | R (sticker refused) |
| D-12, D-31 | T/P | open test, later settled |
| D-13, D-20, D-24, D-34, D-42 | P/C | **−** (variety rule removed, banks not models, no voice audition, Franco scores only at gates, one image per presentation) |
| D-15 | C | R (permanent troupe of phase 3 dropped → casting per video) |
| D-16, D-27 | P | principles (studio practices; built from zero) |
| D-22, D-30, D-41, D-50 | C | + style rules |
| D-26, D-39, D-49, D-51, D-57, D-64, D-67 | P | G (approvals) |
| D-33, D-38 | C | D-38 R (tagline removed) |
| D-35, D-36 | P | admin only (notes, archive) |
| D-44, D-45, D-46, D-47, D-48 | C/L | · and + (real people rules, cut-off date) |
| D-52, D-56 | T | + (rate set by the sound agent, 160 wpm) |
| D-53 → D-54 → D-55 | C | **+, +, +** (three successive rounds of Franco feedback on the hook preview: centred text + digital noise, then rate too fast 190 → 160 wpm, then drawn logos; layered, not reversed — corrected by worker 2 from the full text), D-55 also L |
| D-58, D-61, D-62 | C/T | · and + (rig v2 becomes base) |
| D-59 → D-60 | P/C | **R** (accepted, then judged very bad) |
| D-63 | P | **−** (Braintrust round 2 and early legal review skipped) |
| D-65 → D-66 | C | **R** (3/5 then 4/5) |
| D-68 → D-70 → D-71 → D-72 | T/L | **R, R, R** (sound source changed 3 times) |
| D-69, D-73 | C | − (density cut; 3 SFX max) |
| D-74 → D-77 | C | R (rain removed after the mix) |
| D-75, D-76, D-78 | C/L | · |
| D-79 → D-80 | C | R (title corrected) |
| D-81, D-82 | P | + (audit rules) |

**Counts (A)**: about 25 P, 35 C, 12 T, 8 L (some double). Rules **added** ≈ 30; **removed/simplified** ≈ 9; **reversals/corrections ≈ 13** (D-11, 15, 38, 60, 64, 66, 70, 71, 72, 77, 80, and D-02, D-13 by later notes). 37 decisions were taken **during** the production of one video.

**Findings**
- **F3.1 (A, major)** — Process rules were added ≈ 3× more often than removed. The system grew as it ran: every surprise became a rule or a decision row.
- **F3.2 (M, major)** — **37 Franco decisions for one video** (D-44–D-80), i.e. one every ≈ 70 min of wall clock. Many are micro-choices (A/B/C picks: D-74, D-76; scores: D-65/66). Recommendation: **simplify** — keep the DECISIONS log for *system* rules; record per-video picks in the video folder (`notes.json` / `publish.json`), not as D-xx. Gain: smaller log to read, clearer authority (§4).
- **F3.3 (M, major)** — **Reversals and repeated rounds cluster where no default existed**: sound sources (reversed 3×), hook (3 feedback rounds), thumbnail (12 options). A default written before production (policy + example) would have avoided most of them.

## 4. Administrative weight (M)

| Item | Measure (2026-12-07) |
|---|---|
| `docs/STATE.md` | **12 668 words** (≈ 17 k tokens), 175+ lines, touched by **104 of 191 commits** (54 %). Sections "what exists now" for every past session since 12-04 stay in it. |
| `docs/DECISIONS.md` | 5 660 words, 82 rows, touched by 54 commits |
| Commits touching only STATE / DECISIONS / briefs | **30 of 191** (16 %) |
| Session briefs | 20 files, 17 736 words in all |
| "Read first" set of a stage session (CLAUDE, STATE, DECISIONS, overview, orchestration, formats, evaluation, both bibles, one stage card, one brief) | **≈ 31 400 words ≈ 42 k tokens** before any work. The stage card itself is only ≈ 320 words (09). |
| Context per request in *Session 09 suite* | ≈ 300 k tokens (M, one sample) |

**Findings**
- **F4.1 (M, major)** — **STATE.md is a ledger, not a state**: it keeps the history of every session and is 40× longer than a stage card. It is read first by every session and rewritten by half of all commits (merge conflicts across parallel sessions are the reason for the `git pull --rebase` rule). Recommendation: **simplify** — STATE ≤ 1 page (where we are, what Franco must do, next step); move the per-session history to `docs/archive/` or the video folder. Gain: ≈ 15 k tokens per session start, fewer conflicts.
- **F4.2 (M, major)** — **Two bibles** (French 3 201 words, English 2 331 words, French wins on conflict) plus the system docs = constant risk of drift and double upkeep. Recommendation: **ask Franco** (it is his choice, CLAUDE.md) whether the English agent version can become the single source with a French summary for him.
- **F4.3 (M, minor)** — Each session spends its first part re-reading ≈ 42 k tokens and its last part writing STATE + brief + handover + summary image (D-42). With 22 sessions for one video, this is a fixed overhead of the order of one hour of agent time per video (A: ≈ 3 min per session start and end).
- **F4.4 (M, minor)** — The brief-per-session pattern (20 briefs) duplicates the stage cards: a brief restates the read list, the rules and the stage. Recommendation: **merge** — a generic stage-session prompt + the stage card; a brief only for exceptions.

## 5. Performance — thrown-away work (M unless noted)

| Item | Evidence | Lost |
|---|---|---|
| Story reel v1 (369 s, 540p) | D-60, commit f5ff8c3 | 06c session ≈ 2 h |
| 06b session opened then skipped | D-63 | small |
| 123 code-made SFX + `sfx_synth.py` | D-70, commit 7693417 | ≈ 15 min agent + Franco listening |
| Freesound API path (key refused) | D-71 → D-72 | ≈ 20 min |
| 13 of 16 SFX types found then dropped | D-73 | listening time |
| Rain AMB_01 placed, mixed, then removed after the final mix | D-77, commit d69f8d0 | one extra full mix ≈ 6 min + a 2 h Franco round |
| Thumbnails A, B, C, D, E, E2, F, G (8 not used) + R1–R3 waiting | `07_publish/thumbnails/` | ≈ 1 h 30 |
| Profile picture v1, v2 | commits 7954f5f, eeeabae | ≈ 15 min |
| Hook forms D-53, D-54 | D-55 replaces both | ≈ 40 min |
| Voice rate 190 wpm base → 160 | D-56 | one test round |
| 09d duplicated by *Rendu final avec musique* | lineage limit | one extra session |

Machine time measured: picture render 651 s for 686.9 s of video (4 CPU); mix ≈ 3 min (09c), ≈ 6 min with music (09d); reel v2 render 626 s. **Rendering is not the bottleneck**: < 30 min of the 44 h.

## 6. Realistic targets (proposal, Franco decides)

| | 001 (measured) | Proposed for 002 (A) |
|---|---|---|
| Wall clock 01 → upload | ≈ 44 h | ≈ 12–16 h over 2 days |
| Sessions | 22 | 6–8 (one per merged block: research+fact-check; plan+casting+script; reel+voice; picture+sound; publish) |
| Franco decisions logged as D-xx | 37 | ≤ 5 (system rules only; per-video picks in the video folder) |
| Franco rounds | ≈ 40 (A, from decisions + approvals) | 5 gates, each "watch/listen, then one verdict" |
| Thumbnail options | 12 | 3, from one written promise (L4) |

## 7. Franco round trips per stage (worker 2)

**Method.** Reading Franco's messages from the transcripts was tested on *Session 04 casting* (`list_events`, `kinds: ["user"]`, limit 20): the `user` kind also carries every **tool result** (full diffs), so 3 events cost ≈ 10 k tokens and only 1 of them was Franco's own message. Mining 22 sessions this way does not fit a worker (M, 2026-12-07). **Proxy used**: one round = one Franco verdict logged as a D-xx row or a gate approval, by stage. This **under-counts** (unlogged replies such as "laisse l'agent son se charger du débit", which did become D-52, are counted; pure chat questions are not).

| Stage | Rounds (proxy, M from DECISIONS) | Of which corrections of an earlier verdict |
|---|---|---|
| Style | 3 (D-41–D-43) | — |
| 01 Research | 2 | — |
| 02 Fact-check | 1 | — |
| 03 Plan | 3 | — |
| 04 Casting | 2 (+ offline voice search ≈ 14 h) | — |
| 05 Script | 6 (D-52–D-57; 3 of them on the hook preview) | 0 |
| 06 Table read + reel | 7 | 1 (D-59 → D-60) |
| 07 Voice | 2 | 1 (D-65 → D-66, own score) |
| 08 Picture | 1 | — |
| 09 Sound + mix | 10 | 4 (D-68 → D-70 → D-71 → D-72; D-74 → D-77) |
| 10 Publish | 4 | 1 (D-79 → D-80 title) |
| **Total** | **≈ 41** | **7** |

**Findings**
- **F7.1 (M, major)** — Rounds concentrate where Franco judges **by ear or eye** (05 hook, 06 reel, 09 sound, 10 thumbnail): 27 of 41. Rounds on text artefacts (01–04) are few and fast. The gain is in giving Franco **one finished thing to watch/listen to** at a few gates, not in more intermediate images.
- **F7.2 (M, minor)** — Corrections of an earlier verdict: 7 of 41 (17 %); 5 of 7 happened **after** Franco heard or saw the real output (reel, voice, rain, title). Same lesson as F2.3.
- **F7.3 (M, minor, for L4)** — Title chosen as "Nvidia explained in 10 min" (D-79), corrected to "… in 11 minutes" (D-80); the live title carries a double space (D-80). This title is a generic "explained" promise, not the video's central question (D-38). Passed to L4.

## 8. Limits of L1
- Franco rounds are a proxy (§7); cost per session sampled once (USD 11.57, *Session 09 suite*).
- §3 tags: cross-checked on the full French text for every row marked R or reversal-candidate (D-02, D-13, D-53–D-55, D-59/60, D-64–66, D-68–72, D-77, D-79/80); one correction (D-53–D-55). Other rows: first 230 characters only (A).
