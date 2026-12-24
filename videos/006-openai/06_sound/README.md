# 06_sound (006)
- `build_plan.py` → `sound.plan.json`: the 433 effects of the animatic (same file, same time; level by family), 4 whooshes on whip pans, 38 ambience stretches, 11 music cues. Times come from `../05_production/animatic.json`. `--music` switches the music on (files `MA.*`, `MB.*`); without it the cues stay `pending`.
- `sound_plan_fr.md`: the table in French (`system/sound_v3/plan_fr.py`).
- Sound folder for the mixer = `04_audio/voice.wav` + the effects prepared by `05_production/direction/prep_sfx.py` (WAV) + the ambiences (Drive `videos/006-openai/sound/`; `AC` = 003's courtroom `A4.wav`, from 68 s, 30 s).
- Mix: `python3 system/sound_v3/mix_v3.py videos/006-openai/06_sound/sound.plan.json SOUND_DIR OUT --video PICTURE.mp4`; `measured.json` = the measure of the last mix.
