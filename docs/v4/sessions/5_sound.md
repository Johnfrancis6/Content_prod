# Session 5: Sound
**Mission**: voice, music, effects, mix. Two passes: the voice comes before the picture, the rest once, on the final picture (D-182): one session per pass, no provisional mix.

**Inputs**: `docs/v4/sound.md`, `channel/sound_lessons.md`, `channel/voices/VOICES.md`.

## Pass 1: voice (step 5, after the last script change)
1. Tone of each line from the script; clips of the narrator in `channel/narrator/`. A missing clip: ask Franco with the exact text to record.
2. The mascot speaks with the narrator's voice, a little higher, its own take (D-138).
3. Make and place the takes: scripts, install and order in `system/thumbs/film_014/README.md` (the video is given as a parameter; write your own `choices.json`, in `videos/<id>/04_audio/`). Soft tails of 90 ms, no room sound, no cut endings (D-154).
4. Whisper check: every name and figure right, WER 3 % at most per line.

**Output 1**: final voice, `04_audio/lines.json`, `words.json` (real times), length of each video on the board.
**Refused if**: a word is wrong, a line exceeds 4.5 words per second, or the times do not match the file.

## Pass 2: music, effects, mix (step 8, on the locked picture)
0. Mix: `film_mix.py`, `film_check.py`, `film_beds.json`, `film_cues.txt` of `system/thumbs/film_014/` are written for 014 (paths, words, times): copy them to `film_<NNN>/` and change them.
1. Music chosen by Franco, from the channel catalogue or new. `4_tension` is claimed: do not use (D-141).
2. Effects recorded, never made by code (D-98); licence read and noted in `channel/licences.json`.
3. Every appearance has its sound, without flooding (D-145): `system/sound_v3/coverage.py`.
4. Clean effects that ring out, music that can be heard, crowds rare and low (D-148, D-149): `system/sound_v3/effects.py`.
5. Each peak of the script (D-181) is heard: silence just before, then the liveliest music of the film.
6. Silence before a reveal is a choice: keep the ones the script marks.

**Output 2**: mix and stems on Drive, `06_sound/measured.json`, list of sounds and licences.
**Refused if**
- loudness is outside -14 LUFS ± 0.5, or true peak above -1 dBTP;
- a sound has no picture, or a visible contact has no sound and no reason;
- a licence is missing;
- the mix is not exactly as long as the picture.

State that nobody has listened by ear: Franco does, on the final film.
