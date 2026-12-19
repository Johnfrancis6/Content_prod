# Card — sound (v3, session 16)

How a v3 video sounds and who does what. Built on the shot grammar of `docs/v3/channel/animation.md` (D-93). Decision **D-94** (Franco, 2026-12-14).
Code: `system/sound_v3/` (`plan_fr.py`, `mix_v3.py`). Lessons: `channel/sound_lessons.md` (read first). Research: `docs/v3/channel/sound_research_fr.md`.

## Who does what (Franco, 2026-12-14; amended 2026-12-19, D-98)
- **D-98**: Franco brings **3 main music tracks** per video (reused across the story turns); the **agent finds the effects and ambiences** (free libraries of recorded sounds, CC0 or equivalent, licence read on each sound's own page); never code-made. The bullets below hold for music.
- **Franco brings every sound** (music, ambience, effects). The agent does **not** search, generate or pick sounds.
- **Light sound**: a few necessary effects (stamp, break, …), playful sounds on Franco's playful moments, some background music. Franco gives his point of view; the agent translates it to the scene and context.
- **The agent spots and mixes**: it writes where each sound goes, Franco drops his files, the agent places them, sets the levels and mixes to the target, then shows him the result.

## Block D session 3, step by step
1. Read `channel/sound_lessons.md`, the shot list and the voice (`lipsync`/line times).
2. Write `06_sound/sound.plan.json`, one event per place a sound goes (rules below); run `plan_fr.py` → `06_sound/sound_plan_fr.md`. Each line: **id, time, place/shot, what happens on screen, sound wanted, length, level, file name** (`M1.wav`, `W1.wav` …). Repeated sounds (steps, notes counted) are one line, one file, placed at every hit.
3. Create Drive `inbox/sounds/<video>/`; send Franco the table in French; ask for one file per line and its **source** (his own recording, YouTube Audio Library, a site + licence).
4. When the files are there: `rclone copy` them next to the voice, run `mix_v3.py plan SOUND_DIR OUT --video picture.mp4`; a missing line is left silent unless he says otherwise. Register each file's source and licence in `channel/licences.json` (Franco's own recording: one `LIC-FR` entry).
5. Show Franco the mix (link + measured loudness); score 1–5 + one sentence. Every remark about taste → one line in `sound_lessons.md`; a repeated one changes this card.

## Where sounds go (defaults; a scene may break one and say why)
| Layer | Where | Level (relative to the voice) |
|---|---|---|
| **Music** | one cue per story turn; **cut** on reveals and impacts (silence during the 0.6–1 s hold, D-93); a new cue may enter on a whip pan | −15 LU under the voice, +7 LU in voice gaps ≥ 0.6 s |
| **Ambience** | one per place, under the whole place; changes during the whip pan (0.3 s) | −25 to −27 LU, −3 dB under the voice |
| **Gestures** (realistic, quiet) | key gestures only: typing, signing, handshake, counting notes, stamp, chair, steps on screen | −17 to −23 dB of peak |
| **Comic symbols** (soft cartoon) | one small sound per symbol (?, sweat, anger, idea), on its pop-in (+0.02 s) | −12 to −14 dB |
| **Whip pan** | always one whoosh, centred on the whip | −9 dB |
| **Impact + shake** | one low hit, ≤ 1 per scene; the music stops there | −5 dB |
No sonic signature for now (the dime sounds stay unused; ask again later).

## Mix (measured on the test scene, 2026-12-14)
- Ducking: voice activity from the voice stem (20 ms RMS > −45 dBFS); attack 0.15 s with look-ahead, release 0.6 s.
- Target **−14 LUFS integrated, true peak ≤ −1 dBTP** (secondary sources; no official YouTube page found). Linear gain, then 4x-oversampled limiter.
- Test scene (40 s): −14.1 LUFS, −1.3 dBTP on the AAC 320k file; mix in ≈ 11 s on 4 CPU; 0 API calls. Stems written for any later fix.
- Check before showing: each event lands on its picture moment (the times come from the shot list and the acting code, not by ear); a steady ambience segment (no loud one-off noise).

## Files
| What | Where |
|---|---|
| Plan, table, mix report | Git `videos/<id>/06_sound/` (`sound.plan.json`, `sound_plan_fr.md`, `measured.json`) |
| Franco's sounds | Drive `inbox/sounds/<video>/`, then `videos/<id>/sound/` |
| Stems, mix, final | Drive `videos/<id>/06_sound/`, `final/final.mp4` (`media.json`) |
Example: `system/sound_v3/scene_test.plan.json` → `docs/v3/channel/sound_test_plan_fr.md` (15 lines, 35 events).

## Ask Franco
The sound table (his files), then the mix: link, score 1–5, one sentence. Nothing else: the levels and placements are the agent's job.
