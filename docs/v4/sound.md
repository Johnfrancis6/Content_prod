# Card — sound (v3, session 16)

How a v3 video sounds and who does what. Built on the shot grammar of `docs/v3/channel/animation.md` (D-93). Decisions **D-94** (2026-12-14), **D-98**, **D-105** (2026-12-20).
Code: `system/sound_v3/` (`plan_fr.py`, `mix_v3.py`). Lessons: `channel/sound_lessons.md` (read first). Research: `docs/v3/channel/sound_research_fr.md`.

## Who does what (D-105, 2026-12-20; replaces D-94/D-98 split)
- **Music**: the **catalogue** chosen by Franco (D-137; Drive `channel/music/catalogue/`, `LIC-MUS-*`, `LIC-PIX-0002`, `-0004`): `1_calm`, `2_poised` (explaining), `3_playful` (+ `3_playful_alt` for another shade), `4_tension` (**not to be used: claimed on YouTube, D-141**, no replacement yet), `5_drama` (30 s long: short passages, or a clean loop), `6_energy` (energy, reveal). 3–4 per video, one per story turn, not one per scene; cut on reveals and impacts as below.
- **Effects and ambiences**: the **agent finds and places them itself** (recorded sounds only, never code-made, D-98: Freesound CC0 or equivalent, licence read on each sound's own record). Light sound: a few necessary effects, playful ones on playful moments.
- **No accept/refuse step**: Franco hears the sound at **V4** only; his remarks there go to `sound_lessons.md`.

## Block D session 3, step by step
1. Read `channel/sound_lessons.md`, the shot list and the voice (`lipsync`/line times).
2. Write `06_sound/sound.plan.json`, one event per place a sound goes (rules below); run `plan_fr.py` → `06_sound/sound_plan_fr.md`. Each line: **id, time, place/shot, what happens on screen, sound wanted, length, level, file name** (`M1.wav`, `W1.wav` …). Repeated sounds (steps, notes counted) are one line, one file, placed at every hit.
3. Find one recorded file per line (Freesound API, CC0 filter; read the licence on the sound's record), music = the channel catalogue; register each in `channel/licences.json`.
4. `rclone copy` them next to the voice, run `mix_v3.py plan SOUND_DIR OUT --video picture.mp4`.
5. Franco hears the mix at V4 (link + measured loudness). Every remark about taste → one line in `sound_lessons.md`; a repeated one changes this card.

## Where sounds go (defaults; a scene may break one and say why)
| Layer | Where | Level (relative to the voice) |
|---|---|---|
| **Music** | one cue per story turn; **cut** on reveals and impacts (silence during the 0.6–1 s hold, D-93); a new cue may enter on a whip pan | −15 LU under the voice, +7 LU in voice gaps ≥ 0.6 s |
| **Ambience** | one per place, under the whole place; changes during the whip pan (0.3 s) | −25 to −27 LU, −3 dB under the voice |
| **Gestures** (realistic, quiet) | key gestures only: typing, signing, handshake, counting notes, stamp, chair, steps on screen | −17 to −23 dB of peak |
| **Comic symbols** (soft cartoon) | one small sound per symbol (?, sweat, anger, idea), on its pop-in (+0.02 s) | −12 to −14 dB |
| **Writing** (D-110) | every chalk or handwriting stroke (`anim: write`): a chalk/pen sound for its whole duration | −16 to −20 dB |
| **Pop-ins and contacts** (D-110) | each card, block or text that appears; each line (string, arrow, chart line) touching an object: a short soft tick/pop | −16 to −20 dB |
| **Text / paper only scenes** (D-110) | calibrate against boredom: vary the sounds, keep them quiet, thin them out when elements pile up (≤ 1 per 0.5 s), give the scene a small rhythm rather than silence | — |
| **Whip pan** | always one whoosh, centred on the whip | −9 dB |
| **Impact + shake** | one low hit, ≤ 1 per scene; the music stops there | −5 dB |
No sonic signature for now (the dime sounds stay unused; ask again later).

## Fine, harmonised effects from 008 (D-130)
Franco: the sound editor (block D session 3) sets all effects, fine and harmonised: objects appearing, writing, curves, interactions, etc. How (agent's method, he judges by ear at V4):
- **One palette per video**, chosen before placing anything: one recorded sound family per kind of action, 2–3 close variants each, so that the same action always sounds the same and never identical twice in a row. Same character for all (soft, short, similar room); drop any sound that stands out.
| Action | Sound family | Follows the picture |
|---|---|---|
| Object or building appears (D-127) | soft low rise, small settle | starts with the rise, settles when it stops; several in a row = variants, not louder |
| Writing, text on the set (D-126) | pen, chalk or marker, by what writes | lasts as long as the stroke |
| Curve, line, chart | light continuous glide of the same pen family | lasts as long as the drawing; small tick at the end point |
| Interaction (hand over, stamp, money, door) | the real object, close and quiet | on the contact, not before |
| Jump in years (D-128) | soft ticks of the board | slows down with the count |
| Zoom to the main characters (D-129) | no whoosh: the crowd's murmur drops | follows the blur |
- Levels: the table above, always under the voice, never on a key word; ≤ 3 sounds at once (D-86).
- Times come from the acting code: the animation session leaves the list of events (time, action, object) for the sound editor.
- Recorded and licensed sounds only (D-98); trimming, level and small pitch changes are fine.

## Coverage check (D-145), before every mix
1. `python3 system/sound_v3/coverage.py videos/<id>`: lists the stretches over 6 s without an effect. The film keeps no such stretch where something visibly appears, is written, falls, opens or touches.
2. Look at each stretch on stills (one every 0.5 s) and go through the code of the scene (`pop`, labels, writing, lines): a cue for each, or one line saying why it stays silent (a hold, an emotion, a key word).
3. Not flooded: several blocks one after the other = one family in soft variants, or one sound for the group; at most 1 every 0.5 s; never on a key word.
4. Audible: pop-ins and contacts peak at −16 to −20 dBFS (not lower), then listen by measure: the effect must rise above the music and ambience at its place.
5. The French track gets the same effects.

## Clean effects and audible music (D-148, approved D-149)
Use `effect()` and `music()` of `system/sound_v3/effects.py` in every final mix (they replace the cut of the file, the pitch by interpolation and the fixed music gain):
- the attack is whole, the end is the sound's own (up to 1.8 times the length asked), a little room, five variants; `INSTEAD` swaps the weak files.
- text written on a screen = `kb/KEYBOARD` (Drive `channel/sound_kit/v3/kb/`), for as long as the writing lasts, a different passage each time.
- not one sound for everything: no effect over about 8 % of the cues (PAGE was 55 of 228 in 011, SUITCASE 30 of 191 in 012).
- music at -24 LUFS per passage (voice at -16), +3 LU in the gaps, 4 dB dip at 2.2 kHz; effects 8 dB above it, peak at most -10 dBFS. `3_playful` gets the light and lively moments first, in Shorts too.
- **crowds** (D-149): `CROWD` sounds are never lifted and peak at -30 dBFS at most; no crowd effect over a crowd ambience; a cheer only when people are seen cheering, once. The keyboard must be heard when the text being written is the subject of the shot, softer when it is a detail.
- check each passage of a track: no silent stretch inside it (010 has two: 6:00, where the chosen part of `3_playful` is empty, and one inside the `1_calm` of 9:18); move the start point in the track.

## Mix (measured on the test scene, 2026-12-14)
- Ducking: voice activity from the voice stem (20 ms RMS > −45 dBFS); attack 0.15 s with look-ahead, release 0.6 s.
- Target **−14 LUFS integrated, true peak ≤ −1 dBTP** (secondary sources; no official YouTube page found). Linear gain, then 4x-oversampled limiter.
- Test scene (40 s): −14.1 LUFS, −1.3 dBTP on the AAC 320k file; mix in ≈ 11 s on 4 CPU; 0 API calls. Stems written for any later fix.
- Check before showing: each event lands on its picture moment (the times come from the shot list and the acting code, not by ear); a steady ambience segment (no loud one-off noise).

## Files
| What | Where |
|---|---|
| Plan, table, mix report | Git `videos/<id>/06_sound/` (`sound.plan.json`, `sound_plan_fr.md`, `measured.json`) |
| Channel music | Drive `channel/music/catalogue/` |
| Effects found by the agent | Drive `videos/<id>/sound/` |
| Stems, mix, final | Drive `videos/<id>/06_sound/`, `final/final.mp4` (`media.json`) |
Example: `system/sound_v3/scene_test.plan.json` → `docs/v3/channel/sound_test_plan_fr.md` (15 lines, 35 events).

## Ask Franco
Nothing before V4 (D-105). At V4 the mix is part of the final cut: score 1–5, one sentence. Levels, choices and placements are the agent's job.
