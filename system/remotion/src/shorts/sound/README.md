# shorts/sound — voice and sound of the 006 Shorts

- `make_short.py voice S1 WORK TAKES…`: best take per line → `WORK/S1/voice.wav`, measured timing in `system/remotion/src/shorts/Short006S1.timing.json`, `Sx.takes.json` (take, word error rate, words heard).
- `make_short.py plan S1`: `S1.plan.json`, every sound timed from the same cues as the scenes.
- Mix: `python3 system/sound_v3/mix_v3.py system/remotion/src/shorts/sound/S1.plan.json SOUND_DIR OUT --video S1.mp4`.
- Voices: narrator clips `channel/narrator/`, cloned with `system/sound/qwen_takes.py`. Sounds: recorded (D-98), `channel/licences.json`; the 7 new ones on Drive `videos/006-openai/07_publish/shorts/sounds/`, the others in `videos/003-nvidia/06_sound/sounds/` (read only).

`pace.json`: the chosen pauses (after a line, before a word) and the speed of each line. After a change: `voice`, `plan`, render, mix.
The timing file holds the start of every word (`w`); pictures (`on('L3', 'fifty')`) and sounds (`on("L3", "fifty")`) are cued on the same words.

## French versions
- Same drawing, French voice, captions and on-screen texts. Text, spoken form and cues: `fr_lines.py` (each English cue word → the French word that triggers it). On-screen texts: `../lang.tsx` (an untranslated text stops the render).
- `python qwen_fr.py S1,S2 REF_DIR OUT [--seed N] [--lines L1.01.02]`: takes cloned from `channel/narrator_fr/` (Drive, LIC-EL-0014), heard again by Whisper.
- `make_short.py voice S1 WORK TAKES… --fr`, `make_short.py plan S1 --fr` → `S1.fr.*`, `Short006S1.fr.timing.json`.
- Render with the French entry: `npx remotion render src/shorts/index.fr.ts Short-006-S1 S1.fr.mp4`, then the usual mix with `S1.fr.plan.json`.
- After an English wording change, redo the French line too.
