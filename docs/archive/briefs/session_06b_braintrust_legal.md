# Session 06b: Braintrust round 2 and A5's early legal review (001-nvidia)

> **Skipped by Franco (D-63, 2026-12-06).** Not to run. Legal review stays at stage 10; the open listening points go to stage 07.

A session that wrote none of stage 06's work reviews it, so the review is independent (D-28, P3). Franco accepted the table read and story reel v1 without remarks (**D-59**, 2026-12-06); the open listening points (L04.01.02 'writing'/'running', L09.01.01 'model'/'models') and note N0061 are for this session to weigh.

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-59; most relevant: **D-18** ElevenLabs grey zone, **D-33** music shortlist from V1, **D-48**/**D-50** real people, **D-54**/**D-55** bubbles and hook, **D-56** 160 wpm, **D-58** look AB).
- Card `docs/system/stages/06-table-read-story-reel.md` (T1r–T5r, V1), `formats.md` > `notes.json`, bible (`docs/system/bible.en.md`) §1–§9 and §9 above all for the legal part.
- Skills `wd-braintrust` (round 1 logic written; **write round 2's logic** from this session), `wd-publish` (A5: **write the early legal review's logic**), `wd-judge` rubrics J-P and J-S as lenses only.
- What to review (and only this, not the authors' reasoning, STATE's narrative or the dossier's prose):
  - the table read: Drive `videos/001-nvidia/audio/table_read/table_read.mp3` (11 min 29), its record `04_audio/table_read.json` (lines, timing, Whisper flags with verdicts) and the guide `04_audio/table_read_guide.md`;
  - story reel v1: Drive `videos/001-nvidia/storyreel/v1/` (`story_reel_v1.mp4` at 540p, `board.html`, `stills/`), its record `05_production/storyreel.json`;
  - `02_story/script.md` v5 (locked text) and `script.json`, `01_research/facts.json` (only to check a line or a picture against its fact), `03_cast/cast.json`, `02_story/colour_script.json`.

## Decided (do not reopen)
- Script v5 (D-57), 160 wpm (D-56), look AB (D-58), cast v3 and its 8 voices (D-51). Scratch voices are never published; the final voice is stage 07.
- The reel's sets are rough stand-ins drawn in code, and the hook is a placeholder frame (D-55, stage 08): review what they **carry** (the beat, who is where, which figure, which card), not their finish.
- Braintrust notes are `major` or `minor`, never `blocking`, and name a cause, never a solution. Only legal (A5), fact-check or a validator may write `blocking`.

## Do
1. **Pull** the table read and reel v1 from Drive (rclone, `RCLONE_CONFIG_WDDRIVE_*`, names only; rclone from downloads.rclone.org). Watch the reel with its sound once, end to end, without stopping; then the board block by block.
2. **Braintrust round 2** (`stage: braintrust_2`, `author: braintrust`): the round 1 lenses (promise ↔ delivery, hook, pull, truth risk, device, picture, ending), now **by ear and by eye**: where the viewer is lost or bored at a given time (cite the timecode), lines the ear cannot carry (figure density: S07's four amounts in 19 s; Huang's 47-word quote at 3:35; N0061's 'won'/'one'), a reconstruction that could pass for a real event, a real person drawn or placed where no fact puts them, a figure on screen that the line does not say or the reverse, a section whose picture fights its mood. At least 3 notes; aim at A2 (text), A3 (picture) or A4 (voice, rate).
3. **A5 early legal review** (`stage: legal_early`, `author: legal`): every sensitive fact on screen (the board lists them) said with its attribution; every `recon: yes` block shows its "Reconstruction — …" card; real people (Huang, Malachowsky, Priem, Irimajiri, Krizhevsky, Sutskever) drawn without caricature, silent or speaking only their own documented words (D-48), voice clearly not theirs; logos (none in Gemini images, drawn in code only where needed, D-55); documents on screen (prospectus, 8-K, SEC release, 10-K: public filings, quoted with locator); the FTC and DeepSeek passages (attributed, nothing decided presented as decided); the ElevenLabs and Qwen terms for the final voice (D-18). A `blocking` legal note stops V1 (T4r = 0); everything else `major` or `minor`.
4. **Close nothing yourself**: authors (A2, A3, A4) close or refuse each note with proof in a later session; T3r counts them at V1.
5. Write the stage 06 parts of `wd-braintrust` (round 2) and `wd-publish` (early legal review) from what you did; card 06's Evaluation table if a method changes.
6. One summary image in French (D-42): counts by severity and owner, the 3–5 notes that matter most with their timecode, what Franco must decide. STATE; commit and push (`git pull --rebase` first). **Stop for Franco.**

## Then (next sessions, not this one)
Authors close the notes → story reel v2 (with the table read re-made where the text changed) → V1: Franco's verdict in `validations.json` (T5r, two scores), script and cast locked. A 3–5 track music shortlist is allowed from V1 (D-33).

## Constraints
- Container: 4 CPU, no GPU; the reel MP4 is ≈ 11.5 min at 540p. Commit between steps.
- Talk to Franco in French, short answers, one image per presentation (D-42). System files in English; channel content in English.
- Never write a key or secret into the repo.

## Acceptance (Franco)
- Notes in `notes.json` from both reviews, each problem → effect → cause with a timecode or line id, none `blocking` from the Braintrust; any `blocking` legal note explained in French.
- `wd-ci` green; skills updated; STATE; summary image; everything pushed.
