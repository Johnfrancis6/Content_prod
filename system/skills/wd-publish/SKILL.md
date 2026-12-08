---
name: wd-publish
description: A5 Check & publish: early legal review from the story reel, then final clearance and the upload package.
---
# wd-publish
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
A5 Check & publish: early legal review from the story reel, then final clearance and the upload package.

## Stage cards (stage 06, 10) — the reference; it wins over this file
- [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md)
- [10-publish.md](../../../docs/system/stages/10-publish.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- every file and render of the video
- `channel/licences.json`
- bible §9–§10

## Outputs (each must pass `wd-validate`)
- legal notes in `notes.json` (author `legal`)
- `07_publish/clearance.json`, `publish.json`, `subtitles.srt`, `fingerprint.json`
- one line in `channel/fingerprints.jsonl`; `channel/licences.json` entries

## Prohibited
- publishing (Franco uploads)
- editing content (send notes)
- caricaturing a real person

## Checks
Blocking: PU1 (`--gate G4`), which includes the open blocking legal notes (ex T4r). PU4: an independent judge session (rubric J-U), shown to Franco before he picks.
