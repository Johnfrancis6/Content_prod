# Whose Dime — production system v4

Whose Dime (new name chosen by Franco on 2026-12-31: **Economics Ground**, D-157) is a faceless English YouTube channel: documented stories of what one company lived through (failures, successes, money), each with its own central question; length follows the story (D-94). Franco is the showrunner: agents propose and build, he decides. Videos 001 and 002 are done on the old system (v2); 001 to 013 use v3 (`docs/v3/`). **From 014, every video uses v4** (`docs/v4/`, D-155): technology companies, starting from what people live; one video at a time (D-166); one craft per session.

## Read at start (≤ 3,000 words)
**Reader session (2b): read only `docs/v4/sessions/2b_reader.md` and the pack you are given. Stop here.**
1. `docs/v4/overview.md` (path of a batch, rules).
2. Your card in `docs/v4/sessions/`, and the channel cards it names (`docs/v3/channel/animation.md`, `sound.md`).
3. `batches/<id>/BOARD.md` (state of the batch, the only hand-off file).
For a video numbered 013 or less: `docs/v3/overview.md`, `sessions.md`, `autonomous.md`, its block card and `videos/<id>/HANDOVER.md`.
Look up only (search, never read whole): `docs/DECISIONS.md` (Franco's decisions, they **override every other file**), `docs/system/bible.en.md`, `docs/system/formats.md`.

## Rules
- Talk to Franco **in French**; video and system files in English.
- Every message that leaves work running gives him the **waiting time** (« a  chaque fois precise moi le nombre de temps a attendre pour que je puisse vaquer a autre chose », 2026-12-28): a range per item, based on measured durations; say if it slips.
- First step of every session: `bash docs/v3/setup.sh`, then `git pull --rebase`, `system/bin/wd-ci` green.
- Verify before stating that a tool, model, quota or API works, and date it; keep decided / measured / assumed apart.
- Never drop one of Franco's choices without asking him. Franco brings the voices and 3 main music tracks, the agent finds the sound effects (recorded, never code-made, D-98); he adds playful ideas, the agent translates them to the content (D-94).
- Never write a key or secret into the repo; `RCLONE_CONFIG_WDDRIVE_*`: names only, never values.
- Third-party content (model, sound, music, font, image): source + licence in `channel/licences.json`.
- Commit and push after each meaningful step (`git pull --rebase` first). Heavy files on Drive, listed in `media.json`.
- `docs/STATE.md` ≤ 450 words. Handoff at 50 % of context, 80 % when autocompaction is on (D-95): on the board.
- A validated video gets its upload folder on Drive: `videos/<id>/00_PUBLISH/` (final video, thumbnail, subtitles, description, titles, upload guide) + `docs/` + `README.md` index (central session).
- End of every video: remove duplicates and useless files (D-171, method in `docs/v4/sessions/0_central.md`).
- The bible has a copy in `system/bible.en.md` (identical, checked by `wd-ci`).
