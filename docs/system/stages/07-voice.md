# 07 Voice (first stage of block C)
**Block**: C (runs first, in the background; stage 06 builds the animatic on its timing) · **Gate**: ◆ G2 voice lock (Franco hears the voice inside the full animatic) · **Owner**: A4 (`wd-sound`) · **Franco**: no Colab (measured 2026-12-06, session 07) · **Practice**: P9 (voice first, then picture)

## Goal
Generate the final voice, line by line, from the script locked at G1, then assemble it into timed blocks (D-07). Blocks are timed; words are not (no forced alignment).

## Inputs
`script.json` (locked) · `cast.json` (voice section, reference clips) · `channel/lexicon.tsv` · `channel/narrator/`.

## Outputs
- `04_audio/lines.json`: spoken text, with numbers in words and lexicon applied; take number; Whisper match.
- `04_audio/blocks.json`: block and line start/end times in seconds; timing of the `{{keywords}}` only.
- WAV files in Drive `audio/lines/` and `audio/blocks/`, recorded in `media.json`.

## Tools
- Qwen3-TTS 12Hz 1.7B Base in in-context cloning (ICL) with `ref_text`, **on the session container's CPU in the background** (4 CPU, ≈ 7.3× real time; the whole voice of 001-nvidia with 2–3 takes per line in 3.1 h of compute, measured 2026-12-06). Free Colab stays the fallback if a container gets slower. Code: `system/sound/qwen_takes.py --spoken-numbers` (one folder per seed; the seed is set per line, so a take is made again byte for byte, measured), `spoken.py` (lexicon, then numbers in words), `final_voice.py check|assemble`.
- Whisper (`small.en`, CPU int8), to check each take (WER in canonical words: numbers in words, spelled letters joined, Whisper's known name spellings mapped back) and to time the keywords. Pitch of each take against the licensed sample (librosa pyin): among takes that pass VO1, the nearest to 1 is kept.
- ffmpeg with `loudnorm` / `ebur128` (measured available on 2026-12-04).

## Prohibited
- Generating before G1.
- Using a voice that is not in the licence register.
- Forced alignment or word timing beyond the keywords (D-07).

## On failure
- A failed line is regenerated alone (new take or new seed).
- After 3 failures, A4 proposes a rewording to A2 (a hook line goes back to Franco, D-84 Q4).
- A stopped run resumes where it stopped (`--resume`).

## G2: what Franco hears and decides
The full voice **inside the full animatic** (stage 06), with the flagged lines listed first. Outcome: audio is **locked**.

## Evaluation
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| VO1 | Text accuracy: Whisper word error rate per line | ≤ 3 % (starting guess) | auto (`lines.json` > `wer`, canonical words, `final_voice.py`) — line regenerated if above; value = share of lines at or under |
| VO2 | Voice level per block | −16 LUFS ± 1 | auto (ffmpeg `ebur128`) |
| VO3 | Retakes: lines that needed more than 1 take | ≤ 10 % (starting guess) | auto (`lines.json` > `retake`: the first seed's take did not pass VO1; 2–3 takes per line are made by design) |
| VO4 | Performance: tone matches the tagged tone; no audible artefacts | Franco ≥ 4 / 5; ≤ 5 lines flagged | Franco at G2 |
| VO5 | Throughput: full voice of a 12-min video | ≤ 4 h of CPU compute in one session (starting guess; was 1 Colab session) | auto (`lines.json` > `throughput`: every take made, compute vs audio) |
