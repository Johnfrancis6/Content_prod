# State — 2026-12-20
System **v3.2** (`docs/v3/`, D-102–D-108, brief `docs/v3/briefs/system_v3_2_brief.md`). Older history: Git log.

## Where we are
- **001-nvidia** published 2026-12-06 (https://youtu.be/wxtdeFH8ETw); **002-anthropic** published 2026-12-14 (https://youtu.be/xZJdzIk9I0A).
- **003-nvidia**: block D (`videos/003-nvidia/HANDOVER.md`), finishes on v3.
- **004-buffett**: block C (session C 2, `videos/004-buffett/HANDOVER.md`). v3.2 applies to its thumbnail, block D and complex images (default, Franco did not object). Test set made 2026-12-20: 3 generated T1 thumbnails (`07_publish/thumbnails/T1_gen_A/B/C.png`) + scene `bg_L2_annual_meeting.png`, all past the gate; Franco to pick.
- **v3.2 done** (system session 2026-12-20): images and thumbnails generated (`wd-image`, Cloudflare FLUX.2), copy rule (D-103), weekly program (`docs/v3/weekly.md`, D-104), two tracks light/full, hook by the agent, sound lighter (D-105: 1–2 channel tracks, effects placed by the agent, heard at V4), caricature + logos + titles loosened (D-106), dubbing planned (D-107), bible rewritten (D-108, 1,622 words).
- Franco's answers (2026-12-20): images by Cloudflare (« utilise cloudflare »), sound heard at V4 only, two tracks (light: animatic not cut; videos up to ≈ 20 min), hook workshop lightened; weekly amended: Sunday ≤ 4 h = full packaging of 6 videos + thumbnail ideas described, thumbnails generated on each video's day.

## Open points
- **013-blackstone** (2026-12-30): V4 validated 4/5, corrected final (9:07) on Drive, Franco uploads; 3 Shorts in production.
- **012-nintendo** (2026-12-27): final film (8:49), waiting for V4.
- **010-sony-sensor** (2026-12-27): final film (11:41) on Drive, V4 scored 4/5, go-ahead to publish not given (`HANDOVER.md`).
- **009-jet-engines** (2026-12-27): final film made (15:15), V4 approved, Franco uploads.
- Cloudflare allocation: 5 FLUX.2 images/day free; 3 thumbnails per video day fit it.
- YouTube Analytics: Franco's steps in `research_notes/youtube_analytics_acces_fr.md` (env names `YT_OAUTH_CLIENT_ID`, `YT_OAUTH_CLIENT_SECRET`, `YT_OAUTH_REFRESH_TOKEN`); then add `wd-yt stats`.
- Languages: `research_notes/languages_fr.md` (check auto-dubbing on 001/002 first; French dub test on 004; Qwen3-TTS in French untested).
- Buffett died 2026-12-01 per CNBC/WSJ/TODAY results in `research_notes/yt/warren-buffett_2026-12-20/report.md`: not yet checked on a primary source; relevant to 004's hook (session C 2).
- Licences `LIC-CFAPI-0001` (Cloudflare/BFL terms) and `LIC-GEM-0003` to re-read before publishing.
- Proposals to Franco: `research_notes/propositions_v32_fr.md`.

## Measured (2026-12-20)
- `wd-ci` green (108 tests).
- Cloudflare `flux-2-dev`: thumbnail 1280×720 + reference in 15–18 s, scene 1920×1080 in 24 s; text "RULE #1" exact 3/3; free 10,000 neurons/day used after 5 images (code 4006).
- Gemini API image models: 429, free-tier limit 0 (all 6).
- Sharpness gate: 99.5th pct |Laplacian| at 1280 px ≥ 110 (accepted images 127–208; blurred ≤ 33; 1/3 upscale ≤ 82).
- YouTube Data API: `wd-yt outliers "Warren Buffett"` = 172 units (log `research_notes/yt/quota_log.jsonl`); `relevanceLanguage` does not separate languages.
- 3D toon only with `--gl=swangle`.
- Machine: 4 CPU, no GPU, 15 GB.

## Not verified
- YouTube's own loudness page (−14 LUFS from secondary sources).
- Cloudflare paid price per image; YouTube Analytics OAuth route (hosts answer, flow untested).
