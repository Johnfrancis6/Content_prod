# HANDOVER · 002-anthropic · block B, paused for Franco (hook workshop + one voice sample) · 2026-12-11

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
