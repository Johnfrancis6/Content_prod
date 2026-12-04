# State — 2026-12-04

## Where we are
**Phase 3 approved** (D-23, 2026-12-04). **Phase 4 approved** (D-26, 2026-12-04): `docs/phase4_specification.md` + bible v1. Construction may start (order §7.2).

## What Franco must do now
- Phase 4 approved (D-26). Give the **pilot video subject** (still pending).
- rclone setup (choice a, 2026-12-04): Google Cloud project `whosedime-rclone` created, Drive API enabled, OAuth client (Desktop) created, consent screen **published in production** (homepage = Franco's GitHub Pages page; a Google Doc link was refused: "Missing domain: google.com"). Franco runs `rclone authorize "drive" <client_id> <client_secret>` on his Windows PC and stores, as **environment variables** (never in the repo): `RCLONE_CONFIG_WDDRIVE_TYPE=drive`, `_SCOPE=drive`, `_ROOT_FOLDER_ID=1yH9oA7cV2NeVfHovWWOPfeUlbZRqcrAW` (Drive folder `WhoseDime`), `_CLIENT_ID`, `_CLIENT_SECRET`, `_TOKEN` (JSON on one line).

## Next step
- 2026-12-04: the six `RCLONE_CONFIG_WDDRIVE_*` variables are saved in the Default environment (names checked in the environment settings; not loaded in session 3, which started before they were set) → session 4 opened to run test 2.
- **Test 2, session 4 — attempt 1 [measured 2026-12-04]**: the six variable names are loaded. rclone v1.76.0 (static linux-amd64 binary from downloads.rclone.org, in the scratchpad). `rclone lsd wddrive:` fails: `failed to create oauth client: invalid character 'y' looking for beginning of value`. Method (value never printed): `RCLONE_CONFIG_WDDRIVE_TOKEN` is 253 characters, no braces, no quotes, starts with `ya29.` → it holds only the **access token**, not the full JSON that `rclone authorize` prints (`{"access_token":…,"token_type":"Bearer","refresh_token":…,"expiry":…}`). Without `refresh_token` rclone cannot renew access (an access token lasts ~1 h). TYPE and SCOPE = `drive` (checked by comparison). **Franco must replace the variable with the whole JSON on one line, wrapped in single quotes**, then a new session reruns test 2.
- **Test 2 (Drive ⇄ container), next session** (check names only with `env | grep -o '^RCLONE_CONFIG_WDDRIVE_[A-Z_]*'`, never print values): download rclone from downloads.rclone.org (reachable, measured 2026-12-04), `rclone lsd wddrive:`, round-trip a 50 MB WAV into `WhoseDime/_probes`, compare sha256, time it, record as measured in STATE and phase4 §7.2. If the token is missing or refused, guide Franco (French) through the steps above.

## Construction (phase 4 approved)
Construction order (phase4 §7.2): test 1 voice chain (ElevenLabs → Qwen3-TTS on Colab T4, blind listening) and test 2 Drive transfer, in parallel; then mixed image block; then research/script/validator; story reel + Braintrust; sound + publish; full pilot.

## Open points (settled — kept for history)
Settled 2026-12-04: point 4 partly (D-13), point 5 choice a (D-14), point 6 (D-15), plus principle D-16. Still open: 1, 2, 3; 4 (confirm reading of D-13 + the other [proposé] items); 5b (which style reference wins: D-11 vs `standing_reference_02.png`) and verdict on cast v2.
1. **Storage.** Recommendation: text (JSON/Markdown) in Git, heavy files (WAV, images, video) in Drive under the same tree, `media.json` manifest in Git, readable views copied to Drive. Conflicts with the research brief's "Google Drive for all files", which Franco had decided → needs his explicit OK.
2. **ElevenLabs × Qwen.** Paid plan grants commercial use and Output ownership (Terms §1(c), §4(c), updated 2026-10-09). But the Prohibited Use Policy §12 forbids using Output "to develop, train, fine-tune, or improve any AI model or service". Zero-shot ICL cloning in Qwen is not training, but not expressly allowed. Recommendation: Franco asks ElevenLabs support in writing before subscribing. Alternative: accept the grey zone and document it.
3. **Dialogue share.** Recommendation: 10–25 % of running time (dialogue carries no sourced figures; each voice costs generation time).
4. **Bible review.** Franco must keep / change / remove each item marked [proposé] in `docs/bible.md` (uncertainty phrase bank, narrator "never says" list, structure repertoire, variety rule "no repeat of hook + device + ending from the last 4 videos", money colour, coin motif…).
5. **Characters: code or images.** Franco asked whether characters can be made in Remotion. Probe v2 (`docs/previews/compare_remotion_v2.png`, `founder_remotion_v2.mp4`, code in `docs/previews/remotion_probe/Founder_v2.tsx`) was shown after he rejected v1 as "dégradée, courbures mal faites, finitions pas soignées". **His verdict on v2 is pending.** Probe v3, a standing character (`docs/previews/standing_remotion_still.png`, `standing_remotion.mp4`, code `remotion_probe/Standing.tsx`): an original Whose Dime archetype, "the founder" (mustard hoodie, coin toss). Measured 2026-12-04: 4 s at 1080p30 render in ≈13 s (concurrency 4). **Rejected by Franco (finish).** Franco then shared a new standing reference `inputs/style/standing_reference_02.png` (floating white head with grey crescent shading, egg-shaped body, thick black outline, stick legs, flat pale blue-grey background). Probe cast v1 in that finish: `docs/previews/compare_cast_v1.png`, `cast_v1.mp4`, code `remotion_probe/Cast.tsx`, two original archetypes (founder, banker). Measured 2026-12-04 by session 1: 4 s at 1080p30 in ≈8 s (concurrency 4). Franco: bodies too stout → **cast v2** (`docs/previews/compare_cast_v2.png`, `cast_v2.mp4`, code `remotion_probe/Cast_v2.tsx`), proportions measured on the reference (head width = 1: body width 0.92, body height 1.18, legs 0.64). Measured 2026-12-04 (session 2, `remotion render`, concurrency 4): 4 s at 1080p30 in 7 s wall clock. **Verdict pending; this reference departs from D-11 (brown outlines, warm light cone): which style wins must be confirmed.** Choice to make: (a) mixed system, recommended: characters coded in Remotion, complex backgrounds in Gemini (by hand) or code; (b) everything coded; (c) characters as Gemini images, Remotion for data only.
6. **Own characters.** Probe v2 deliberately copied the reference composition to test quality. The real cast must be Whose Dime archetypes in that style, not the reference's character (the reference is inspired by Crayon Capital; the briefs forbid copying it). Confirm with Franco when designing the cast.

## Measured (2026-12-04, this environment: 4 CPU, 15 GB RAM, no GPU)
- Gemini API: models listed, but `gemini-3.1-flash-image`, `gemini-2.5-flash-image`, `lyria-3-clip-preview`, `lyria-3.5` all return **429 RESOURCE_EXHAUSTED** (free quota 0). `gemini-3.8-flash-tts` returns 200 (WAV). Method: one `generateContent` call each, key injected by the proxy.
- Network reachable (HTTP 200): data.sec.gov XBRL companyfacts, EDGAR browse & full-text search (with a declared User-Agent), FRED public CSV (`fredgraph.csv`), ECB FX zip, CourtListener API, archive.org availability API, Hugging Face model pages. FRED JSON API needs a key (400). archive.org "Save Page Now": no response.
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
