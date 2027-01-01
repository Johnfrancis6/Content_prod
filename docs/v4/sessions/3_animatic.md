# Session 3: Animatic
**Mission**: decide every shot, camera move and rhythm, on the real voice, before anything is finished.

**From D-174 (2027-01-01)**: this card is used per block: one session stages, draws and animates its block, with `4_animation.md`. The full-length animatic in simple drawings is no longer made. `docs/v4/camera.md` wins where they differ.

**Inputs**: approved script with its changes; final voice and word times (`04_audio/words.json`); character sheets (or a grey stand-in at the same size if a sheet is late); `docs/v4/camera.md` **(transitions and camera [F])**; `docs/v3/channel/animation.md` (sizes, timing), where `camera.md` says nothing.

**Rules**
- Each shot has one reason: show, bring closer, reveal, or make react [A]. Write it.
- A film genre the public knows per sequence (investigation, heist, trial, kitchen) [A].
- A place is understood in one second: a real place, three depths, one light. No metaphor to decode [F].
- Someone acts in every shot: wants something, reacts (D-148). The camera is not the only thing moving.
- Mascot (`docs/v4/mascot.md` [F]): role readable by one garment or prop; to camera (wink, time stop) where the script marks it.
- **3D [A]**: objects and mechanisms only, 3 shots of 4 s at most per video, each marked with its reason.
- No subscribe pop-up outside the line of the script.
- Leave the last 10 to 20 s free for the end screen.

**Steps**
1. `05_production/shot_list.md`: number, time in, time out, size, camera, who does what to which object, reason, 2D or 3D.
   With it, `05_production/transitions.json`: every passage, its type, link and reason (`camera.md`).
2. Watch it **without sound**: write what is understood. Fix the shots that say nothing.
3. Draw simply, move the real camera: `system/thumbs/film_013/engine.mjs` (copy the folder to `film_<NNN>/`). Full length with the voice, 960x540, on Drive.
4. `views/animatic_fr.md` for Franco: link, 3 points to look at, known weak points.

**Output**: shot list, animatic with voice, sound event list (time, action, object) for the sound session, list of drawings needed by animation (each character, view, expression, prop, set).

**Refused if**
- an animatic has no real voice, or its length differs from the voice;
- a shot has no reason or nobody acts for more than 3 s without a purpose written down;
- the story is not understood without sound;
- a list for the next sessions is missing;
- `wd-camera` with the plan finds a point to correct, or the contact sheet of the passages (last picture, first picture) is missing.
