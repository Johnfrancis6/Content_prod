# Rate test, session 05d (A4, D-52, D-54) — measured 2026-12-05

Session 05d rate test (A4, D-52, D-54), measured 2026-12-05. Scratch voices, never published.

- **Passage**: script v4 L08.02.01-L08.03.01 (S08 'The bedroom', 9 narrator lines, 108 script words, one written year '2012', 4 names).
- **Model**: Qwen/Qwen3-TTS-12Hz-1.7B-Base (qwen-tts 0.1.1, CPU float32, seed 1234).
- **Reference**: `channel/narrator/NARRATOR_sample.mp3` (sha256 `e68066f852e6b4c6…`, 18.96 s, 180.4 wpm), transcript = its sample text in `narrator.json`.
- **Rate definition**: script words (script.json counts) / (takes trimmed of edge silence at -45 dB + 0.5 s between lines) x 60. This is the rate est_duration_s assumes (it adds only the D-40 silences). The old 190 basis was a speech-only rate inside 41-50-word takes; speech-only rates are given for comparison.
- **Native speed setting**: qwen-tts 0.1.1 generate_voice_clone (Base model) takes text, language, voice_clone_prompt and sampling settings only; instruct exists for the CustomVoice and VoiceDesign models, not Base (source read 2026-12-05). Native slowing measured here: a reference slowed with ffmpeg atempo 0.85 (22.3 s, 153 wpm) makes the clone speak about 13 % slower.
- **Takes and full JSON** (with Whisper transcripts): wddrive:videos/001-nvidia/previews/rate_05d/ (takes_ref1.00/, takes_ref0.85/ with takes.json, passages/, rate_ref*.json, ref_0.85.wav). Tools: system/sound/qwen_takes.py, system/sound/rate_check.py.

| Run | speech only (wpm) | with 0.5 s gaps (wpm) | passage (s) | CPU (s) for audio (s) |
|---|---|---|---|---|
| reference as recorded | 181.1 | 162.9 | 39.78 | 296.5 for 36.48 |
| reference slowed atempo 0.85 | 157.8 | 143.8 | 45.06 | 401.6 for 41.76 |

Candidates Franco hears (each built from the run whose native rate is closest, so the stretch stays within ±5 %):

| File | source | atempo | seconds | measured wpm | Whisper match |
|---|---|---|---|---|---|
| `docs/previews/rate_passage_170.mp3` | reference as recorded | 1.0435 | 38.19 | 169.7 | 0.944 |
| `docs/previews/rate_passage_160.mp3` | reference as recorded | 0.9821 | 40.4 | 160.4 | 0.954 |
| `docs/previews/rate_passage_150.mp3` | reference slowed 0.85 | 1.043 | 43.25 | 149.8 | 0.958 |
| `docs/previews/rate_passage_140.mp3` | reference slowed 0.85 | 0.9735 | 46.19 | 140.3 | 0.958 |

Hook previews, same definition (99 script words; gaps between lines as built):

- `docs/previews/hook_preview.mp4 (session 05b, judged too fast, D-54)`: 176 wpm speech only, 0.3 s gaps → **167.4 wpm**.
- `docs/previews/hook_preview_v2_160.mp4`: 161 wpm speech only, 0.6 s gaps → **146.3 wpm**.
- `docs/previews/hook_preview_v2_150.mp4`: 150 wpm speech only, 0.6 s gaps → **137.9 wpm**.

All match < 1 are spellings of names by Whisper (Krzyzewski, Sitskever, Jeffrey) or 'GTS 580s' for 'GTX 580s' (lexicon: G T X): every word is said.
