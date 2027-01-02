# The system on another machine or account (tested 2027-01-02)
Everything but the heavy files is in the Git repo. A cloud session of Claude Code needs, in its environment:
1. Access to the GitHub repo, **on the working branch named on the board**: the default branch dates from 2026-12-04 and has no v4.
2. The Drive: the variables `RCLONE_CONFIG_WDDRIVE_*` (names here, values never), and network access to Google, npm, PyPI, `download.pytorch.org`, Hugging Face, Freesound.
3. `bash docs/v3/setup.sh`: installs the rest, and prints `MISSING: …` for what it cannot install.

| Part | State |
|---|---|
| Picture (kit, camera, check), `wd-ci` | **tested** from an empty clone: set-up 6 s, first picture 3 s, checks green. Needs Node, Chromium through Playwright, ffmpeg, Python 3 |
| Drive | tested from every session of 014 |
| Voice | installed from zero on 2027-01-01 (`system/thumbs/film_014/README.md`); not installed again on 2027-01-02 |
| A personal computer (Windows, Mac) | **not tested** |
| Another assistant than Claude | not tested; the cards are plain text, but opening sessions uses Claude Code tools |

Where a film is still tied to 014: its scenes (`system/cinema/scenes/b0*.mjs`) and its mix (`film_mix.py`, `film_check.py`): examples to copy, not tools.
