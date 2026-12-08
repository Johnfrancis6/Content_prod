# State — 2026-12-08 (≤ 1 page, D-84 Q3)
Full history up to session 12: `docs/archive/STATE_log_2026-12.md`. Chain log of the upgrade: `docs/upgrade/LOG.md`.

## Where we are
- **Video 001-nvidia is published** (2026-12-06): https://youtu.be/wxtdeFH8ETw. Franco's picks for it: `videos/001-nvidia/notes.json` (`franco_pick` notes).
- **Session 12 — system upgrade (D-84, D-85)** runs as an automatic chain: brief `docs/briefs/session_12_upgrade.md`, lots U1–U7, one checklist per lot in `docs/upgrade/Ux.md`, handover in `docs/upgrade/HANDOVER.md`.
  - **U1 Foundations: done (2026-12-08)** — English bible v2.0 is the single source (French v1.7 archived, 108 rules traced, 0 lost); glossary in bible §12; DECISIONS takes system rules only (18 per-video picks moved to `notes.json`); this page replaces the old 13,000-word STATE.
  - **U2 Pipeline v2: done (2026-12-08)** — 5 blocks A–E, gates G1–G4 in overview, orchestration and all 10 cards; one generic prompt `docs/system/block_prompt.md`; hook workshop (Franco owns the hook), promise sentence first, breather after the first bet; code accepts `--gate G1…G4`.
  - **U3 Evaluation v2: done (2026-12-08)** — 57 → 34 rows (9 gate, 16 lint, 6 eye and ear, 2 audience, SY1); one independent judge row (PU4); MO1 a tool; P8, S7 computed; `--gate` refuses a missing `facts.json` and open blocking notes. Evidence `docs/upgrade/U3.md`.
  - **U4 Look and camera: done, gate U4 approved by Franco (2026-12-08)** — look v2 (Lamp floor, narration bubble hook + key lines, deformation pass, shot vocabulary with `snap-zoom`), FR1 safe-area/overlap check; proof `reviews/gate_U4_proof.mp4` in Drive. Evidence `docs/upgrade/U4.md`.
  - **U5 Characters and sound kit: done, gate U5 passed (D-86)** — sheets v3 and sound kit approved (A default, B alternate), « ≤ 3 sounds at once » replaces D-73. **Video 001 is not redone**: look v2, rig v3, sheets and kit apply from 002. Evidence `docs/upgrade/U5.md`.
  - **U6 Packaging: done (2026-12-08)** — contrast/bet titles, thumbnail options described before generation, AI box unticked (Franco's choice); 001 dry run text only. Evidence `docs/upgrade/U6.md`.
  - Next: U7 Closeout (**gate U7**: Franco says "go 002").
- `docs/next_video_improvements.md` (D-83) lists what 002 must change that is not yet in the system.

## Open points
- **PU5 for 001**: Franco reads "average percentage viewed" on day 7 (2026-12-13). Analytics screenshots: later (D-84 Q16).
- 001 clearance: ElevenLabs voices still `to_check` (warn, not fail).
- Test & compare: Franco checks « Advanced features » in Studio (asked at U7).

## Measured
- `system/bin/wd-ci`: 82 tests OK (2026-12-08, after U6).
- Environment: 4 CPU, no GPU, ≈ 15 GB RAM. Picture render 651 s for 686.9 s of video; mix ≈ 3–6 min. Render and ffmpeg by segment (`-ss/-t`); a full-length `trim` ran out of memory.
- Cloudflare Workers AI `flux-1-schnell` works through the proxy and rejects `seed` (2026-12-07).

## Not verified
- Test & compare on this channel; YouTube Help pages (Test & compare, AI disclosure) read via a search summary only (2026-12-08).
