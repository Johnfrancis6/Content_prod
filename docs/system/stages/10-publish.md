# 10 Final check and publish package
**Block**: E (1 session) · **Gate**: ◆ G4 packaging: Franco picks the title and the thumbnail, after seeing PU4 judged independently · **Owner**: A5 (`wd-publish`) · **Franco**: uploads (A5 never publishes) · **Practice**: P11 (clearance report)

## Goal
Check the finished video against facts, rights and YouTube policy, then hand Franco a complete upload package.

## Inputs
All of the video's files and renders · the **promise sentence** (`02_story/plan.md` > Promise, card 03) · `channel/licences.json` · bible §4 (title, thumbnail), §9–§10.

## Packaging method (D-84 Q6, Q7, Q15; L4 F1.1–F1.6)
1. **Promise first.** Copy the promise sentence verbatim into `publish.json` > `promise`. Title, thumbnail and the first 5 s of the hook tell this one promise (packaging = one promise, bible §4).
2. **Titles (Q6).** 2–3 titles, each a **contrast** or a **bet** taken from the promise (e.g. "Nvidia Nearly Went Bankrupt. Then It Bet Again."); ≤ 70 characters so it is not cut in browse; **never "X explained", "in N minutes"** or another title naming the format (clearance lint warns).
3. **Thumbnail options, described first (Q7).** 2–3 options, each **one conflict image**: the bet at stake or crossed out, one readable emotion on a cast character (a real person only as drawn in the video, never caricatured, bible §9.2), ≤ 4 words set by code (never inside a generated image, §9.3), readable at 320×180. Write them in `thumbnail_options[]` with `status: "described"` and describe them to Franco **in text**. **Nothing is generated before his OK** (`franco_ok`); then build in code (`Thumbnail` composition) with an optional generated background (Cloudflare `flux-1-schnell`, no `seed`, licence entry).
4. **PU4 before the pick.** An **independent** judge session scores titles + thumbnail options + first 5 s against the promise (rubric J-U); Franco sees that score and its sentence **before** he picks at G4.
5. **AI disclosure (Q15).** The "altered or synthetic content" box stays **unticked: Franco's decision** (D-79, D-84 Q15), cited in `ai_disclosure.reason`. A5 never decides it; photorealistic generated content in a video → ask Franco again (bible §10).
6. **Test & compare.** YouTube Studio can A/B test up to 3 titles, thumbnails or both on a public long-form video, desktop only, when the channel has **advanced features** enabled; the winner is chosen by watch-time share, in a few days to 2 weeks (YouTube Help 13861714 and 16391400, read through a web search summary on 2026-12-08). Record `test_compare {available, checked}`: `null` until Franco checks Studio > Settings > Channel > Feature eligibility. If available, Franco uploads with the two best options in a test (`plan`); otherwise with his pick.

## Outputs
- `07_publish/clearance.json`: one line per check, `pass` / `warn` / `fail`, with evidence.
- `07_publish/publish.json`: the promise, 2–3 contrast/bet titles, 2–3 thumbnail options (described, then generated after Franco's OK), the picked thumbnail (text set by code), description with the source sheet, chapters, AI disclosure (Franco's decision), Test & compare status (`docs/system/formats.md`).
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
- Title form (lint, warn only): no format title, a stated duration within 1 min of the running time. Whether the packaging keeps the promise is **PU4**, not a clearance item (L2 F1.3).
- AI disclosure as Franco decided, cited.

## Prohibited
- Publishing.
- Editing content (send notes instead).
- Caricaturing a real person.
- Generating a thumbnail (or its background) before Franco's OK on the text description (D-84 Q7, D-81).
- Ticking or unticking the AI box on A5's own judgement (D-84 Q15).

## Done when (blocking)
- `clearance.json` has no `fail`.
- `publish.json` passes its schema.
- Franco has seen PU4, then recorded his G4 verdict (title and thumbnail picked, one score + one sentence) and has the package.

## After upload
- A correction is made publicly (pinned comment and description) and logged in `channel/errors.jsonl` with the lesson learned, which becomes a trap rule for stage 01.
- At day 7, Franco records the YouTube Studio figures in `evals.json`.

## Evaluation (evaluation v2, D-84 Q2)
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| PU1 | Clearance, including the blocking legal notes still open (ex T4r), the AI disclosure as Franco decided (D-84 Q15) and the title-form lint (D-84 Q6, warn only) | 0 `fail` | auto — **gate, blocking** (`system/publish/clearance.py`; lines attributed by context listed in `review_<video>.json`) |
| PU2 | Source sheet: sources cited on screen or in the script that appear in the description | 100 % | lint (`system/publish/package.py`), non-blocking |
| PU3 | Subtitles: cue start vs line start | within ± 0.2 s | lint (`.srt` vs `blocks.json`, `system/publish/subtitles.py --check`), non-blocking |
| PU4 | Packaging: the titles and thumbnail options tell the promise sentence and what the first 5 s deliver, as one promise, with no clickbait beyond the facts (D-84 Q6, Q7) | judge ≥ 3.5 / 5 | judge, rubric J-U, **independent** session, shown to Franco **before** he picks at G4 |
| PU5 | Audience at day 7: average percentage viewed | ≥ 35 % (starting guess, recalibrate after 5 videos) | audience, Franco copies it from YouTube Studio |

## Pilot 001-nvidia (session 10, 2026-12-06)
PU1 = 0 fail (9 pass, 2 warn: ElevenLabs voice samples still `to_check`; title duration '10 min' for 11:27), PU2 = 100 % (28 sources), PU3 = 100 % (149/149, 186 cues), PU4 = 3/5 self-score, record-only (not independent). Thumbnails built in code (`Thumbnail` composition), backgrounds optionally from Cloudflare flux-1-schnell (D-75). Franco uploads with `07_publish/guide_publication.md`.

## Dry run on 001 (lot U6, 2026-12-08)
Text only, no generation: `docs/upgrade/U6_dry_run.md` (promise, 3 titles, 3 thumbnail descriptions, clearance on a copy of 001: 0 fail, title-form warn on "Nvidia explained in 11 minutes"). 001 stays as published (D-86).
