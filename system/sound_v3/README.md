# system/sound_v3/ — v3 sound tools (session 16)

Standalone on purpose: video 002 still uses `system/sound/` (not touched). Card: `docs/v3/channel/sound.md`.

- `mix_v3.py PLAN.json SOUND_DIR OUT_DIR [--video PICTURE.mp4]`: stems (voice, music, ambience, sfx), music ducked under the voice (attack 0.15 s with look-ahead, release 0.6 s) and lifted in voice gaps ≥ 0.6 s, ambience −3 dB under the voice, then −14 LUFS by linear gain + 4x-oversampled limiter; `measured.json`; with `--video`, the picture is copied and the mix muxed (AAC 320k). Levels are relative to the voice: music/ambience in LU (integrated, of the segment used), effects in dB of peak.
- `plan_fr.py PLAN.json OUT.md`: the sound plan in French for Franco, who brings every sound: one line per event group (time, place/shot, what happens on screen, sound wanted, length, level, file name `<line>.wav`).
- Franco's files: `mix_v3.py` looks for `SOUND_DIR/<event file>.*` (wav, mp3, flac, m4a, aif, ogg) and uses it whole (an effect starts at the file's start; music and ambience are cut to the event's length, and looped with a 1 s crossfade when `loop` is set and the file is shorter); otherwise it falls back to the plan's `sounds` (test files only).
- `scene_test.plan.json`: the plan of the session 15 test scene (35 events, 15 lines).

## Plan format
`duration`, `voice` (file), `mix` {attack_s, release_s, gap_min_s, gap_lift_lu, amb_duck_db}, `target` {lufs, tp}, `sounds` {code: {file, licence}}, `events` [{id, layer: music|amb|sfx, sound, file, place, action, want, length, at, end?, src_at?, src_len?, fade_in?, fade_out?, loop?, rel, fr, status?}], `note_fr?`, `franco_folder`. Events with `status` other than `accepted` (default) are skipped. Ids sharing a prefix (`F2.1`, `F2.2`) are one line for Franco.

## Drive `channel/sound_v3/` (2026-12-14)
| File | Bytes | sha256 | What |
|---|---|---|---|
| `v1/SceneTest30_sound_v1.mp4` | 5,802,029 | `c06d61cc2ee6dea2…` | mixer test with sounds the agent picked (Franco: not good enough, sounds now come from him): −14.1 LUFS, −1.3 dBTP (AAC) |
| `v1/stems/stem_{voice,music,amb,sfx}.flac` | — | — | the four stems, before the master gain (+3.9 dB) |
| `sounds/9783c4b5.mp3` | 816,912 | `162e1e62690ea224…` | crowd murmur (LIC-OV-0060) |
| `sounds/4bfd99d0.mp3` | 329,544 | `fe294236f578ff92…` | keyboard typing (LIC-OV-0059) |
| `sounds/7b1f829e.mp3` | 6,158 | `c1ea6dd9179c0273…` | pop (LIC-OV-0062) |
| `sounds/784e2334.mp3` | 5,376 | `20a30a4d006db5fc…` | cartoon drip (LIC-OV-0063) |
| `sounds/d946174b.mp3` | 77,736 | `16051201ff35a90e…` | bass impact (LIC-OV-0058) |
| `sounds/b7ae7822.mp3` | 12,211 | `18bab6ab4fa3c399…` | swipe whoosh (LIC-OV-0057) |
| `sounds/252fc88e.mp3` | 60,057 | `65d37c4fb8f2eded…` | bell ding (LIC-OV-0061) |
Other files of the plan: kit (`channel/sound_kit/`), music M4/M7 (`videos/002-anthropic/sound/`), voice taken from `channel/animation/v1/SceneTest30.mp4`.

Measured 2026-12-14 (4 CPU): mix of the 40 s scene ≈ 11 s; Openverse throttles after ≈ 3 quick searches (≈ 10 min wait), then answered 4 more.
- `coverage.py`: stretches without an effect and places in the code where something appears (D-145).
- `effects.py`: clean effects and audible music for the final mixes (D-148); needs numpy, scipy.
