---
name: wd-video
description: Launch point of a Whose Dime production session. Starts the next block (A–E) of a video, e.g. /wd-video 002 or /wd-video 002 B. Use when Franco asks to start, resume or continue a video ("start 002", "resume 002", "block B of 002", or in French "on lance la 002", "reprends la 002").
argument-hint: "<video: 002 | 002-slug> [block A-E]"
---
# /wd-video — start the next block of a video (lot U7b, 2026-12-09)

Arguments: `$ARGUMENTS` — first the video (`002` or `002-slug`), then optionally a block letter (A–E), which overrides the computed block.
No video given: ask Franco which one, in English, in one line, then go on.

This skill is only the **entry point**. Every rule of a block session lives in `docs/system/block_prompt.md` and the stage cards; this file copies none of them.

## Steps
1. Read `CLAUDE.md`.
2. Run `system/bin/wd-next $ARGUMENTS` (read only, prints JSON). It applies block_prompt.md §1.1 (readiness: `ready`) and §1.5 (previous gate) to the video folder: `00_brief/brief.md`, `state.json` > `locks.facts`, approved gates G1–G4 in `validations.json`, `published`.
3. Tell Franco **in English, in one line**: the video, the block it will run and why (`reason`), and any `warnings`. Examples: "002: block A — no folder yet, I create it and ask you one question." · "001: already published, nothing to start."
4. `block` is null → stop there. `ready` is false → stop: tell Franco the system upgrade is not signed off (gate U7) and which session to open (block_prompt.md §1.1).
5. Otherwise you are the **block X** session of that video: open `docs/system/block_prompt.md` and follow it from §1, step by step, as if Franco had pasted its prompt with that block and video. Its checks win over `wd-next` when they disagree (tell Franco if they do).

## Fallback
Without skills (other client, skill not loaded): Franco pastes the prompt at the top of `docs/system/block_prompt.md`. Same result.
