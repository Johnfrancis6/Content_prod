# Brief — evaluate the performance of the new production system (written 2026-12-22)

Kind: one-off system session (does not count in any video). Paste the block below as the first message of a new cloud session on repo `Johnfrancis6/Content_prod`, branch `claude/zealous-hopper-deag6z`.

```
You are a SYSTEM session of Whose Dime (it counts in no video). Talk to Franco in French; system files in English.

## Context
Whose Dime is a faceless English YouTube channel (documented company stories; Franco is the showrunner, agents propose and build, he decides). Production moved from system v2 (videos 001, 002) to v3 (003), v3.1 "packaging first" (004) and v3.2 (2026-12-20: generated images, weekly program, light/full tracks, lighter sound). On 2026-12-21 a channel session changed the style and voices for videos from 005: D-113 (sticker characters on illustrated, sharp, vivid, slightly hand-distorted sets), D-114 (character base 2.0, look `sticker2`), D-115 (voices: EN narrator kept, FR narrator, female EN/FR). D-112 is superseded for characters and sets.

## Goal
Tell Franco, with numbers, whether the new system does what it promised — fewer sessions, less of his time, fewer reworks, no escaped errors, better packaging — and what to change next. You measure and recommend; Franco decides. You change no rule, card or video.

## Start
1. bash docs/v3/setup.sh ; git checkout claude/zealous-hopper-deag6z ; git pull --rebase ; system/bin/wd-ci green.
2. Read: CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/evaluation.md (criteria E1–E11), docs/v3/cost_002.md (the v2 baseline and its method), docs/STATE.md.
3. Look up only (search, never read whole): docs/DECISIONS.md (D-90 → D-115), docs/system/bible.en.md.

## Do first, and why
Rebuild the session list per video with list_sessions (titles start with NNN; counting rules in docs/v3/sessions.md) for 003 and 004. It is the least certain input (titles vary, parallel duplicates, false starts) and every other number depends on it. If list_sessions cannot reach older sessions, use git log (commit subjects and authors' Claude-Session lines) and say so.

## Measure (method of docs/v3/cost_002.md, same table shape, so v2 and v3 compare)
1. Production per video, 001 · 002 · 003 · 004 (004 so far): sessions (counted / false starts), commits, calendar span, rework (versions of facts, script, audio, picture, mix in state.json locks), review notes by source and severity (notes.json), questions to Franco and stops, Franco's minutes and scores (validations.json, E10).
   Known baseline (measured 2026-12-13): 001 = 22 sessions, 002 = 25 sessions (target was 6–8); v3 target ≤ 12 per ≈ 15 min video.
2. Criteria E1–E11 on 003 and 004: which ran, pass/fail, which errors were caught by a criterion vs by a note, check_reel or Franco; escaped errors (channel/errors.jsonl).
3. Cost of a session start: words read before work (wc -w on the files each block card names; target ≤ 3,000), handoff threshold reached (D-95).
4. Weekly program (docs/v3/weekly.md, research_notes/weekly/2026-W52/): Sunday time vs the ≤ 4 h target, 6 ideas packaged, thumbnails per idea, Cloudflare images used per day (5/day free, code 4006 when spent).
5. Audience (D-97 loop): evals.json "audience" is null for 001–003. YouTube Analytics OAuth is not set up (research_notes/youtube_analytics_acces_fr.md). Ask Franco ONCE, in French, for the numbers of the template docs/v3/audience_template_fr.md (CTR, 30-s retention, mid-point retention, traffic sources at D+2, D+7, D+28) for 001, 002, 003; public view counts via the YouTube Data API (wd-yt; quota log research_notes/yt/quota_log.jsonl) are allowed meanwhile. Never block the report on them: mark the section "waiting for Franco".
6. New style and voices readiness for 005 (D-113–D-115): render CastLineupS2 and one CastSheetS2 (from system/remotion: npx remotion still src/characters/index.ts CastLineupS2 out.png --scale=2), check system/characters/check_sheets.py says ok for v1, check the 19 voice clips listed in channel/voices/VOICES.md are on Drive with the listed sha256. Report gaps only; fix nothing.

Keep three columns everywhere: measured (number, how, date), decided (who, decision id), assumed (how to check). Date every tool, quota or price you quote, and recheck it before stating it.

## In scope
Measuring 001–004 and the weekly program; the audience request to Franco; a readiness check of D-113–D-115; 3–5 ranked recommendations with expected gain.
## Out of scope (→ list as open points in the report)
Changing DECISIONS, cards, bible, code or any videos/ folder (never touch videos/003-nvidia/ or videos/004-buffett/); starting or working on 005; new tools or paid services.

## Deliver, then stop
- docs/v3/cost_v3.md (English, ≤ 1,200 words): the per-video table 001–004, criteria results, start cost, weekly program, audience (or "waiting"), readiness for 005, what is measured vs assumed.
- research_notes/evaluation_systeme_v3_fr.md (French, for Franco, ≤ 800 words): verdict in 5 lines (does v3 keep its promises: yes / partly / no, with the number behind each), then 3–5 recommendations ranked by gain, each with the decision Franco would take.
- Commit and push after each meaningful step (git pull --rebase first; other sessions push to this branch). Never write a key or secret. Heavy files on Drive.
- Tell Franco in French, in 3 lines: verdict, top recommendation, what you need from him. Then stop and wait for his decisions.

## Done when
Both files are pushed, wd-ci is green, every number has its source and date, and Franco has the 3-line summary.
```

What Franco does now: open a new session and paste the block; have the YouTube Studio numbers of 001–003 at hand (the session asks once).
