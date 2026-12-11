# State — 2026-12-09 (≤ 1 page)
Full history up to session 12: `docs/archive/STATE_log_2026-12.md`. Chain log of the upgrade: `docs/upgrade/LOG.md`.

## Where we are
Readiness: production may start (gate U7 signed off by Franco, 2026-12-09)

- **Video 001-nvidia is published** (2026-12-06): https://youtu.be/wxtdeFH8ETw. Franco's picks for it: `videos/001-nvidia/notes.json` (`franco_pick` notes).
- **Session 12 — system upgrade (D-84, D-85)** runs as an automatic chain: brief `docs/briefs/session_12_upgrade.md`, lots U1–U7, one checklist per lot in `docs/upgrade/Ux.md`, handover in `docs/upgrade/HANDOVER.md`.
  - **U1–U6: done (2026-12-08)** — English bible v2.0 single source; DECISIONS = system rules; pipeline v2 (blocks A–E, gates G1–G4, `block_prompt.md`); evaluation v2 (34 rows); look v2 (gate U4 approved); character sheets v3 and sound kit (gate U5, D-86, 001 not redone); packaging (contrast/bet titles, thumbnails described first). Evidence `docs/upgrade/U1.md`…`U6.md`.
  - **U7 Closeout: done, gate U7 signed off (D-87, 2026-12-09)** — sweep, D-83 list reduced to 5 items, summary `docs/upgrade/U7_resume_fr.md`. D-43 look = step in block B; SY1 from gate minutes; sessions talk to Franco in English.
  - **U7b Launch skill: done (2026-12-09)** — `/wd-video 002` picks the next block. Evidence `docs/upgrade/U7b.md`.
- **Video 002-anthropic**: block A done (facts gate 2026-12-10). Block B session 1: plan v2, cast draft. **Session 2 (2026-12-11)**: Franco's biography-led outline researched (F083-F146, independent fact-check, facts v4 locked), plan v3 (13 sections, cut-off 2026-12-08). **Session 3**: Braintrust on v3 closed (plan v3.1), facts v5, Franco rewrote the hook (N0109, workshop v4), 5 s test sent. **Session 4**: script v2 (Franco's hook word for word, S7 pass; ≈10:42, slots FS1–FS5 for Franco's added scenes). Next: Franco writes his scenes, then Braintrust 1b, frames, G1. Handover `videos/002-anthropic/HANDOVER.md`.
- `docs/next_video_improvements.md` (D-83): the 5 items for 002 not yet in the system.

## Open points
- **PU5 for 001**: Franco reads "average percentage viewed" on day 7 (2026-12-13). Analytics screenshots: later (D-84 Q16).
- 001 clearance: ElevenLabs voices still `to_check` (warn, not fail).
- Test & compare: Franco checks « Advanced features » in Studio before G4 of 002 (D-87).
- 002: balanced sources (competitors, critics vs Anthropic's own) not ruled on: note N0001, Franco decides at G1. N0064: re-check the appeals before G1.

## Measured
- `system/bin/wd-ci`: 89 tests OK (2026-12-09, after U7b).
- Environment: 4 CPU, no GPU, ≈ 15 GB RAM. Render 651 s for 686.9 s; mix ≈ 3–6 min. Render and ffmpeg by segment (`-ss/-t`): a full-length `trim` ran out of memory.
- Cloudflare Workers AI `flux-1-schnell` works through the proxy and rejects `seed` (2026-12-07).

## Not verified
- Test & compare on this channel; YouTube Help pages (Test & compare, AI disclosure) read via a search summary only (2026-12-08).
