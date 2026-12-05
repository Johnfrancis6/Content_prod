# 06 Table read, story reel and early legal review → V1
**Owners**: A4 (table read), A3 (story reel), A5 (early legal review), Braintrust round 2 (separate session) · **Gate**: ✋ V1 · **Practice**: P2, P3, P5, P11

## Goal
Hear and see the video before anything is built, then fix it while fixing is cheap.

## Inputs
`script.json` · `cast.json` (samples, sheets) · `colour_script.json` · scratch voices.

## Outputs
- **Table read**: the script read with scratch voices, from Gemini TTS or the sample clips. Files go to Drive `audio/table_read/` and are never published.
- **Story reel v1, then v2**: one frame per block, built from `script.json` alone using A3's real components at low quality (540p); estimated timing; colour per section; voice clips of the cast; sensitive facts highlighted. Delivered as an MP4 plus an HTML board.
- **Records in Git** (formats.md): `04_audio/table_read.json` (A4: every line on the timeline with its Whisper match, flags with a verdict, the running time) and `05_production/storyreel.json` (A3: each block's time and still, the render).
- **Notes** in `notes.json` from the Braintrust (round 2, on the reel and the table read) and from A5's early legal review (attributed allegations, real people, logos, documents, rights).
- From V1 on (D-33): A4 may shortlist 3–5 music tracks, without placing or editing them.

## Prohibited
- The Braintrust imposing a solution. Its notes are `major` or `minor`, never `blocking` (P3).
- Final voices before V1.

## V1: what Franco sees and decides
- The plan, the script, the cast (sheets and samples), the colour script and story reel v2.
- Every refused note, and every `major` note closed with its proof.
- The diff since his last look.
- Outcome: script and cast are **locked**.

## Done when (blocking)
- No `blocking` note is open (legal or fact).
- Franco has recorded his V1 verdict in `validations.json`.

## Evaluation
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| T1r | Story reel coverage: blocks with a frame and a time | 100 % | auto (`05_production/storyreel.json`: blocks of `script.json` with a still and `to_s` after `from_s`) |
| T2r | Running time | 600–720 s | auto (`04_audio/table_read.json` > `running_time_s`, measured on the table read; before it exists, `script.json` > `est_duration_s`) |
| T3r | Notes loop: Braintrust and legal notes closed or refused before V1 | 100 % | auto (`notes.json`) |
| T4r | Legal: `blocking` legal notes open at V1 | 0 | auto — blocking |
| T5r | V1 scores: clarity of the central question and its answer; pull of the story | Franco ≥ 4 / 5 on each | Franco at V1 (2 scores) |
