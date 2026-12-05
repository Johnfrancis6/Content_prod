# system/sound/ (owner: A4 wd-sound)
Scratch-voice tools for rate tests, previews and the table read. Scratch voices are never published; the final voice is stage 07.
- `qwen_takes.py`: Qwen3-TTS 1.7B Base, ICL clone of a reference, one WAV per script line; writes `takes.json` (line ids, reference sha256, seed, timings) so a take can be made again.
- `rate_check.py`: trims each take, checks every word with faster-whisper `small.en`, measures the rate (script words ÷ (speech + 0.5 s between lines)), and builds the passage at target rates (ffmpeg `atempo`) with `rate.json`.
First run: session 05d (2026-12-05), record in `videos/001-nvidia/04_audio/rate_test_05d.json`.
