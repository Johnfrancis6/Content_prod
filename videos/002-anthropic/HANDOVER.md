# HANDOVER · 002-anthropic · block B session 2 done (research + facts v4 + plan v3) · 2026-12-11

## UPDATE 2026-12-11, session 2 (overrides everything below)
**Done (evidence):**
- Stage 01 for Franco's outline (N0081, N0082): 21 new sources SRC16-SRC36 (hashed, pushed to Drive), facts F083-F146; `dossier.md` "v4 addendum". Central question = Franco's (N0083). Commit 3d34aa7.
- Tool fix: `wd-research source` gave new ids as count+1 and overwrote SRC15 (ids have a gap at SRC07); now highest+1, test in `system/tests/test_research.py`. Same commit.
- Stage 02 (independent subagent, no dossier): 27 key facts, 22 confirmed, 1 corrected (F138), 4 contested (F092, F134, F136, F137); notes N0084-N0097 all closed by A1 with fixes; N0079, N0080, N0064, N0082 closed. `--gate 02`: R1 1.0, K1 1.0. **facts v4 locked** (`state.json` locks.facts = 4). Log in `01_research/counter_check.md`.
- **Plan v3** `02_story/plan.md` on Franco's outline: 13 sections [0:00-11:20], mapping table of his 16 points at the end, cut-off moved to **2026-12-08** (to tell the stock after the bell), corrections written in the sections; `colour_script.json` v3. P1, P5, P8 = 1.0. Commit 66f4fa4 + closing commit.

**Corrections to tell Franco (all in plan v3):** company = Anthropic, Claude = its assistant (S05); "ethics, morals" = company's account; "learn from mistakes" = Constitutional AI as the paper says (self-critique against written rules, S06); **no source for a safety talk with Sam Altman** → shown through Dario's and Jack Clark's own words (S04); "creates music" → Boris Cherny's first experiment *reacted to the music he was listening to* (S09); "everyone on YouTube/TikTok", "everyone wants their Claude" → JetBrains survey (39% of developers) and the Jan-Feb 2026 software selloff (S09, S10); father's death: only Dario's words, disease not named, cure timing "a few years later, by his account" (F092 contested).

**Next session (block B session 3), in order:**
1. Braintrust round 1 on plan v3 (independent subagent, `system/skills/wd-braintrust/`); close or refuse its notes.
2. Hook workshop with Franco (he owns the hook, D-84 Q4): rewrite `02_story/hook_workshop.md` for v3 (option: park chairs → the amount → his three questions; his two questions from N0081 inside); record his pick as a `franco_pick` note.
3. Cast: new CH22 Boris Cherny (real, silent), CH20 age variant (young Dario); update `03_cast/cast.json`. Then script (card 05), A3 frames for G1 (S01, S03, S09, S12).

**Open for Franco:** N0001 (balance of sources); cut-off 8 Dec 2026 confirmed by Franco (franco_pick note); the hook; CH20 voice sample (below).

**Prompt for the next session:** `/wd-video 002` (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.")

---
## Earlier (session 1)

## UPDATE 2026-12-11 (end of session): Franco's new outline — this overrides "Next step" below
Franco gave a 16-section, biography-led outline (note **N0081**, franco_pick, his text kept as written) and two questions for the hook: "Why did such a small company grow so fast?" and "Who is behind this success?". He asks: reformulate the script from it, research the missing facts, correct errors, harmonise. Plan v2 stays as history; plan v3 follows his outline.
**Next session, in this order:**
1. Stage 01 (A1): research the facts listed in **N0082** (childhood and parents, studies, father's death and Dario's own words, any documented safety talk with Sam Altman, the co-founders, Constitutional AI worded as the papers say, the Claude 3 family Haiku/Sonnet/Opus, tool use / computer use / agents, Boris Cherny and Claude Code, developer and business adoption with sources, stock path to the cut-off, AI-bubble commentary attributed, prospectus risk factors on customer switching). Plus N0079, N0080, N0064.
2. Stage 02: independent fact-check of the new facts (subagent, never reads the dossier) → facts v4 locked, `state.json` locks.facts = 4.
3. Plan v3 on Franco's outline, with these corrections to check against the facts (tell Franco each one):
   - the company is **Anthropic**; **Claude** is its model (S07 "fonde Claude");
   - "ethics, morals" is the company's own account → attributed (N0001 conflict of interest);
   - "learn from their mistakes" → say exactly what the method is (e.g. Constitutional AI), as the papers word it;
   - "creates music" (S12): Claude does not generate audio as far as known → verify, likely cut or reword;
   - the Sam Altman conversation (S05): show only if a source documents it; never invented dialogue for real people (D-48);
   - "everyone talks about it on YouTube/TikTok", "everyone wants their Claude", "companies cut their costs": only with sources, attributed;
   - the father's death and regret: only Dario's own public words, with care (a real family's grief).
   16 sections in 10–12 min ≈ 40 s each: merge where the facts are thin.
4. **Answered by Franco (N0083)**: keep the funding rounds, the Pentagon chapter and the 'loss' scene inside his outline; central question = "How did they raise $81 billion? Why did such a small company grow so fast, and who is behind it?" (update `facts.json` > `central_question` at facts v4).
5. Then the hook workshop again (Franco's two questions inside), script, G1.

## Done (block B session 1)
- **Stage 03, plan v2** `02_story/plan.md`: promise sentence first, title / thumbnail / first-5-s ideas, story in three sentences, device "two clocks" (an illustrated IPO desk + the past opened page by page from the prospectus), 11 sections [0:00–11:20], dialogue budget ≈ 15 %, cut-off 2026-11-20. `wd-validate video`: P1 1.0, P5 1.0, P8 1.0, P2 8/8 (information).
- `02_story/colour_script.json` (draft): look proposal "Print for the past, Lamp for the desk" (option one) vs 001's arc (option two); Franco picks at G1 from real frames (D-43, D-87).
- **Braintrust round 1** (independent subagent): N0066–N0078 (7 major, 6 minor); all closed against plan v2, N0075 partly refused (date card stays right after the first bet: D-84 Q5).
- **Quote check** (independent subagent, `01_research/counter_check.md` last section): F065, F066, F076, F077, F078 confirmed; A1 wrote `facts.json` **v3** (counter_check on F065/F066, F078 locator, N0065 closed), `state.json` locks.facts = 3. CA5 passes.
- **Stage 04 draft** `03_cast/cast.json` + `voice_briefs.md`: reuses 001's CH01, CH02, CH03, CH11 (voice + look as they are, status locked; new roles: engineer, developer, investor, banker); new CH20 Dario Amodei (quotes_only F065, F066; Irish voice brief, never a soundalike), CH21 Daniela Amodei (silent), extras CH30, CH31.
- **Hook workshop step 1** `02_story/hook_workshop.md`: option A v2 "The box and the amount" (recommended), option B "The loss that sold"; three questions for Franco.
- System: `system/wdlib/plan.py` P6 now skips pipeline v2 ids (G1–G4, Q-numbers, A1–A5, U-lots, 00N) + test.
- Commits on `claude/zealous-hopper-deag6z`: b364f38, d4194dc, 59fcffc, and the closing commit of this session.

## Waiting for Franco
1. Hook workshop: A or B, retouches, investor line in the hook yes/no, narration bubble yes/no → record a `franco_pick` note (target `hook`).
2. `CH20_sample.mp3` (Dario's voice, brief in `03_cast/voice_briefs.md`) in Drive `inbox/`.
3. Confirm the reuse of 001's four characters in new roles (card 04 says "same archetype"; the roles differ, the assets do not).

## Next step (block B session 2)
- Record Franco's hook pick; write the hook lines exactly as agreed (card 05) and the body of `script.md` (160 wpm, ≈ 1,776 spoken words), convert, S1–S5, S7.
- A1 notes before the script lock: N0079 (government's own statement on the Pentagon dispute), N0080 (nine-month fair-value charge), N0064 (litigation status).
- A3: model sheets v3 for CH20, CH21 and v3 renders of CH03, CH11; real frames of S01, S05, S07, S10 in both look options for G1.
- Braintrust round 1b on the full script, then G1 (promise, plan, hook, script, cast, look; N0001 to Franco).

## Open questions for Franco (at G1)
- N0001: balance of sources (Anthropic's own vs others); the plan applies "Anthropic's claims as its account" meanwhile.
- Title figure perimeter: $81bn (base) is used; $93.5bn / $119.5bn are said in the video.

## Prompt for the next session
> /wd-video 002   (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.")
