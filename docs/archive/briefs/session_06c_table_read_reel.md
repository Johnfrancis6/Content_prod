# Session 06c: finish the table read, then story reel v1 (001-nvidia)

Continues session 06 (brief `session_06_table_read.md`, which stays the reference for goal, decided points, acceptance and constraints). Session 06 did the visual session and started the table read; Franco asked to go on in a new session (2026-12-05).

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-58; new: **D-58** look of 001 = option AB "Lamp, then daylight").
- `docs/archive/briefs/session_06_table_read.md` (goal, acceptance criteria, constraints: they all still apply).
- Card `docs/system/stages/06-table-read-story-reel.md`; skills `wd-sound`, `wd-production`.
- Code written in session 06: `system/sound/qwen_takes.py` (whole cast, `--resume`, lexicon), `system/sound/table_read.py` (Whisper check, layout, mix, `timeline.json`), `system/remotion/src/reel/` (README there), `system/remotion/src/lib/look.ts`.

## Decided (do not reopen)
- **D-58**: look AB. `colour_script.json` is `franco_chosen`; `make_reel_data.py` reads the option from its `direction` (first word `AB`). Daylight sections: S06, S07, S10, S11.
- Everything listed as decided in the session 06 brief.

## Done in session 06 [measured 2026-12-05]
- Clone test, one line per voice (Qwen3-TTS 1.7B Base, ICL clone of each sample with its `sample_text`, seed 1234, lexicon letters/numbers only): Whisper word match **1.00 for 7 voices, 0.917 for CH04** (only 'licence' heard as 'license'). Cost ≈ **7× real time** on 4 CPU (model load ≈ 25 s).
- Pitch check (librosa pyin, median F0, sample vs one take; `f0_check.json` on Drive): narrator 0.93, CH05 0.95, CH01 0.81, CH03 1.04, CH04 0.92 of the sample; **CH02 1.46 and CH17 1.33** (clones higher than their samples: check by ear and on all their takes); CH11 0.44 is not reliable (0.8 s take).
- Full run started; the takes made so far (WAV + `takes.json`) are on Drive **`videos/001-nvidia/audio/table_read/takes/`** (count in STATE). The container was going to be reclaimed, so the rest must be made here.

## Do first
1. Pull the takes and the 8 samples (sha256 against `media.json`; the narrator sample is `wddrive:channel/narrator/NARRATOR_sample.mp3`, sha256 `e68066f8…`), install `torch` (CPU), `qwen-tts==0.1.1`, `faster-whisper`, `soundfile`, `librosa`; rclone from downloads.rclone.org (`RCLONE_CONFIG_WDDRIVE_*`, names only).
2. **Resume the run in the background** (same seed per line: resumed takes equal a full run's):
   `python3 system/sound/qwen_takes.py --script videos/001-nvidia/02_story/script.json --lines all --cast videos/001-nvidia/03_cast/cast.json --narrator channel/narrator/narrator.json --samples SAMPLES --lexicon channel/lexicon.tsv --resume --out TAKES --note "session 06 table read, script v5"`
   Push the takes to Drive every ~30 lines (the container is temporary). Expect ≈ 1 h of CPU for what is left.
3. Meanwhile: `npm ci` in `system/remotion/`, render a few `ReelStill` frames of daylight sections (S06, S07, S10, S11) and check them by eye; fix what is wrong in the reel code (below).

## Then
1. **Table read**: `python3 system/sound/table_read.py --takes TAKES --script … --out OUT` → `table_read.wav/.mp3`, `timeline.json` (running time, per-line Whisper match, flags). Remake a flagged take with another seed only if the gap is a real misreading, not a spelling (licence/license, name spellings). Push to Drive `videos/001-nvidia/audio/table_read/`. Re-run the pitch check on all takes of each speaker. Write the listening guide for Franco in French (`videos/001-nvidia/04_audio/table_read_guide.md`): the hook, Huang's 47-word quote (L05.03.03–04, split at '…'), S07's four amounts, the lexicon names (Irimajiri, Krizhevsky, Sutskever, Malachowsky, Mellanox, Huang, Jensen), acted voices against the narrator, CH02/CH17 pitch, with timecodes from `timeline.json`.
2. **Story reel v1**: `make_reel_data.py --video videos/001-nvidia --timeline OUT/timeline.json --out system/remotion/src/reel/reel_001-nvidia.json`; copy the MP3 to `system/remotion/public/reel/table_read.mp3`; render `StoryReel` with `--scale=0.5` (540p) → Drive `videos/001-nvidia/previews/story_reel_v1/` and `docs/previews/` if under ~25 MB; one `ReelStill` per block + an HTML board (block, time, frame, line text, facts, sensitive facts, recon). Measure render time.
3. **T1r and T2r in `wd-validate video`** (not computed yet): T1r = blocks with a frame and a time (from the reel data), T2r = measured running time 600–720 s (from `timeline.json`). Add tests; update card 06's Evaluation table if a method changes.
4. Skills: write the stage 06 parts of `wd-sound` and `wd-production` (today stubs) from what was done.
5. Licences: nothing new is used so far (fonts, Qwen, Whisper already listed); check before closing.
6. One summary image in French (D-42): look chosen, table-read running time and Drive link, reel link, what to watch for; STATE; write the brief for session 06b (Braintrust round 2 + A5's early legal review, a session that wrote none of this). Commit and push (`git pull --rebase` first). **Stop for Franco's feedback on the table read and reel v1.**

## Known weak points of the reel code (session 06, to check)
- The set is chosen from `where` by keyword (`SETS` in `make_reel_data.py`): rough stand-ins in code, replaced at stage 08; check each block's set on the board.
- The scene year (for the cast's looks) comes only from years written in the block's own lines and `where` (quotes by real people and 'later' lines skipped), else the next block in the section, else the previous one. Check CH05, CH02, CH17, CH11 looks per section.
- The curve's source label adds "annual reports (10-K)" to the publisher of the first fact; read the facts' sources before keeping it.
- Option C makes chart figures cobalt while bubble markers stay amber (D-54); not used since D-58.
