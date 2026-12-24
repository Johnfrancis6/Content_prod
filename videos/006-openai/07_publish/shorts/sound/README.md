# 07_publish/shorts/sound — voice and sound of the 006 Shorts

- `make_short.py voice S1 WORK TAKES…`: best take per line → `WORK/S1/voice.wav`, measured timing in `system/remotion/src/shorts/Short006S1.timing.json`, `takes.json` (take, word error rate, words heard).
- `make_short.py plan S1`: `S1.plan.json`, every sound timed from the same cues as the scenes.
- Mix: `python3 system/sound_v3/mix_v3.py videos/006-openai/07_publish/shorts/sound/S1.plan.json SOUND_DIR OUT --video S1.mp4`.
- Voices: narrator clips `channel/narrator/`, cloned with `system/sound/qwen_takes.py`. Sounds: recorded (D-98), `channel/licences.json`; the 7 new ones on Drive `videos/006-openai/07_publish/shorts/sounds/`, the others in `videos/003-nvidia/06_sound/sounds/` (read only).
