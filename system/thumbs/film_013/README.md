# 013, film v3 after the hook
Owner: session 013. Reuses the rig, props and in-page helpers of `../hook_013_v3/` and the drawing kit of `../scenes/`.

1. `lines.py` script → lines; `takes.py` voice takes; `check.py` measures them; `place.py` + `choices.json` place the chosen takes of a section and give the time of each word.
2. `s02.mjs` … `s09.mjs`: one picture module per section, timed on the words (`cast.mjs`: characters and props). `engine.mjs` renders stills or frames.
   `decor.mjs` (2026-12-30, Franco: « Enrichir les décors »): rooms, windows, furniture, streets, lights. Each shot: a real place in three depths, one light (`D.ray`, `D.dim` with light holes, `glow`), objects that say something, one living detail (`more: (t, a, e)` runs after `frame`). Constants of a module are not visible inside `frame` or `more`.
3. `motion.py`: passages where nothing moves, jumps.
4. `sounds.py`: every effect, ambience and music, tied to a word; `mix.py`: levels, final mix; `join.py`: hook sound + body, a shorter hook keeps its tail.
5. `assemble.py`: frames + mix → film. `publish.py`: chapters, subtitles, description.

`PLAN.json`: hook video and its length, folders of sounds, sections (id, voice, times), `mix`. A copy is on Drive in `videos/013-blackstone/06_sound/film_v3/`.
