# bakery3d: 2D people in a lit 3D set
Trial asked by Franco on 2026-12-27 ("Faire l'essai 3D"), scene S04 of 009 (4:01.3 to 4:13.4): same people, voice and camera moves, new set. **Not adopted: waiting for his answer.** No film uses it.
- `set.py`: the bakery, own design (Blender `bpy` 5.3.1, `pip install bpy==5.3.1`): `python3 set.py OUT back|counter 3600 20` gives one still per plate (transparent for the counter).
- `Trial.tsx`: Remotion puts the plates, the people (warm edge on the oven side, soft shade on the other), shadows, fire light, dust in the sun. The camera is the usual 2D one with parallax: the set does not turn.
- `npx remotion bundle src/review/bakery3d/Trial.tsx --out-dir B --public-dir EMPTY`, copy the two PNG into `B/public/`, then `npx remotion render B Bakery3D out.mp4`. Sound: cut from the final video of 009.
Clip and the two plates: Drive `channel/style/trials/bakery3d_2026-12-27/`. Measured here (4 cores): the set about 4 min 20 s once (back 3 min 17 s, counter 1 min), then 12 s of film in 51 s.
