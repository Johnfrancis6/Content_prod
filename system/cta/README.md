# Calls to subscribe (trial, 2026-12-26, waiting for Franco)
First call: the channel's student (D-78) in 3D with black outlines, over the scene. Second call: four icons, then the channel picture with "+1".

| File | Role |
|---|---|
| `student.py` | the student in Blender (`bpy==5.3.1`, Python 3.13), transparent frames: `python student.py s 1280 8 0,2,4,…,142` |
| `lib.py` | copy of the 008 Blender toolkit |
| `cta.html`, `cta.js` | button, hand, icons over a background image (`bg34.png`, `bg380.png`): `node cta.js 1` or `2` → frames in `o1`, `o2` |
| `mix.sh` | frames + sounds (`snd/*.mp3`) → mp4 |

Run in a folder outside the repo with the four files, `s/`, `snd/` and the backgrounds. Measured on 4 CPUs: 4 to 5.5 s per 1280x720 frame, one drawing every 2 frames. No voice yet: the text in the picture stands for it.
Renders, sounds, student frames and backgrounds: Drive `channel/cta/v1/`.
