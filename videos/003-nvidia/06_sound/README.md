# 06_sound — 003-nvidia sound (block D session 2, card `docs/v3/channel/sound.md`)

- `build_plan.py` → `sound.plan.json`: every sound place, timed from `../05_production/animatic.json` (whips, shakes, fx pop-ins, walk heel strikes at t0 + 0.21 + k/1.9 s, elements), never by ear. 33 lines, 96 events: 13 music cues (J1 optional jingle, M1–M12, one per story turn, cut on the 3 impacts), 4 ambiences, 16 effect lines.
- `sound_plan_fr.md` (from `system/sound_v3/plan_fr.py`): the table Franco answers, one file per line in Drive `inbox/sounds/003-nvidia/`.
- `sons_ou_chercher_fr.md`: for Franco, which platform (licence) and English search keywords for each line; copy in Drive `inbox/sounds/003-nvidia/`.
- `make_voice.py SOUND_DIR` → `voice_full.wav`: `voice.wav` at the picture's audio offset (3.0 s) + the three anchor clips (`05_production/direction/meta.json`).
- Mix: `python3 system/sound_v3/mix_v3.py videos/003-nvidia/06_sound/sound.plan.json SOUND_DIR OUT --video 003-nvidia_final_v4_1080p.mp4`; `measured.json` copied here; stems and mix on Drive `videos/003-nvidia/06_sound/` (`media.json`).
- Dry run 2026-12-18 (voice only, no files yet): −14.0 LUFS, −1.4 dBTP, 58 s on 4 CPU; looping of short music checked with a test tone.
