# Session 05d: sound first (A4 sets a slower speech rate), then the script cut to fit it (001-nvidia)

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-55 override everything; most relevant here: **D-37** 10–12 min, **D-40**, **D-52** rate is A4's job, **D-53**, **D-54** Franco found the speech too fast, **D-55** hook moves to stage 08 and order "sound agent first").
- Stage card `docs/system/stages/05-script.md` (Evaluation S1–S6); skills `wd-sound` (stage 05 logic: rate basis, ear proposals) and `wd-script`.
- Pilot: `videos/001-nvidia/02_story/script.md` v4, `script.json`, `notes.json` (open notes N0049–N0057), `system/config/script_rules.json` (`wpm`, `_wpm_status`), `channel/narrator/narrator.json`.

## Goal
Franco listened to the hook preview and said the speech is too fast. A4 sets a new, slower rate basis that Franco confirms by ear; A2 then cuts the script so the video still lasts 10–12 minutes at that rate, and closes the open notes. Stage 05 is then ready for Franco's approval.

## Measured so far (2026-12-05, session 05b)
- Rate basis in force: **190 wpm** (Qwen3-TTS 12Hz 1.7B Base, ICL clone of the narrator sample, 3 passages, 191.7 wpm). ElevenLabs narrator sample: 180 wpm.
- The 7 Qwen hook takes (Drive `wddrive:videos/001-nvidia/previews/hook_qwen_v1/`): 99 words in 33.68 s = **176 wpm** (142–198). Franco: **too fast** (D-54).
- Two slowed previews (ffmpeg `atempo` 0.907 and 0.85 on those takes, Whisper small.en confirms every word): `docs/previews/hook_preview_v2_160.mp4` (161 wpm) and `hook_preview_v2_150.mp4` (150 wpm). Franco has **not** chosen between them; he asked to move to the sound agent first.
- Script v4: 2,079 spoken words + 23 s of silences = 11 min 20 at 190 wpm; **13 min 23 at 160; 14 min 15 at 150**. Word budget for 12 min max: ≈ 1,860 words at 160, ≈ 1,740 at 150 (formula: words = (seconds − silences) × wpm ÷ 60).

## Not verified (test before relying on it)
- Whether Qwen3-TTS can speak slower **natively** (the Base model has no speed setting as far as session 05 saw; check the `qwen-tts` package and model card, dated) or only through a time-stretch; how a 0.85–0.9 stretch sounds over minutes, not 40 s.
- Whether the narrator sample itself (180 wpm) drives the clone's speed (a slower reference read could lower it; Franco would have to record or generate it).

## Do first, and why
The rate decides the word budget, so nothing in the script moves before it. A4 prepares **one 40–50 s passage of narration (not the hook)** in 3 versions, 170 / 160 / 150 wpm (native if possible, otherwise stretched, each Whisper-checked), plus the 2 hook previews above. Franco listens (≤ 5 min) and says which rate feels right. Then A4 records the basis in `script_rules.json` (`wpm`, `_wpm_status` with method, date, passage line ids, measured vs chosen by Franco), `narrator.json` (`wpm_measured` with its method; update the "150 wpm assumed" brief), and keeps the takes on Drive (closes N0057).

## In this session
1. A4: the rate test above, the new basis, lexicon additions (N0056: Huang, Jensen, Sega, Qualcomm, DeepSeek, Blackwell, Denny's).
2. A2: **script v5** at the new budget (10–12 min including silences; keep the 5 calm breaths and the D-40 silences unless a cut needs one), dialogue share kept 10–25 % (D-19, pilot ≈ 20 %), every cut keeps fact links; fix N0049 (GeForce 256 presenter), N0050 (Japan location), N0051–N0055 (wordings). Keep the hook's words short; its picture is not touched (D-55).
3. `wd-validate convert` and `video --write-evals`; `wd-ci` green; `cast.json` line counts and tones from the new script.
4. Summary image in French (D-42) for Franco: chosen rate, new runtime, what was cut, notes closed. Update STATE, commit and push (`git pull --rebase` first).

## Out of this session (→ open points in STATE)
- The hook's picture: animated company scenes, drawn logos, caption at the bottom (D-55) — stage 08, with Franco.
- Table read and story reel (stage 06), final voices (stage 07), the S6 judge (separate `wd-judge` session).
- S3's 40 s hook threshold: report the new hook length at the chosen rate; do not change the threshold without Franco.

## Acceptance criteria (Franco)
- Franco has heard the rate candidates and confirmed one; it is written in `script_rules.json` with its method and date.
- Script v5 lasts **10–12 min** at that rate, silences included (`wd-validate video` S-results and `stats.est_duration_s`).
- S1 = 0; S2 10–25 %; S4 ≤ 90 s; S5 0; `wd-ci` green.
- N0049–N0057 closed with proof (or refused with a reason Franco can read).
- Summary image in French; STATE updated; everything pushed. **Stop for Franco's approval of stage 05.**

## Constraints
- Container: 4 CPU, no GPU; Qwen on CPU ≈ 5× real time (measured 2026-12-05). Drive by rclone with the `RCLONE_CONFIG_WDDRIVE_*` variables (check names only, never print values). Scratch voices are never published.
- Talk to Franco in French; system files in English.
