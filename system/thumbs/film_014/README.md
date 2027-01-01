# 014, the voice (session 5, pass 1, 2027-01-01)
Adapted from `../film_013/`: reads `script.json`, keeps the hook and every speaker, whole film in one file.

Install (tested): venv Python 3.13 with `uv`; `torch==2.11.* torchaudio==2.11.*` from download.pytorch.org/whl/cpu, then `sox==1.4.1`, `qwen-tts==0.1.1 faster-whisper==1.2.1 librosa soundfile scipy pyloudnorm`. Models from Hugging Face: Qwen3-TTS-12Hz-1.7B-Base, faster-whisper-small.en. Clips: Drive `channel/narrator/`.

1. `lines.py VIDEO LINES.json`: script → lines. `choices.json` > `say`: another spelling for the voice only.
2. `WD_DTYPE=bf16 BATCH=9 takes.py LINES.json CLIPS TAKES SEED,SEED [IDS]`: takes, saved one batch at a time.
3. `check.py LINES.json TAKES [SHARD/SHARDS]`: words heard, pace, ending, room, pitch. A figure is read a second time with digits forbidden: Whisper writes "$66" for "sixty-six" too.
4. `place.py VIDEO LINES.json TAKES OUT`: best take (or `choices.json`), pauses, characters 4 % higher, times → `04_audio/lines.json`, `words.json`, `blocks.json`, `OUT/marks.json`.
5. `verify.py VIDEO voice.wav OUT.json [SHARD/SHARDS]`: second reading, on the finished file.

Measured here (4 CPU): `bf16` 1.4 to 2.3 s of computing per second of voice, `f32` 3.2 on the same batch; only on a CPU with `amx_bf16` (`lscpu`). Shards 0/4 to 3/4 at the same time, `THREADS=1`: about a minute for the film.
