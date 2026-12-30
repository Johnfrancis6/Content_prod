# 013, film v3 after the hook
Owner: session 013. Reuses the rig, props and in-page helpers of `../hook_013_v3/` and the drawing kit of `../scenes/`.

1. `lines.py` script → lines; `takes.py` voice takes; `check.py` measures them; `place.py` + `choices.json` place the chosen takes of a section and give the time of each word.
2. `s02.mjs` … `s09.mjs`: one picture module per section, timed on the words (`cast.mjs`: characters and props). `engine.mjs` renders stills or frames.
3. `motion.py`: passages where nothing moves, jumps.
4. `sounds.py`: every effect, ambience and music, tied to a word; `mix.py`: levels, final mix.
5. `assemble.py`: frames + mix → film. `publish.py`: chapters, subtitles, description.

`PLAN.json`: hook video and its length, folders of sounds, sections (id, voice, times), `mix`. A copy is on Drive in `videos/013-blackstone/06_sound/film_v3/`.
