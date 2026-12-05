# system/remotion/src/reel (owner: A3 wd-production, stage 06)
Story reel and the per-video look (Franco's visual session, D-43).
- `make_reel_data.py`: script.json (+ colour_script, cast, facts, and the table read's `timeline.json` when it exists) → `reel_<video>.json`: one entry per block with its set (chosen from `where` by keyword), cast, lines with frames, show items with fact values, sensitive facts, recon card. No authored text or number.
- `BlockFrame.tsx`: one frame for one block with the real components (Character, GrowthChart, DocHighlight, white deformed bubbles D-54, narration at the bottom D-55, recon card, name cards D-48); `annotate` adds French notes for Franco (block, time, facts, sensitive facts).
- `Sets.tsx`: rough sets drawn in code (stand-ins until stage 08's Gemini images).
- `StoryReel.tsx`: compositions `StoryReel` (MP4, audio from `public/reel/table_read.mp3`, git-ignored), `ReelStill` (one still per block), `ReelStills` (all the board's stills in one render: `--sequence`), `LookFrame` (one block under a look option, for the visual session).
- `make_board.py`: the stills + reel data → `board.html` (French labels for Franco) and `videos/<video>/05_production/storyreel.json` (T1r).
- Look options: `../lib/look.ts` (A Lamp, AB Lamp then daylight, C Print), tinted per section by `colour_script.json`.
