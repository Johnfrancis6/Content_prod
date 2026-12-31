# Weekly program (D-104)

> **Superseded from video 014 (D-155, 2026-12-31)** by `docs/v4/sessions/1_subject.md` (its copy rule and subject gate stay). Kept for videos 001 to 013.

**Sunday** (≤ 4 h of work): study and **full packaging of the 6 videos**. **Monday–Saturday**: creation, one video's day each (thumbnails generated that day). Videos may reach ≈ 20 min.
Outputs: `research_notes/weekly/YYYY-Www/` (ISO week of the coming Monday; text in Git, images on Drive). Report to Franco in French: `report_fr.md` on Drive + a 5-line chat summary.

## Sunday, step by step
1. **Last week**: Studio numbers of published videos (`audience_template_fr.md` → `evals.json`), lesson → `lessons.md`.
2. **Channels and trends**: `wd-yt outliers` on 3–5 subjects in our lane (company stories, money, founders) with `--after` = 90 days ago; plus the watch list `research_notes/concurrence/`. Keep score ≥ 2 (views ÷ channel median, last 30 long uploads) → `trends.md`: topics, angles, formats that win this month.
3. **Demand**: for each candidate subject, outliers over all time, search phrases people type (YouTube autocomplete), what comments ask for. A subject with no outlier anywhere is a weak bet. → `demand.md`.
   **Subject gate (D-146, from 013)**, both needed or the subject is not proposed: (a) the general public knows the name or the event without explanation (a company, product, person or event; a little-known company may enter only through a known one, and the known name carries the title); (b) at least 2 similar videos from 2 different channels over 100,000 views and at 2 times their channel's median or more, one of them less than 12 months old if possible (thresholds: the agent's). Show Franco the proof with each subject.
4. **Packaging of 6 ideas** → `ideas.md`, one block per idea, D-109:
   - **validated pair**: outlier proving this subject in this packaging (title + thumbnail); channel traits are no filter;
   - subject + angle (5 lines), central question;
   - track: **light** or **full** (D-104);
   - 10 titles in the 4 families of D-133 + the pick;
   - the hook's promise in one line, and the proven hook / structure / re-hook patterns it borrows (D-103, rule below);
   - demand evidence: 2–3 outliers with score.
5. **Thumbnail research**: for each idea, the top outlier thumbnails of `wd-yt` (Drive contact sheet): name the patterns (face size, words, colour, object, emotion, composition) → `thumbnails.md`.
6. **Thumbnail ideas, described** (not generated on Sunday): per idea, 5 variants in words, one per kind (D-133, `blocks/A.md`) (composition, face/object, 2–3 words of text, colour, the outlier pattern borrowed), from Franco's ideas when he sent some, else from step 5 → `thumbnails.md`.
7. **Priority order**: the 6 ideas ranked (demand × packaging strength × effort) = the week's days. Stop ◆ P: Franco picks titles, OKs or changes the thumbnail ideas, reorders.

## Copy rule (D-103)
**Free to copy**: subject, angle, story structure and beat order, hook pattern, re-hooks, title formula, thumbnail composition and idea, pacing, length, recurring formats, what the comments ask for.
**Never copied as such**: their files (footage, drawings, thumbnails, music, voice), their script text beyond short quotes, their named characters, logo and branding.

Checklist per copied idea (one line each in `ideas.md` or the video's `00_brief/brief.md`):
- [ ] source video: link, channel, views, score;
- [ ] what is taken (pattern, not files);
- [ ] the changes that make the difference: our characters, our facts (`facts.json`), our angle, our voice;
- [ ] no file, no script sentence beyond a short quote, no named character or branding of theirs;
- [ ] title not identical to theirs.

## Monday–Saturday
Next idea in priority order. First step of the day: **its 5 thumbnails** from the OK'd ideas (Franco in Gemini from the agent's prompts, D-133; the agent sets the text; `wd-image check` + 160 px glance test); Franco picks on images. **Light track**: research on the chosen promise only, quick fact check of stated figures, no Braintrust, full animatic, ≈ 20 min or less. **Full track**: the v3 pipeline as in `overview.md`.

## Quota and cost (measured 2026-12-20)
YouTube Data API: 10,000 units/day by default; one `wd-yt outliers` run ≈ 100 + 2–3 per channel (Buffett: 172). Log: `research_notes/yt/quota_log.jsonl`. Images: Cloudflare FLUX.2 [dev] ≈ 5 per day on the free 10,000 neurons (code 4006 after); Gemini image API quota 0 on the free tier. Thumbnails no longer use it (D-133).

## Done when (Sunday)
The 6 files (`lessons.md`, `trends.md`, `demand.md`, `ideas.md`, `thumbnails.md`, `report_fr.md`) exist, within ≈ 4 h; Franco has the summary, the 30 thumbnail ideas and the priority question.
