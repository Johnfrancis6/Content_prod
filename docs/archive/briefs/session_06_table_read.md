# Session 06: Franco's visual session, table read and story reel v1 (001-nvidia)

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-57 override everything; most relevant: **D-08** sound after picture lock, **D-14** image/code mix, **D-30**/**D-41**/**D-53** drawing style, **D-33** music shortlist from V1, **D-42** one summary image, **D-43** visual session per video, **D-48**/**D-49** real people, **D-54**/**D-55** bubbles and hook, **D-56** 160 wpm, **D-57** stage 05 approved).
- Stage card `docs/system/stages/06-table-read-story-reel.md` (T1r–T5r), `03-plan-art-direction.md` (visual session), `orchestration.md`, `formats.md` (`colour_script.json`, `notes.json`, `validations.json`).
- Skills `wd-production` (stage 06 part is a stub), `wd-sound` (stage 06 part is a stub; stage 05 part shows the Qwen tools), `wd-braintrust`, `wd-publish`.
- Pilot: `videos/001-nvidia/02_story/script.md` **v5** (approved, locked text: change only through a note), `script.json`, `colour_script.json` (draft, Lamp by default), `03_cast/cast.json`, `notes.json`; summary `docs/previews/stage05_summary_v3.png`; Remotion code in `system/remotion/src/` (components, `cast/`, `boards/`).

## Goal
Let Franco hear and see the whole video before anything expensive is built: he chooses this video's look, then hears the script read by scratch voices and watches it as a rough animated reel, so that problems are fixed while fixing is cheap (stage 06, gate V1).

## Decided (do not reopen)
- Script v5 and its 160 wpm basis (D-56, D-57); cast v3 and the 8 voice samples (D-51).
- Visual session slot: after the stable script, **before story reel v1** (D-49). Lamp is the default direction until Franco chooses (D-43). Boards A Lamp, B Daylight, C Print are starting points (D-20).
- Speech text in white, slightly deformed bubbles, black text, figures on an amber marker (D-54 (3)); the hook = animated company scenes with the narration at the bottom (D-55), built properly at stage 08, a placeholder frame is enough in the reel.
- Scratch voices are never published. No final voice before V1. Braintrust notes are `major` or `minor`, never `blocking`.

## Measured so far (2026-12-05)
- Qwen3-TTS 1.7B Base on this CPU (4 cores, qwen-tts 0.1.1): one take per line costs 8–10× real time; script v5 ≈ 11 min 23 → **about 1.5–2 h of CPU** for the full read (extrapolated, not measured on a full script). Narrator clone: 162.9 wpm with 0.5 s between lines.
- Character samples (ElevenLabs, sha256 in `media.json`): 173–200 wpm, texts confirmed by Whisper. Their Qwen clones are **not tested**.
- Remotion 4.0.548: 5 s at 1080p30 in 18 s; a coded character scene 4 s in 7 s (2026-12-04). 540p not measured.
- Drive by rclone works (`RCLONE_CONFIG_WDDRIVE_*`, names only, never print values); rclone binary is downloaded per session from downloads.rclone.org.

## Not verified (test before relying on it)
- That Qwen clones each character sample cleanly (accent, gender, no skipped words). Test one line per voice before the full run.
- Gemini TTS as a fallback (named in card 06; `generativelanguage.googleapis.com` is reachable from the container): model name, voices, quota and terms must be read in Google's official docs and dated before any use; record it in `channel/licences.json` if used.
- faster-whisper 1.2.1 breaks with PyAV 19 on file paths: feed decoded audio (as `system/sound/rate_check.py` does).

## Do first, and why
1. **Test the 8 clones (one line each) and start the table read in the background**: it is the slowest and least proven link (≈ 2 h of CPU). One WAV per line with `system/sound/qwen_takes.py` (extend it for the cast: each speaker's own sample and `sample_text` as reference), Whisper check of every line, 0.5 s between lines, the D-40 silences and breaths as silence. If a clone fails, use that character's sample voice through Gemini TTS (once verified) or flag it, never a real person's voice.
2. **Meanwhile, prepare Franco's visual session (D-43)**: one summary image in French (D-42) with 2–3 options for this video (direction A/B/C or a mix, palette and light per section from `colour_script.json`, fonts, bubble look), each shown on the same 2–3 key frames (workshop, the low table, the curve), and what each choice changes. Franco chooses (≈ 15–20 min, assumed). Then `colour_script.json` `status: franco_chosen` with `direction`, plan > Art direction updated.

## In this session
1. Table read (A4): `wd-sound` stage 06 logic; WAVs and a full mixdown on Drive `videos/001-nvidia/audio/table_read/`; the measured running time; a short listening guide for Franco (what to listen for: the hook, Huang's 47-word quote, S07's four amounts, names of the lexicon, acted voices against the narrator).
2. Franco's visual session, then **story reel v1** (A3): `wd-production` stage 06 logic; one frame per block built from `script.json` alone with the real components at 540p, colour per section, the table-read audio on the timeline (so timing is measured, not estimated), sensitive facts and `recon: yes` cards visible; MP4 + HTML board (block, time, frame, line text, facts). T1r and T2r computed in `wd-validate video`.
3. Licences: every font, sound or code used listed in `channel/licences.json`.
4. One summary image in French: chosen look, table-read running time, reel link, what Franco should watch for; STATE updated; commit and push (`git pull --rebase` first).

## Out of this session (→ open points in STATE)
- **Braintrust round 2 and A5's early legal review**: a separate session that wrote none of this work (session 06b, brief to write at the end of this one), on the reel and the table read; then story reel v2 and gate V1 (Franco's verdict in `validations.json`, T3r–T5r).
- Final voices (stage 07), Gemini images and the hook's scenes (stage 08), sound effects and music placement (stage 09; a 3–5 track music shortlist is allowed from V1 only).
- Any change to the script text: write a note (`notes.json`) for A2 instead.

## Acceptance criteria (Franco)
- Franco has chosen this video's look from one image; `colour_script.json` says `franco_chosen`.
- Franco can play the full table read (Drive link) and every line was checked by Whisper (word match ≥ 0.95, or the gap explained); measured running time 600–720 s (T2r).
- Franco can play story reel v1 (MP4) and open its HTML board: every block has a frame and a time (T1r = 100 %).
- `wd-ci` green; no third-party asset without a licence entry; STATE updated, everything pushed. **Stop for Franco's feedback on the look, the table read and reel v1** before session 06b.

## Constraints
- Container: 4 CPU, no GPU, 15 GB RAM; run long jobs in the background and commit between steps (the container is temporary). Install `torch` (CPU), `qwen-tts==0.1.1`, `faster-whisper` with pip; Chromium and Playwright are preinstalled; `npm ci` in `system/remotion/`.
- Talk to Franco in French, short answers, one image per presentation (D-42). System files in English; channel content in English.

## Session
Start from branch `claude/zealous-hopper-deag6z`. Work on the branch the session is given.
