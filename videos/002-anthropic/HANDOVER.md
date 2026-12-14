# HANDOVER · 002-anthropic · block E session 2: picture fix done (final_v2, PU1 0 fail); waiting for Franco's thumbnail OK · 2026-12-14

## UPDATE 2026-12-14, block E session 2 (overrides everything below)
**Done (evidence):**
- A3 fixes in direction (`system/remotion/src/anim/direction/002-anthropic/s01_s04.py`, `s05_s08.py`, `s09_s13.py`) and `Sets002b.tsx` (doc paper `plain` = no double quotes; chart labels `anchor`, `dx`): N0182 AP card, N0183 'record above $120 · early Dec', N0184 Dario cards (B02.04, B04.03, B05.01), N0185 revenue labels + 'a sketch', N0186 '980 million shares', N0187 seventh co-founder (CH30e, x 185) in the wide AND the close-up B13.03t, N0188 banner lowered (y 965). Fact ids off on-screen credits. Timing unchanged in all 239 shots; check_reel 0 motion, 0 framing fails of 2651. Sound events: same 211 at the same times (one description string differs), so events.json and mix lock 1 are kept.
- Picture lock 2: parts 1, 3, 4 re-rendered 1080p (crf 18, concurrency 4, `--muted`; 1160 + 1118 + 295 s), part 2 reused from lock 1 (frames bit-identical, PSNR inf on samples). Drive `renders/picture_lock_v2_silent.mp4` (sha 1fd37346…), `final/final_v2.mp4` (1ry6WGmCXo9D0Ni3Tdpr0ND3Ic-yAFxoW, sha 1bf31050…, 22,857 frames, mix_final.wav AAC 320k), `renders/blocks_v2/`, `views/diff_v1_v2.jpg`; media.json +6; state locks.picture = 2.
- Independent re-check (A5 subagent, 2 rounds; round 1 failed N0187 close-up and warned on credits/labels, all fixed): N0182–N0188 closed with frame times in notes.json; `review_002-anthropic.json` final_cut_check updated; clearance 19 checks, 17 pass, 2 warn, **PU1 0 fail** (evals.json); `wd-validate --gate G4`: all blocking pass. `views/G4_review.md` clearance section updated.
- wd-ci: 1 failure not from this session: `channel/characters/` has no README.md (folder added by the parallel session 14, commit 8dd1865; left to that session).

**Next session (block E session 3 · thumbnails + G4 step 2), only after Franco answers G4 step 1:** steps 5 of the block E s1 handover below: build the OK'd thumbnails in code (`Thumbnail` composition, a 002 variant; optional flux-1-schnell background, no seed, licence entry), status `generated`, re-run clearance (thumbnail line); `views/G4_review.md` step 2 (thumbnail PNGs, titles, diff sheet `views/diff_v1_v2.jpg`, PU4), ask Franco for pick + score + sentence + minutes; then fingerprint.json + channel/fingerprints.jsonl, upload guide (as 001 `guide_publication.md`), state `G4_pending`. Master for upload: `final/final_v2.mp4`.

**Open questions for Franco (views/G4_review.md):** OK / change / drop for T1, T2, T3; Dario on T3 yes/no; Test & compare available ("Advanced features")?

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block E session 3 of video 002-anthropic (thumbnails from Franco's G4 step 1 answer, then G4 step 2); resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block E session 2). Talk to Franco in English." Not opened automatically: it waits for Franco's answer (D-89).

---

# HANDOVER · 002-anthropic · block E session 1: package drafted, PU4 4; final-cut clearance found 2 fails → picture fix · 2026-12-13

## UPDATE 2026-12-13, block E session 1 (overrides everything below)
**Done (evidence):**
- `07_publish/subtitles.srt` (210 cues; PU3 160/160 within 0.2 s, text exact); `description.txt` + chapters (13, from 0:00; PU2 33/33 sources, 4,960 chars, short source labels in `system/publish/input_002-anthropic.json`).
- `07_publish/publish.json` (schema OK): promise verbatim, 3 titles, T1–T3 **described only**, ai_disclosure (D-79/D-84 Q15), test_compare null. `thumbnail.file` = placeholder `thumb_T2.png` until Franco picks.
- `clearance.py` generalized: per-video evidence from `system/publish/review_<video>.json` (lines read by hand, assets, real_people, logos, final_cut_check), legal/A5 notes check; 001 output unchanged (9 pass, 2 warn).
- **PU4 independent judge: 4/5** (evals.json). Wording points fixed after it (titles 2–3, T1 'folding', T2 arrow, T3 figures).
- **Independent final-cut clearance** (88 frames of final_v1, sha 913edfcb…): 3 pass, 3 warn, **1 fail** → notes **N0182 blocking** (district card: AP sentence in quotes under 'District court · Judge Rita Lin', shots.json ~l.3263/3310/3357), **N0183 major** ('$122.18 record close' label, shots.json ~l.3919; F136 contested → 'record above $120 · early Dec'), N0184–N0187 minor (Dario name cards B02.04/B04.03/B05.01; revenue label B13.02 12:01; 'raised: 980 million' → shares, B12.01; 7 figures in the co-founder circle, B13.03). PU1 = 2 fail now (correct). Report copied into `review_002-anthropic.json` > final_cut_check.
- `views/G4_review.md` = G4 step 1 (titles, T1–T3 descriptions, PU4, clearance status, questions). state `block_E_running`, blocked by N0182/N0183.

**Next session (block E session 2 · picture fix), in order:**
1. Container: `npm ci` in system/remotion, `pip install jsonschema`, rclone v1.76.0 zip; Drive → scratchpad `renders/picture_lock_silent.mp4`, `sound/stems_v1/mix_final.wav` (sha in media.json).
2. As A3, fix N0182–N0187 in `05_production/shots.json` / the reel data (text and layout only: no timing change, so the voice and mix stay locked). Find each by the targets above; check stills at those times (`npx remotion still`).
3. Re-render at 1080p only the segments holding changed shots (same settings as picture lock 1: crf 18, concurrency 4, Chromium headless shell path in the block D notes); splice into the silent master (re-encode at segment joins or re-render the 4 parts, ≈ 49 min), mux `mix_final.wav` (AAC 320k, `-c:v copy`) → Drive `renders/picture_lock_v2_silent.mp4`, `final/final_v2.mp4`; frame count must stay 22,857; media.json; `locks.picture` = 2 (mix unchanged, lock 1).
4. Re-check the changed frames (independent subagent, same brief as the s1 frame check, only N0182–N0187 targets), close the notes with frame times, re-run `clearance.py` → PU1 0 fail, record PU1; `wd-validate video --gate G4`.
5. If Franco has answered G4 step 1 (thumbnails): build the OK'd options in code (`Thumbnail` composition, a 002 variant; optional flux-1-schnell background, no seed, licence entry), status `generated`, re-run clearance (thumbnail line); then G4 step 2: `views/G4_review.md` step 2 (thumbnails PNG, titles, diff frames of final_v2, PU4 shown again), ask Franco for pick + score + sentence + minutes. Then fingerprint.json + channel/fingerprints.jsonl, upload guide (as 001 `guide_publication.md`), state `G4_pending`.

**Open questions for Franco (asked in chat, views/G4_review.md):** OK per thumbnail T1–T3 and Dario on T3; Test & compare available ("Advanced features")?

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block E session 2 of video 002-anthropic (picture fix N0182–N0187, then thumbnails if Franco has answered); resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block E session 1). Talk to Franco in English." Opened automatically (D-89): the picture fix does not wait for Franco.

---

# HANDOVER · 002-anthropic · G3 approved (score 4); block E next · 2026-12-13

## UPDATE 2026-12-13, after Franco's G3 answer (overrides everything below)
**Franco at G3 on final/final_v1.mp4:** "G3 approved, 4, the mix works, 15 min, keep as is". Recorded: `validations.json` (G3 approved, PI6 4, SO5 4, 15 min), **N0181** (franco_pick: music A everywhere + M5 B, kit A everywhere, the 6 exceptions accepted, no dime on a bet), licences LIC-OV-0049…0056 notes updated, `state.json` locks.mix = 1, stage `block_E_ready`.

**Next session (block E session 1):** follow `docs/system/block_prompt.md` for block E (card `10-publish.md`; G4). Master: Drive `final/final_v1.mp4` (1TPkrRescVa61hA85mw7FFifkBxHVQv7e, sha256 913edfcb…). A5 clearance runs here (not re-run since v2). Franco is asked for thumbnail descriptions before any image (D-84 Q7) and at G4. Test & compare: Franco checks "Advanced features" in Studio before G4 (D-87).

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block E session 1 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, after Franco's G3 answer). Talk to Franco in English." Opened automatically (D-89).

---

# HANDOVER · 002-anthropic · block D session 2: final cut v1 with the full mix; G3 pending · 2026-12-13

## UPDATE 2026-12-13, block D session 2 (overrides everything below)
**Done (evidence):**
- **Per-video mix tooling**: `mix_plan.py` reads `videos/<id>/06_sound/mix_rules.json` (`plan_rules()`; without the file, 001's behaviour): ambience by place regex, spots chosen per scene (≤ `spots_per_scene`, priority = dramatic weight, min gap, one spot at a time incl. `spot_max_s` lengths), KIT codes → `channel/sound_kit.json` (A unless `kit_picks` says B), music cues with own licence id and fades. `mix_render.py`: kit files + "Drive …/sound/" notes, `stem` per item, per-cue fades, looped cues crossfaded, one-shots cut at `max_s`, report `max_sounds_at_once`, `voice_free_3s`, `LRA_LU`. Schemas: `mix_rules.schema.json` (new), `mix.schema.json` (+cue, fades, why, code, stem, max_s, rules, checks, exceptions); formats.md; card 09 Tools. Tests `system/tests/test_mix.py` (13). wd-ci 107 tests OK.
- **Music licences**: 8 Freesound pages read 2026-12-13 (all "Creative Commons 0"), except **M5 A 'Triumphant' deleted on Freesound** → draft uses M5 B (CC0 read). LIC-OV-0049…0056 (`video: 002-anthropic`, status ok, draft default pending Franco's picks). Files on Drive `videos/002-anthropic/sound/M*_ov.mp3`.
- **Mix v1** (`06_sound/mix.json`): 94 ambience items (13/13 scenes), 31 spots (≤ 3 per scene), 8 cues, 86 skipped with reasons. Measured on the AAC of the final: **−14.3 LUFS, −2.3 dBTP** (SO1 pass), SO4 pass, **SO2 14.9 LU** (duck −8 dB), **max 3 sounds at once**, LRA 2.4 LU (= voice stem 2.4). 6 exceptions listed in `mix.json` (voice-free 6, scene 01 no spot, dime only at resolution, LRA, M5 B, cue ends on turns). Render 206 s.
- **Final cut v1**: Drive `final/final_v1.mp4` (1TPkrRescVa61hA85mw7FFifkBxHVQv7e, sha256 913edfcb…; 22,857 frames, video stream copied from `picture_lock_silent.mp4`); stems `sound/stems_v1/`; media.json +14 (Drive hashes checked).
- `views/G3_review.md` (G3 pack); state `G3_pending`; next_video_improvements: "music cut before a shock" applied, LRA measured.

**Next:** Franco answers G3 (views/G3_review.md > "What I need from you"). Then a session: records verdict in `validations.json` (G3, score, sentence, minutes), picks as `franco_pick` notes; music picks → licence entries for B choices (read the page again), `mix_rules.json` `licence`; kit B picks → `kit_picks`; re-run `mix_plan.py --write` and `mix_render.py … --final` (sound dir = kit + 001 `AMB_05/07/09` + music; ≈ 4 min), mux (`ffmpeg -c copy`), `final_v2.mp4`, update `mix.json` measured/checks. Approved → `locks.mix`, state `block_E_ready`. Rejected → one note per point.

**Open questions for Franco:** G3 verdict; music picks (M5 only B or a YAL track); kit A/B by ear; a dime on a bet?

**Prompt for the next session (after Franco's G3 answer):** "Run the project skill wd-video with argument 002. You are the block D session 3 of video 002-anthropic; record Franco's G3 answer (pasted below) and resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block D session 2). Talk to Franco in English." Not opened automatically: it waits for Franco (D-89).

---

# HANDOVER · 002-anthropic · block D session 1: picture locked; music shortlist with Franco; mix next · 2026-12-13

## UPDATE 2026-12-13, block D session 1 (overrides everything below)
**Done (evidence):**
- **Picture lock v1** (stage 08): `StoryReel002` at 1080p30, 4 silent segments (crf 18, concurrency 4; 952 + 664 + 1014 + 321 s = **49 min** for 761.9 s), concat, voice v15b muxed (AAC 320k). **22,857 frames** counted (= voice frames). Drive `renders/picture_lock.mp4` (15M0txW9Sz1F2gT9DCt-VH-a5OIlOwXGy, sha256 a59fe457…), `renders/picture_lock_silent.mp4` (master for the mix, sha256 f69b95e8…), `renders/blocks/part_*.mp4`; media.json +6. `state.json` locks.picture = 1. Commit 7f0a937.
- Checks: `wd-validate --gate 08`: PI1 100 %, PI2 239/239, PI3 34 shots; check_reel was green on v4 (same shots.json). FR1 luma (1 frame/s): median 160.5; 9 s under 40 = the hook question card on black (13–19 s) and the closing fade (760–761 s): intended, listed as exceptions. 12 stills checked by eye (`scratchpad pl_sheet.png`): match animatic v4.
- **Spotting sheet**: `make_events.py` now reads 002's item kinds (card, filecards, papers: doc+highlight, note+figure, list circle, loop, screen, chart draw, tickers, stamp, tower, dime). `06_sound/events.json`: **211 events** (94 ambience, 68 paper, 18 impact, 12 foley, 8 silence, 4 highlight, 4 count, 1 mood, 2 dime), `lock_sha256` = the picture lock. Commit d22b809.
- **Music shortlist (D-63)**: 8 cues on story turns, `views/G3_music_shortlist.md`; listening file `docs/previews/002_music_candidates.mp3` + Drive `sound/music_candidates/`. Openverse: 1st search ok for M1 only; then **daily limit** (HTTP 429, Retry-After 28,248 s, 2026-12-13 ≈ 17:50 UTC). Freesound API: `Invalid token` with the proxy key (as 2026-12-08). Pool = 5 new CC0 finds + 001's 8 unused candidates (none of 001's chosen 4).

**Not done:** `mix_plan.py` is still 001-only (hard-coded STATES/PLACES/MUSIC M1–M4, D-73 "3 essential SFX" = 001's pick, codes AMB_/SFX_/LGT_, not KIT_). `mix_render.py` `sound_files()` only reads notes "Drive sound/<file>": the kit's notes say "Drive channel/sound_kit/<file>". Braintrust round 2 / A5 clearance: not required by cards 08–09 (clearance runs at stage 10); not run.

**Next session (block D session 2), in order:**
1. Container: `pip install jsonschema`; rclone v1.76.0 zip; Drive → scratchpad: `renders/picture_lock_silent.mp4`, `audio/voice.wav` (sha in media.json), `channel/sound_kit/` (all), 001 `sound/` files still used.
2. Make `mix_plan.py` per video: rules in `videos/<id>/06_sound/mix_rules.json` (states/places → KIT codes, event rules, music cues M1–M8 with times from `views/G3_music_shortlist.md`, gains); keep 001's behaviour as the default when the file is missing (tests). Kit codes resolve to candidate **A** (D-86) unless a franco_pick says B. Rules: ≤ 3 sounds at once (D-86), 1–3 spots per scene by dramatic moment, ambience in every scene, dime (KIT_DSP/KIT_DFL) only on bets + resolution, 2–4 voice-free moments ≥ 3 s, music cut just before a shock (M5 → M6), beds dip around silences (LRA 4–6 LU target, measure). `mix_render.py`: read "Drive channel/sound_kit/<file>" too. Unit tests in `system/tests/`.
3. If Franco has answered the shortlist: read the CC0 licence on each chosen track's own Freesound page (web-fetch), register LIC-OV-… entries (kind music, `M1 …` items), copy to Drive `videos/002-anthropic/sound/`; a YAL file from him in `inbox/` → LIC-YTA-… entry. If not yet: draft mix with A everywhere (registered the same way), swapped later.
4. `mix_render.py … --final --write-measured`: SO1 −14 ± 0.5 LUFS, TP < −1; SO2 per stem; SO4; mux onto `picture_lock_silent.mp4` → Drive `final/final_v1.mp4`, stems to `sound/stems_v1/`; media.json; `06_sound/mix.json` lists exceptions.
5. G3 pack `views/G3_review.md` (final cut link, diff since v4, PI6/SO5 asks, A/B kit picks to judge by ear, MO1 overruns, FR1 exceptions, scorecard); state `G3_pending`; ask Franco.

**Open questions for Franco:** the music picks (one per cue, or YAL files in `inbox/`).

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block D session 2 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block D session 1). Talk to Franco in English." Opened automatically (D-89): the mix tooling does not wait for Franco; his music picks are applied when they arrive.

---

# HANDOVER · 002-anthropic · G2 approved (score 4); block D next · 2026-12-13

## UPDATE 2026-12-13, after Franco's G2 answer (overrides everything below)
**Franco at G2 on animatic v4:** "approved, 4, Boris's voice works now". Recorded: `validations.json` (G2 approved, T5r 4 and VO4 4, no minutes given), **N0179** (franco_pick: voice v15b locked, Boris keeps CH41's voice, the v4 choices stand as shown), `state.json` locks.audio = 15, stage `block_D_ready`. `wd-next 002` → block D.

**Next session (block D session 1):** follow `docs/system/block_prompt.md` for block D (cards `08-picture.md`, `09-sound-mix.md`; G3). Starting point: the animatic v4 direction (`05_production/shots.json`, 239 shots, check_reel green), voice v15b (Drive `audio/voice.wav`, sha256 in media.json), the renderer fix `key={f}` in `StoryReelV2.tsx` (renders now match stills). Container: `npm ci` in system/remotion, `pip install jsonschema`, rclone v1.76.0, Chromium headless shell path as in the s9 notes below. Ask Franco only for the music shortlist (D-63). Not re-run since v2: Braintrust round 2 and A5 clearance (Franco did not ask; run them as the cards of block D require).

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block D session 1 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, after Franco's G2 answer). Talk to Franco in English." Opened automatically (D-89).

---

# HANDOVER · 002-anthropic · block C session 9: Boris voiced (N0178), animatic v4 on Drive; G2 pending · 2026-12-12

## UPDATE 2026-12-12, block C session 9 (overrides everything below)
**Done (evidence):**
- **Voice v15b** (stage 07): L09.01.03/.04/.06 (CH22) generated on CH41's sample (`qwen_takes.py --spoken-numbers`, seeds 1235/1236; L09.01.03 dropped "like" on 1235/1236/1238/1240, 1237 too fast at 4.72 w/s → **seed 1239**, 0 % WER); .04 = 1236, .06 = 1235, all 0 % WER. Assembled with every seed folder, no placeholder: **761.9 s**, VO1 148/160, VO2 47/47, **S2 19.9 %**; the 157 other lines and 54 other blocks byte-identical to v15 (sha256 vs media.json). Drive: v15 voice + B09.01 + 3 placeholder lines → `audio/v15/`; v15b in `audio/`; takes `audio/lines/takes/v15b_s1235|s1236|r1237…r1240`; media.json +28. Commit 3418753.
- `final_voice.py check` takes a speaker's licensed sample from its takes.json `ref` (CH22 reuses CH41_sample.mp3).
- Data: make_anim_data `--final` (22,857 frames; first changed frame 11153), make_reel_data on `final_timing()` (only from/to changed), make_shots; SH12.03.12 `at=-15` (no-cut-at-joint after the 3.8 s shift); check_reel **0 motion, 0 framing fails**, 239 shots, 18.8/min; pages 29.4 %.
- **Render bug found and fixed**: renders (not stills) kept stale pixels of earlier frames (v3: a second Boris + name card at 6:13; ~31 dB vs stills). `StoryReelV2.tsx` remounts the frame tree each frame (`key={f}`): frames now match stills (39–53 dB, 11 spot checks across the film). v3's first half has the same bug, so **v4 is a full re-render** (4 segments, 935 s).
- **Animatic v4** on Drive `storyreel/v4/story_reel_v4.mp4` (17Kfa04HptT5-2Bvw0e73TGA1l7PmjQtd) + `board.html`; media.json +2; storyreel.json v4. `views/G2_review.md` = v4 pack (v3 kept as `G2_review_v3.md`). state `G2_pending`.
- **Incident**: a duplicate s9 session (opened by hand) moved my v15b Drive files and trashed the v15 originals at 07:00–07:05 UTC; repaired (files moved back with their ids, originals untrashed, takes.json re-uploaded, its extra r1241/r1242 removed) and verified against media.json (all ids, md5/sha256 match).

**Next:** Franco answers G2 (views/G2_review.md > "What I need from you"). Then a session records the verdict in `validations.json` (G2, score, sentence, minutes), picks as `franco_pick` notes; approved → `locks.audio` = 15 (voice v15b), state `block_D_ready`, block D; rejected → one note per point, reopen the stages concerned.

**Open questions for Franco:** G2 verdict; Boris on CH41's voice OK; the 3 choices (customer office = FS4's company, round cards in the meeting room, sketched stock line; AP credit on the ruling card); Braintrust/clearance re-run before G3?

**Prompt for the next session (after Franco's G2 answer):** "Run the project skill wd-video with argument 002. You are the block C session 10 of video 002-anthropic; record Franco's G2 answer (pasted below) and resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 9). Talk to Franco in English." Not opened automatically: it waits for Franco (D-89).

---

## UPDATE 2026-12-11, block C session 8 (overrides everything below)
**Done (evidence):**
- CH22 Boris: still **no sample** (Drive `inbox/` empty, no CH22 file on Drive, checked 18:29 UTC). His 3 lines stay 2.5 s silences (bubbles carry his words).
- **A3 re-direction on v15 (N0174)**: v14 line ids mapped to v15 by text (125 kept); blocks B04.03, B04.04 (new), B05.03, B06.01, B06.03, B06.04 (new), B07.02, B08.01, B09.01, B09.04, B10.01, B10.04, B11.01, B12.01, B12.03, B12.04 re-staged at their `where` (IPO desk dialogues, customer office = FS4's robot company, Dario speaking his F066 in the corridor, Boris at his desk, meeting room, traders' office on `engdesk`, government corridor). New: `PlacePapers` (Sets002b.tsx, StoryReelV2.tsx) draws papers inside a place; helpers moved to `s01_s04.py`. **Pages 224.2 s of 758.1 s = 29.6 %** (v2: 64 %); 239 shots, 18.9/min; check_reel 0 motion, 0 framing fails; contact sheets checked by eye (`system/remotion/out/sheet_v3*.png`, local).
- PI1 fixed (ticker rows `label` + `fact: F133`); PI3 now also counts quoted `doc` papers with a source (`system/wdlib/checks.py`); AP credit on the district ruling card (N0170/N0176); hook question card = the v15 question (L12.04.05). `wd-validate video`: 0 FAIL; wd-ci green.
- **Animatic v3**: 540p, 758.1 s, voice v15 → Drive `storyreel/v3/story_reel_v3.mp4` (1LgqRlRIsEJ0_H72lyj0n-Dqb0zMotlj0, sha256 047f5a51…) + `board.html`; media.json +2; storyreel.json v3 (script 15). Render ≈ 48 min (4 segments; mind the last frame: N−1).
- N0173 and N0174 closed with measures. `views/G2_review.md` = v3 pack (v2 pack kept as `G2_review_v2.md`). state `G2_pending`.
- Not re-run on v3: Braintrust round 2 / A5 early clearance (said in the G2 pack; Franco decides).

**Franco after v3 (2026-12-12): "use a man voice for Boris's voice. Choose between existing voices"** → **N0178**: CH22 reuses **CH41's** locked voice (cast.json CH22 `locked`, sample `cast/CH41_sample.mp3`, LIC-EL-0011; lines.json `ref_clip` CH41_sample.mp3 for L09.01.03/.04/.06). No G2 verdict yet on v3: he will judge it once Boris speaks.

**Next session (block C session 9), in order:**
1. Container: `npm ci` in system/remotion; `pip install jsonschema`; rclone v1.76.0 zip; Qwen3-TTS setup of block C s1 (sox 1.4.1 first, qwen-tts 0.1.1, faster-whisper 1.2.1, torch 2.11 cpu); cast samples from Drive `cast/` (CH41_sample.mp3); pull v15 lines/takes as needed.
2. Stage 07: generate L09.01.03/.04/.06 with speaker CH22 on CH41's reference (seeds 1235/1236, `qwen_takes.py --spoken-numbers`, only those ids; check `qwen_takes.py` takes the ref from lines.json `ref_clip` or cast.json `sample`), check (WER, pitch), assemble with every seed folder incl. `v15_s1235/6`, **no `--placeholder`** → voice v15b (blocks.json, voice.wav/.mp3, Drive + media.json; v15 voice to `audio/v15/`). Measure S2 again.
3. make_anim_data `--final`, make_reel_data (`--timeline` from `final_timing()`), make_shots (`WD_VIDEO=002-anthropic`), check_reel green, pages share still ≤ 30 %.
4. Re-render 540p (from the first changed frame ≈ 6:11 if earlier frames are identical, else full; last frame = N−1), mux, Drive `storyreel/v4/` + board + media.json + storyreel.json; update `views/G2_review.md` (v4: Boris speaks, the diff); state `G2_pending`; ask Franco for the G2 verdict (score + sentence + minutes) and the 3 choices.

**Open questions for Franco:** the G2 verdict (after v4); the 3 choices in `views/G2_review.md`.

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block C session 9 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 8): generate Boris's 3 lines on CH41's voice (N0178), re-assemble, re-render as animatic v4, then G2. Talk to Franco in English." Opened automatically (D-89).

---

## UPDATE 2026-12-11, block C session 7 (overrides everything below)
**Done (evidence):**
- **Voice v15** (stage 07): 32 new lines × seeds 1235/1236 (`qwen_takes.py --spoken-numbers`, 64 takes, 6.45× real time); checked (`final_voice.py check`): all 32 at ≤ 3 % WER on at least one seed except two spelling-only flags (L02.01.01 'Amadei', L11.02.03 'criticizing', like v14's known ones). Assembled with every seed folder: **running time 758.1 s (12:38)**, 160 lines, VO1 145/160 (the 15: 12 spellings + 3 pending), VO2 47/47 (−16.5…−16.0 LUFS), VO3 19/157. The 125 kept lines use the very same takes as v14 (checked: 0 changed). Commits 8c3f0eb, 641f8ef, 282c36e.
- **CH22 Boris: no sample** (Drive `videos/002-anthropic/inbox/` empty, no CH22 file anywhere on Drive, checked 17:44). L09.01.03/.04/.06 are **2.5 s silences**, `status: "pending"` in lines.json (`assemble --placeholder LINE=SECONDS`).
- **Dialogue share measured by time (D-19)**: characters' lines 147.8 s of 758.1 s running time = **19.5 %** (22.6 % of speech time; 7.5 s of it are the placeholders). Under 25 %: no cut to propose. S2 now uses the measured voice when its script version matches (`script_eval.s2`, card 05 row updated): pass.
- Drive: v14 voice moved to `audio/v14/` (lines, blocks, voice.wav/.mp3; drive ids kept, media.json paths updated); v15 lines/, blocks/, voice.wav/.mp3 and takes `lines/takes/v15_s1235|v15_s1236` uploaded; media.json +285 (sha256 checked against Drive: 490/490 match).
- Tool fixes: `qwen_takes.py` hashes only the speakers of the chosen lines; `final_voice.py` matches old takes by speaker + spoken text (lines renumbered in v15), `--placeholder`; VO logs skip pending lines.
- Data on the v15 voice: `src/anim/voice_002-anthropic.json` (make_anim_data `--final`, 22,742 frames), `src/reel/reel_002-anthropic.json` (make_reel_data `--video videos/002-anthropic --timeline` built from `final_timing()` with source "measured (final voice, 04_audio/blocks.json)": 55 blocks, 160 lines, 758.1 s, scriptVersion 15). **`05_production/shots.json` is still the v14 direction** (735.4 s, old block ids): A3 rebuilds it.

**Next session (block C session 8), in order:**
1. Container: `npm ci` in system/remotion; `pip install jsonschema`; rclone v1.76.0 zip; pull `wddrive:videos/002-anthropic/audio/voice.wav` (sha256 in media.json) → `system/remotion/public/reel/voice_002.wav`; `mkdir -p system/remotion/out`.
2. If Franco has put `CH22_sample.mp3` in Drive `videos/002-anthropic/inbox/`: move to `cast/`, sha256 → media.json, licence LIC-EL-… in `channel/licences.json`, transcribe it, measure F0, CH22 voice `locked` in cast.json (check `sample_text` = what he recorded); Qwen3-TTS setup of block C s1 (sox 1.4.1 first); generate L09.01.03/.04/.06 (seeds 1235/1236), check, re-assemble with every seed folder incl. `v15_s1235/6` (no `--placeholder`), Drive + media.json, then rerun make_anim_data `--final` and make_reel_data as above.
3. **A3 (N0174)**: re-direct each block at its `where` (v15 places) in `direction/002-anthropic/*.py` on the v15 timing; pages ≤ 30 % of the running time; cards: AP credit + inner quote marks (N0170/N0176), Reconstruction card for Boris (B09.01), no 28-day formula next to the 2025 run-rate figure (N0177); fix PI1 (B10.04b typed '15 %' → a fact id) and PI3 (≥ 3 silence moments); check_reel green; render v3 (540p by segments), Drive `storyreel/v3` + media.json, storyreel.json; close N0173/N0174 with measures; Braintrust/clearance subagents if the cut changed a lot; `views/G2_review.md` v3; state `G2_pending`.

**Open questions for Franco:** the CH22 (Boris) voice sample: `CH22_sample.mp3` in Drive `videos/002-anthropic/inbox/`, reading CH22's `sample_text` (brief: `03_cast/voice_briefs.md` > CH22). Without it, the animatic v3 can still be made with the 3 silences, but G2 needs his voice.

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block C session 8 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 7). Talk to Franco in English." Opened automatically (D-89).

---


## UPDATE 2026-12-11, block C session 6 (overrides everything below)
**Done (evidence):**
- Franco OK'd the v15 proposal (`views/G2b_script_proposal.md`) and asked for **a voice for Boris** (**N0175**). `02_story/script.md` **v15 locked** (`wd-validate convert --version 15 --locked`: 2,019 words, dialogue 27.1 % of words, ≈ 782 s at 160 wpm), `state.json` locks.script = 15. Commits 560282f, 947ca8a, b142f4e and this one.
- Cast: CH20 + F066 in quote_facts; **CH22 Boris speaks F121–F123** (quotes_only, B09.01, Reconstruction card), voice brief in `03_cast/voice_briefs.md` (light South African, never a soundalike), voice status `proposed`: **Franco must put `CH22_sample.mp3` in Drive `inbox/`**.
- Independent fact-check (subagent): F121/F122 confirmed (counter_check), F123 re-confirmed; script claims checked (`01_research/counter_check.md`, "Quote check 3"). N0176 (Judge Lin's 'arrogance' was the government's word) and N0177 (two wording fixes) applied and closed. N0155/N0156/N0157/N0170 closed (applied in v15).
- `04_audio/lines.json` re-keyed to v15 by text: **125 takes kept, 35 lines to record** (32 now, 3 CH22 after the sample). `blocks.json` is still the v14 timing: rebuild it after the new takes. wd-ci green. `wd-validate video`: PI1 (B10.04b typed '15 %') and PI3 (no silence shots) are picture-stage fails already on v14, for A3; S2 27.1 % of words (see below).
- **D-19 counts running time**: measure dialogue share by seconds once the voice is assembled (v2: 12.8 % of words = 10.6 % of time; expected ≈ 22–23 %). If > 25 % of time, propose to Franco one played line to cut.

**Next session (block C session 7), in order:**
1. Container as in s5 + Qwen3-TTS setup of block C s1 (sox 1.4.1 first, qwen-tts 0.1.1, faster-whisper 1.2.1, torch 2.11 cpu; rclone v1.76.0; cast samples from Drive `cast/`).
2. Stage 07: generate takes for the 32 lines with no take in lines.json (seeds 1235/1236 as before, `qwen_takes.py --spoken-numbers`, only those ids), check (WER, pitch), assemble → new `blocks.json`, voice.wav, lines/blocks to Drive + media.json. Check Drive `inbox/` for `CH22_sample.mp3`: if there, move to `cast/`, licence register (LIC-EL-…), CH22 voice locked, generate L09.01.03/.04/.06; if not, leave a 2.5 s gap per line and ask Franco.
3. Measure dialogue share by time; make_anim_data `--final`, make_reel_data on the final timing.
4. A3 (N0174): re-direct each block at its `where` (v15 places), pages ≤ 30 % of the running time; cards: AP credit + inner quote marks (N0170/N0176), Reconstruction card for Boris, no 28-day formula next to the 2025 run-rate figure (N0177); fix PI1/PI3; check_reel green; render v3; close N0173/N0174 with the measures; G2 again (`views/G2_review.md` v3).

**Open questions for Franco:** the CH22 sample (brief: `03_cast/voice_briefs.md` > CH22).

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block C session 7 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 6)."

---



## UPDATE 2026-12-11, block C session 5, after Franco's G2 answer (overrides everything below)
**Franco at G2 (rejected, no score):** "the narrator speak a lot and the is no ingouh dialogue. reduce the number of pages and illustrate at the place". Recorded: `validations.json` (G2 rejected), **N0173** (A2: more dialogue) and **N0174** (A3: fewer pages, show the place), state `block_C_running`.
**Measured on v2:** dialogue = 67 s of 636 s of speech (**10.6 %**, 21 of 150 lines; D-49 aims ≈ 20 %); shots on pages (desk, prints, black card, whiteboard) = 467 s of 735 s (**64 %**).

**Next session (block C session 6), in order:**
1. Container as in s5 (npm ci, rclone v1.76.0, voice_002.wav, pip jsonschema; Qwen3-TTS setup of block C s1 for new lines).
2. **A2, script v15 proposal (N0173)**: turn narrated beats into played scenes at their place, target dialogue ≥ 20 % of speech, running time 10–17 min (D-88). D-48/D-49: fictional characters speak freely (existing CH02, CH03, CH11, CH41, CH43, CH44, or new fictional ones with the cast voices); real people (Dario, Daniela, Boris) only say their own documented words (a fact with the quote), with the "Reconstruction — from <source>" card. Keep the hook (Franco's, D-84 Q4) and his picks (notes `franco_pick`). Write the diff (narration lines cut or moved → new scenes and lines, with facts) to `views/G2b_script_proposal.md`, and show it to Franco **before** any voice is generated (a stop: he OKs or edits). Fold in N0156/N0157/N0170 recommendations from `views/G2_review.md` and ask them again there.
3. After his OK: script v15 (script.md/script.json, wd-validate), fact-check of new lines if they carry facts, voice for new/changed lines only (stage 07), new timing (blocks.json, voice json, reel json with `--final`).
4. **A3 (N0174)**: re-direct with each block shown at its place (the `where` of the block), pages only where a document or a figure is the point; target pages ≤ 30 % of the running time; check_reel green; render v3; close N0173/N0174 with the measures; G2 again.

**Open questions for Franco:** the script proposal (step 2), plus N0155, N0156, N0157, N0170 still unanswered.

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block C session 6 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 5, after Franco's G2 answer)." Opened automatically (D-89): step 2 starts without Franco and stops at his OK.

---
## UPDATE 2026-12-11, block C session 5 (overrides everything below)
**Done (evidence):**
- A3 fixes (commits 1213052 and the s5 G2 commit): scene-level `captions` (StoryReelV2 merges them with the block's) → name cards for Daniela (B05.02), Dario and Daniela (B05.05, B13.03), Boris (B13.03 own shot at his desk, `B13.03e`; no longer in the co-founder circle); CH30 flat dark silhouettes (Figure look `silhouette`, `cast/anthropic002.ts`); doc rows never reach the quote (`Sets002b.tsx` doc); headers in Inter; B02.03 recon on (Illustration card); B06.02 partners shot framed on the whole desk; 'each round higher than the last' on the rounds sheet; govcorridor board appears with the order. check_reel: 260 shots, motion 0 over, framing 0 fails, 21.2 shots/min.
- **Animatic v2**: 540p, 735.4 s, final voice; Drive `storyreel/v2/` (story_reel_v2.mp4 id 1txS4kVBqRxSMxa3iZHfBfg8dGWOzyYwV, board.html, stills/); media.json +2; storyreel.json v2. Render ≈ 15 min (4 muted segments of 5600 frames, concat, voice mux).
- Notes: **closed with v2 frames** N0158, N0159, N0162, N0165–N0169, N0171, N0172; **refused** N0160, N0161, N0163, N0164 (reasons in notes.json). Open for Franco: N0155, N0156, N0157, N0170.
- `views/G2_review.md` (link, choices, closed/refused tables, diff since G1, scorecard); voice_guide points to v2 (timecodes unchanged). state.json → `G2_pending`.

**Next:** Franco answers G2. Then a session records his verdict in `validations.json` (gate G2, score, sentence, minutes), his picks as `franco_pick` notes; if he OKs the card changes for N0156/N0157/N0170, A3 applies them in the direction files (cards only; script v14 stays locked) and re-renders the affected segments; then block D.

**Open questions for Franco:** the 7 points of `views/G2_review.md` > "What I need from you".

**Prompt for the next session (after Franco's G2 answer):** "Run the project skill wd-video with argument 002. You are the block C session 6 of video 002-anthropic; record Franco's G2 answer (pasted below) and resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 5)." Not opened automatically: it waits for Franco (D-89).

---
## UPDATE 2026-12-11, block C session 4 (overrides everything below)
**Done (evidence):**
- **check_reel green on the full length**: `WD_VIDEO=002-anthropic node system/remotion/src/anim/check_reel.mjs` → shots 260, **motion 0 over, framing 0 fails**, **cutting 21.2 shots/min** (was 16.2; target ≈ 24). Reports in `05_production/reports/`. Commits 1fe87d1, 70d9328.
  - Crowd framings: a scene may have **several stagings of the same place** (`B05.02c` corridor wide, `B05.05t`/`B05.05u` park tight shots): nobody crosses a frame edge on camera, and neighbours sit out of frame instead of half in it. Park seats respaced.
  - Gestures: `point`, `chin`, `open` now take `amount` (fade-in frames) and `point` takes `out` (fade-out), as `reach` already did (`actions.ts`; defaults unchanged, so 001 is unchanged: its shots.json regenerates identically).
  - **One day/lamp rule**: `reel2.ts` `lookOptOf()`/`dayOf()` are used by the renderer, `lampAt` and check_reel (the lamp used to ramp in Print daylight scenes, e.g. 5:20).
  - check_reel uses the v2 bubble layout by default for every video except 001 (StoryReel002 renders v2).
  - `ins()` (s05_s08.py) splits a desk insert > 3.6 s into two (a cut closer, or to the whole page when already tight): +62 shots.
- **Animatic v1**: 540p, 735.4 s, final voice, 685 s render (muted segments + one voice mux: `scratchpad render.sh` pattern = `--muted` per segment, concat, mux `public/reel/voice_002.wav`). Drive `videos/002-anthropic/storyreel/v1/` (story_reel_v1.mp4 id 16LKizo2I6AXHYAcwLGMiMkKhERJr104R, board.html, stills/); media.json +2; `05_production/storyreel.json` (make_board.py, labels now English, D-87). Stills = one frame at each block's midpoint from the MP4.
- `04_audio/voice_guide.md` (flagged lines with animatic timecodes; VO3 is 22/150 = 14.7 %, over the 10 % mark: say so at G2).
- **Braintrust round 2 + A5 early clearance** (independent subagents, contact sheets + stills + board): notes **N0156–N0164** (braintrust_2) and **N0165–N0172** (clearance_early), none blocking, all open.
- **Card fix (N0165, N0166, N0167)**: `make_reel_data.py` read only `card "Reconstruction…"`; it now also reads `card "Illustration…"`. Only the `reconCard` values were patched into `src/reel/reel_002-anthropic.json` (the measured timing is kept: **do not rerun make_reel_data without the final timeline**, it falls back to the 160 wpm estimate). Visible only after a re-render: close the three notes with the new frames as proof.

**Next session (block C session 5), in order:**
1. Container: `npm ci` in system/remotion; `pip install jsonschema`; rclone v1.76.0 zip; pull voice.wav → `public/reel/voice_002.wav` (sha256 07fda7a8…); `mkdir -p system/remotion/out`.
2. A3 fixes (`direction/002-anthropic/*.py`, `Sets002*.tsx`), then check_reel green again:
   - N0168: name cards for every drawn real person (Daniela in B05.02, Dario and Daniela in B05.05, the chair names in B13.03, which are hidden behind the bodies: N0159).
   - N0159/N0169: Boris (CH22) is not a 2021 co-founder: take him out of the B13.03 circle or stage him apart with his card; co-founders unnamed = faceless silhouettes (N0162 at 2:42: the CH30 extras show faces in the corridor).
   - N0171: the highlight stroke runs over the quoted words (B05.04 WSJ, B06.01 paper): it reads as crossed out. Move it under or behind the text.
   - N0172: document headers use 'Georgia, serif' (`Sets002b.tsx:271`), which is not in licences.json: use a licensed font.
   - N0158/N0164: empty frames (blank cards, empty terminal at 4:06–4:09, 5:39, 5:48; a black frame at 0:12): start the content at the cut.
   - N0163: the "story stops on 8 December 2026" card in the 2021 park: judge; N0160/N0161 minor (figures shown but not said, straight revenue line, small labels).
3. A2 notes, for Franco at G2, not to be fixed alone (script locked v14; the hook is his): **N0156** (the central question is worded three ways, "who paid / what did they get" is not answered on screen), **N0157** (2 minutes of biography with no link back to the money), **N0170** (the district ruling quote is credited to the ruling but only AP was read: read the ruling or credit AP on the card: a card change, A2 decides).
4. Re-render 540p (≈ 12 min), contact sheets, close the fixed notes with frames as proof, refuse the others with a reason; upload v2 (`storyreel/v2`), board, storyreel.json; then **G2**: `views/G2_review.md` (MP4 link, voice_guide, refused notes, major notes closed with proof, the diff since G1, scorecard), the choices listed below (block C s3), N0151 jump, N0155 'queue'.

**Open questions for Franco:** at G2 (N0156, N0157, N0170, N0155, VO3).

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block C session 5 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 4)." Opened automatically (D-89).

---
## UPDATE 2026-12-11, block C session 3 (overrides everything below)
**Done (evidence):**
- **Direction S05–S13** `system/remotion/src/anim/direction/002-anthropic/s05_s08.py`, `s09_s13.py` → `05_production/shots.json`: **199 shots, 81 scenes, 0–735.4 s** (whole video). Helpers `sid/ins/fs/paper/desk/HOLD` (defined in s05_s08.py, reused by s09_s13.py).
- **New sets** `src/anim/Sets002b.tsx` (wired through Sets002.tsx, StoryReelV2.tsx): stage sets party, park (folding chairs, names on cards, fold-away), flat (laptop, test turns green), engdesk, ipodesk (Lamp), robots (unbranded, N0137), govcorridor (order on the board); flat set **desk** (the file) with papers: note, doc (+quote), chart, cutouts, screen (self-moving cursor / terminal), tickers, rounds, tower (loss + mirror), list, loop, stamp, dime; lamp cone + fade.
- **Hold-on-impact**: dialogue scenes hold 0.35 s into the next block (J-cut: the next line starts under the held shot); S02–S04's 3 fails fixed the same way.
- `check_reel.ts`: a dialogue line counts for a scene only if its speaker is in that scene's cast (desk inserts no longer collect the close-up/hold rows). `contact_sheet.mjs`: per video (`WD_VIDEO`, `--comp`, `WD_BROWSER`, @video alias).
- Contact sheet S05–S13 checked by eye (`system/remotion/out/sheet_s05_s13.png`, local): sets, cards, bubbles, figures OK; lamp overlay no longer greys the papers; tower mirror on the top $94.3bn.
- `check_reel.mjs` full length: **cutting 16.2 shots/min** (target ≈ 24), **motion 9 over** (S02–S04 CH20 hand/head ×4, CH41 reach hand 2.0 @151.2, CH11 hand 1.2 @470.5, look-change lamp 0.50 @320.3, zoom at limit SH08.01.02), **framing 36** (no-half-character in party/corridor/park crowd shots SH05.01–SH05.05, SH13.03.02; bubble-clear-of-cards ×13 in B09.02, B10.02, B12.03 — speech bubble vs recon card, check whether the checker's card box matches `belowCard`; min-duration SH09.02.02 1.4 s).

**Choices to show Franco at G2:** FS3 order — the teenager (B09.03) comes first, the developer with feet up and tea opens B09.04 (B09.03 is only 1.3 s and starts on CH43's line); the stock line in B12.04 is a sketch, only $111.50 / $73.85 / $122.18 and the $83 line are documented; the name list in B05.05 shows only "Anthropic" (other names undocumented: blank lines); the prospectus risk factor is paraphrased on a note, not quoted.

**Next session (block C session 4), in order:**
1. Container: `npm ci` in system/remotion; rclone v1.76.0 zip; pull voice.wav → `public/reel/voice_002.wav` (sha256 07fda7a8…). `pip install jsonschema` for wd-ci.
2. Fix the check_reel fails above (crowd framings: move extras apart or use two-shot/close-up; slow CH41's reach and the S02–S04 hands; bubble vs card); raise the cutting rate toward ≈ 24/min on long desk shots (split > 4 s inserts).
3. Render 540p by segments (`WD_VIDEO=002-anthropic npx remotion render src/index.ts StoryReel002 out/seg.mp4 --frames=A-B --scale=0.5 --concurrency=4 --crf=26 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`), concat, MP4 to Drive + media.json; HTML board (`src/reel/make_board.py`), `05_production/storyreel.json`; Braintrust round 2 + A5 early clearance as independent subagents; `04_audio/voice_guide.md`; then **G2** with the full MP4 (+ N0151 jump, N0155 'queue', the choices above).

**Open questions for Franco:** none now (all at G2).

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block C session 4 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 3)." Opened automatically (D-89).

---
## Earlier (block C session 2)

**Done (evidence):**
- **Data on the final voice**: `voice.wav` pulled from Drive (sha256 07fda7a8… = media.json) → `system/remotion/public/reel/voice_002.wav` (git-ignored); `src/anim/voice_002-anthropic.json` (make_anim_data `--final`, 22,063 frames, Whisper small.en); `src/reel/reel_002-anthropic.json` (53 blocks, 150 lines, 735.4 s, timing "measured (final voice)"; timeline built from blocks.json with `final_timing()`, make_reel_data reads an optional `source` label).
- **Reel plumbing for 002** (`StoryReelV2.tsx`): composition **`StoryReel002`** (look v2, Root.tsx); look per section from colour_script option 1 (S01/S12/S13 Lamp 'A', S02–S11 Print 'C'; a scene may set `look`/`day`); audio `reel/voice_002.wav`; hook = `HookOpen002` drawn under the reel's text layers (set `hookopen`); `actor.ts` finds the 002 extras (CH30/CH31/CH40).
- **N0151 done in code**: `HookOpen.tsx` price is $83.00 then jumps straight to $111.50 at 1.8 s (pop, no values between). Not yet shown to Franco.
- **New sets** `src/anim/Sets002.tsx`: familytable (parents as silhouettes, `noParents`), classroom (equation), teendesk (boom city, crane), office, lab (protein screen), lobby (hand-lettered sign, no logo), serverroom, nightroom; flat sets prints (photo stack, grey, rewind), blackcard (questions, figure in cobalt), whiteboard (convincing/working tallies); `FileCards` overlay.
- **Direction S01–S04** `src/anim/direction/002-anthropic/s01_s04.py` → `05_production/shots.json`: 35 shots, 18 scenes, 0–150.8 s. Rendered 540p: `out/reel002_seg1.mp4` (local only, 3.5 min render), contact sheet checked by eye: sets, looks, recon cards, voice-over bubbles OK.
- `check_reel.ts`: scene rows (close-up per dialogue scene, hold on impact) now name the scene's last shot (framing schema wanted SHnn.nn.nn; wd-ci failed on it). `check_reel.mjs` (0–150.8 s): framing 3 fails = **hold-on-impact 0.50 s** after L02.02.01, L03.02.01, L04.02.04 (the block ends 0.5 s after the line: needs a held tail or a cut on the next block's first frame); motion 4 over: CH20 hand/head in SH02.03.02 (walk + reach in a close-up), hand in SH03.04.02/03 (point). **Cutting rate ≈ 14 shots/min on the covered part** (tool reports 2.9 over the full 735 s); target for 002 ≈ 24 (L3c): cut more in later sections and re-cut S02–S04 if time allows.
- Not re-verified: 001's StoryReelV2 still renders byte-identical after the StoryReelV2/actor.ts edits (the 001 code paths are unchanged by design: `is002` false, extras ids do not overlap).

**Next session (block C session 3), in order:**
1. Container: `npm ci` in system/remotion; `pip install faster-whisper==1.2.1`; rclone v1.76.0 zip; pull voice.wav → `public/reel/voice_002.wav` (only needed to render with sound). Renders: `WD_VIDEO=002-anthropic npx remotion render src/index.ts StoryReel002 out/x.mp4 --frames=A-B --scale=0.5 --concurrency=4 --crf=26 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.
2. Direction **S05–S13** (B05.01 → B13.06, 150.8–735.4 s) in new files `s05_s08.py`, `s09_s13.py`; new sets needed: party (CH41 line, toast to the room, N0133), corridor with boxes (Sets2 'corridor' exists), park with folding chairs (CH30 silhouettes, names on cards in B13.03), newspaper, paper/launch page desks, office late night + file with investor cards, revenue counter (Inserts Counter), paper cut-outs (three models), screen with self-moving cursor, engineer desk/terminal (CH22 silent), developer flat (CH02), teen bedroom (Sets4 'bedroom', CH43 line), funding-round cards, IPO desk (CH11 banker, CH03 investor; Lamp), small office + robots (CH44 line, flagged metaphor), tickers turning red, grey government corridor (S11 cold grey key), two court rulings + stamp, big board, prospectus income statement (DocPage F027/F145/F031), stock line, dime spinning. Keep ≥ 1 close-up per dialogue scene, ~24 shots/min, real map outlines if a map appears.
3. Fix the check_reel fails above; render all segments at 540p, concat, `check_reel.mjs` full, HTML board (`src/reel/make_board.py`), `05_production/storyreel.json`; Braintrust round 2 + A5 early clearance as independent subagents; `04_audio/voice_guide.md`; G2 with the full MP4 (+ N0155).

**Open questions for Franco:** none now (N0151 jump and N0155 shown at G2).

**Prompt for the next session:** "Run the project skill wd-video with argument 002. You are the block C session 3 of video 002-anthropic; resume where videos/002-anthropic/HANDOVER.md says (top UPDATE, block C session 2)." Opened automatically (D-89).

---
## Earlier (block C session 1)


**Done (evidence):**
- **Stage 07 final voice** (Qwen3-TTS 1.7B Base ICL, container CPU, 7.2x real time): seeds 1235 and 1236 for all 150 lines (≈ 1.5 h each), retakes r1237–r1240 on L03.04.03 ('learned' for 'learn'), L04.02.04 (CH20 dropped 'people') and L01.02.01 (pitch 1.30 → 1.21, seed 1239). r1237's L01.02.01 take (pitch unmeasurable) removed from its takes.json by hand so the assembler kept seed 1239. Assembled: **running time 735.4 s (12:15)**, VO1 135/150 ≤ 3 % (the 15 others are spellings: Amodei, Riccardo, tumours, human-centred, Claude 3/III, prospectus's, Lin, criticising, Claude heard 'cloud', 'Here is' heard 'Here's', 'queue' heard 'cue'), VO2 45/45 blocks −16.5…−16.0 LUFS, integrated −16.3 LUFS, LRA 2.2 LU, all chosen pitches 0.8–1.25. Files: `04_audio/lines.json`, `04_audio/blocks.json`; Drive `videos/002-anthropic/audio/` (lines/, blocks/, voice.wav, voice.mp3, lines/takes/ all seeds); media.json +205.
- **N0155** (minor, A2, open): CH03 'That's a queue' sounds like 'cue' (homophone, like 001 N0061); the bubble writes 'queue'. For Franco at G2.
- **Reel tools pick their video** (commits aa543aa, dd6abe2): `WD_VIDEO=002-anthropic` → `@video/shots.json|facts.json|voice.json|reel.json` (`system/remotion/video_alias.mjs`, `remotion.config.js` — JS, a .ts config needs a tsconfig the project lacks), `check_reel.mjs` alias, `make_shots.py` reads `direction/<video>/` and needs no table read, `make_anim_data.py --final` needs no table read. 001 still renders byte-identical (StoryReelV2 frame 3000) and its shots.json regenerates unchanged.
- Container setup that worked: `pip install sox==1.4.1` first (1.5.0 fails to build), then `qwen-tts==0.1.1 faster-whisper==1.2.1 librosa soundfile`, then `torch==2.11.* torchaudio==2.11.1+cpu` from download.pytorch.org/whl/cpu; rclone v1.76.0 zip; Remotion renders need `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.

**Next session (block C session 2), in order:**
1. Pull `wddrive:videos/002-anthropic/audio/voice.wav` (check sha256 in media.json) → `system/remotion/public/reel/voice_002.wav`; `python3 src/anim/make_anim_data.py --video 002-anthropic --final --start 0 --end 735.43 --wav … --out src/anim/voice_002-anthropic.json`; `make_reel_data.py` → `src/reel/reel_002-anthropic.json` (on the final timing; check its args).
2. A3 direction for 002 in `system/remotion/src/anim/direction/002-anthropic/s01_….py` (53 blocks; colour_script option 1: Print for the life S03/S09, Lamp for the desk S01/S12; cast `src/cast/anthropic002.ts`; new sets needed — 001's Sets2–4 are Nvidia places; hook = HookOpen002, change its price tick to the $83 → $111.50 jump, N0151). Look v2 shot vocabulary (card 08), ≥ 1 close-up per dialogue scene, no empty set > 1.5 s (next_video_improvements), real map outlines. Several sessions likely: hand off at 35 %.
3. Render 540p by segment (`-ss/-t`), `check_reel.mjs`, HTML board, `05_production/storyreel.json`; Braintrust round 2 + A5 early clearance as independent subagents; `04_audio/voice_guide.md` (flagged lines first, timecodes from blocks.json); G2 with the full MP4.

**Open questions for Franco:** none now (N0155 at G2).

**Prompt for the next session:** "Run the project skill wd-video with argument 002." (fallback: "You are the **block C** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English."). Opened automatically (D-89).

---
## Earlier (session 8)

## UPDATE 2026-12-11, session 8 (overrides everything below)
**Done (evidence):**
- **Voice samples CH41/CH43/CH44**: Drive `inbox/CHnn_sample.mp3.mp3` → `cast/CHnn_sample.mp3` (rclone moveto); media.json +3 (sha256, Drive ids); `channel/licences.json` LIC-EL-0011..0013; transcribed (faster-whisper base.en): all say the 001 shop-clerk sentence (= CH20's `sample_text`); median F0 measured CH41 111 Hz (m), CH43 257 Hz (f), CH44 221 Hz (f). Franco OK by ear, labels party_colleague_voice / teen_voice / boss_voice → **voices locked** (N0152). Commits 26811d4 and the next one.
- **Extras sheet** (Franco OK to draw, N0153): `03_cast/sheets/extras_sheet.png`, composition `Extras002` (`system/remotion/src/anim/ExtrasSheet002.tsx`, data `EXTRAS002` in `src/cast/anthropic002.ts`): CH30 five silhouettes in folding chairs, CH31 floor/desk staff with blank badges, CH40 teacher (grey hair, glasses, warm-brown knit jacket, chalk dust).
- **G1 review pack**: `views/G1_review.md`, `views/G1_script_readthrough.md` (spoken lines from script.json v14).
- **G1 approved** (validations.json: T5r = 3, no sentence given): look **option 1** (colour_script `franco_chosen`), all sheets validated → every cast look `locked`; script.json v14 `locked: true` (`wd-validate convert --version 14 --locked`), `state.json` locks.script = 14, stage `block_C_ready`; **N0001 closed** (balanced sources: yes, for 002 only); FS1/FS2 Dario silent OK (N0154). `--gate G1` passes; evals.json written; `wd-next 002` → block C.

**Open questions for Franco:** none. Things to know in block C: HookOpen002 still ticks the price; change it to the $83 → $111.50 jump (N0151) in block C/D. The voice clones use the shop-clerk sentence as `sample_text` (exact transcript).

**Next session (block C session 1):** stage cards `07-voice.md`, `06-table-read-story-reel.md` → G2 (animatic MP4 at full length with the voice).

**Prompt for the next session:** "Run the project skill wd-video with argument 002." (fallback: "You are the **block C** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English."). Opened automatically (D-89).

---
## Earlier (session 7)


**Done (evidence):**
- **A3 G1 look frames** (N0150), commit 0c4cf56: `02_story/frames/` S01 (hook's frozen grey print, same in both options), S03-1/-2 (empty workbench, card 2006), S09-1/-2 (CH02, test turns green), S12-1/-2 (loss tower in a mirror: $104.0bn F027, $94.3bn F145, +$6.6bn F031 on screen), `contact_G1_frames.jpg`. Code `system/remotion/src/videos/002/Frames.tsx`, compositions `Frame002-<S>-<1|2>` (Root.tsx). Option 1 = Print for the life (S03, S09), Lamp desk (S01, S12); option 2 = 001's arc (Lamp to S05, Daylight from S06).
- **A4 ear pass round 2** on the 25 lines new in v5, commit 265b9a3: EP019–EP024 accepted and applied (FTX estate, convertible-note order, F119 'in the company's words' → 'By its account' (the quote is only the capability list), run-rate, 'ordered the company designated', 'used that right in full'); EP025, EP026 refused (reasons in the file). `script.json` v14: 1,952 words, ≈ 756 s; S1 0, S2–S5 pass, S7 yes (hook untouched), T2r pass. Only CA1 fails.
- Noted from session 6's last commit: **N0151** price jumps $83 → $111.50, hook kept, N0126 closed. (HookOpen002 still ticks; S01 frame shows the landed $111.50; change the tick to a jump in block C/D.)
- Drive `videos/002-anthropic/inbox/` checked at 10:45 UTC: empty (no CH41/CH43/CH44 samples yet).

**Waiting for Franco:** (1) ElevenLabs samples for CH41, CH43, CH44 in Drive `videos/002-anthropic/inbox/` (briefs in `03_cast/voice_briefs.md`); (2) N0001 at G1. Then CA1: voices locked + sheets validated at G1 (CH20–22, CH41, CH43, CH44; extras CH30/CH31/CH40 on the shared extras look).

**Next session (block B session 8), in order:** move the samples to `cast/`, media.json + licences (LIC-EL), cast.json voices `sample_received` → Franco's OK by ear → lock; G1 with the real thing (block_prompt §4: promise, plan, hook, full script, cast sheets, the frames above for the look pick, refused notes incl. EP025/EP026, diff since his last look, `wd-validate scorecard`); record his verdict in validations.json; on approval set looks/locks, `state.json` → `G1_pending`/approved, block C.

**Prompt for the next session:** "Run the project skill wd-video with argument 002." (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English."). Not opened automatically (D-89): waits for Franco's samples.

---
## Earlier (session 6)

## UPDATE 2026-12-11, session 6
**Done (evidence):**
- **Script v5** `02_story/script.md` → `script.json` v10: 1,974 words, ≈ 765 s (12:45) at 160 wpm, dialogue 12 %. `--gate 05`: S1 0, S2–S5 pass (S4 89.6 s), **S7 yes (hook untouched)**, T2r pass (D-88). Only CA1 fails (cast not locked). Commits 82c9b79 → aaea201 + closing commit.
  - Franco's scenes in place (N0128, N0131): FS1 = B02.03 (school/board, narrator line over it, Dario silent), FS2 = B05.01 (party, CH41 one line), lean years = B06.03 (FTX F058, Amazon notes F053, convertible note explained F150, yearly losses F153, empty chairs as mood only), FS3 = B09.03 (CH02 silent feet on table, F154 non-coder story attributed, CH43 one line), FS4 = B10.03 (CH44, robots), FS5 = shows in B12.02.
  - Explanations (N0130): IPO F147, base deal + banks' extra shares F152/F004, funding round and valuation F149, run-rate F148 ("a speed, not money in the bank"), three models F113, computer use F117, convertible-notes callback at the loss (F030/F145), full appeals court F151.
- **Facts v6** (A1 subagent, commit 8a1232b): F147–F154, sources SRC37–SRC41 hashed, pushed to Drive. **Independent fact-check** (subagent, commit 1baeca8): all 8 confirmed; notes N0141–N0148 closed by A1 with script fixes ("agreed to sell", Pentagon-narrowed line cut, "money came from investors" cut, run-rate = company's own measure). `--gate 02` passes; **locks.facts = 6**.
- **Braintrust 1c** on new blocks (subagent, commit 3580dcf): N0133–N0140. A2 closed N0134, N0135, N0138, N0139, N0140. **Open to Franco: N0133 (major, FS2 party: toast to Dario reads as founders' version / as Altman; option: toast the room), N0136 (major, FS3: company customer story over a teenager reads like an ad; option: match picture or drop the line), N0137 (minor, FS4: Claude mark on robots).**
- **Cast**: CH40 (teacher, extra), CH41, CH43, CH44 (fictional, 1 line each) added, voices `draft` (briefs in cast.json). **Model sheets v3 rendered** in Remotion for CH20, CH21, CH22, CH41, CH43, CH44 (`03_cast/sheets/`, `system/remotion/src/cast/anthropic002.ts`, new hair style `curly`), look status `proposed`; contact sheet sent to Franco. No dated photos checked for D-50 (only the traits Franco OK'd in N0132 drawn).

**Franco answered (N0149, after the handover):** looks OK; FS2 toast to the room (N0133 closed); robots unbranded (N0137 closed); CH20 hair brown #6b4528 (sheet re-rendered). **N0150**: voice briefs OK (samples still needed), frames OK (draw next session), FS3 company-story line dropped (N0136 closed). **N0151**: price jumps $83 → $111.50; hook kept as it is (N0126 closed). Still open: voice samples for CH41/CH43/CH44, N0001.
**Waiting for Franco (asked at the end of session 6):** (1) OK on CH41/CH43/CH44 looks and voice briefs, then ElevenLabs samples in Drive inbox/; (2) OK to draw G1 frames (S01 freeze print, S03 empty workbench, S09 developer + green test, S12 loss tower/mirror; both look options; Remotion); (3) N0133, N0136, N0137; (4) price ticking vs jump; (5) N0001; (6) N0126; at G1 also: Dario silent in two illustrated, undocumented situations (FS1 school, FS2 party).

**Next session (block B session 7), in order:** record Franco's answers (franco_pick notes) and apply them; voice samples → lock CH41/CH43/CH44 voices; Franco validates sheets → lock CA1 (extras CH30/CH31/CH40 need a look lock too); A4 ear pass round 2 on v5's new lines only; A3 frames for G1; G1 with the real thing (block_prompt §4, scorecard).

**Prompt for the next session:** `/wd-video 002` (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English."). Not opened automatically (D-89): the next step waits for Franco.

---
## Earlier (session 5)

## UPDATE 2026-12-11, session 5
**Done (evidence):**
- **A4 ear pass** `02_story/ear_proposals.json` EP001–EP018 (round 1): long breaths split, repeats and 'it' ambiguities fixed, 3 accepted_modified (EP003 'half' = F101 claim; EP010 keeps F038's 'run-rate'; EP014 says '$81.3 billion' = F003 wording, screen keeps $81.34bn). Commit b4b36e9.
- **Lexicon** +13 (Amodei, Olah, Precita, Cherny, Hegseth, Gensler, Reuters, Riccardo, Caltech, GPT-3, CNN, IPO, Quora) with fact ids.
- **Tool**: `system/sound/spoken.py` says '$26.0 billion' as 'twenty-six billion dollars' and '$73.85' as 'seventy-three dollars and eighty-five cents' (`system/tests/test_spoken.py`).
- **Braintrust round 1b** (independent subagent, no dossier/handover): N0114–N0127 (8 major). 13 closed in **script v4**, N0126 (hook's rhetorical third question) **refused → Franco at G1**. Key fixes: no 'demand pushed the price' (N0114), '[earlier]' no longer voiced and Dario's 'benefit' line removed (N0117, N0124), 'upheld one of the two designations' (N0118), CH02 scene ends sceptical (N0119), CH03 no buyer motive (N0116), questions at S06/S07 relaunches (N0120). Commit 1acfcdc.
- **Script v4**: 1,653 words, ≈ 644 s (10:44) at 160 wpm, dialogue 13.8 %; S1 0, S2–S5 pass, S7 yes; ≈ 75 s still free for FS1–FS5.
- **Cast**: CH02/CH03/CH11 sheets copied from 001 (`03_cast/sheets/`). Looks **described, not drawn** (status draft) for CH20, CH21, CH22, CH30, CH31 — waiting for Franco's OK (D-84 Q7). Traits of real people to check on 2–3 dated photos before drawing (D-50).

**Still blocking G1:** CA1 (CH20–22, CH30–31 looks: descriptions OK'd by Franco (N0132), sheets not rendered/locked). **CH20 voice locked** (Franco OK by ear, label 'dario_voice', N0113 closed).

**Franco's scenes received (N0128)**: drafted in `02_story/franco_scenes.md` (section 2026-12-11), not yet in script.md; FS2 without Sam Altman (fictional colleague), 'lean years' narration from F021/F058/F053 only, FS4 robots read reports instead of investing; ≈ 744 s; **no cut: Franco accepts up to ≈ 17 min for 002 (N0129)**, T2r will fail → his choice at G1; D-37 for the channel not ruled. **The 3 changed drafts are approved (N0131)**; length is now a channel rule, **D-88: 10–17 min** (T2r 600–1020 s).
**Franco (N0130): take time to explain so people understand, no rush.** Script v5 adds plain explanations (IPO and base deal, valuation rounds, run-rate, Constitutional AI, computer use, the paper loss, supply-chain designation, en banc), each from facts/A1; Braintrust looks at the new blocks; rate stays 160 wpm.
**Waiting for Franco** (asked at the end of session 5): (1) [done: drafts approved, N0131]; (2) CH20 voice: ElevenLabs name + OK by ear (N0113); (3) OK on the described looks; (4) price ticking vs jump; (5) N0001; (6) N0126 (his hook's third question).

**Next session (block B session 6), in order:** record Franco's answers (franco_pick notes); add his scenes (A2 converts, new CH4x if needed, quick Braintrust look at those blocks); render model sheets v3 for CH20–CH22 + extras (`ModelSheetV3.tsx`, `SheetV3-<id>`), lock CH20 voice; A4 ear pass round 2 on new lines only; A3 frames for G1 (S01, S03, S09, S12 in both look options — describe to Franco first); G1 with the real thing (block_prompt §4).

**Prompt for the next session:** `/wd-video 002` (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.")

---
## Earlier (session 4)

## UPDATE 2026-12-11, session 4
**Done (evidence):**
- **Script v2** `02_story/script.md` → `script.json` v2 (converter OK): 13 sections, 1,646 words, ≈ 642 s (10:42) at 160 wpm, dialogue 14.7 %. Lints at `--gate 05`: S1 0, S2 pass, S3 payoff 5.1 s / hook 24.6 s (estimate; picture runs to ≈ 40 s), S4 78 s, S5 0 multi-figure sentences (mean 9.8 words), **S7 yes**, T2r 642 s, P1 = P5 = P8 = 1.0. Commit 178c2c0.
- **Hook**: the six heard lines are hook_workshop.md v4 word for word with its 7 changes (OK'd in N0110); recorded as **N0111** (franco_pick, `hook_sha256=09ef2547…ea4a`). Any hook change goes back to Franco and breaks S7.
- **Room for Franco's scenes (N0112)**: v1 ran 688 s; v2 cut 123 words (moved to on-screen text: OpenAI's note, the constitution, the D.C. Circuit line, the IPO date, the founders' vote; cut: retina, Cherny's API line, Cowork in S08) → ≈ 75 s left inside 12 min. Five marked slots `▶ SLOT FS1…FS5` (S02, S05, S09, S10, S12; HTML comments, ignored by the converter); rules + block template in `02_story/franco_scenes.md` (D-48/D-49: fictional characters or silent real people, no invented words for real people, no figure/date/real company in acted lines, flagged, no Altman scene).
- **plan.md v3.2**: S01 = Franco's hook (second by second), hook type, fingerprint, thumbnail note for G4; the desk now first appears in S10.
- **cast.json**: CH20 and CH22 silent interview stills added to `silent_scenes` (hook change 3).
- **Licences**: the 4 hook-test sounds as LIC-OV-0045…0048, **CC0 read today on each sound's Freesound page** (Freesound API still 401 through the proxy; the HTML pages work). Files are git-ignored and not in this container.
- Script facts I checked while writing: Daniela = Dario's sister (F102 quote); the founders' vote vs the trust (F068 vs F069: the plan's "founders keep control of the board vote" was too strong; v2 shows both on screen only).

**Not done / open:**
- **CA1 (blocking at G1) fails**: CH20, CH21, CH22, CH30, CH31 cast entries incomplete / not locked (voice sample for CH20 waits on Franco; model sheets missing for CH20–CH22, and CH02/CH03/CH11 sheet PNGs not in the repo). Needed before G1.
- **CH20 voice sample received, then replaced by a new voice (v2)** (Drive cast/CH20_sample.mp3, v1 kept as CH20_sample_v1.mp3; .txt transcript; media.json, LIC-EL-0010, cast.json status sample_received, N0113): male, 17.2 s, again the 001 shop-clerk sentence (confirmed by faster-whisper transcription, LIC-FW-0001); voice name and an OK by ear still needed.
- Waiting for Franco: (1) his added scenes in FS1–FS5 (plain words are fine; A2 converts and sends back); (2) price on the board ticking vs jump $83.00 → $111.50 (B01.01 show line); (3) N0001 balance of sources; (4) CH20: ElevenLabs voice name, accent OK, not a soundalike (N0113). Narration bubble: kept per D-84 Q10 (hook + key lines), he can drop it at G1.
- Not run yet: Braintrust round 1b on the script (better on the version with Franco's scenes), A4 ear proposals (`ear_proposals.json` does not exist yet), A3 frames for G1 (S01, S03, S09, S12, both look options), N0064 appeals re-check before G1.

**Next session (block B session 5), in order:** add Franco's scenes (new CH4x in cast.json if needed, sketches described before drawing); A4 ear pass; Braintrust round 1b (independent subagent) and close its notes; CA1 (cast sheets/voices); A3 frames; G1 with the real thing (block_prompt §4).

**Prompt for the next session:** `/wd-video 002` (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.")

---
## Earlier (session 3)
## UPDATE 2026-12-11, session 3
**Done (evidence):**
- Braintrust round 1 on plan v3 (independent subagent): N0099–N0108 (8 major, 2 minor), all closed by A2/A3; N0102 partly refused (Dario off screen S06–S10 follows Franco's outline → Franco at G1). **Plan v3.1** (`02_story/plan.md`): promise reworded, no motive from the father's death, S12 seven heard figures, S13 "who" = co-founders + builders, hook ≤ 40 s. P1, P5, P8 = 1.0. Commit 4686c1d.
- Quote check 2 (independent subagent): F086, F099 confirmed (F099 only with its ¶60 context: OpenAI decisions he did not control; "things", never "decisions", inside quotes). **facts v5**, locks.facts = 5, CA5 1.0. Commits 4f974e4, 52f042f.
- Cast v3.1: CH20 age variant + v3 quotes, new CH22 Boris Cherny (silent), CH01 cut, CH03 5 / CH11 4 / CH02 2 lines; figure colour #3f6dff (contrast ≥ 3 on Lamp and Print keys). Commits bf99720, 4686c1d.
- Cut-off 2026-12-08 confirmed by Franco (N0098).
- **Franco rewrote the hook (N0109, his text as written)**: IPO-day cheering → freeze frame in a tilted photo print, punch-in, "This is Anthropic" with a curved callout arrow → photo-stack montage → interview stills → "How did they raise $81 billion?" / "Who is behind it?" on a black card → flashback to Dario's youth. `02_story/hook_workshop.md` v4: second by second, the animation terms he asked for, **7 [proposed] changes** (no "millions"; English of line 2; interview frames as silent drawn stills; a court-ruling print for risk; "1983" not "a few years"; IPO scene flagged illustration; thumbnail at G4). Commit e90e8c3.
- **5 s test of the hook opening**, sent to Franco: Remotion composition `HookOpen002` (`system/remotion/src/videos/002/HookOpen.tsx`, commit b6c6318; render ≈ 28 s: `npx remotion render src/index.ts HookOpen002 out.mp4 --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`). 4 Freesound CC0 sounds, git-ignored in `system/remotion/public/hook002/`: Ev-Dawg 360620 (crowd), Fenodyrie 583950 (hand bell), cabled_mess 338220 (shutter), TubbsMedia 377124 (marker). **Not yet in `channel/licences.json`** (add as LIC-OV). MP4 only in the session scratchpad (re-render from code). Freesound API gave 401 through the proxy; sounds found via Openverse. Not checked by ear.

**Franco's answer (N0110)**: the print turns grey at the freeze (done, v2 sent); continue to the script (read as OK on hook v4 and its 7 changes); he will add unofficial scenes to captivate (D-48/D-49 apply).
**Still waiting for Franco:** OK or changes on the 7 proposed hook changes; narration bubble in the hook yes/no; the ticking price ($83.00 → $111.50 shows in-between values that are not facts; alternative: jump from $83 to $111.50); N0001 at G1; CH20 voice sample.

**Next session (block B session 4), in order:** record Franco's answers (franco_pick notes); write the hook lines exactly as agreed into `script.md` (card 05), then the body (≈ 1,776 spoken words, 160 wpm), S1–S5, S7; update plan.md S01 to his hook; licences for the 4 sounds; A3 frames for G1 (S01, S03, S09, S12, both look options); Braintrust round 1b on the script; G1.

**Prompt for the next session:** `/wd-video 002` (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.")

---
## Earlier (session 2)
### UPDATE 2026-12-11, session 2
**Done (evidence):**
- Stage 01 for Franco's outline (N0081, N0082): 21 new sources SRC16-SRC36 (hashed, pushed to Drive), facts F083-F146; `dossier.md` "v4 addendum". Central question = Franco's (N0083). Commit 3d34aa7.
- Tool fix: `wd-research source` gave new ids as count+1 and overwrote SRC15 (ids have a gap at SRC07); now highest+1, test in `system/tests/test_research.py`. Same commit.
- Stage 02 (independent subagent, no dossier): 27 key facts, 22 confirmed, 1 corrected (F138), 4 contested (F092, F134, F136, F137); notes N0084-N0097 all closed by A1 with fixes; N0079, N0080, N0064, N0082 closed. `--gate 02`: R1 1.0, K1 1.0. **facts v4 locked** (`state.json` locks.facts = 4). Log in `01_research/counter_check.md`.
- **Plan v3** `02_story/plan.md` on Franco's outline: 13 sections [0:00-11:20], mapping table of his 16 points at the end, cut-off moved to **2026-12-08** (to tell the stock after the bell), corrections written in the sections; `colour_script.json` v3. P1, P5, P8 = 1.0. Commit 66f4fa4 + closing commit.

**Corrections to tell Franco (all in plan v3):** company = Anthropic, Claude = its assistant (S05); "ethics, morals" = company's account; "learn from mistakes" = Constitutional AI as the paper says (self-critique against written rules, S06); **no source for a safety talk with Sam Altman** → shown through Dario's and Jack Clark's own words (S04); "creates music" → Boris Cherny's first experiment *reacted to the music he was listening to* (S09); "everyone on YouTube/TikTok", "everyone wants their Claude" → JetBrains survey (39% of developers) and the Jan-Feb 2026 software selloff (S09, S10); father's death: only Dario's words, disease not named, cure timing "a few years later, by his account" (F092 contested).

**Next session (block B session 3), in order:**
1. Braintrust round 1 on plan v3 (independent subagent, `system/skills/wd-braintrust/`); close or refuse its notes.
2. Hook workshop with Franco (he owns the hook, D-84 Q4): rewrite `02_story/hook_workshop.md` for v3 (option: park chairs → the amount → his three questions; his two questions from N0081 inside); record his pick as a `franco_pick` note.
3. Cast: new CH22 Boris Cherny (real, silent), CH20 age variant (young Dario); update `03_cast/cast.json`. Then script (card 05), A3 frames for G1 (S01, S03, S09, S12).

**Open for Franco:** N0001 (balance of sources); cut-off 8 Dec 2026 confirmed by Franco (franco_pick note); the hook; CH20 voice sample (below).

**Prompt for the next session:** `/wd-video 002` (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.")

---
## Earlier (session 1)

## UPDATE 2026-12-11 (end of session): Franco's new outline — this overrides "Next step" below
Franco gave a 16-section, biography-led outline (note **N0081**, franco_pick, his text kept as written) and two questions for the hook: "Why did such a small company grow so fast?" and "Who is behind this success?". He asks: reformulate the script from it, research the missing facts, correct errors, harmonise. Plan v2 stays as history; plan v3 follows his outline.
**Next session, in this order:**
1. Stage 01 (A1): research the facts listed in **N0082** (childhood and parents, studies, father's death and Dario's own words, any documented safety talk with Sam Altman, the co-founders, Constitutional AI worded as the papers say, the Claude 3 family Haiku/Sonnet/Opus, tool use / computer use / agents, Boris Cherny and Claude Code, developer and business adoption with sources, stock path to the cut-off, AI-bubble commentary attributed, prospectus risk factors on customer switching). Plus N0079, N0080, N0064.
2. Stage 02: independent fact-check of the new facts (subagent, never reads the dossier) → facts v4 locked, `state.json` locks.facts = 4.
3. Plan v3 on Franco's outline, with these corrections to check against the facts (tell Franco each one):
   - the company is **Anthropic**; **Claude** is its model (S07 "fonde Claude");
   - "ethics, morals" is the company's own account → attributed (N0001 conflict of interest);
   - "learn from their mistakes" → say exactly what the method is (e.g. Constitutional AI), as the papers word it;
   - "creates music" (S12): Claude does not generate audio as far as known → verify, likely cut or reword;
   - the Sam Altman conversation (S05): show only if a source documents it; never invented dialogue for real people (D-48);
   - "everyone talks about it on YouTube/TikTok", "everyone wants their Claude", "companies cut their costs": only with sources, attributed;
   - the father's death and regret: only Dario's own public words, with care (a real family's grief).
   16 sections in 10–12 min ≈ 40 s each: merge where the facts are thin.
4. **Answered by Franco (N0083)**: keep the funding rounds, the Pentagon chapter and the 'loss' scene inside his outline; central question = "How did they raise $81 billion? Why did such a small company grow so fast, and who is behind it?" (update `facts.json` > `central_question` at facts v4).
5. Then the hook workshop again (Franco's two questions inside), script, G1.

## Done (block B session 1)
- **Stage 03, plan v2** `02_story/plan.md`: promise sentence first, title / thumbnail / first-5-s ideas, story in three sentences, device "two clocks" (an illustrated IPO desk + the past opened page by page from the prospectus), 11 sections [0:00–11:20], dialogue budget ≈ 15 %, cut-off 2026-11-20. `wd-validate video`: P1 1.0, P5 1.0, P8 1.0, P2 8/8 (information).
- `02_story/colour_script.json` (draft): look proposal "Print for the past, Lamp for the desk" (option one) vs 001's arc (option two); Franco picks at G1 from real frames (D-43, D-87).
- **Braintrust round 1** (independent subagent): N0066–N0078 (7 major, 6 minor); all closed against plan v2, N0075 partly refused (date card stays right after the first bet: D-84 Q5).
- **Quote check** (independent subagent, `01_research/counter_check.md` last section): F065, F066, F076, F077, F078 confirmed; A1 wrote `facts.json` **v3** (counter_check on F065/F066, F078 locator, N0065 closed), `state.json` locks.facts = 3. CA5 passes.
- **Stage 04 draft** `03_cast/cast.json` + `voice_briefs.md`: reuses 001's CH01, CH02, CH03, CH11 (voice + look as they are, status locked; new roles: engineer, developer, investor, banker); new CH20 Dario Amodei (quotes_only F065, F066; Irish voice brief, never a soundalike), CH21 Daniela Amodei (silent), extras CH30, CH31.
- **Hook workshop step 1** `02_story/hook_workshop.md`: option A v2 "The box and the amount" (recommended), option B "The loss that sold"; three questions for Franco.
- System: `system/wdlib/plan.py` P6 now skips pipeline v2 ids (G1–G4, Q-numbers, A1–A5, U-lots, 00N) + test.
- Commits on `claude/zealous-hopper-deag6z`: b364f38, d4194dc, 59fcffc, and the closing commit of this session.

## Waiting for Franco
1. Hook workshop: A or B, retouches, investor line in the hook yes/no, narration bubble yes/no → record a `franco_pick` note (target `hook`).
2. `CH20_sample.mp3` (Dario's voice, brief in `03_cast/voice_briefs.md`) in Drive `inbox/`.
3. Confirm the reuse of 001's four characters in new roles (card 04 says "same archetype"; the roles differ, the assets do not).

## Next step (block B session 2)
- Record Franco's hook pick; write the hook lines exactly as agreed (card 05) and the body of `script.md` (160 wpm, ≈ 1,776 spoken words), convert, S1–S5, S7.
- A1 notes before the script lock: N0079 (government's own statement on the Pentagon dispute), N0080 (nine-month fair-value charge), N0064 (litigation status).
- A3: model sheets v3 for CH20, CH21 and v3 renders of CH03, CH11; real frames of S01, S05, S07, S10 in both look options for G1.
- Braintrust round 1b on the full script, then G1 (promise, plan, hook, script, cast, look; N0001 to Franco).

## Open questions for Franco (at G1)
- N0001: balance of sources (Anthropic's own vs others); the plan applies "Anthropic's claims as its account" meanwhile.
- Title figure perimeter: $81bn (base) is used; $93.5bn / $119.5bn are said in the video.

## Prompt for the next session
> /wd-video 002   (fallback: "You are the **block B** session of video **002-anthropic** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.")
