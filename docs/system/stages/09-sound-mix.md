# 09 Sound and mix → G3

> **[decided D-63]** This stage is run **with Franco**: the session calls on him for the sound, music and mix choices and the listening checks, instead of working alone.
**Block**: D (after the internal picture lock) · **Gate**: ◆ G3 picture lock + final mix approval: Franco watches the final cut at full length and gives one score, one sentence and one note list · **Owner**: A4 (`wd-sound`) · **Practice**: P13 (picture lock, then spotting, then sound)

## Goal
Add sound effects, ambience and music on top of the locked picture (D-08), then mix to the delivery standard.

## Inputs
`picture_lock.mp4` and `events.json` (its `lock_sha256` must match) · `blocks.json` · the music shortlist from G1 on (D-33) · `channel/licences.json`.

## Outputs
- `06_sound/mix.json`: music, SFX, gains, ducking, target and measured levels.
- The final mix and the final video, in Drive `final/`.
- Copies of the sounds used, in Drive `sound/`.

## Tools
- ffmpeg: assembly, `loudnorm`, `ebur128`.
- YouTube Audio Library ("attribution not required"); the track is downloaded by Franco.

## Prohibited
- Starting before picture lock. Shortlisting music is allowed from G1 (D-33).
- A sound or track that is not in the licence register.
- The same main track as the previous video (bible §7).

## Done when (blocking)
- Integrated loudness and true peak are within target.
- Every event is either used or marked `skipped` with a reason.
- Franco has recorded his G3 verdict (picture and mix together) in `validations.json`.

## Evaluation (evaluation v2, D-84 Q2)
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| SO1 | Loudness of the final mix | −14 LUFS ± 0.5 integrated; true peak < −1 dBTP | auto (ffmpeg) — **gate, blocking** |
| SO2 | Voice clarity: music stem loudness below the voice stem during speech | ≥ 12 LU (starting guess) | lint (per-stem `ebur128`), non-blocking |
| SO4 | Licences: every sound and track used is in `channel/licences.json` | 100 % | auto — **gate, blocking** |
| SO5 | Mix: emotion supports the picture; nothing masks the voice | Franco ≥ 4 / 5 | Franco, eye and ear at G3 (final mix approval) |
