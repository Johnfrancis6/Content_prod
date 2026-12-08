# Brief — the architect mission (done) and what it produced

**Mission (2026-12-04):** design the production system of **Whose Dime** from scratch. Whose Dime is an English, faceless channel that tells documented stories of what companies live through: failures, successes, financial growth (D-37; the old "who paid?" thread was dropped, D-38).
The old pipeline produced monotone scripts and voice, no sound, unmotivated zooms and inconsistent visuals, and it never finished a video: about 15 h were spent on "Uber" with no final edit (`docs/archive/phase0_bilan.md`).

## Channel facts decided by Franco
- 10–12 min videos in 16:9, English only (D-01), no Shorts (D-09), 2 videos a week.
- Budget 0 €, except a paid ElevenLabs plan (D-03, D-05).
- Generated narrator; every voice comes from ElevenLabs samples, then Qwen3-TTS on free Colab, launched by Franco (D-06).
- Images are made by hand in the Gemini app from calibrated prompts (D-02); animation is done in Remotion; images and code are mixed (D-14).
- Three human validations: script, audio, production (D-04).
- Crayon Capital is inspiration only, never copied.

## Main constraint
YouTube's "inauthentic content" policy: no templated content, no AI financial-expert persona, no realistic AI image of a real person. Our protection is a visible human signature (bible §2). Policy pages read on 2026-12-04: support.google.com/youtube/answer/1311392 and /14328491.

## What the mission produced
- Phases 0–4 (review, synthesis, inconsistencies, solutions, specification): done and approved (D-23, D-26), archived in `docs/archive/`.
- Cleanup (D-29): the living reference is `docs/system/` (the English bible `docs/system/bible.en.md` is the single source since D-84 Q13; the French bible is archived).
- Next: the sessions listed in `docs/STATE.md` (D-29, D-32).

## Rules
One recommended solution per problem; an alternative only when the choice truly belongs to Franco. Verify before claiming. Build only what the current session's brief allows.
