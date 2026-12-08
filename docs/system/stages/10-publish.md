# 10 Final check and publish package
**Block**: E (1 session) · **Gate**: ◆ G4 packaging: Franco picks the title and the thumbnail, after seeing PU4 judged independently · **Owner**: A5 (`wd-publish`) · **Franco**: uploads (A5 never publishes) · **Practice**: P11 (clearance report)

## Goal
Check the finished video against facts, rights and YouTube policy, then hand Franco a complete upload package.

## Inputs
All of the video's files and renders · `channel/licences.json` · bible §9–§10.

## Outputs
- `07_publish/clearance.json`: one line per check, `pass` / `warn` / `fail`, with evidence.
- `07_publish/publish.json` (title and thumbnail rules: lot U6, D-84 Q6, Q7, Q15): 2–3 titles derived from the promise sentence (stage 03), thumbnail (text set by code), description with the source sheet, chapters, AI disclosure.
- `07_publish/subtitles.srt`, built from the exact line text and timing.
- `07_publish/fingerprint.json`, then one line appended to `channel/fingerprints.jsonl`.

## Checks (clearance)
- Allegations are attributed.
- No realistic likeness or caricature of a real person, thumbnail included (D-48, D-50: a light drawn resemblance in the video is allowed).
- Logos are used for identification only.
- Primary documents are preferred over press screenshots.
- Every third-party asset is in the register.
- No financial advice and no expert persona.
- Every on-screen fact matches `facts.json`.

## Prohibited
- Publishing.
- Editing content (send notes instead).
- Caricaturing a real person.

## Done when (blocking)
- `clearance.json` has no `fail`.
- `publish.json` passes its schema.
- Franco has recorded his G4 verdict (title and thumbnail picked) and has the package.

## After upload
- A correction is made publicly (pinned comment and description) and logged in `channel/errors.jsonl` with the lesson learned, which becomes a trap rule for stage 01.
- At day 7, Franco records the YouTube Studio figures in `evals.json`.

## Evaluation (evaluation v2, D-84 Q2)
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| PU1 | Clearance, including the blocking legal notes still open (ex T4r) and the AI-disclosure decision | 0 `fail` | auto — **gate, blocking** (`system/publish/clearance.py`; lines attributed by context listed in `review_<video>.json`) |
| PU2 | Source sheet: sources cited on screen or in the script that appear in the description | 100 % | lint (`system/publish/package.py`), non-blocking |
| PU3 | Subtitles: cue start vs line start | within ± 0.2 s | lint (`.srt` vs `blocks.json`, `system/publish/subtitles.py --check`), non-blocking |
| PU4 | Packaging: the title and thumbnail promise what the hook delivers, with no clickbait beyond the facts | judge ≥ 3.5 / 5 | judge, rubric J-U, **independent** session, shown to Franco **before** he picks at G4 |
| PU5 | Audience at day 7: average percentage viewed | ≥ 35 % (starting guess, recalibrate after 5 videos) | audience, Franco copies it from YouTube Studio |

## Pilot 001-nvidia (session 10, 2026-12-06)
PU1 = 0 fail (9 pass, 2 warn: ElevenLabs voice samples still `to_check`; title duration '10 min' for 11:27), PU2 = 100 % (28 sources), PU3 = 100 % (149/149, 186 cues), PU4 = 3/5 self-score, record-only (not independent). Thumbnails built in code (`Thumbnail` composition), backgrounds optionally from Cloudflare flux-1-schnell (D-75). Franco uploads with `07_publish/guide_publication.md`.
