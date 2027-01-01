# State — 2027-01-01
System **v4** (`docs/v4/`, D-155, D-156) from video 014; 001 to 013 on v3. Subjects chosen (D-157): Uber, Google Maps, tap to pay. Mascot approved (D-158), with notebook, pen and glint (D-159), detective clothes and magnifying glass (D-160), articulated in `system/characters/mascot_v5/`; trials beside it: fairy (D-161), two spirits (D-162). Its part in the films: `docs/v4/mascot.md` (D-163); demo and hat A approved (D-164). Three people drawn (Sam, Rosa, Theo): **next: Franco judges them**, and says if the spirits stay. No script before.

## Where we are
- **001-nvidia** published 2026-12-06 (https://youtu.be/wxtdeFH8ETw); **002-anthropic** published 2026-12-14 (https://youtu.be/xZJdzIk9I0A).
- **003-nvidia**: block D (`videos/003-nvidia/HANDOVER.md`), finishes on v3.
- **004-buffett**: block C (session C 2, `videos/004-buffett/HANDOVER.md`). v3.2 applies to its thumbnail, block D and complex images. Test set made 2026-12-20: 3 generated T1 thumbnails (`07_publish/thumbnails/T1_gen_A/B/C.png`) + scene `bg_L2_annual_meeting.png`, all past the gate; Franco to pick.

## Open points
- **Franco to answer**: one batch with one video per subject, or three batches. New name Economics Ground: he renames on YouTube; profile, banner and description to redo with the new mascot.
- **013-blackstone**: film and 3 Shorts online since 2026-12-30.
- **012-nintendo** and **010-sony-sensor**: online since 2026-12-29 (YouTube API, 2026-12-31).
- **011-china-nvidia**: online since 2026-12-30 (YouTube API).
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
- YouTube `search`: a separate daily limit, reached 2026-12-31 (429 « Search Queries per day »); other calls still work.
- 3D toon only with `--gl=swangle`.
- Machine: 4 CPU, no GPU, 15 GB.

## Not verified
- YouTube's own loudness page (−14 LUFS from secondary sources).
- Cloudflare paid price per image; YouTube Analytics OAuth route (hosts answer, flow untested).
