# direction/ (006)
The director's files. `lib.py` = short helpers; `s01.py` … `s14.py` = one per section (characters, objects, hands on objects, shots, on the voice's line times). `python3 direction/build.py` writes `S01.json` … then runs `system/v3/make_shots.py` → `../animatic.json` and `../shot_list.md`. Edit the `.py`, never the `.json`.
`meta.json`: look `sticker3` (D-116). Labels in `ov` are in screen px, everything else in station px (1920 × 1080, floor ≈ y 940).
