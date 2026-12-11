# 06 Animatic (story reel), story notes and early clearance → G2
**Block**: C (voice + animatic, 1–2 sessions; stage 07 runs first) · **Gate**: ◆ G2 voice lock · **Owners**: A3 (animatic), Braintrust round 2 and A5 early clearance (independent subagents), A4 (optional table read) · **Practice**: P2, P3, P5, P11

## Goal
See and hear the whole video, with its final voice, before anything is built for good, then fix it while fixing is cheap. In pipeline v2 (D-84 Q1) the animatic is made **after** the voice (stage 07), on its real timing, so Franco judges it once, in full, with the voice.

## Inputs
`script.json` (locked at G1) · `blocks.json` and the voice blocks (stage 07) · `cast.json` (samples, sheets) · `colour_script.json`.

## Outputs
- **Table read** (optional in pipeline v2): the script read with scratch voices before G1, only if Franco or A4 asks for it. Files go to Drive `audio/table_read/` and are never published.
- **Animatic (story reel)**, one version shown to Franco: at least one frame per beat, built with A3's real components at low quality (540p) on the **real voice timing** (`blocks.json`), with the final voice; colour per section; the acting pass (what the character wants, 3 key poses, one reaction) and the shot vocabulary already visible (look v2, card 08 "Look v2 and shot vocabulary", bible §6: shot size + one camera move per shot, ≥ 1 close-up per dialogue scene, hold on impact); sensitive facts highlighted. Delivered as one full-length MP4 (rendered by segment, `-ss/-t`) plus an HTML board.
- **Records in Git** (formats.md): `04_audio/table_read.json` (A4: every line on the timeline with its Whisper match, flags with a verdict, the running time) and `05_production/storyreel.json` (A3: each block's time and still, the render).
- **Notes** in `notes.json` from the Braintrust (round 2, on the animatic) and from A5's early clearance (attributed allegations, real people, logos, documents, rights), both run as independent subagents inside block C, before G2.
- From G1 on (D-33): A4 may shortlist 3–5 music tracks, without placing or editing them.

## Prohibited
- The Braintrust imposing a solution. Its notes are `major` or `minor`, never `blocking` (P3).
- Showing Franco a summary image instead of the animatic (D-84 Q1).

## G2: what Franco sees and decides
- The animatic **in full, with the final voice** (≈ 11 min), before any verdict (D-83 list: no approval on a summary image).
- The voice lines flagged by stage 07 first; every refused note, and every `major` note closed with its proof; the diff since G1.
- Outcome: **one score and one sentence**; voice and animatic are **locked** (audio locked, as V2 for 001). A line Franco rejects is regenerated alone; a hook line goes back to him.

## Done when (blocking)
- No `blocking` note is open (legal or fact).
- Franco has recorded his G2 verdict in `validations.json`.

## Evaluation (evaluation v2, D-84 Q2)
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| T2r | Running time (one runtime row: the plan's estimate is in P1) | 600–1020 s (D-88) | lint (`04_audio/table_read.json` > `running_time_s`; before it exists, `script.json` > `est_duration_s`), non-blocking |
| T5r | Story at the gates: G1 = clarity of the central question and its answer, model sheets, colour (ex R5, S6, CA4); G2 = Franco watched the animatic in full on the final voice (yes / no, ex T1r) and its pull | Franco ≥ 4 / 5 at each gate | Franco, eye and ear at G1 and G2, one score + one sentence each |
