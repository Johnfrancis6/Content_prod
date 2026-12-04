# 07 Voice → V2
**Owner**: A4 (`wd-sound`) · **Franco**: runs the Colab notebook · **Gate**: ✋ V2 · **Practice**: P9 (voice first, then picture)

## Goal
Generate the final voice, line by line, from the locked script, then assemble it into timed blocks (D-07). Blocks are timed; words are not (no forced alignment).

## Inputs
`script.json` (locked) · `cast.json` (voice section, reference clips) · `channel/lexicon.tsv` · `channel/narrator/`.

## Outputs
- `04_audio/lines.json`: spoken text, with numbers in words and lexicon applied; take number; Whisper match.
- `04_audio/blocks.json`: block and line start/end times in seconds; timing of the `{{keywords}}` only.
- WAV files in Drive `audio/lines/` and `audio/blocks/`, recorded in `media.json`.

## Tools
- Qwen3-TTS Base in in-context cloning (ICL) with `ref_text`, on free Colab, launched by Franco (validated by T1).
- Whisper, to check each line and to time the keywords.
- ffmpeg with `loudnorm` / `ebur128` (measured available on 2026-12-04).

## Prohibited
- Generating before V1.
- Using a voice that is not in the licence register.
- Forced alignment or word timing beyond the keywords (D-07).

## On failure
- A failed line is regenerated alone (new take or new seed).
- After 3 failures, A4 proposes a rewording to A2.
- The notebook resumes where it stopped.

## V2: what Franco sees and decides
The full voice, block by block, with the flagged lines first. Outcome: audio is **locked**.

## Evaluation
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| VO1 | Text accuracy: Whisper word error rate per line | ≤ 3 % (starting guess) | auto — line regenerated if above |
| VO2 | Voice level per block | −16 LUFS ± 1 | auto (ffmpeg `ebur128`) |
| VO3 | Retakes: lines that needed more than 1 take | ≤ 10 % (starting guess) | auto (`lines.json`) |
| VO4 | Performance: tone matches the tagged tone; no audible artefacts | Franco ≥ 4 / 5; ≤ 5 lines flagged | Franco at V2 |
| VO5 | Throughput: full voice of a 12-min video | ≤ 1 Colab session (assumed until T1) | log |
