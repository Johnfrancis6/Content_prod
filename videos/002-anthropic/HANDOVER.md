# HANDOVER · 002-anthropic · end of block A (facts gate passed) · 2026-12-10

## Done
- **Stage 01 (A1)**, previous session: `01_research/facts.json` v1 (80 facts, 14 sources), `dossier.md`, calc scripts, sources on Drive (commit 325176e).
- **Stage 02 fact-check**: run as independent subagents that never read `dossier.md` or this file (two in parallel for F001–F034 and F037–F080, a third for the new F081–F082). `01_research/counter_check.md`: 60 key facts → 55 confirmed, 4 corrected (F018, F030, F047, F057), 1 contested (F015). Notes N0002–N0014, N0050–N0063 in `notes.json` (1 blocking, 3 major, 23 minor).
- **A1 answers** (commit 23f6e63, then the lock commit): `facts.json` v2, 32 `changes`, 27 notes closed with resolution. Main fixes:
  - **F018 (blocking N0002)**: v1 used the pre-offering share count. Market value at $83 is now **$1,097.2bn ≈ $1.1tn** ($1,109.4bn with the option shares), not $991.9bn (F016/F017 corrected).
  - F057: the Google note facility is **$10bn** since the placement closed (20 Nov 2026), not $20bn.
  - F075/F077: neither court ruling is final. New facts **F081** (government appealed Judge Lin's rulings) and **F082** (the D.C. Circuit upheld only the §4713 designation, 2-1).
  - F003: about $1.95bn of the $81.34bn went to selling stockholders. F015: the "$2 trillion" matches the first-trade price, not $83.
- Evidence: `wd-research verify 002-anthropic` → R6 clean; `wd-validate video videos/002-anthropic --gate 02 --write-evals` → R1 pass (7 calcs), K1 pass 1.0; `evals.json` written. `state.json`: `locks.facts = 2`, `stage: block_B_ready`.

## Open notes (none blocking)
- N0001 (minor, to Franco, at G1): balance of sources (Anthropic's own vs competitors/critics).
- N0064 (minor, to A2): re-check the litigation status (Ninth Circuit appeal, D.C. Circuit en banc petition, Bartz fee appeal) before the script lock.

## Open questions for Franco (at G1)
- N0001, as above.
- Which figure the title uses: $81bn (base, the brief's), $93.5bn (with the option) or $119.5bn (with the placement).
- Dario's backstory: only his CV and his own 2023 words are sourced.

## Next step
Block B (stages 03 plan + art direction, 04 casting, 05 script → G1). Franco is needed for the hook workshop and for samples of new characters.

## Prompt for the next session
> /wd-video 002   (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.")
