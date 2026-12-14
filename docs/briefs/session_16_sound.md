# Session 16 — sound base v3 (D-90, D-91, D-93)

Channel session with Franco, phase 2 of the v3 redesign; last of three (characters → animation → **sound**, D-91). Talk to him **in French**. System files in English, short.

## Goal
How a v3 video sounds: music, effects, ambience, voice level, built on the scene grammar of session 15. D-90: the agent **first researches studio practice**; **Franco brings sounds**; the agent proposes plans and ideas, Franco **accepts or refuses**, and each answer becomes a line in `channel/sound_lessons.md` for the next videos. Used from video 003 (block D session 3).

## Starting point
- Sound kit and sources from 001/002: `channel/sound_kit.json`, `channel/sound_sources.md`, `channel/licences.json`; 002's mix measured at −14.3 LUFS, true peak −1.6 dBTP (G3).
- Test scene `system/remotion/src/camera/SceneTest.tsx` (40 s, 10 shots, voice only) and its renders on Drive `channel/animation/v1/`.
- Measured 2026-12-14: Freesound API 401 "Invalid token" through the proxy; Openverse daily limit after ≈ 10 searches (2026-12-13). Franco's sounds go to Drive `inbox/sounds/` (empty on 2026-12-14).

## Read first (only these)
`docs/v3/overview.md`, `docs/v3/sessions.md`, this brief, `docs/v3/HANDOVER_animation.md`, `docs/v3/channel/animation.md`, `docs/v3/blocks/D.md`, `channel/sound_sources.md`.

## Steps
1. `bash docs/v3/setup.sh`; `system/bin/wd-ci` green.
2. Research (short, sourced, dated): how studios score explainer/documentary animation: music per turn, stingers on cuts and whip pans, effects for gestures and comic symbols, ambience per place, ducking under voice, loudness targets for YouTube. One page in French for Franco, with a recommendation.
3. Ask Franco (one round, ≤ 4 questions, interactive tool) and for his sounds.
4. After his OK: a sound plan format (`sound_plan_fr.md` lines Franco accepts/refuses), `channel/sound_lessons.md` (first lines from his answers), a sound layer for the test scene (music, whoosh on the whip, effects on symbols and gestures, ambience office/stage, ducking), mixed to the target; render and show him; score 1–5 + one sentence.
5. Write the card `docs/v3/channel/sound.md` (≤ 700 words); block D points to it.

## Rules
Every third-party sound: source + licence in `channel/licences.json`. One round of questions at a time. Do not change files that video 002 still uses (`docs/system/`, `system/` validators and `system/bin/`, 002's Remotion compositions and `src/Root.tsx`). Handoff at 50 % of context: overwrite `docs/v3/HANDOVER_sound.md` (≤ 600 words). `git pull --rebase` before each commit; push to the session branch; `wd-ci` green. Ends with Franco's explicit approval; then phase 2 is closed and video 003 can start on v3.
