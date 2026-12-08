# Session 10: publish package of 001-nvidia (stage 10), with Franco

## Why (Franco, 2026-12-06)
Franco asked for a dedicated session for the thumbnail, the description, the chapters (timestamps), the title "etc." (the whole stage 10 package), opened while session 09c makes the final sound mix in parallel (D-74).
The picture is locked (D-67, `renders/picture_lock.mp4`, sha c6ec432d…, 686.95 s) and the voice is locked (D-66): **every timecode is final**, so chapters and subtitles can be built now. Stage 10 never publishes: Franco uploads (card 10). Like stage 09, this stage is done **with Franco** (D-63 spirit): propose, he chooses.

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (most relevant: D-37 editorial line, D-38 own central question, D-41/D-54 fonts and bubbles, D-45 central question of 001-nvidia, D-47/D-48/D-50 real people and likeness, D-55 drawn logos, D-63 legal review at stage 10, D-66, D-67).
- Card `docs/system/stages/10-publish.md` (outputs, checks, Evaluation PU1–PU6), `docs/system/formats.md` § Publish files, schemas `publish`, `clearance`, `fingerprint`, bible §1–§4, §6, §9 (prohibited, thumbnails included), §10 (AI disclosure), skill `wd-publish`.
- Inputs: `videos/001-nvidia/02_story/script.md` (v6) and `plan.md`, `01_research/facts.json` (sources for the description), `04_audio/lines.json` + `blocks.json` (subtitle timing), `05_production/shots.json` (on-screen facts, logos, real people), `channel/licences.json`.

## Decided (do not reopen)
Script v6, voice, picture locked: never change them (send a note in `notes.json`). No realistic likeness or caricature of a real person, thumbnail included (bible §9.2). Drawn logos for identification only (D-55). Text on the thumbnail is set by code (card 10), in the channel fonts (D-41). No financial advice, no expert persona.

## Open with Franco (ask one question at a time, with something to look at)
- **Title**: 2–3 options that keep the hook's promise without clickbait beyond the facts (PU4), each tied to the central question (D-45).
- **Thumbnail**: 2–3 options rendered at 1280×720 (from a frame of the locked picture or a coded composition in the base style), with the text set by code; check legibility at small size (e.g. 168×94). Franco chooses.
- **Description**: short hook paragraph, chapters, then the numbered source sheet (PU2: every source cited on screen or in the script is listed); AI-voice disclosure wording if needed (bible §10; the voices are synthetic clones; decide with Franco and the YouTube "altered or synthetic content" setting).
- **Chapters**: from the plan's sections and `blocks.json` start times (first chapter at 0:00, ≥ 3 chapters, ≥ 10 s each: YouTube rules, re-check the current rule and date it).

## Build, in this order
1. `wd-ci` green; read the locked timings; check `07_publish/README.md`.
2. `subtitles.srt` from the exact line text and `lines.json`/`blocks.json` timing (PU3 ± 0.2 s, computed).
3. Chapters + description draft (source sheet from `facts.json`, PU2 computed) → Franco.
4. Titles and thumbnail options → Franco chooses (one French summary image per presentation, D-42).
5. `clearance.json` (card 10 checks, with evidence; PU1 = 0 fail). The checks that need the final mix (sounds in the register: SO4 already 100 % on `mix.json`) read session 09c's output when it lands; until then mark them `warn` with "waiting for 09c".
6. `publish.json` (schema), `fingerprint.json` + one line in `channel/fingerprints.jsonl`; PU4 by an independent judge pass (rubric J-U) if possible, else record-only.
7. Package for Franco: a short French guide (what to paste where in YouTube Studio, settings to tick), the thumbnail file(s) sent in the conversation; Drive copies in `videos/001-nvidia/final/` next to the final video. STATE, commit, push. **Stop for Franco's approval.**

## Context handover
Commit and push after each step; `git pull --rebase` first (session 09c writes `docs/STATE.md` too). If the context grows large, write a short "Handover 10" entry in `docs/STATE.md`, commit, push, then open a new session on the same repository and branch with: "Lis docs/archive/briefs/session_10_publish.md et la section Handover 10 de docs/STATE.md, puis continue la session 10. Parle à Franco en français."

## Constraints
4 CPU, no GPU. rclone static binary from downloads.rclone.org into the scratchpad; never print `RCLONE_CONFIG_WDDRIVE_*` values. Prefer Python/PIL, ffmpeg and the repo's Remotion setup already installed; any new font, image or package goes in `channel/licences.json`. Talk to Franco in French, short answers, one image per presentation. System files in English. Branch `claude/zealous-hopper-deag6z`.
