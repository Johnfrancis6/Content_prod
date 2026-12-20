# 003-nvidia · handover (block D session 4 packaging done → next: V4), 2026-12-20

## Done (block D, session 4 — packaging)
- **Demand check** (P was skipped on 003): `wd-yt outliers` "Jensen Huang resigns" + "Jensen Huang back Nvidia CEO" (`research_notes/yt/…_2026-12-20/`, 338 units). Validated pairs: The Money Timeline "Who Really Wanted Jensen Huang Out of Nvidia" (73×), Paper Billions "How a Chinese Spy Got Inside Nvidia" (34×, cartoon caricature). Proposal: `07_publish/packaging_fr.md` (17 titles in 6 categories, 3 thumbnail ideas).
- **Franco's pick** (N0068): title no. 12 "How One Man Walking Out Erased $1 Trillion" [F035]; thumbnail T1 "WHO SAVED HIM?"; Test & Compare titles no. 5 and no. 16, thumbnails T2, T3.
- **Thumbnails (done after)**: Franco made T1–T3 in the Gemini app (dropped in `00_PUBLISH/`, originals moved to Drive `07_publish/thumbnails/franco_originals/`); imported (`*_gemini.jpg`, gate pass), text set in code (`system/publish/thumb_text.py` + `thumbs_003-nvidia.json`), finals 1280×720 pass the gate and the 160-px glance test → `00_PUBLISH/thumbnail.png`, `thumbnail_T2.png`, `thumbnail_T3.png` (`media.json`, LIC-GEM-0004 to_check). Earlier the same day: Cloudflare FLUX.2 daily allocation used up (4006) and the Gemini API returned 429 on 3 image models (2026-12-20). Prompts: `07_publish/prompts/T1–T3.txt` (also Drive `00_PUBLISH/prompts/`); Franco's drop folder Drive `inbox/images/003-nvidia/` (created).
- **Subtitles** `07_publish/subtitles.srt`: 279 cues, PU3 100 %; `subtitles.py` now adds `voice_offset_s` (3.0 s cold open) from `direction/meta.json`; checked against the voice stem: median onset gap 27 ms, 1 line > 0.3 s.
- **Description** `07_publish/description.txt` (4,931 chars, 10 chapters) + `pinned_comment.txt` (sources 28–36): `package.py` is v3-aware (direction files, offset, `sources_last`, overflow to a pinned comment); input `system/publish/input_003-nvidia.json`.
- **publish.json** (titles, thumbnails, AI disclosure unticked per D-84 Q15 with a note, end screen 16:03–16:18, playlist, tags).
- **Shorts** (`system/publish/shorts.py`, new; `system/publish/shorts_003-nvidia.json`): SH1 0:00–0:44, SH2 12:15–12:57, SH3 14:29–15:20, 1080×1920, on Drive `07_publish/shorts/` (`media.json`).
- **E9** `clearance.py` (v3-aware) → `07_publish/clearance.json`: 11 checks, 10 pass, 1 warn (LIC-PIX-0002–0004 page URLs; LIC-GEM-0004 terms not re-read), 0 fail; hand review in `system/publish/review_003-nvidia.json`.
- **Drive**: `00_PUBLISH/` (final mp4 copied server-side as `003-nvidia_final.mp4`, srt, description, pinned comment, titles, upload guide, prompts, shorts), `README.md` index (`07_publish/drive_README.md`), `docs/` = copy of the repo folder.
- V4 pack: `views/V4_review_fr.md`; upload guide (French) `07_publish/upload_guide.md`.

## Next
1. V4: Franco's verdict, score, sentence, minutes → `validations.json`, with the session count (`list_sessions`, titles `003-nvidia ·`).
2. After upload: `state.json` `published`, then the D+2/D+7/D+28 numbers (`docs/v3/audience_template_fr.md`).

## Open questions for Franco
- Pixabay page URLs for MA, MB, MC (LIC-PIX-0002–0004).
- V4 verdict.

## Next session prompt
« Tu es la session bloc D, session 5 (miniatures + V4) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/D.md et videos/003-nvidia/HANDOVER.md. Le paquet est complet dans Drive 00_PUBLISH/ (miniatures comprises) : recueille la V4 de Franco, inscris-la avec le compte des sessions, puis la mise en ligne. Committe et pousse sur la branche claude/zealous-hopper-deag6z. Parle à Franco en français. »
