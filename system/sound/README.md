# system/sound/ (owner: A4 wd-sound)
Voice tools: scratch voices for rate tests, previews and the table read (never published), and the final voice (stage 07).
- `qwen_takes.py`: Qwen3-TTS 1.7B Base, ICL clone of a reference, one WAV per script line; writes `takes.json` (line ids, reference sha256, seed, timings) so a take can be made again.
- `rate_check.py`: trims each take, checks every word with faster-whisper `small.en`, measures the rate (script words ÷ (speech + 0.5 s between lines)), and builds the passage at target rates (ffmpeg `atempo`) with `rate.json`.
- `table_read.py` (stage 06): Whisper check of every take, layout on the script's timeline (0.5 s gaps, D-40 silences), mixdown, `timeline.json`; `--record` writes `videos/<video>/04_audio/table_read.json` (T2r).
First run: session 05d (2026-12-05), record in `videos/001-nvidia/04_audio/rate_test_05d.json`.
- `spoken.py` (stage 07): the spoken form of a line (lexicon letters and numbers, then every number in words); `qwen_takes.py --spoken-numbers` uses it.
- `final_voice.py` (stage 07): `check` (Whisper WER in canonical words, pitch vs the licensed sample, per take) and `assemble` (best take per line, −16 LUFS blocks, keywords, `04_audio/lines.json` and `blocks.json`, `voice.wav/.mp3`).
First final voice: session 07 (2026-12-06), 001-nvidia, guide `videos/001-nvidia/04_audio/voice_guide.md`.
- `mix_plan.py` (stage 09): spotting pass `events.json` → `06_sound/mix.json` (D-69 skips with reasons, sound codes per event kind, music cues M1–M4, starting gains); first run session 09 (2026-12-06), 206 used / 36 skipped.
- `sfx_synth.py` (stage 09): channel-made detail sounds (16 SFX + computer fans) from numpy noise and damped sines, seeded per event, no third-party licence (LIC-WD-0001); `--catalogue DIR` writes every sound. Franco brings the main sounds (session 09); `mix_plan.py` resolves code-made sounds to LIC-WD-0001 unless a file from Franco is registered for the same code.
- `mix_render.py` (stage 09): `mix.json` → stems (voice unchanged, ambience looped with 0.5 s crossfades, SFX and light sounds, music with ducking under the voice) and the final mix; `--final` sets −14 LUFS by linear gain + 4x-oversampled limiter and measures SO1 on the AAC 320k encode (`--write-measured` writes `mix.json` `measured`). First run session 09c (2026-12-06), 001-nvidia without music: −14.2 LUFS, −2.0 dBTP; ≈ 3 min on 4 CPU.

## French track (006, 2026-12-24)
`french_voice.py gen` → `check` → `french_fit.py` (lines on the English start times, x1.12 at most) → `system/sound_v3/mix_v3.py` with the French voice; subtitles `system/publish/subtitles_fr.py`. Read the Whisper differences: « un possible » is heard « impossible »; names spelled for a French voice in `NAMES`.
