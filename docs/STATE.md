# State — 2026-12-18 (≤ 1 page)
System v3 (`docs/v3/`, CLAUDE.md). Older history: Git log (v2 history and pipeline docs removed 2026-12-14).

## Where we are
- **001-nvidia**: published 2026-12-06, https://youtu.be/wxtdeFH8ETw.
- **002-anthropic**: published 2026-12-14, https://youtu.be/xZJdzIk9I0A (upload folder Drive `videos/002-anthropic/00_PUBLISH/`). G4 score not given.
- **v3 ready** (D-90–D-94): characters drawn in code (D-92), animation grammar (D-93), sound (D-94: Franco brings sounds and voices, the agent spots and mixes; light sound; expressive narrator; few voices; length follows the story, no upper limit). Phase 2 closed (session 16, `docs/v3/HANDOVER_sound.md`).
- **003-nvidia** (le retour de Jensen Huang): in block D (`videos/003-nvidia/HANDOVER.md`), finishes on v3.
- **v3.1 "packaging first"** (D-97, 2026-12-18): titles by category + recognisable thumbnails picked at ◆ P before research; demand check; Test & Compare, Shorts, measurement loop (`docs/v3/audience_template_fr.md`). Applies from 004.
- **004-buffett** (« The One Rule That Made Warren Buffett Rich »): V2 approved, scenes by the agent approved (D-100); C 1 done 2026-12-20: script v2 (English, ≈ 13 min 15 s), fact-check + Braintrust applied; waiting for Franco: V-INTER voice + length target (`videos/004-buffett/HANDOVER.md`).
- **D-99** (2026-12-20): from 004, characters mime, no lines; two voices only (narrator + one intermediate voice off screen).

## Open points
- v3 voice: a tool that picks the narrator's reference clip by tone (Franco makes one clip per tone) — first job of 003 block C session 2.
- Session target ≤ 12 was set for ≈ 15 min; longer videos: re-measure on 003.
- Animatic (C) and picture (D) stay **separate sessions** (Franco, 2026-12-14). Not decided: write the sound table at V3 so Franco gathers sounds during the picture; a library of Franco's sounds reused across videos.
- Sound test scene with Franco's sounds: table `docs/v3/channel/sound_test_plan_fr.md`, Drive `inbox/sounds/scene_test/` (empty).
- Audience numbers for 001/002 (template `docs/v3/audience_template_fr.md`) and Test & Compare on the channel: asked of Franco.

## Measured
- `wd-ci` green (2026-12-14).
- Render: ≈ 1.1 s per second of video for v3 scenes, 0 API calls (2026-12-14); 002 full 1080p picture lock 2,951 s (4 CPU).
- v3 mix (`system/sound_v3/mix_v3.py`): 40 s scene in ≈ 11 s, −14.1 LUFS, −1.3 dBTP.
- Freesound API 401 via the proxy; Openverse throttles after ≈ 3 quick searches (2026-12-14).
- Qwen3-TTS voice on 4 CPU: 7.2× real time (2026-12-11). Environment: 4 CPU, no GPU, ≈ 15 GB RAM.
- Images: Cloudflare free ≈ 2–3 flux-2 images/day; Gemini image quota 0 (2026-12-13/14).

## Not verified
- YouTube's own loudness page (−14 LUFS from secondary sources).
- Whether the ElevenLabs paid plan is still needed in v3.
