# Handover — session 15, animation base v3 (2026-12-14)

## Done (evidence)
- Proposal (shot grammar, timing, tempos, cost) → Franco: "OK, construis"; picks: characters at 30 i/s after seeing both versions, characters always bright, no signature for now (**D-93**).
- Camera module `system/remotion/src/camera/camera.tsx`: `SIZE`/`frame`/`twoShot`, `push`/`move`/`camKeys`/`shake`, `Shot[]` + `edit()` (cut, whip pan 0.3 s with horizontal blur), `checkShots()`, `<Camera>` + `<Layer depth>` (parallax; zoom reaches the characters through `CameraZoom`), `actTime()` (on twos).
- Points 5–9 in `system/remotion/src/characters/`: `views.tsx` (profile, back), `actions.ts` (typing, signing, counting, handshake + `shakeGap`, seated/`sitDown`, `runPath`, `jump`), `sets.tsx` (Desk, Chair, Lectern), `symbols.tsx` (question, exclaim, sweat, anger, stars, idea), dollar eyes (`greedy`), outfits tux and gown, `variants` + `byId(id, variant)` (ceo, investor, founder), `propL`, 6 new poses. Check sheet `PointsSheet`.
- Base look unchanged: `check_sheets.py` 8/8 at 99 dB (no version bump needed).
- Test scene `camera/SceneTest.tsx`: 40 s, 10 shots, six 002 voice lines (internal), lip-sync, walk, gestures, insert, close-ups with symbols, push + shake on the impact, whip pan, seated profile, follow pan. Drive `channel/animation/v1/` (`SceneTest30.mp4`, `SceneTest15.mp4`, `PointsSheet.png`), listed in `channel/animation/MEDIA.md`.
- Card `docs/v3/channel/animation.md`; blocks C and D and the characters card point to it; vocabulary in `channel/characters/README.md`.
- Commits on `claude/zealous-hopper-deag6z` (cec4831, 2d803c8 and the closing commit); `wd-ci` green.

## Measured (2026-12-14, 4 CPU)
Render 40 s scene: 46 s per version (≈ 1.1 s per second of video, incl. ≈ 5 s bundling); 0 API calls. Freesound API: 401 "Invalid token" through the proxy (2026-12-14).

## Franco's score
**5/5** on the test scene (2026-12-14).

## Closed
Franco approved session 15 ("Oui, j'approuve", 2026-12-14, score 5/5).

## Open for Franco
- A channel signature detail (point 10): later.
- Real-person variants (era, evening) must be described first and OK'd, like a new character.

## Next step
Session 16 — sound base (D-91 order): brief `docs/briefs/session_16_sound.md`. Session 15 approved; session 16 starts when Franco opens it.

## Prompt for the next session
"You are session 16 of Whose Dime: sound base v3. Read CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/HANDOVER_animation.md and docs/v3/channel/animation.md, then the brief docs/briefs/session_16_sound.md. Talk to Franco in French. Do not touch the files video 002's sessions still use."
