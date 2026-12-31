# Session rules v3 (D-90)

> **Superseded from video 014 (D-155, 2026-12-31)** by `docs/v4/overview.md` and `docs/v4/sessions/0_central.md`. Kept for videos 001 to 013.

**From 010, autonomous mode (D-143) comes first: `autonomous.md`** (no stop before V4, one session per video, in order).

## Start
1. `bash docs/v3/setup.sh`. Then `git pull --rebase`, `system/bin/wd-ci` green.
2. Read: CLAUDE.md, `docs/v3/overview.md`, this file, your block card, `videos/<id>/HANDOVER.md`. Nothing else in full: search the bible, DECISIONS and formats only for what a step needs.
3. Check the previous validation in `validations.json` (block B needs V1, C needs V2 + Franco's scenes, D needs V3). Missing: tell Franco which one, stop.

## One active session per video
Only one session works on a video at a time (D-139: no parallel Shorts session any more). Before starting, `list_sessions`: if another session of this video is running, stop and tell Franco. Independent reviews (fact-check, Braintrust, frame check) run as **subagents** inside the session; they get the files, never the author's reasoning.

## During
- Commit and push after each meaningful step (`git pull --rebase` first), on the session branch.
- Heavy files: Drive + `media.json`. Picks: `notes.json`.
- Talk to Franco in French: what he looks at, what you need (choice, OK, score), your recommendation.

## Handoff at 50 % of context (80 % when autocompaction is on, D-95), or at block end
1. **Overwrite** `videos/<id>/HANDOVER.md` (never append; ≤ 600 words): done (with evidence: file, commit, command output), next step, open questions for Franco, the next session's prompt.
2. Update `state.json` stage; run `system/bin/wd-ci`; commit, pull, push.
3. If the next step does not wait for Franco, open the next session yourself (`create_session`, same repo and branch, title `NNN-slug · X n`). If it waits for Franco, stop and ask him.
4. Tell Franco in French, in 3 lines: done, changed, next session.

## How sessions are counted (target ≤ 12 per video; A 1–2 · B 1 · C 4 · D 4 · reserve 1; D-91)
- **Counts**: every cloud session created for the video (title starts with `NNN`) or that commits under `videos/NNN-slug/`, from block A's first session to publication.
- **Does not count**: subagents inside a session; channel sessions (characters, animation, sound base); system sessions.
- **False start**: a session under 5 minutes with no commit; listed apart, not counted, but its cause is noted.
- At V4 the session writes the count in `validations.json` (`sessions`, `false_starts`) from `list_sessions`.

## Environment
Setup: `docs/v3/setup.sh` (jsonschema, Remotion `npm ci`, rclone v1.76.0; ≈ 11 s measured 2026-12-13), run as the first step of every session (D-91: not in the shared Default environment). Heavy tools (voice models, torch) install only in the block that needs them.
