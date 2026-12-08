# Session 07: final voice of 001-nvidia (stage 07, gate V2)

## Why (Franco, 2026-12-06, D-64)
Franco validated story reel v2 ("Je valide"): **V1 is passed** for 001-nvidia, so final voices may now be generated (card 07: "Prohibited: generating before V1"). No generated backgrounds for now (D-64): that concerns stage 08, not this session.

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-64; most relevant D-07 blocks timed, words not; D-52 rate owned by A4; D-54 words written with the voice; D-56 **160 wpm**; D-57 script v5; D-59 table read accepted; D-63 06b skipped, its listening points come here; D-64).
- Card `docs/system/stages/07-voice.md` (outputs, tools, Evaluation VO1–VO5), `docs/system/formats.md` (`lines.json`, `blocks.json`, `media.json`), skill `wd-sound`.
- What the table read already measured: `videos/001-nvidia/04_audio/table_read.json`, `table_read_guide.md`; code `system/sound/qwen_takes.py` (whole cast, `--resume`, lexicon, seed per line) and `system/sound/table_read.py` (Whisper check, layout, mix, timeline).
- Script v5 `videos/001-nvidia/02_story/script.json` (locked), `03_cast/cast.json`, `channel/lexicon.tsv`, `channel/narrator/narrator.json`, `channel/licences.json`.

## Decided (do not reopen)
Script v5 and its timing (D-57); rate 160 wpm (D-56); the 8 voice samples and their licence entries (stage 04); Qwen3-TTS 1.7B Base, in-context clone with `ref_text` (card 07); blocks timed, words not (D-07; the word times used by the reel come from faster-whisper on the final audio, as for reel v2).

## Open points to settle here (from 06c and 06b, D-63)
- **L04.01.02** and **L09.01.01** (listening points of the table read), **N0061** ("scored: won" heard as "one").
- CH11 "writing" heard as "running" (≈ 2:18), "model" (≈ 6:54).
- **CH02 and CH17 pitch**: clones 1.46× and 1.33× higher than their samples (measured 2026-12-05): test other seeds / reference clips, measure again, let Franco judge by ear.

## Build, in this order
1. **Where to run (verify, date it)**: the table read ran on this container's 4 CPU at ≈ 7× real time (measured 2026-12-05). Card 07 assumes free Colab launched by Franco. Decide from a measured test here (a few lines) whether the final run stays on CPU in the background (≈ 1.5–2 h assumed) or needs Colab; ask Franco only if Colab is needed.
2. **Takes**: 2–3 takes per line (different seeds), lexicon applied, numbers in words; Whisper on every take; keep the best by match then by pitch closeness to the sample; push takes to Drive `videos/001-nvidia/audio/lines/` every ~30 lines (the container is temporary).
3. **Fix the open points** above (regenerate, or propose a rewording to A2 after 3 failures; a rewording needs Franco).
4. **Assemble**: `04_audio/lines.json` (text spoken, take, seed, Whisper match), `04_audio/blocks.json` (block and line times, `{{keywords}}` timing only, silences D-40), block WAVs at **−16 LUFS ± 1** (ffmpeg `ebur128`) → Drive `audio/blocks/`, `media.json`. Compute VO1–VO3, VO5 and record them in `evals.json`; update card 07's Evaluation table if a method changes.
5. **Check against the reel**: running time vs the table read (688.6 s); if timing moved, rebuild `voice_001-nvidia.json` (`make_anim_data.py`, faster-whisper) and re-run `make_shots.py` + `check_reel.mjs` so story reel v2 still lines up (no render needed unless Franco asks).
6. **V2 for Franco**: the full voice as one MP3 sent in the conversation (SendUserFile; he cannot always open Drive links), flagged lines first, a listening guide in French with timecodes, one summary image in French (D-42). STATE, commit, push. **Stop for Franco's verdict (VO4).**

## Context handover
Commit and push after each step. If the context grows large (or the conversation has been summarised once), write a short "Handover 07" entry in `docs/STATE.md` (done, last commit, next, open issues), commit and push, then create a new session on the same repository and branch with the prompt: "Lis docs/archive/briefs/session_07_voice.md et la section Handover 07 de docs/STATE.md, puis continue la session 07. Parle à Franco en français."

## Constraints
4 CPU, no GPU; long runs in the background; never print `RCLONE_CONFIG_WDDRIVE_*` values (rclone static binary from downloads.rclone.org into the scratchpad). Scratch voices are never published; only voices in the licence register. List any new package or model in `channel/licences.json`. Talk to Franco in French, short answers, one image per presentation. System files in English. Branch `claude/zealous-hopper-deag6z` (`git pull --rebase` before each push).
