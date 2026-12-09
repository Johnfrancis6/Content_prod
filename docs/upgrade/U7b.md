# Lot U7b — Launch skill — checklist

Worker 9, 2026-12-09. Asked by Franco (coordinator session): « creer une skill de lancement ». Gate U7 stays open; the coordinator shows it again with U7b included.

## Verified from the official docs (2026-12-09, https://code.claude.com/docs/en/skills, read through a fetch agent)
- **Measured (docs)**: project skills live in `.claude/skills/<skill-name>/SKILL.md`, committed to the repository; front matter between `---` lines; all fields optional, `description` recommended, `name` defaults to the folder name; `argument-hint` is display only.
- **Measured (docs)**: invoked as `/skill-name args`; `$ARGUMENTS` = all arguments, `$0`/`$1` or `$ARGUMENTS[N]` = one; with no placeholder, Claude Code appends `ARGUMENTS: <input>`. Unknown front-matter fields are ignored without error.
- **Measured (docs)**: « For cloud sessions, you can instead commit the skill to the repository's `.claude/skills/` »; personal skills (`~/.claude/skills/`) are not loaded in cloud sessions.
- **Not verified here**: that `/wd-video` shows up in a fresh cloud session of this repo (this worker's session started before the file existed). First check at 002 block A; fallback = the pasted prompt of `block_prompt.md`.

## Checklist
- [x] 1. This checklist created first.
- [x] 2. Docs verified and dated (above). Decided: Franco chose a launch skill. Not built (not asked): automatic chaining of blocks, event triggers (e.g. a scheduled task that opens the next block when a gate is recorded) — **option for later**, Franco decides.
- [x] 3. Skill `.claude/skills/wd-video/SKILL.md` (`/wd-video 002`, `/wd-video 002 B`): reads CLAUDE.md, runs `system/bin/wd-next` (new, read only, `system/wdlib/launch.py`) which picks the next block from `00_brief/brief.md`, `state.json` > `locks.facts`, approved G1–G4 in `validations.json` (last verdict per gate; `rejected` does not count), `published` (or pipeline v1: no `state.json` + `07_publish/publish.json`); an explicit block overrides and gets warnings if its gate is missing; states it to Franco in French in one line; then follows `block_prompt.md` from §1. No rule copied: readiness, the one question of block A, hook owned by Franco, no image before his OK, handoff at 35 % stay in `block_prompt.md` only (the skill points to it, its checks win over `wd-next`).
- [x] 4. Launch point named in: `docs/system/block_prompt.md:5-7` (skill first, pasted prompt = fallback) and §1.1 (readiness = the words "upgrade done" under "Where we are" in STATE, read by `wd-next`); `docs/system/overview.md:74`; `CLAUDE.md:9`; `system/skills/wd-producer/SKILL.md` (line "Launch point"); `docs/upgrade/U7_resume_fr.md` § « Pour lancer la 002 ». Test `system/tests/test_launch.py` (front matter parses, name `wd-video`; next block A→E→none on temp folders; readiness; explicit block; rejected gate; 001 published).
- [x] 5. Dry run on a scratch copy (`git archive` + working files, STATE marked "upgrade done" in the copy only): `wd-next 001` → `block: null`, « published under pipeline v1 … nothing to start »; `wd-next 002` → `block: A`, « no video folder yet: block A creates it »; after copying `_template` to `002-test` → `block: A`, « 00_brief/brief.md missing: block A asks Franco the one question ». On the real repo today: `ready: false` (STATE has no "upgrade done") → the skill refuses, as block_prompt §1.1 wants. Nothing was produced.
- [x] 6. `system/bin/wd-ci` → `Ran 87 tests … OK` (2026-12-09); STATE line; commit and push.

## For the coordinator at gate U7
On Franco's "go 002": write **"upgrade done, 002 may start"** under "Where we are" in STATE (that is what `wd-next` and block_prompt §1.1 read), then tell Franco to open a session and type `/wd-video 002`.
