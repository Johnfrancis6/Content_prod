# 04_audio/fr: the French audio track of 006
Franco, 2026-12-24 15:17 UTC (coordination session): « Lancer voix française » (current texts, he judges by ear).
- Text `02_story/script_fr_voice.md` → `system/sound/french_voice.py gen` (seeds 1235, 77, 4242; Drive `04_audio/takes/fr_<seed>/`), `check` (Whisper small, French) → `system/sound/french_fit.py … --least L12.01.02=7.0` → `lines_fr.json`, `words_fr.json`, Drive `voice_fr.wav`.
- Mix: `sound.plan.json` with `voice_fr.wav`, effects -0.5 dB (its peak sits 0.5 dB higher), `system/sound_v3/mix_v3.py` → `measured_fr.json`. Drive: `006-openai_audio_fr.m4a` (track for YouTube, 855.7 s, -14.0 LUFS, -1.4 dBTP), `006-openai_FR_ecoute.mp4` (English picture + French track, to listen).
- Subtitles: `system/publish/subtitles_fr.py` → `07_publish/subtitles_fr.srt`.
- Lines of men: narrator lowered 1.5 semitones, as in English. On-screen texts stay in English.
