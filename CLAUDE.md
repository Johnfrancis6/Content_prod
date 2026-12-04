# Whose Dime — production system (architect and build sessions)

Whose Dime is a faceless English YouTube channel. Its 10–12 minute documented stories show what companies live through: their failures, their successes and their financial growth (D-37). Each video has its own central question; "who paid?" is not a recurring tagline (D-38).
This repo holds the design of its new production system (D-27): a chain of AI agents, with Franco as showrunner. The design is approved (D-26) and cleaned up into `docs/system/`. Nothing is built yet.

## Read next, in this order
1. `docs/STATE.md`: where we are, what is open, what to do now.
2. `docs/DECISIONS.md`: Franco's decisions (D-01…), which **override every other file**.
3. `docs/system/overview.md`, then the stage card you work on in `docs/system/stages/`. Also `formats.md`, `orchestration.md` and `evaluation.md` as needed.
4. `docs/bible.md` (Franco's version, in French, which wins in a conflict) or `docs/system/bible.en.md` (for agents).
5. The current session brief in `docs/briefs/`.
6. History only: `docs/archive/` (phases 0–4, studio research), `docs/cleanup/register.md`, `inputs/` (the original stage briefs).

## Rules for every session
- Talk to Franco **in French**. System files for agents are in English; channel content is in English.
- Sessions follow D-29 and D-32: cleanup → restructuring → visual style → one session per stage, starting with research. Each session ends with Franco's explicit approval, then opens the next one.
- Before stating that a tool, model, quota or API works, verify it (official docs or a test here) and date it. Keep **decided / measured / assumed / starting point** apart.
- Never propose dropping one of Franco's choices without asking him.
- Every stage is evaluated (D-28): a change to a stage updates its card's Evaluation table.
- Never write a key or secret into the repo. The `RCLONE_CONFIG_WDDRIVE_*` variables live in the environment: check their names only, never print their values.
- List any third-party content (model, sound, music, font, image) with its source and licence (`docs/system/overview.md`, later `channel/licences.json`).
- Commit and push to the session branch after each meaningful change; the container is temporary. Run `git pull --rebase` first, because parallel sessions also write to `docs/STATE.md`.
