# 06_sound (006)
Franco, 2026-12-24: voice + fine, well integrated effects, **no music** (« non les bruitages sont  authoriser.  il doivent etre fin et bien  integrer »).
- `build_plan.py SOUND_DIR` → `sound.plan.json`: the 119 effects kept by `05_production/direction/finesfx.py` (same file, time and level as animatic v5). `sound_plan_fr.md`: the same as a table.
- `SOUND_DIR` = `04_audio/voice.wav` + the effects prepared by `direction/prep_sfx.py` (WAV).
- Mix: `python3 system/sound_v3/mix_v3.py videos/006-openai/06_sound/sound.plan.json SOUND_DIR OUT --video PICTURE.mp4` (−14 LUFS); `measured.json` = the last mix.
- Ambiences `sound/A*.wav` on Drive: made for the first draft, unused.
