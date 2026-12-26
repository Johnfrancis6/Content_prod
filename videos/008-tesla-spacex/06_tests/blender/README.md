# Blender trials (2026-12-25)
Asked by Franco: "telecharge blender et essai quel animation". Trial only, silent. **Closed: Franco stays in 2D (N0013).**

| Script | Shot | Look |
|---|---|---|
| `shot1_too_slow.py` | Musk offers himself a handshake, both sides pull away | 3D toy |
| `shot2_closed_door.py` | The door shuts on Musk, the camera flies over the wall to the two committees | 3D toy, one continuous move |
| `shot3_no_deal.py` | The NO DEAL stamp comes down, car and rocket jump | flat colours, black outlines |

`lib.py`: 3D version of the channel's Musk sticker, props (generic car and rocket, no logo), motion helpers, render.

## Run
Python 3.13, outside the repo: `python3 -m venv v && v/bin/pip install bpy==5.3.1` (about 10 s), then
`v/bin/python shot1_too_slow.py <outdir> 1280 8 [frames]` (width, samples; frames as `4,30` or `0-107`).

## Measured on the cloud machine (4 CPUs, no graphics card)
- Eevee (Blender's fast engine): about 7 s per 720p frame for a bare cube, so not usable here. Cycles was used.
- Cycles, 8 samples, 1280x720, per frame: shot 1 10.7 s, shot 2 9.6 s, shot 3 (outlines) 4.7 s. All three: 348 frames, 14.5 s of video, 50 min.
- So 2 to 4 min of computing per second of video at 720p. By proportion (not measured), a 10-minute video would take about 34 h.
- Renders: Drive `videos/008-tesla-spacex/06_tests/blender/` (`media.json`); `008_essais_blender.mp4` = the three in a row.

The shots are illustrations: the handshake is a gag, not an event. Shot 2's room and members are invented and anonymous.
- `chair3d.py` (S03, 80 frames) and `vote3d.py` (S10, 86 frames): 3D passages of animatic v2 (D-136), `python chair3d.py OUT 960 6`; about 5 s per frame alone on 4 CPUs.
