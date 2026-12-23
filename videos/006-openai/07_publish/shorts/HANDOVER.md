# 006-openai · Shorts — handover (2026-12-23)

## Done
- Plan v2 (`../shorts_fr.md`): checked against facts v3; changes and reasons listed there. No wrong fact found in `facts.json`.
- 6 scripts v1 (108–122 words, ≈ 43–49 s estimated), voice texts with tones.
- Short 1 silent draft v1: 50.0 s, 1080 × 1920, 30 i/s, no sound. Drive `07_publish/shorts/draft/006-openai_S1_draft_v1.mp4` (`media.json`). Code `system/remotion/src/shorts/` (kit + `Short006S1.tsx`), composition `Short-006-S1`; `ShortGuide-006-S1` shows the safe area. Render ≈ 57 s on 4 CPU.
- Safe area used: 840 × 960 px from (48, 288), the strictest third-party figure (Socialync, Revid, read 2026-12-23); no official page found. To check on a real phone.

## Waiting for Franco
1. Plan, scripts, style: OK or changes.
2. Voice of S1 (`voix_fr.md`) → Drive `07_publish/shorts/voice/SHORT_006_S1.mp3`.
3. Which goes out first. Recommendation: S1, after the long video (his order of 2026-12-23).

## Next step
1. Voice in: measure line times, replace `start`/`end` in `system/remotion/src/shorts/Short006S1.timing.json` (shots and gestures follow), re-render.
2. Sets: today's are plain stand-ins drawn in code; generate the final ones (D-113), after the long video's image needs (shared Cloudflare quota).
3. Sound: recorded effects only (D-98), licences appended.
4. S2 next (Musk is in the character base; Altman is not drawn: S2, S3 and S6 use `company('openai')` or need his approved sheet from session B 1).
5. Name badge (D-119): use the badge reveal for Musk in S2 and for Altman in S3 once drawn; `badgeCam()` assumes a 1920 px wide frame, adapt it to 1080 × 1920 in `shorts/kit.tsx`.

## Watch
- Own files only (D-118). `media.json`, `licences.json`: append, right after a pull. No upload to YouTube.
- S6: re-check F038 on publication day.

## Prompt for the next session
« Tu continues les Shorts de 006-openai (D-118). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, videos/006-openai/07_publish/shorts/HANDOVER.md, puis shorts_fr.md et scripts_fr.md. Fais « Next step ». »
