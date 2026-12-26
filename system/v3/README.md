# system/v3
Block C (v3) tools: `make_shots.py` (direction/Snn.json + voice timing → 05_production/animatic.json + shot_list.md) and `check_v3.py` (E7 on the data and the render).
`render_animatic.mjs` (540p render of one animatic.json, or a time range) and `stills.mjs` (review frames in one bundle, 4 browsers; `--final` = final look, `--scale 0.5`). `ext006.tsx` in `system/remotion/src/v3/` holds the sets and objects added for 006.

Timing (2026-12-24, Franco: « veille a la coherence du timing »), all off unless asked for:
- **Word times**: `final_voice.py assemble --words` writes `04_audio/words.json`; in a direction file `@2~billion` = the start of that word in line 2 (`#2` second time it is said, `>` its end, `+0.1` offset). An object arrives on its word.
- **New voice under an old direction**: keep the old word times as `04_audio/old_timeline.json` (`{block: {start, end, lines: {line: {start, end, words}}}}`, absolute seconds) and put `"warp": "old_timeline.json"` in `meta.json`: every time written on the old voice moves with its word. A block rewritten on the new voice carries `"now": true`.
- **`autoact.py`** (`"autoact": true` in `meta.json`): people look at what arrives and react, nobody stands still more than about 2 s; the direction files always win.
- **`check_timing.py VIDEO`**: pause lengths, words shown late, stretches without an event, texts cut by the frame. A late word that is meant (another use of the word) is explained in `meta.json` > `timing_ok` `{text: reason}`.
`a008.mjs`: contact sheets, 540p render and data export (shot list, sound events) of the 008 animatic, whose scenes are written in `system/remotion/src/v008/`.
