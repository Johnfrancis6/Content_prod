# Session 05: Script (001-nvidia)

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-52 override everything; most relevant: D-07, D-19, D-38, D-40, D-46, D-48, D-49, D-50).
- Bible `docs/bible.md` v1.4 (French, wins) and `system/bible.en.md`: §3 narrator, §4 writing and real people, §5, §8, §9.
- Stage card `docs/system/stages/05-script.md` (S1–S6); `formats.md` > `script.md`, `ear_proposals.json`; skills `wd-script` (stage 05 part is a stub), `wd-sound` (ear proposals, stub), `wd-braintrust`.
- Pilot: `videos/001-nvidia/02_story/plan.md` **v4** (approved, `### Dialogue budget`), `colour_script.json`, `03_cast/cast.json` v3, `01_research/facts.json` v3, `notes.json`; summary `docs/previews/stage04_summary_v2.png`.

## Goal
Write `02_story/script.md`, the master script of 001-nvidia, for the ear, with the acted scenes of plan v4, converted without error to `script.json` (S1 blocking), ready for the table read (stage 06).

## Decided (do not reopen)
- Plan v4 (13 sections, 11:35, cut-off "This story stops in July 2026"), title, backstory, visual-session slot after a stable script (D-49).
- Fictional characters play free dialogue; real people speak only their own quotes (`quote_facts`), in a `recon: yes` block, never in reply to a fictional line; acted lines carry no figure, date or real name (D-48, D-49). Dialogue 10–25 %, target ≈ 20 %.
- Voices: 8 samples received (`sample_received`), names unknown (D-51). CH01 female, narrator male, Huang British and never his voice.

## Measured so far (2026-12-05)
- P7 planned dialogue 19.9 % (344 of 1,728 words at 150 wpm, assumed).
- Sample clips: 172–200 wpm if they read their sample text (not checked). At 180 wpm the plan's words last ≈ 9.6 min (< 10 min). Qwen's rate is measured by T1 only.

## Do first, and why
**A4 (`wd-sound`) sets the words-per-minute basis before A2 writes (D-52)**, because S3 and the 10–12 min runtime depend on it. A4 measures the speech rate on the 8 samples (transcribe them to confirm the text, then words ÷ seconds) and on Qwen if T1 can run, picks the rate the script is written to, and records it (method, date, measured vs assumed) in `script.md`'s header and in `script_rules.json` if it replaces 150 wpm. A2 then writes to the word budget that gives 10–12 min at that rate. Franco does not decide the rate. Then write section by section following plan v4, with A3 staging notes and A4 ear proposals (`ear_proposals.json`).

## In this session
1. Stage 05 logic in `wd-script` (stage 05 part) and the ear-proposal part of `wd-sound`, replacing the stubs.
2. `script.md` v1 → converter → `script.json`; S1 = 0; S2 inside 10–25 %; S4 ≤ 90 s; S5 recorded.
3. Ear proposals from A4 decided by A2; a Braintrust read of the full script (round 1b, problem → effect → cause).
4. One summary image in French for Franco (D-42): the script in sections, dialogue share, runtime at both rates, what to listen for at the table read; then stop.

## Out of this session
- Final voices (stage 07, after V1), pictures, music, sound; Franco's visual session (after a stable script, D-49).
- Any new fact (needs A1 and a fact-check pass); anything after 2026-07-26.

## Acceptance criteria (Franco)
- `wd-validate convert` passes; S1 = 0; dialogue 10–25 %; runtime 10–12 min at the chosen rate.
- Every real-person line passes the converter rule; every reconstructed scene flagged.
- Franco reads one image in French and knows what to listen for at the table read.
- STATE updated, everything pushed.

## Session
Start from branch `claude/zealous-hopper-deag6z`. Work on the branch the session is given.
