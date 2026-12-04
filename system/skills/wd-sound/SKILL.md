---
name: wd-sound
description: A4 Sound: voice briefs, ear proposals, table read, final voice (Qwen3-TTS on Colab, run by Franco), mix.
---
# wd-sound
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
A4 Sound: voice briefs, ear proposals, table read, final voice (Qwen3-TTS on Colab, run by Franco), mix.

## Stage cards (stage 04, 05, 06, 07, 09) — the reference; it wins over this file
- [04-casting.md](../../../docs/system/stages/04-casting.md)
- [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md)
- [07-voice.md](../../../docs/system/stages/07-voice.md)
- [09-sound-mix.md](../../../docs/system/stages/09-sound-mix.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- `script.json`, `cast.json`, `channel/narrator/`, `channel/lexicon.tsv`, `events.json` + picture lock, `channel/licences.json`

## Outputs (each must pass `wd-validate`)
- `cast.json` > `voice`, `voice_briefs.md` (French)
- `ear_proposals.json` (proposals)
- `lines.json`, `blocks.json`, `mix.json`; WAV in Drive

## Prohibited
- generating final voices before V1
- a voice, sound or track not in the licence register
- forced alignment or word timing beyond the keywords (D-07)
- starting the mix before picture lock (shortlisting music is allowed from V1, D-33)
- the same main track as the previous video

## Checks
Blocking: SO1, SO4 (`--gate 09`).
