# Whose Dime — production system (architect and build sessions)

Whose Dime is a faceless English YouTube channel. Its 10–17 minute documented stories (D-88) show what companies live through: their failures, their successes and their financial growth (D-37). Each video has its own central question; "who paid?" is not a recurring tagline (D-38).
This repo holds the design of its new production system (D-27): a chain of AI agents, with Franco as showrunner. The design is approved (D-26), cleaned up into `docs/system/` and upgraded to pipeline v2 in session 12 (D-84). Video 001 was made and published with it (2026-12-06); the tools live in `system/` (validators, skills, Remotion, sound).

## Read next, in this order
1. `docs/STATE.md`: where we are, what is open, what to do now.
2. `docs/DECISIONS.md`: Franco's decisions (D-01…), which **override every other file**. System rules only; Franco's picks for one video live in `videos/<id>/notes.json` (`stage: "franco_pick"`, D-84 Q3).
3. `docs/system/overview.md` (pipeline v2: blocks A–E, gates G1–G4, D-84 Q1), then the stage card you work on in `docs/system/stages/`. **A production session of a video (block A–E) starts with `/wd-video NNN` (project skill `.claude/skills/wd-video/`, picks the next block) and follows `docs/system/block_prompt.md`.** Also `formats.md`, `orchestration.md` and `evaluation.md` as needed.
4. `docs/system/bible.en.md`: the channel bible, in English, the **single source** (D-84 Q13; no French version, no French summary). Its glossary (§12) gives the standard production terms to use.
5. The current session brief in `docs/briefs/`.
6. History only: `docs/archive/` (phases 0–4, studio research, French bible v1.7, the full STATE log to 2026-12-08), `docs/cleanup/register.md`, `inputs/` (the original stage briefs).

## Rules for every session
- Talk to Franco **in English** (D-87, 2026-12-09; before that, French). System files for agents and channel content are in English.
- Sessions follow D-29 and D-32: cleanup → restructuring → visual style → one session per stage, starting with research. Each session ends with Franco's explicit approval, then opens the next one.
- Before stating that a tool, model, quota or API works, verify it (official docs or a test here) and date it. Keep **decided / measured / assumed / starting point** apart.
- Never propose dropping one of Franco's choices without asking him.
- Every stage is evaluated (D-28): a change to a stage updates its card's Evaluation table.
- Never write a key or secret into the repo. The `RCLONE_CONFIG_WDDRIVE_*` variables live in the environment: check their names only, never print their values.
- List any third-party content (model, sound, music, font, image) with its source and licence (`docs/system/overview.md`, later `channel/licences.json`).
- Commit and push to the session branch after each meaningful change; the container is temporary. Run `git pull --rebase` first, because parallel sessions also write to `docs/STATE.md`.
- `docs/STATE.md` stays **≤ 1 page (≤ 450 words)**: where we are, open points, measured, not verified. History goes to `docs/archive/`, never into STATE.
- A rule change goes into `docs/system/bible.en.md` and its copy `system/bible.en.md` (identical, checked by `system/bin/wd-ci`).
- **Handoff at 35 % context (D-85)**: a working session that reaches about 35 % of its context (≈ 140 k of 400 k tokens; check `get_session` if it reports usage, otherwise estimate) starts no new work, writes its handover file (done, evidence, next step, open questions, the prompt for the next session), runs `system/bin/wd-ci`, commits, pushes, and stops; if the next step does not need Franco's approval it first opens the next session itself (D-89, `block_prompt.md` §5).
