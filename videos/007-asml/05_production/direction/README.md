# direction/ (007)
The director's files. `lib.py` = short helpers; `s01.py` … `s15.py` = one per section, every arrival placed on a word (`b(line, "word", offset, n)`, times in `../../04_audio/words.json`). `python3 build.py` writes `S01.json` … then runs `system/v3/make_shots.py` → `../animatic.json`, `../shot_list.md`, `../checks/keywords.tsv`. Edit the `.py`, never the `.json`.
`autosfx.py` places the temporary effects; `meta.json`: look and `autoact`. 007's own objects and sets: `system/remotion/src/v3/ext007.tsx`.
