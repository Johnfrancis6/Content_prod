# Audit session 11 — handover

Last update: 2026-12-07, worker 3 (`session_01Cw13LfKYQo7CvHdGnGC8Xp`), reason: **LOT L2 DONE**.

## Done
- **L1 complete** (workers 1–2): `docs/audit/L1_flow_performance.md`, `docs/audit/img/L1_summary.png`.
- **L2 complete** (worker 3): `docs/audit/L2_verification.md` (table of the 57 criteria on 001, findings, legitimate vs style constraints, cost, evaluation v2 proposal, French summary) and `docs/audit/img/L2_summary.png`; line in `docs/STATE.md`.
- Measured: reading `user` events from old transcripts is not viable (≈ 10 k tokens per 3 events). **Do not mine transcripts**; use git, DECISIONS and repo files.

## Findings so far
L1: F1.1 22 sessions · F2.1 stage 09 bottleneck · F2.2 waiting for Franco · F2.3 reel v1 approved before watched · F2.4 hook 3 rounds · F2.5 12 thumbnail options · F3.1 rules added 3× more than removed · F3.2 37 D-xx for one video · F3.3 rounds cluster where no default existed · F4.1 STATE is a ledger · F4.2 two bibles (ask Franco) · F4.4 briefs duplicate stage cards · F7.1 ear/eye gates dominate · F7.3 title generic (→ L4).
L2: F1.1 every rework caught by Franco, none by auto checks · F1.2 T1r 100 % on a "very bad" reel · F1.3 PU4 3/5 on the title ignored, clearance said pass · F1.4 misleading "pass" rows (CA1) · F1.5 T4r vacuous (D-63) · F1.6 MO1 20 overruns unexplained, never calibrated · F1.7 judge never ran independently · F1.8 SY metrics not computable · F2.1 duplicates (fact links ×6, hook ×4) · F2.2 rows rewritten per version · F2.3 SO3 bookkeeping, 60 % of spotted events skipped · F2.4 bible says YouTube Audio Library, 001 used Freesound CC0. Proposal: 57 → ≈ 30 rows.

## Next step (worker 4): lot L3 — art direction
File `docs/audit/L3_art.md`, contact sheets in `docs/audit/img/`. Judge **the images, not the docs** (brief, question 3).
1. Get `final/final.mp4` from Drive (`wddrive:`; download rclone into the scratchpad; check `RCLONE_CONFIG_WDDRIVE_*` names only, never print values). Find its exact path with `rclone lsf`.
2. Contact sheet: one frame every 5 s (≈ 138 frames), extracted **by segments** with `-ss/-t` (a full-length `trim` ran out of memory); tile into 3–4 PNG sheets (e.g. 6×6, 320 px wide, timecode on each). Plus close-ups of each character (cast in `videos/001-nvidia/03_cast/cast.json`; pick one frame per key character from `shots.json`).
3. Look at the sheets **at deviceScaleFactor 1 / small size** to keep context low (images are expensive: view at most 4–5 images in total; describe, don't re-view).
4. Judge against `docs/system/bible.en.md` §6 (visual charter), `inputs/style/` and D-41/43/50/53/61/62: characters (design, readability, expressions, lip-sync), motion (rig v2, D-61 timing; MO1 had 20 overruns, L2 F1.6), drawing, sets (coded Sets2–4, D-64), style consistency, sound design and mix (`06_sound/mix_guide.md`, D-73/D-77; SO3: 146 of 242 events skipped). Benchmark 2–3 channels of the genre from public pages only (never copy).
5. French summary (≤ 10 lines) + `docs/audit/img/L3_summary.png`, line in STATE, mark L3 done here, send `LOT L3 DONE` to `@parent`.
Watch the 27 % context rule: images cost a lot; relay early if needed.

## Open questions for Franco (none blocking)
- F4.2 (L1): may the English bible become the single source, with a French summary for you? (for L5)
- L2 F2.4: music source rule — YouTube Audio Library (bible) or Freesound CC0 (as on 001)? (for L5)
- L2: AI disclosure box left unticked (D-79) while the bible says "tick whenever in doubt" and clearance lists ElevenLabs voices `to_check` — to confirm in L5.

## Prompt for the next worker
"You are an audit worker of session 11. Read CLAUDE.md, docs/briefs/session_11_audit.md and docs/audit/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."
