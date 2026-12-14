# Handover — session 14, characters base v3 (2026-12-14)

## Done (evidence)
- Generator tests (`channel/characters/TESTS.md`): Cloudflare flux-1-schnell and flux-2 (dev, klein) work, flux-2 keeps a character from a reference image; free allocation used up after ≈ 3 flux-2 images (code 4006, 2026-12-13 and still at 00:10 UTC on 12-14); Gemini image models 429 (limit 0).
- Franco sent a reference sticker and picked its style (**D-92**): characters drawn in code, no generator.
- Package `system/remotion/src/characters/`: `style.ts`, `types.ts`, `library.ts` (12 poses, 12 expressions), `parts.tsx` (heads, 10 hair styles, beards, glasses, eyes with blink, brows, mouths with speech, 5 outfits, 2-segment arms with forward kinematics, hands, legs, 11 props), `Character.tsx`, `anim.ts` (keys, blink, breath, talk, walk, mixPose), `cast.ts` (+ `extra(seed)`), `Sheets.tsx`, `CharDemo.tsx`, own entry `index.ts` + `Root.tsx` (002's `src/Root.tsx` untouched).
- Base `system/remotion/src/characters/characters.json`: blase, founder, ceo, investor, engineer, journalist, elon-musk (real).
- Renders on Drive `channel/characters/v1/` (line-up, 7 sheets, `CharDemo_v1.mp4` 6 s), recorded in `channel/characters/MEDIA.md`. Render time: still ≈ 4 s, 6 s demo ≈ 11 s.
- Docs: `channel/characters/README.md`, card `docs/v3/channel/characters.md` (block B points to it), licence `LIC-WDCHAR-0001`.

## v2 (Franco: walk properly, readable gestures)
- `walkPath()`: planted feet, IK knees, feet, near-profile legs; `perform()` gesture timing (antic 0.15, move 0.45, settle 0.25, hold ≥ 0.8, back 0.5); poses wide, stop, idea; `WalkTest`; `CharDemo` v2, 13 s (render ≈ 19 s). Drive `channel/characters/v2/`, listed in `MEDIA.md`.

## v3 (Franco: OK on points 1–4)
- Lip-sync from the real voice: `system/characters/lipsync.py` (per-voice percentile shapes), `useLips`, `lipsAt`, 4 mouth shapes; `LipTest` on two 002 lines.
- Constant line weight under camera zoom (`--lk`, `lineFactor`).
- Base version 1.1 + visual regression `system/characters/check_sheets.py` (refs; catches a 1-unit outline change: 40 dB < 50).
- `voice` field per character (null until its first speaking video).
- Points 5–9 (true profile/back views, sitting and other body positions, two-hand props and small actions, era/outfit variants, comic symbols) → session 15. Points 10–11 (a channel signature detail, characters in dark looks) wait for Franco.

## Franco's score
4.5/5 on v2 (2026-12-14). Session cost so far: $8.44 (get_session `usage.cost_usd`, whole session 14: tests, 3 drafts, package, v2); context 31 %.

## Closed
Franco approved session 14 ("oui", 2026-12-14, score 4.5/5).

## Open for Franco
- Wanted next: a true side view (profile) or more turn? lip-sync from the voice envelope (to wire in session 15)? more base roles (lawyer/regulator, banker, worker)?

## Next step
Session 15 — animation (camera, timing, speed) + points 5–9, on top of this package: brief `docs/briefs/session_15_animation.md`.

## Prompt for the next session
"You are session 15 of Whose Dime: animation base v3. Read CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/HANDOVER_characters.md and docs/v3/channel/characters.md, then the brief docs/briefs/session_15_animation.md. Talk to Franco in French. Do not touch the files video 002's sessions still use."
