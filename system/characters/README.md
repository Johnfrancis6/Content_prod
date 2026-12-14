# system/characters
Tools of the character base v3 (D-92), outside the 002 pipeline:
- `lipsync.py voice.wav` → `voice.lips.json` (per frame: mouth opening and shape o/w/r/c) for `lipsAt()` / `useLips()`.
- `check_sheets.py` → visual regression of every sheet against `ref/` (run before committing a change in `system/remotion/src/characters/`; `--update` only after Franco OKs a deliberate change, with a version bump).
