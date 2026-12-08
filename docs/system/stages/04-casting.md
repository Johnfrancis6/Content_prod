# 04 Casting
**Block**: B · **Gate**: ◆ G1 story lock (cast locked there) · **Owners**: A2 writes `story`, A4 writes `voice`, A3 writes `look` (one section each in `cast.json`) · **Franco**: finds each voice on ElevenLabs and makes the sample (no audition, D-24) · **Feeds**: 05, 06, 07, 08 · **Practice**: P6, P7

## Goal
Give every character of this video (there is no fixed troupe, D-15) a role, a voice and a look before G1. The narrator is fixed for the channel (D-06): its voice and tone clips live in `channel/narrator/`.
- **Casting only for new characters (D-84 Q1)**: a character that already exists in an earlier video (same archetype, licensed voice sample, model sheet) is **reused as it is**: its `cast.json` entry is copied with `status: locked`, its sample and sheet are linked from that video's folder and `media.json`, and a note in `notes.json` names the source video. Only new characters get a voice brief, a sample from Franco and a new sheet.
- 3–4 named characters on screen, each with a strong silhouette (D-84 Q11; model sheet rules: lot U5).

## Inputs
`plan.md` (cast needs) · bible §6–§7 · the channel's base style sheets (style session, D-32).

## Outputs
- `03_cast/cast.json`.
- `03_cast/voice_briefs.md`, in French for Franco. For each character: gender, age, accent, timbre, pace, ElevenLabs search words, and a sample sentence of 15–25 s.
- From Franco: `CHnn_sample.mp3` in Drive `inbox/`, then moved to `cast/`.
- From A3: one model sheet per key and tertiary character (poses, mouths, eyebrows, looks by era) and one shared extras sheet, as a **coded component** rendered by Remotion (`system/remotion/src/cast/`, PNG in `03_cast/sheets/`). Chosen at the stage 04 session (2026-12-05): the base style is the coded cast v2 line (D-30, D-41), real people must not come from an image generator (bible §9.1), and Gemini image models still returned 429 on the free quota (measured 2026-12-05).

## Prohibited
- A real person with invented lines or attributed thoughts, a caricature, or a voice that imitates them (D-48). A real person is drawn in the base style with a light resemblance from public, era-correct traits (D-50: hair, glasses, clothes, face shape; never exaggerated), identified by a caption card, acts silently in documented situations, and speaks only their own documented words (`speech: quotes_only`, `quote_facts`), flagged "Reconstruction — from <source>".
- An extra (`tier: extra`) who speaks.
- Copying the characters of the reference images (bible §6).

## Done when
- Every character has all three sections with `status: locked` (a silent character's voice: `not_needed`); the lock happens at G1.
- Every voice is recorded in the licence register.

**Assumed**: one sample per tone used. Test T1 measures how many reference clips Qwen needs.

## Evaluation
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| CA1 | Completeness: characters with `story`, `voice` and `look` filled in; at G1 all locked (a voice with `status: not_needed` counts as done for a character with `speech: none`) | 100 % | auto (schema) — blocking at G1 |
| CA2 | Brief usability: Franco's search time per voice | ≤ 15 min (starting guess) | Franco logs the minutes |
| CA3 | Distinct voices: pairs of cast voices (narrator included) that Franco confuses on a blind A/B of the samples | 0 | Franco, at G1 (yes / no per pair; new voices only) |
| CA5 | Real people (D-48): every `real_person` character has `speech` `none` or `quotes_only`, `identified_by`, and each of its `quote_facts` is a verified fact with a quote that went through fact-check (`counter_check` confirmed or corrected); extras have `speech: none` | 100 % | auto (`wd-validate video`), information only (D-34); the converter refuses any other real-person line |
| CA4 | Model sheet: each key or tertiary character's sheet has ≥ 4 poses and ≥ 3 mouth shapes, and matches the base style | 100 %; Franco ≥ 4 / 5 | auto count from `cast.json` > `look` (`poses`, `mouths`, `sheet`; since stage 04 session, information only) + Franco at G1 |
