# Session 3: Hook, kit, film sheet
**Mission**: fix the look and the level of the film before the blocks: a 5 s sample, the sheet of the whole film, the finished hook, the missing common parts, the opening picture of every block. Then close.

**Read**: the board of the video; `script.md`; `words.json`; `system/cinema/README.md`; `docs/v4/camera.md`; `docs/v4/mascot.md`.

**Steps, in this order**
1. **Sample, 5 s [F]** (D-182): the riskiest character and place of this film, moving, with the voice. Nothing else is drawn before central, then Franco, has seen it. Refused: a new 5 s sample, not a longer one.
2. **Film sheet**: one small still per shot of the whole film, made with the kit (blocking, not finished), with time and one line: what it must make understood. The peaks (D-181) and the last 8 s kept free for the end screen are marked on it. It replaces the animatic.
3. **Hook finished**, silent picture final before its sound is mixed.
4. **Common parts**: only what two blocks or more use.
5. **Openings**: for each block, set, cast and camera of its first second, in final quality: `05_production/<block>/first.jpg` and its code. The previous block ends on it; nobody waits for anybody.
6. `05_production/continuity.md`: clothes, places, light, per block.

**To central, two messages**: the sample; then sheet + hook. Franco approves both together (gate V3).

**Refused if** the sample is longer than 5 s; `check.mjs` or `wd-camera` finds a point with no written reason; a peak or the end screen is missing from the sheet; a block has no opening picture; the hook does not show the title's promise in 30 s.
