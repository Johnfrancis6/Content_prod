# The three Shorts of 013 (vertical, 1080x1920, 30 fps)

Taken from the scenes Franco chose (2026-12-30) and staged again for the phone; nothing is a crop of the film's frames: the sets are drawn again, vertical.

| File | Content |
|---|---|
| `shorts.mjs` | per Short: parts of the voice, headline, time of the subscribe pill, cover, and per shot the vertical camera, moved characters, foreground and floor |
| `engine.mjs` | draws the frames (`all`, times, `from-to`), the words on screen, the cover (`cover`), the subtitles (`srt`) |
| `plan.mjs`, `mix.py` | sound from the stems of `hook_013_v3/mix.py` and `film_013/mix.py`, cut like the picture, plus one bed of `3_playful` and the subscribe sounds |

Rules used: action between y 290 and 1210 and left of x 940; words at y 1300; only set dressing lower. A sentence that is cut from the voice lets the picture glide (`knots`), never jump. `CONF.json` = `{hook, s02, logo}` (the two `times.json` and `channel/branding/profile_800.png`).
Order: `engine.mjs` frames → ffmpeg (crf 16) → `plan.mjs` → `mix.py` → mux. About 3 minutes per Short on 4 cores.
