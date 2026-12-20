# Block D — Picture, sound, packaging, publish (4 sessions) → V4

**Goal**: the final cut and its packaging, approved by Franco, published.

**Inputs**: V3 approved (script, voice, animatic locked: no timing change after V3); `channel/sound_lessons.md`.

**Outputs**
- `05_production/`: final picture, 1080p, on Drive.
- `06_sound/sound.plan.json` + `sound_plan_fr.md` (where each sound goes), stems, mix; `final/final.mp4` on Drive.
- `07_publish/publish.json`: the title chosen at P + 2 alternatives, 3 thumbnails (for YouTube Studio "Test & Compare"; titles too if the account allows), description with sources and chapters, subtitles, AI disclosure, end screen + playlist.
- `07_publish/shorts/`: 2–3 Shorts (vertical, ≤ 60 s) cut from the strongest moments, each linking to the long video.
- `views/V4_review_fr.md`.

**Steps**
1. **Sessions 1–2 — picture**: build from the animatic, same shot list (camera and acting: `docs/v3/channel/animation.md`; lip-sync from the final voice); images per overview rule 4 (describe first; key images: prompt + folder + file name for Franco); `check_reel` (E7); frame check of on-screen text (E3).
2. **Session 3 — sound** (card `docs/v3/channel/sound.md`): read `sound_lessons.md`; write the plan (`sound.plan.json` → `plan_fr.py` → `sound_plan_fr.md`: where each sound goes); **Franco brings every sound** (one file per line in Drive `inbox/sounds/<video>/`; light sound: a few necessary effects, playful ones on playful moments, some background music); the agent places and mixes them (`system/sound_v3/mix_v3.py`); every answer becomes a line in `sound_lessons.md`; E8.
3. **Session 4 — packaging**: finish the package chosen at P (D-97): refine the thumbnail built at P on the final renders and add 2 variants (3 in all, characters recognisable, D-101), description, chapters, subtitles, end screen + playlist; cut 2–3 Shorts; clearance (E9).
4. **Upload folder** (Franco, 2026-12-14; example: Drive `videos/002-anthropic/`): Drive `videos/<id>/00_PUBLISH/` holds everything to upload: `<id>_final.mp4`, `thumbnail.png`, `subtitles_en.srt`, `description.txt` (with chapters), `titles.txt`, `upload_guide.md` (step by step in YouTube Studio); `docs/` = copy of the repo folder `videos/<id>/`; `README.md` = index of the Drive folder. Server-side `rclone copy`; the repo stays the master of the text files.
5. Publish after V4 (Franco uploads or confirms the upload); `state.json` `published`; session count in `validations.json`.
6. **Measurement** (D-97): give Franco `docs/v3/audience_template_fr.md`; at D+2, D+7, D+28 his YouTube Studio numbers (CTR, 30-s retention, mid-point retention, traffic sources, Test & Compare winner) go to `evals.json` `audience`.

**Done when**: E3, E7, E8, E9 pass; V4 recorded; video published.

**Ask Franco**: the sound plan (his files per line, or "rien"); the mix (score 1–5); thumbnail descriptions before any image; V4 in French: the final cut link (full length), titles, thumbnails, description; verdict, pick, score 1–5, one sentence, minutes.
