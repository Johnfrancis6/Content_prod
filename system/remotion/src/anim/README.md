# system/remotion/src/anim (session 06d, D-60): rig v2 and the animation test
Built to answer Franco's verdict on story reel v1 ("the characters do not move"). Test scope: 001-nvidia S04–S06 (2:17.3 → 5:08.3).

- `rig.ts`: rig v2. A pose is numbers (root x, pelvis height and shift, torso lean, twist/facing, head turn/tilt/nod,
  hand and foot targets, hand shapes, eyes, blink, brows, mouth open/smile/round), so any two poses blend.
  Arms and legs are two-bone IK chains: feet stay planted, hands reach points in the set (the torso leans when the
  point is beyond the arm). The head lags the torso by a few frames (follow-through); hair settles after moves.
- `actions.ts`: the action library, data → clips: walk (real cycle with foot contacts, root follows the feet),
  turn, sit / stand (anticipation lean), reach / carry (props), point, cross, chin, shrug, open hand, beat
  (gesture on a stressed word), nod, shake, lean, look-down, face (brows preset), drink, enter / exit.
- `actor.ts`: an actor = cast look (cast v2, `cast/nvidia001.ts`) + clips + automatic layers: breathing and weight
  shift, seeded blinks, eyes and head on whoever speaks, brows on the line's tone, listeners' reactions, mouth from
  the voice (amplitude per frame × the word being said, rounder on o/u words). Real people never lip-sync a line
  that is not theirs; `voiceover` lines (Huang's later memory over the low table) keep the mouth closed.
- `Figure.tsx`: draws a solved skeleton in the cast v2 line (D-30, D-41, D-50), with hands (relax, open, fist, point,
  hold) and a back view for over-the-shoulder shots.
- `Sets2.tsx`: coded sets in three depths (back, mid, front) and props (sheet, cup, board, card, box, ledger).
- `Inserts.tsx`: document page with the highlighter, counters landing on the spoken figure, ledger stamps, money
  flow (left to right), timeline, the stage card and the screen that draws. Values come from facts (reel data).
- `AnimTest.tsx`: the composition `AnimTest` (1080p30, audio `public/anim/excerpt.wav`, git-ignored, scratch voices).
  Reads `videos/001-nvidia/05_production/shots.json`: per shot a camera move (from/to, eased) with parallax
  between depths; bubbles (D-54) written word by word with the voice; narration at the bottom; recon and name cards.
- `make_anim_data.py`: excerpt → `voice_001-nvidia.json` (word times faster-whisper small.en, mouth amplitude).
- `make_shots.py`: the direction as data → `shots.json` (times may reference lines and words; checks shots tile the excerpt).
- `RigTest.tsx`: a check sheet of the actions on two characters.

Run (from `system/remotion`):
```
ffmpeg -ss 137.314 -to 308.276 -i public/reel/table_read.wav -ac 1 -ar 44100 public/anim/excerpt.wav
python3 src/anim/make_anim_data.py --start 137.314 --end 308.276
python3 src/anim/make_shots.py
npx remotion render src/index.ts AnimTest out/anim_test_1080p.mp4 --concurrency=4 --crf=20
```

Session 08 (stage 08, picture): `make_events.py` writes the spotting sheet `06_sound/events.json` from `shots.json`
(+ `blocks.json` silences): ambience per run of shots on a scene, impacts (counters landing, stamps, bars, curve
points, links erased), highlights, paper, counts, foley from actions, moods. Events exist only while their scene is on
screen. Run after `make_shots.py`; once the picture lock exists, again with `--sha <sha256 of renders/picture_lock.mp4>`.
Documents (`Inserts.tsx` `DocPage`) now show the fact's own `quote`, the source title, publisher and locator.
