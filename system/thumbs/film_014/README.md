# 014, the voice (session 5, pass 1, 2027-01-01)
Adapted from `../film_013/`: reads `script.json`, keeps the hook and every speaker, whole film in one file.

Install (tested): venv Python 3.13 with `uv`; `torch==2.11.* torchaudio==2.11.*` from download.pytorch.org/whl/cpu, then `sox==1.4.1`, `qwen-tts==0.1.1 faster-whisper==1.2.1 librosa soundfile scipy pyloudnorm 'numba>=0.61' 'llvmlite>=0.44'` (without the last two, uv picks an old numba that refuses Python 3.13, 2027-01-02). Models from Hugging Face: Qwen3-TTS-12Hz-1.7B-Base, faster-whisper-small.en. Clips: Drive `channel/narrator/`.

`choices.json` of a video: `videos/<id>/04_audio/choices.json` (014: beside the scripts).

1. `lines.py VIDEO LINES.json`: script → lines. `choices.json` > `say`: another spelling for the voice only.
2. `WD_DTYPE=bf16 BATCH=9 takes.py LINES.json CLIPS TAKES SEED,SEED [IDS]`: takes, saved one batch at a time.
3. `check.py LINES.json TAKES [SHARD/SHARDS]`: words heard, pace, ending, room, pitch. A figure is read a second time with digits forbidden: Whisper writes "$66" for "sixty-six" too.
4. `place.py VIDEO LINES.json TAKES OUT`: best take (or `choices.json`), pauses, characters 4 % higher, times → `04_audio/lines.json`, `words.json`, `blocks.json`, `OUT/marks.json`.
5. `verify.py VIDEO voice.wav OUT.json [SHARD/SHARDS]`: second reading, on the finished file.

Measured here (4 CPU): `bf16` 1.4 to 2.3 s of computing per second of voice, `f32` 3.2 on the same batch; only on a CPU with `amx_bf16` (`lscpu`). Shards 0/4 to 3/4 at the same time, `THREADS=1`: about a minute for the film.

Times of the words (2027-01-02): figures are timed from the reading in letters (`check.py`); after a silence, a word starts where the sound starts again (`snap` in `place.py`): Whisper put it up to 0.25 s late.

# 014, the animatic (session 3, 2027-01-01)
`plan.mjs` is the only master: 95 shots, camera, passages, actions, sounds. Everything else reads it.

1. `node paper.mjs`: writes `05_production/shot_list.md`, `transitions.json`, `sound_events.md`.
2. `CAM=track.json node engine.mjs -`, then `system/bin/wd-camera track.json --plan …/transitions.json`: must say 0 to correct.
3. `node engine.mjs OUT all 5` (or `a-b`, `t,t,…`, `cuts`): pictures, 30/s. `W=1920` for full size.
4. `film.py film OUT voice.flac film.mp4`, `film.py cuts sheet.jpg WORK` (last | first picture of each passage), `film.py watch OUT PREFIX 3` (silent reading).
5. Frozen passages and jumps: `../film_013/motion.py OUT CUTS`.

`base.mjs` helpers and props · `cast.mjs` people and roles · `sets.mjs` places used twice · `s01.mjs` (chapters 1, 2), `s03.mjs` (3), `s04.mjs` (4, 5), `s06.mjs`, `s07.mjs`, `s08.mjs` · `worlds.mjs` the list of places, the page turn and the fade. Camera: `[zoom, x, y]` still, `[[t, zoom, x, y], …]` moving, `drift` a slow push-in (1.2 % a second) towards `to`. Lips follow `words.json` (`talk`). To draw: `05_production/drawings.md`.

`hook_cues.json`: sound of the hook, same data as `videos/014-uber-price/06_sound/hook_plan.md`, for the mix (times in seconds of the voice, file = Freesound id on Drive).

`hook_mix.py SOUNDS_DIR VOICE.wav SILENT.mp4 OUT`: voice, music, rain and effects of the hook on its picture (about 17 s); `hook_cues.json` is its only table.
