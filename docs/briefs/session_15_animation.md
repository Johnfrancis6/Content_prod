# Session 15 — animation base v3 (D-90, D-91, D-92)

Channel session with Franco, phase 2 of the v3 redesign; second of three (characters → **animation** → sound, D-91). Talk to him **in French**. System files in English, short.

## Goal
How a v3 video moves: **camera** (shot sizes, push-in, pan, whip, cut), **timing** without rigid fixed rules (shot length, holds, pauses on impact), **speed** (pace of a scene, of a reveal). Cheapest set-up that still reads well, built on the character package of session 14. Used from video 003.

## Starting point (session 14, Franco 4.5/5)
`system/remotion/src/characters/`: coded "sticker" characters (D-92), 15 poses, 12 expressions, `walkPath()` (planted feet), `perform()` (gestures: anticipation, hold ≥ 0.8 s, slow return), lip-sync from the real voice (`system/characters/lipsync.py`, `useLips`, `lipsAt`), constant line weight under camera zoom (pass `zoom`), base v1.1 + `system/characters/check_sheets.py`. Demos on Drive `channel/characters/v1–v3/`.

## Also to do here (left over from session 14, Franco agreed)
5. True **profile and back views** (two people face to face, someone leaving).
6. **Body positions**: sitting at a desk, behind a lectern with a mic, run, jump, drop into a chair.
7. **Two-hand props and small actions**: typing, signing, counting banknotes, a handshake.
8. **Era and outfit variants** of one character (same person in 2002 and 2024; evening wear).
9. **Comic symbols**: dollar eyes, sweat drop, question mark, anger steam, stars.
Ask Franco (one question round, he decides): **10** a signature detail of the channel's own (the style stays close to another web comic); **11** characters in dark looks (tint or always bright).

## Read first (only these)
`docs/v3/overview.md`, `docs/v3/sessions.md`, this brief, `docs/v3/HANDOVER_characters.md`, `docs/v3/channel/characters.md`, `channel/characters/README.md`, `docs/references/crayon_capital_anthropic_visuals.md` §4 (camera, skim).

## Steps
1. `bash docs/v3/setup.sh`; `system/bin/wd-ci` green; `system/characters/check_sheets.py` ok.
2. Propose to Franco, in French, one page: shot grammar (4–6 shot sizes and moves, when to use each), timing defaults that a scene may break, speed; the cost per minute of video (render time measured here, agent time).
3. After his OK: a camera module next to the characters (`system/remotion/src/camera/` or inside `characters/`), points 5–9, and one 30–45 s test scene with two characters, real voice lines, a walk, gestures and 4+ shots. Render, show him; score 1–5 + one sentence.
4. Write the card `docs/v3/channel/animation.md` (≤ 700 words: how block C/D directs a scene, defaults, what to ask Franco); blocks C and D point to it.

## Rules
One round of questions at a time (≤ 4, interactive question tool). Do not change files that video 002 still uses (`docs/system/`, `system/` validators and `system/bin/`, 002's Remotion compositions and `src/Root.tsx`). Any change to the characters' code passes `check_sheets.py` (a deliberate change of look: Franco's OK + version bump). Handoff at 50 % of context: overwrite `docs/v3/HANDOVER_animation.md` (≤ 600 words). `git pull --rebase` before each commit; push to the session branch; `system/bin/wd-ci` green. Ends with Franco's explicit approval; then the sound session (16) is briefed.
