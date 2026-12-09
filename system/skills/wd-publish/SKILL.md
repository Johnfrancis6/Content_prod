---
name: wd-publish
description: A5 Check & publish (block E, gate G4): early legal review from the story reel, then packaging from the promise (contrast/bet titles, 2–3 thumbnail options described before any generation), final clearance and the upload package.
---
# wd-publish
**Status: v2** (session 12, lot U6, 2026-12-08; D-84 Q6, Q7, Q15). The stage cards are the reference and win over this file.

## Purpose
A5 Check & publish: early legal review from the story reel; then the packaging (one promise → titles, thumbnail options, PU4 shown first), final clearance and the upload package Franco uploads.

## Stage cards — the reference
- [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md) (early legal review)
- [10-publish.md](../../../docs/system/stages/10-publish.md) (packaging method, clearance, G4)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md) §4 (title, thumbnail), §9–§10, [formats](../../../docs/system/formats.md) (`publish.json`)

## Inputs
- every file and render of the video; the promise sentence (`02_story/plan.md` > Promise)
- `channel/licences.json`

## Steps (block E)
1. `system/publish/subtitles.py <video>` then `--check` (PU3); `system/publish/package.py <video>` (description, chapters, PU2).
2. Promise → `publish.json` `promise` (verbatim). Write 2–3 **contrast/bet titles** from it; never "X explained" or "in N minutes" (D-84 Q6).
3. Write 2–3 **thumbnail options** in `thumbnail_options[]` (`conflict`, `image`, `emotion`, `text` ≤ 4 words set by code, `status: "described"`). Describe them to Franco **in English, in text**, and wait for his OK. **No generation before it** (D-84 Q7, D-81). After his OK: `status: "franco_ok"`, build in code (`Thumbnail` composition), optional background from Cloudflare `flux-1-schnell` (no `seed`), licence entry, `status: "generated"`.
4. Ask for the **independent PU4** (`wd-judge`, rubric J-U, a separate session) on titles + options + first 5 s; show its score and sentence to Franco **before** he picks.
5. `ai_disclosure`: `altered_or_synthetic: false`, `reason` citing **D-84 Q15 (Franco's decision)**. Never decide it yourself; photorealistic generated content → ask Franco.
6. `test_compare`: `available: null` and today's date until Franco checks Studio > Settings > Channel > Feature eligibility ("Advanced features"); if available, `plan` = the two best options.
7. `system/publish/clearance.py <video>` (PU1, 0 fail; title-form warn is information for Franco); `wd-validate video --gate G4`.
8. G4: Franco picks title and thumbnail, gives one score + one sentence; record it as a `franco_pick` note; he uploads with the guide.

## Outputs (each must pass `wd-validate`)
- legal notes in `notes.json` (author `legal`)
- `07_publish/clearance.json`, `publish.json`, `subtitles.srt`, `fingerprint.json`
- one line in `channel/fingerprints.jsonl`; `channel/licences.json` entries

## Prohibited
- publishing (Franco uploads); changing anything live on YouTube
- editing content (send notes)
- caricaturing a real person, thumbnail included
- generating a thumbnail or background before Franco's OK on its text description
- deciding the AI-disclosure box

## Checks
Blocking: PU1 (`--gate G4`), which includes the open blocking legal notes (ex T4r). Lint: PU2, PU3, title form. PU4: an independent judge session (rubric J-U), shown to Franco before he picks.
