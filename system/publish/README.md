# system/publish — stage 10 (A5) scripts
- `subtitles.py <video>` writes `07_publish/subtitles.srt` from the locked lines; `--check` prints PU3.
- `package.py <video>` writes `07_publish/description.txt` (hook, chapters, method, numbered sources) from `input_<video>.json`; prints chapters and PU2.
- `clearance.py <video>` writes `07_publish/clearance.json` (card 10 checks + package checks) from the video's files and `publish.json`; `review_<video>.json` holds lines read by hand.
- `input_<video>.json`, `review_<video>.json`: per-video inputs (kept here because the video tree has no schema for them).
