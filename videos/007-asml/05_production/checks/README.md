# Checks — 007-asml, block C

- `E7.json`: `system/v3/check_v3.py` (shot lengths, framing).
- `timing.json`: `system/v3/check_timing.py` (pauses, texts against words, stretches without an event, texts cut by the frame).
- `keywords.tsv`: every event tied to a word, with the word time and the event time (written by `direction/build.py`).
- `E3.md`: on-screen texts against facts.json, corrections and final frame check.
- `effects.tsv`: effect levels read by `direction/fine.py`.
