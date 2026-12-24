# 006-openai · Shorts — handover (2026-12-24, plan v3 validated)

## Franco
- 2026-12-23: « Je veux que les shorts parle plus de la concurence entre open ai et anthropic , les faits actueles et tres prisée, le model economique de open ai ». Plan v3 answers this.
- 2026-12-23: « Je valide, Shorts avant »: 6 scripts validated, S1 to S5 before the long video, S6 after. No separate verdict on the drawing style.

## Done
- Plan v3 (`../shorts_fr.md`), 6 scripts v2 (116–123 words, ≈ 46–49 s estimated), voice texts, `faits_shorts_fr.md` (SF01–SF12, pages read 2026-12-23).
- **Numbering changed**: the donation box is now S6. Its silent draft v1 (made as S1, old ending) is on Drive `07_publish/shorts/draft/006-openai_S1_draft_v1.mp4`. Code `system/remotion/src/shorts/Short006S6.tsx`, composition `Short-006-S6` (render ≈ 57 s).
- Five earlier scripts kept in reserve (commit 7489004).

- 2026-12-24: independent check done, scripts v3 (116–127 words), SF13–SF16 added. Corrected: S1 "doubled" (stalled since), S2 fall (−11 % on closes, then +11 %), S4 tagline (online version only) and ad pace, S5 Ramp (Anthropic still leads).
- S1 animated: `Short006S1.tsx`, composition `Short-006-S1`, on Drive `draft/006-openai_S1_overtake_draft_v1.mp4` (silent, estimated timing). Shared sets in `sets.tsx`.

## Waiting for Franco
1. Voice of S1 → Drive `07_publish/shorts/voice/SHORT_006_S1.mp3` (text: `voix_fr.md`).
2. His view of the S2 animation. (2026-12-24, on S1 corrections and animation: « Oui, j'enregistre le S1 ».)

## Next step
1. Voice in: measure the line times, put them in `Short006S1.timing.json` (scenes follow), recorded sounds (D-98), render.
2. S2 is animated (`Short006S2.tsx`, Drive `draft/006-openai_S2_price-tags_draft_v1.mp4`, silent): voice `SHORT_006_S2.mp3`, then recheck price, market cap and OpenAI's round on publication day.
3. S3, S4 (Altman with his badge, D-119; `badgeCam()` assumes a 1920 px wide frame, adapt it), S5.
4. S6: replace the ending (wheel scene L13 out, L12 becomes question + subscribe).
5. Sets: stand-ins today; generated ones later (D-113).

## Watch
- Safe area 840 × 960 px from (48, 288), strictest third-party figure; check on a real phone.
- Claude is made by Anthropic: keep both sides in every rivalry Short.
- Own files only (D-118). `media.json`, `licences.json`: append after a pull. No upload to YouTube.

## Prompt for the next session
« Tu continues les Shorts de 006-openai (D-118). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, videos/006-openai/07_publish/shorts/HANDOVER.md, puis shorts_fr.md et scripts_fr.md. Fais « Next step ». »
