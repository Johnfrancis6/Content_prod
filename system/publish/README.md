# system/publish — stage 10 (A5) scripts
- `subtitles.py <video>` writes `07_publish/subtitles.srt` from the locked lines; `--check` prints PU3.
- `package.py <video>` writes `07_publish/description.txt` (hook, chapters, method, numbered sources) from `input_<video>.json`; prints chapters and PU2.
- `clearance.py <video>` writes `07_publish/clearance.json` (card 10 checks + package checks) from the video's files and `publish.json`; `review_<video>.json` holds lines read by hand.
- `input_<video>.json`, `review_<video>.json`: per-video inputs (kept here because the video tree has no schema for them).
- `shorts.py <video> <final.mp4> <out_dir>` cuts the vertical Shorts (1080×1920, ≤ 60 s: blurred fill, title, burned subtitles) from `shorts_<video>.json` (v3, block D).
- v3 videos: `subtitles.py` and `package.py` add the picture's `voice_offset_s` (`05_production/direction/meta.json`); `package.py` moves the sources that overflow 5,000 characters to `07_publish/pinned_comment.txt` (`sources_last` in the input lists the ones to move first); `clearance.py` reads `direction/S*.json`, `06_sound/sound.plan.json` + `measured.json` when the v2 files are absent.
- `short_thumb.py <video> <src_dir> <out_dir>` composes the vertical Shorts thumbnails (1080×1920) from the generated 16:9 thumbnails (crop + text, D-102) per `short_thumbs_<video>.json`; `thumb_text.py` sets the text on the 16:9 thumbnails per `thumbs_<video>.json`.
