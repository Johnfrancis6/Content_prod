# Session — Visual style (D-32)

## Read first
`CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-38 override everything; for this session above all D-10, D-11, D-14, D-15, D-22, D-30, D-31, D-32, D-37, D-40), `docs/system/bible.en.md` §6 (visual charter; `docs/bible.md` is Franco's French version and wins), `docs/system/overview.md`, `docs/system/stages/03-plan-art-direction.md`, `04-casting.md`, `08-picture.md`, `docs/system/formats.md` (`colour_script.json`, `cast.json` > `look`, `shots.json`). Style material: `inputs/style/*.png`, `docs/previews/` (cast v2 probe, `compare_cast_v2.png`, `remotion_probe/Cast_v2.tsx`). History only: `docs/archive/`.

## Goal
Fix the channel's **base visual style** before the first video, so that each video's art direction (D-22) starts from a shared, documented base instead of from zero. The base must stay a starting point (D-20): each video adapts it to its story.

## Where we are (2026-12-04)
- Design approved (D-26), cleaned up (`docs/system/`), repository skeleton built (restructuring session): schemas and `wd-validate` in `system/`, `system/remotion/` is empty on purpose.
- Decided: mixed Gemini images + Remotion code (D-14); sticker characters, hand-drawn cartoon look, big round head, dot eyes, white-bordered die-cut rejected (D-10, D-11); base style = `standing_reference_02` + cast v2 proportions (head 1; body 0.92 × 1.18; legs 0.64) (D-30); characters cast per video (D-15); graphics follow the story: timelines, growth curves, org charts, money flows when they matter (D-37).
- Measured 2026-12-04: Remotion 4.0.548 renders a coded character scene of 4 s at 1080p30 in ≈7 s (concurrency 4, this container); an SVG "boil" filter costs ≈5× render time.
- Not built: drawing grammar, palette, accent colour, fonts, components. Probe T3 (mixed image block) waits for this session (D-31). The pilot subject is still pending (D-13).

## Do first, and why
Show Franco **2–3 contrasting style boards** (drawing grammar + palette + accent + title font on the same scene), rendered in Remotion from code, with a Gemini prompt for the matching background. Why: every later choice (components, character rig, colour script ranges) depends on which direction Franco picks, and boards are cheap to change.

## In this session
1. **Drawing grammar**: line (weight, colour, irregularity), base proportions (D-30), mouths (≥ 3 shapes), eyebrows, poses (≥ 4), how a character sits on a background (cut-out on a flat background, bible §6).
2. **Base palette** (the old cream-and-navy palette is excluded) and **the accent colour reserved for figures** (bible §6, `money_colour` in `colour_script.json`); check contrast for readability at first view (PI6).
3. **Fonts**: title and body, free licence, embedded with `@fontsource`; each one recorded in `channel/licences.json` with its source and licence.
4. **Reference boards**: one sheet per element (character base, background, data graphic, real-document highlight), stored in Drive and recorded in `media.json`-style hashes when they are heavy.
5. **First Remotion components** in `system/remotion/`, only those the boards need (for example the base character rig and one data graphic). Values come from props tied to fact ids (PI1), never hard-coded.
6. **Moments of silence (D-40)**: how the picture carries a block with no voice, only background sound (a hold, a slow move, an object, light changing), as a few board frames.
7. **Gemini prompt rules** for backgrounds and stickers (no text, no logo, no real person, flat background for cut-out; bible §6, §9).
8. Update bible §6 (French first, then the English copy, then `system/bible.en.md`; `wd-validate ci` checks the copy).

## Out of this session (record as open points in STATE)
- Stage logic and prompts for stages 03 and 08 (their own sessions).
- Probe T3 itself (after this session, D-31) and probes T1, T2.
- Per-video art direction (D-22): only the base is fixed here.

## Acceptance criteria (checked by Franco)
- Franco has chosen one direction among the boards and scored it ≥ 4 / 5.
- Bible §6 "[to define]" items are all decided or explicitly left open by Franco, logged as decisions.
- Every font, model and image used is in `channel/licences.json`; `wd-validate ci` passes.
- Render cost of each new component is measured and dated in STATE.
- STATE is updated (log line, next step); everything is committed and pushed.

## Constraints
- Talk to Franco in French. System files are in English.
- Budget 0 € except the paid ElevenLabs plan. Gemini image API has no free quota (measured 2026-12-04): images are made by Franco in the Gemini app; Cloudflare Workers AI (`flux-2-dev`) works for quick sketches only.
- Never copy Crayon Capital or any other channel (bible §9); references inspire, never copied.
- Cloud container: 4 CPU, no GPU, temporary. Commit and push to the session branch after each meaningful change; `git pull --rebase` first.
- Never write a secret into the repo.

## Deliver, then stop
Deliver the boards, the chosen base style written into the bible, the first components, the licences, an updated STATE, and a short self-critique. Ask Franco to approve. After his explicit approval, open the **01 Research stage session** (D-29) with `create_session` on this repo and branch, with a brief in this same format written to `docs/archive/briefs/session_01_research.md`.
