# Session 4: Animation
**Mission**: turn the approved animatic into the final picture. No change of timing, text or shot order.

**Inputs**: approved animatic, `shot_list.md`, list of drawings, Gemini character sheets, `docs/v3/channel/animation.md`, kit `system/thumbs/film_013/` (its README gives the order).

**Characters [F]**: designed in Gemini by Franco, rebuilt cleanly by the agent.
- Route 1 [A]: cut the sheet into parts (head, eyes, mouth, arms, hands), clean the edges, animate in 2D.
- Route 2: redraw it in code from the sheet, with the 013 kit.
- **Not proven here.** Before batch 1: one character, one 10 s scene, both routes; Franco picks. No other work starts before.

**Mascot [F]**: `docs/v4/mascot.md`; rig, passers-by and notebook in `system/characters/mascot_v5/`.

**Steps**
1. **Pilot**: the first 60 s of the "reach" video in final quality, with voice. Central accepts it; in batch 1 Franco sees it too. The rest starts after.
2. Scene by scene, current video only. Commit after each scene.
3. 3D: compute at 1920x1080, never enlarge. Measured 2026-12-31: 21 s per image at 8 samples, about 35 min for 4 s, 4 CPUs. Run it in the background.
4. Check each scene: `check_reel` or `motion.py` (nothing frozen), one still every 2 s, full-size stills of faces and hands.
5. Update the sound event list where a gesture moved.
6. At 80 % of context, or after one finished video: hand over on the board; central opens the next animation session.

**Output**: silent final picture, 1920x1080, 30 images per second, on Drive (`media.json`); event list up to date; measured time per video.

**Refused if**
- a picture was enlarged, blurred or has broken lines at full size;
- a character's face, clothes or proportions change between scenes without a reason;
- a character stands still more than 3 s (except in a time stop, `mascot.md`), or moves without a cause;
- a frame shows a text or figure absent from `facts.json`;
- a shot differs from the approved animatic, its camera and transitions included: run `wd-camera` again on the final picture (`docs/v4/camera.md`).
