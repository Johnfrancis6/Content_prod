# Block D — Picture, sound, packaging, publish (4 sessions) → V4

> **Superseded from video 014 (D-155, 2026-12-31)** by `docs/v4/sessions/4_animation.md`, `5_sound.md`, `0_central.md` (step 4, upload folder, still used). Kept for videos 001 to 013.

**Goal**: the final cut and its packaging, approved by Franco, published.

**Inputs**: V3 approved (script, voice, animatic locked: no timing change after V3); `channel/sound_lessons.md`.

**Outputs**
- `05_production/`: final picture, 1080p, on Drive.
- `06_sound/sound.plan.json` + `sound_plan_fr.md` (where each sound goes, agent-placed, D-105), stems, mix; `final/final.mp4` on Drive.
- `07_publish/publish.json`: the 3 title + thumbnail pairs picked at P (YouTube Studio test: A/B or dynamic thumbnails), **short description** (D-133: 1–2 sentences of context, about 6 light chapters from 0:00, at most 3 useful links, one line on synthetic voices and "not financial advice"), full source list in `pinned_comment.txt`, subtitles, AI disclosure, end screen + playlist.
- Shorts: drawn from the finished video, later, in their own session (D-139, `docs/v3/briefs/shorts_a_traiter_fr.md`).
- `views/V4_review_fr.md`.

**Steps**
1. **Sessions 1–2 — picture**: build from the animatic, same shot list (camera and acting: `docs/v3/channel/animation.md`; lip-sync from the final voice); images per overview rule 4 (complex images generated, `wd-image` gate); `check_reel` (E7); frame check of on-screen text (E3).
2. **Session 3 — sound** (card `docs/v3/channel/sound.md`, D-105): read `sound_lessons.md`; write the plan (`sound.plan.json` → `sound_plan_fr.md`); music = the 1–2 channel tracks; **the agent finds** (recorded, licensed) **and places every effect**; mix (`system/sound_v3/mix_v3.py`); no stop for Franco: he hears it at V4; E8.
3. **Session 4 — packaging**: finish the package chosen at P (D-97): keep the 3 pairs picked at P, retouch if needed (`wd-image check`), description, chapters, subtitles, end screen + playlist; clearance (E9).
4. **Upload folder** (Franco, 2026-12-14; example: Drive `videos/002-anthropic/`): Drive `videos/<id>/00_PUBLISH/` holds everything to upload: `<id>_final.mp4`, `thumbnail.png`, `subtitles_en.srt`, `description.txt` (with chapters), `titles.txt`, `upload_guide.md` (step by step in YouTube Studio); `docs/` = copy of the repo folder `videos/<id>/`; `README.md` = index of the Drive folder. Server-side `rclone copy`; the repo stays the master of the text files.
5. Publish after V4 (Franco uploads or confirms the upload); `state.json` `published`; session count in `validations.json`.
6. **Measurement** (D-97): give Franco `docs/v3/audience_template_fr.md`; at D+2, D+7, D+28 his YouTube Studio numbers (CTR, 30-s retention, mid-point retention, traffic sources, Test & Compare winner) go to `evals.json` `audience`. Running tests and their readings: `docs/v3/tests.md` (D-142).

**Done when**: E3, E7, E8, E9 pass; V4 recorded; video published.

**Ask Franco**: V4 (sound included) in French: the final cut link (full length), titles, thumbnails, description; verdict, pick, score 1–5, one sentence, minutes.
