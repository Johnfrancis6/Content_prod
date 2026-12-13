# 09 Sound and mix → G3

> **[decided D-63]** This stage is run **with Franco**: the session calls on him for the sound, music and mix choices and the listening checks, instead of working alone.
**Block**: D (after the internal picture lock) · **Gate**: ◆ G3 picture lock + final mix approval: Franco watches the final cut at full length and gives one score, one sentence and one note list · **Owner**: A4 (`wd-sound`) · **Practice**: P13 (picture lock, then spotting, then sound)

## Goal
Add sound effects, ambience and music on top of the locked picture (D-08), then mix to the delivery standard.

## Rules (bible §7, D-84 Q8, lot U5)
- **Kit first**: take each ambience and effect from the channel sound kit (`channel/sound_kit.json`, Drive `channel/sound_kit/`); search a new sound only for what the kit lacks, with 2 candidates (A/B) for Franco, in YouTube Audio Library or Freesound CC0 (licence read on the sound's own page, recorded in `channel/licences.json`).
- **Spotting by dramatic moment**: 1–3 spot effects per scene, on the moments that carry the story.
- **Ambience in every scene**; a bed removed at a note is replaced in the same round.
- **Music by scene turn**: 6–8 cues, each starting, stopping or swelling on a turn (bet, verdict, reveal).
- **≤ 3 sounds at once** (D-86, replaces D-73 as a system rule; the voice is not counted).
- **A/B kit pairs**: candidate A is the default, B the alternate; Franco picks by ear in context at G3 (D-86).
- **2–4 voice-free moments ≥ 3 s** (D-40, D-53).
- **The dime** (kit `KIT_DSP` spin, `KIT_DFL` fall) is the sonic signature: bets and the resolution only.

## Inputs
`picture_lock.mp4` and `events.json` (its `lock_sha256` must match) · `blocks.json` · the music shortlist from G1 on (D-33) · `channel/licences.json`.

## Outputs
- `06_sound/mix.json`: music, SFX, gains, ducking, target and measured levels.
- The final mix and the final video, in Drive `final/`.
- Copies of the sounds used, in Drive `sound/`.

## Tools
- ffmpeg: assembly, `loudnorm`, `ebur128`.
- `system/sound/mix_plan.py` (events → `mix.json`) reads the per-video rules in `06_sound/mix_rules.json` (ambience by place, spots per scene by priority, spot lengths, music cues with licence and fades; 002 on); `mix_render.py` renders stems + final and reports sounds at once, voice-free moments, LRA and SO2.
- The channel sound kit (`channel/sound_kit.json`).
- YouTube Audio Library ("attribution not required"); the track is downloaded by Franco.
- Freesound CC0 through the Openverse API (`curl`, ≥ 4 s between calls; the Freesound API key is refused, 2026-12-08).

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
| SO5 | Mix: emotion supports the picture; nothing masks the voice; the sound rules above are followed (kit first, ≤ 3 sounds at once, ambience in every scene, 1–3 spots per scene, 6–8 music cues on turns, 2–4 voice-free moments ≥ 3 s, dime only on bets and resolution) — the agent lists any exception in `mix.json` before G3 | Franco ≥ 4 / 5 | Franco, eye and ear at G3 (final mix approval) |
