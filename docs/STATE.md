# State — 2026-12-09 (≤ 1 page)
Full history up to session 12: `docs/archive/STATE_log_2026-12.md`. Chain log of the upgrade: `docs/upgrade/LOG.md`.

## Where we are
Readiness: production may start (gate U7 signed off by Franco, 2026-12-09)

- **Video 001-nvidia is published** (2026-12-06): https://youtu.be/wxtdeFH8ETw. Franco's picks for it: `videos/001-nvidia/notes.json` (`franco_pick` notes).
- **Session 12 — system upgrade (D-84, D-85)** runs as an automatic chain: brief `docs/briefs/session_12_upgrade.md`, lots U1–U7, one checklist per lot in `docs/upgrade/Ux.md`, handover in `docs/upgrade/HANDOVER.md`.
  - **U1–U6: done (2026-12-08)** — English bible v2.0 single source; DECISIONS = system rules; pipeline v2 (blocks A–E, gates G1–G4, `block_prompt.md`); evaluation v2 (34 rows); look v2 (gate U4 approved); character sheets v3 and sound kit (gate U5, D-86, 001 not redone); packaging (contrast/bet titles, thumbnails described first). Evidence `docs/upgrade/U1.md`…`U6.md`.
  - **U7 Closeout: done, gate U7 signed off (D-87, 2026-12-09)** — sweep, D-83 list reduced to 5 items, summary `docs/upgrade/U7_resume_fr.md`. D-43 look = step in block B; SY1 from gate minutes; sessions talk to Franco in English.
  - **U7b Launch skill: done (2026-12-09)** — `/wd-video 002` picks the next block. Evidence `docs/upgrade/U7b.md`.
- **Video 002-anthropic**: G1 approved (2026-12-11, score 3), G2 approved (2026-12-13, score 4, animatic v4), G3 approved (score 4, final_v1 −14.3 LUFS). **Block E s2 (2026-12-14)**: picture lock 2, final_v2 (N0182–N0188 fixed, independent re-check, PU1 0 fail); waiting for Franco's thumbnail OK (`views/G4_review.md`). See `videos/002-anthropic/HANDOVER.md`.
- **v3 redesign (D-90, D-91), applies from 003**: phase 1 drafts in `docs/v3/`; session 14 characters done (D-92, 4.5/5); **session 15 animation done** (D-93, test scene 5/5; `docs/v3/HANDOVER_animation.md`), waiting for Franco's approval. Next: session 16 sound (`docs/briefs/session_16_sound.md`).
- `docs/next_video_improvements.md` (D-83): the 5 items for 002 not yet in the system.

## Open points
- **PU5 for 001**: Franco reads "average percentage viewed" on day 7 (2026-12-13). Analytics screenshots: later (D-84 Q16).
- 001 clearance: ElevenLabs voices still `to_check` (warn, not fail).
- Test & compare: Franco checks « Advanced features » in Studio before G4 of 002 (D-87).

## Measured
- `system/bin/wd-ci`: 94 tests OK (2026-12-12, block C s9).
- Full 540p render of 002 (761.9 s): 935 s on 4 CPU (2026-12-12); 1080p picture lock: 2,951 s; mix render 206 s (2026-12-13).
- Openverse: daily limit after ≈ 10 searches; Freesound API key refused (2026-12-13).
- Qwen3-TTS final voice on 4 CPU: 7.2× real time (002, 2026-12-11).
- Environment: 4 CPU, no GPU, ≈ 15 GB RAM. Render 651 s for 686.9 s; mix ≈ 3–6 min. Render and ffmpeg by segment (`-ss/-t`): a full-length `trim` ran out of memory.
- v3 animation render: ≈ 1.1 s per second of video, 0 API calls (2026-12-14). Freesound API 401 via proxy (2026-12-14).

## Not verified
- Test & compare on this channel; YouTube Help pages (Test & compare, AI disclosure) read via a search summary only (2026-12-08).
