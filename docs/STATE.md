# State — 2026-12-04

## Where we are
Phases 0–4 approved (D-23, D-26). **Cleanup & coherence session approved by Franco (2026-12-04)**: the living reference is now `docs/system/` (overview, 10 stage cards, formats, orchestration, evaluation, English bible); phases 0–4 are archived in `docs/archive/` (D-36); register `docs/cleanup/register.md`. Nothing is built yet.

## What Franco must do now
- Nothing until the 03 Plan & art direction session reports (opened 2026-12-04, brief `docs/briefs/session_03_plan.md`).
- rclone setup (choice a, 2026-12-04): Google Cloud project `whosedime-rclone` created, Drive API enabled, OAuth client (Desktop) created, consent screen **published in production** (homepage = Franco's GitHub Pages page; a Google Doc link was refused: "Missing domain: google.com"). Franco runs `rclone authorize "drive" <client_id> <client_secret>` on his Windows PC and stores, as **environment variables** (never in the repo): `RCLONE_CONFIG_WDDRIVE_TYPE=drive`, `_SCOPE=drive`, `_ROOT_FOLDER_ID=1yH9oA7cV2NeVfHovWWOPfeUlbZRqcrAW` (Drive folder `WhoseDime`), `_CLIENT_ID`, `_CLIENT_SECRET`, `_TOKEN` (JSON on one line).

## Next step
- 2026-12-04: the six `RCLONE_CONFIG_WDDRIVE_*` variables are saved in the Default environment (names checked in the environment settings; not loaded in session 3, which started before they were set) → session 4 opened to run test 2.
- **Test 2, session 4 — attempt 1 [measured 2026-12-04]**: the six variable names are loaded. rclone v1.76.0 (static linux-amd64 binary from downloads.rclone.org, in the scratchpad). `rclone lsd wddrive:` fails: `failed to create oauth client: invalid character 'y' looking for beginning of value`. Method (value never printed): `RCLONE_CONFIG_WDDRIVE_TOKEN` is 253 characters, no braces, no quotes, starts with `ya29.` → it holds only the **access token**, not the full JSON that `rclone authorize` prints (`{"access_token":…,"token_type":"Bearer","refresh_token":…,"expiry":…}`). Without `refresh_token` rclone cannot renew access (an access token lasts ~1 h). TYPE and SCOPE = `drive` (checked by comparison). **Franco must replace the variable with the whole JSON on one line, wrapped in single quotes**, then a new session reruns test 2.
- **Test 2 (Drive ⇄ container), next session** (check names only with `env | grep -o '^RCLONE_CONFIG_WDDRIVE_[A-Z_]*'`, never print values): download rclone from downloads.rclone.org (reachable, measured 2026-12-04), `rclone lsd wddrive:`, round-trip a 50 MB WAV into `WhoseDime/_probes`, compare sha256, time it, record as measured in STATE and phase4 §7.2. If the token is missing or refused, guide Franco (French) through the steps above.

## Session order (D-29, D-32) and open points
1. ~~Cleanup & coherence~~ (approved 2026-12-04) → 2. ~~Restructuring~~ (approved 2026-12-04, D-39) → 3. ~~Visual style~~ (validated 2026-12-04, D-43) → 4. one session per stage, from **01 Research** (opened 2026-12-04, brief `docs/briefs/session_01_research.md`; stage built and run on the pilot, **approved by Franco 2026-12-04, D-45**) → **02 Fact-check** (opened 2026-12-04, brief `docs/briefs/session_02_factcheck.md`; stage built and run on the pilot, **approved by Franco 2026-12-04, D-46**) → **03 Plan & art direction** (opened 2026-12-04, brief `docs/briefs/session_03_plan.md`) (`docs/system/stages/`).
- Parallel probes (overview.md): T1 voice (needs ElevenLabs subscription + narrator brief), T2 Drive (see above), T3 mixed image block after the style session (D-31).
- Open: independent J-R judge pass on the dossier (R5 so far = author self-score 4, record-only); slot of the per-video visual session (D-43) in the chain (stage 03/08 sessions); every "starting guess" threshold (calibrated on the pilot, evaluation.md).
- Open after restructuring (for the stage sessions): stage logic and prompts of every `wd-*` skill (stubs only); non-blocking auto criteria (R3, R4, P1–P5, S2–S5, T1r–T3r, VO1–VO5, PI2–PI5, SO2–SO3, PU2–PU6, K4, SY*) are in the registry but not computed yet (K2, K3 computed since the stage 02 session); PI4 per-block median not aggregated; Remotion components and the Colab notebook; a Git hook calling `system/bin/wd-ci`.
- D-40 (silent moments) is in the contracts (`> silence: N` in script.md, `silence_s`, silent blocks in blocks.json); the sound (09) and picture (08) sessions decide how they are mixed and shown.
- Style probes kept for the style session (measured 2026-12-04, `remotion render`, concurrency 4): cast v1 4 s at 1080p30 in ≈8 s; cast v2 (proportions head 1 : body 0.92 × 1.18 : legs 0.64, base style D-30) 4 s in 7 s; files in `docs/previews/` (`compare_cast_v2.png`, `cast_v2.mp4`, code `remotion_probe/Cast_v2.tsx`). Earlier probes rejected by Franco for finish: founder v1/v2, standing v3 (4 s in ≈13 s).

## Stage 01 Research session (2026-12-04) — what exists now
- Pilot subject: **Nvidia** (D-44), `videos/001-nvidia/` (brief, facts v1, dossier, 5 calc scripts, evals).
- `system/bin/wd-research` + `system/wdlib/research.py` (standard library): EDGAR filings, XBRL annual values, fetch → cache `.cache/sources/` (git-ignored) → sha256, quote finder with locator, calc writer, `verify` (new criterion **R6**, quote fidelity, in the stage card). `wd-research` skill written (no longer a stub). 7 new tests; `wd-ci` **42 tests pass (measured 2026-12-04)**.
- Fix: the R2 check failed when `wd-validate video` got a relative path (calc path doubled); paths are now resolved.
- **Drive by rclone works [measured 2026-12-04, stage 01 session, after Franco fixed the token]**: `rclone lsd wddrive:` OK (rclone v1.76.0); source copies of 001-nvidia pushed to `WhoseDime/videos/001-nvidia/sources/` (20 files, 15 MB) in 9 s, pulled back in 5 s, sha256 identical both ways. `wd-research drive push|pull VIDEO` wraps it. (The rclone sections above are left as they were; this line supersedes their 'test 2 pending'.)
- **Measured on 001-nvidia (2026-12-04)**: 60 facts, 20 sources (17 primary, 3 press); R1 100 %, R2 100 % (5/5), R6 100 %; K1 0 % (expected: stage 02 not run); R5 = 4/5 author self-score, record-only, independent judge pending.

## Stage 02 Fact-check session (2026-12-04) — what exists now
- `system/bin/wd-factcheck` (`keys`, `reread`, `check`) + `system/wdlib/factcheck.py`; `wd-factcheck` skill written (no longer a stub). `counter_check.md` format in `formats.md`; **K2 and K3 computed** in `checks.py` (non-blocking, as in the card); card Evaluation table updated (K2/K3 methods). 9 new tests; `wd-ci` **51 tests pass (measured 2026-12-04)**.
- **Measured on 001-nvidia (2026-12-04)**: independent pass on 27 key facts (dossier never read, K3 = 0): 23 confirmed, 2 corrected (F006 quote was the blog's narration, not Huang's; F032 "suit continues" had no source), 2 contested (F059/F060: $589 bn vs $593 bn). 14 notes (0 blocking, 5 major, 9 minor) → A1 step: facts **v2** (63 facts, 21 sources; F061–F063 added; SRC21 = 10-Q Q2 FY2027, partial read), 12 notes closed by A1; N0011 closed by Franco (story stops before Nov 2026, D-46); N0004 refused, refusal upheld by Franco (CUDA→AI stays interpretation). **K1 100 %, K2 100 %, K3 0, R1 R2 R6 100 %.** SRC21 pushed to Drive (R6 clean).
- **Assumed / not verified**: a settlement of the investors' crypto suit filed on 24 Nov 2026 (one aggregator only); press pages were not fetched (web search results only), so fetch-blocking by press sites remains unmeasured.
- **New event found (EDGAR, 2026-12-04)**: 8-K 11 Nov 2026 (Huang resigns, Kress interim CEO), 8-K 22 Nov 2026 (Huang reinstated), NT 10-Q 4 Dec 2026 (board investigation, material weaknesses, 10-Q late). Out of the video by D-46.

## Restructuring session (2026-12-04) — what exists now
- `system/schemas/`: 22 JSON Schemas (draft 2020-12) + `common.schema.json`, one per format of `formats.md` and per channel file. **Measured 2026-12-04**: the 15 JSON examples of `formats.md` and `evaluation.md` pass (3 abbreviated hashes in `formats.md` replaced by full invented ones).
- `system/bin/wd-validate` (Python 3.13 + jsonschema 4.26, MIT): `schema`, `convert` (script.md → script.json with the S1 fact check), `video [--gate] [--write-evals]` (schemas, links, the 10 blocking criteria R1 R2 K1 CA1 S1 T4r PI1 SO1 SO4 PU1), `record` (evals.json writer for judge/Franco), `scorecard`, `ci`, `criteria` (registry read from the stage cards: 56 criteria). `system/bin/wd-ci` = CI + unit tests: **34 tests pass (measured 2026-12-04, 0.7 s)**.
- `system/skills/wd-*/SKILL.md`: 10 stubs (27–37 lines); `wd-judge/rubrics/J-R, J-P, J-S, J-V, J-U.md`.
- `channel/`: `licences.json` (9 entries seeded from the overview table + validator libraries), `narrator/narrator.json` (pending), empty `lexicon.tsv`, `fingerprints.jsonl`, `errors.jsonl`. `videos/_template/` with one README per folder (owner).
- `system/config/script_rules.json` mirrors bible §3 and §7 (CI checks the sync); `system/bible.en.md` is a checked copy.

## Measured (2026-12-04, this environment: 4 CPU, 15 GB RAM, no GPU)
- Gemini API: models listed, but `gemini-3.1-flash-image`, `gemini-2.5-flash-image`, `lyria-3-clip-preview`, `lyria-3.5` all return **429 RESOURCE_EXHAUSTED** (free quota 0). `gemini-3.8-flash-tts` returns 200 (WAV). Method: one `generateContent` call each, key injected by the proxy.
- Network reachable (HTTP 200): data.sec.gov XBRL companyfacts, EDGAR browse & full-text search (with a declared User-Agent), FRED public CSV (`fredgraph.csv`), ECB FX zip, CourtListener API, archive.org availability API, Hugging Face model pages. FRED JSON API needs a key (400). **CourtListener search refuses calls without a key: v4 401, v3 and website 403 (measured later the same day, stage 01 session)**; supremecourt.gov docket and opinion PDFs: 200. archive.org "Save Page Now": no response.
- Cloudflare Workers AI `@cf/black-forest-labs/flux-2-dev` works through the connected account (2 images generated).
- Remotion 4.0.548 + preinstalled headless Chromium (`/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`): coded character scene, 5 s at 1080p30 renders in **18 s** (concurrency 4); with an SVG `feTurbulence`/`feDisplacementMap` "boil" filter: **86 s**. Extrapolation for 12 min without that filter: ≈ 45 min (not measured on a full video).
- No PyTorch / GPU in the container: GPU work goes to Colab.
- Google Drive connector (2026-12-04, session 2, method: `create_file` with a file reference into `WhoseDime/_probes/`): existing folder `WhoseDime` found, write allowed. Upload of a 160 KB PNG: OK, size identical. Upload of 10.5 MB and 8.9 MB WAV: **refused**, limit 10 MB per call, about **7.5 MB of file** per request. Download (`download_file_content`) returns the file as base64 inside the conversation, per the tool description (not tested, to spare context): unusable for images and WAV coming back into the container.

## Verified by reading official sources (2026-12-04)
- YouTube monetization policies: "Generic or Repetitive Content" (renamed "inauthentic" 2025-07-15), AI personas on sensitive topics incl. "AI-generated podcast hosts offering financial guidance" not monetizable; channel-level review. Disclosure: "Cloning one's own voice" = minor; non-realistic animation needs no disclosure.
- Remotion licence: free for individuals / companies up to 3 people, commercial use included.
- Qwen3-TTS: Base = voice clone (ICL with `ref_text`); instruction-driven emotion only in CustomVoice / VoiceDesign; tone with Base comes from the reference clip.
- ElevenLabs Terms & Prohibited Use Policy (updated 2026-10-09): see open point 2. Eleven v4 exists (released 2026-09-28, secondary sources).
- YouTube Audio Library: monetizable, no Content ID claims; filter "attribution not required".

## Not verified (test before relying on it)
- Google Drive connector with large binaries (reading returns base64 into the conversation: likely impractical); rclone with an OAuth token as environment secret.
- Qwen3-TTS 1.7B on a free Colab T4; naturalness without fine-tuning; Seed-VC; open-source MOS predictor.
- Full 12-min render time; Gemini app visible-watermark toggle (reported Aug 2026, unconfirmed by Google); ElevenLabs support answer.

## Log
- 2026-12-04 — Session 1 (architect): phases 0–3 written; decisions D-01…D-12; style probes (Flux images, Remotion v1 and v2). Handoff to a new session.
- 2026-12-04 — Session 2: cast v2 probe (corpulence); Franco's answers recorded as D-13…D-16; bible v0.1 and phase 3 updated (per-video casting replaces the fixed troupe; mixed image+code system; variety rule removed).
- 2026-12-04 — Session 2: remaining points settled (D-17…D-22); bible and phase 3 updated; awaiting phase 3 approval.
- 2026-12-04 — Session 2: research on studio practices (`docs/research_studio_practices.md`, 14 practices, sources dated); mapping to Whose Dime proposed, awaiting Franco.
- 2026-12-04 — Session 2: D-23 (phase 3 approved + studio practices), D-24 (no voice audition); phase 4 specification and bible v1 written; awaiting phase 4 approval.
- 2026-12-04 — Session 2: Drive connector measured (upload ≤ ~7.5 MB, no practical download) → Franco chose rclone (D-25); OAuth app set up and published; handoff to session 3 for test 2.
- 2026-12-04 — Session 4: variables loaded; rclone v1.76.0 installed; `lsd` refused — the TOKEN variable holds only the access token, not the full JSON → Franco guided to fix it.
- 2026-12-04 — Session 3: variables absent at start → Franco guided; Franco set them and **approved phase 4 (D-26)**; session 4 opened for test 2.
- 2026-12-04 — Session 2: D-27…D-29 (new system, every stage evaluated, session sequence cleanup → restructuring → one session per stage from research); brief written: `docs/briefs/session_cleanup.md`.
- 2026-12-04 — Cleanup session: register (50 items, 0 open); Franco's answers D-30…D-36 (one change: dedicated style session, D-32); `docs/system/` written; phases 0–4, studio research and cleanup brief archived; bible v1.1 + English bible; awaiting approval, then restructuring session.
- 2026-12-04 — Cleanup session approved. D-37 (companies' lived story, not only cash), D-38 (no "who paid?" in content; one central question per video) applied to bible v1.2 and `docs/system/`; restructuring session opened.
- 2026-12-04 — Restructuring session: schemas for every format (all examples pass), `wd-validate` (converter, blocking criteria, evals writer, scorecard, CI), 34 tests passing, judge rubrics, 10 skill stubs, channel files seeded, `videos/_template/`; visual style brief drafted; awaiting Franco's approval.
- 2026-12-04 — Restructuring approved (D-39: J-S/S6 wording "the company's story"); D-40 moments of silence added to bible §7, formats and converter; visual style session opened.
- 2026-12-04 — Visual style session: three style boards (A Lamp, B Daylight, C Print) rendered in Remotion from `system/remotion/` (character rig, growth chart, workshop, silent beat D-40); 6 OFL fonts recorded in `channel/licences.json`; boards and Gemini prompts in `docs/style/boards.md`, `docs/previews/style_boards/`. Render measured: 7 s board at 1080p30 in ≈10.5 s. Awaiting Franco's choice (score ≥ 4/5).
- 2026-12-04 — Style boards revision 2 (D-41): hand-drawn fonts (Caveat Brush, Shantell Sans, Kalam), wobble on every object, white/black speech and thought bubbles. Awaiting Franco's choice.
- 2026-12-04 — Boards rev 3: characters back to the cast v2 line in all directions (D-41 clarified); hand-drawn look kept for text and set objects only.
- 2026-12-04 — Visual style session closed: Lamp validated as default, direction chosen per video in a dedicated visual session (D-43); one summary image per presentation (D-42); bible §6 decided (FR, EN, copy); components StoryGraphics (timeline, org chart, document highlight), Bubble; reference sheet `docs/previews/style_boards/referenceA.png` (≈4.5 s still). Next: 01 Research session (brief `docs/briefs/session_01_research.md`), probe T3.
- 2026-12-04 — Stage 01 Research session: Franco chose Nvidia as the pilot (D-44); stage 01 built (tool, skill, R6, tests); facts v1 (60 facts) and dossier for 001-nvidia; awaiting Franco's approval, then the 02 Fact-check session.
- 2026-12-04 — Stage 01: Franco approved and set the central question (D-45); source copies in Drive via rclone (round trip OK); 02 Fact-check session opened.
- 2026-12-04 — Stage 02: wd-factcheck built (K2/K3 automatic); 001-nvidia counter-checked (27 key facts, 0 blocking), facts v2; awaiting Franco (N0011 Huang events, N0004, approval).
- 2026-12-04 — Stage 02 approved by Franco (D-46: story stops before Nov 2026, CUDA→AI stays interpretation); 03 Plan & art direction session opened.
