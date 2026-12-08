# Audit session 11 — handover

Last update: 2026-12-08, worker 5 (`session_01Cw13Le8bpZUiTmpxJeyvFT`), reason: **LOT L4 DONE**.

## Done
- **L1 complete** (workers 1–2): `docs/audit/L1_flow_performance.md`, `docs/audit/img/L1_summary.png`.
- **L2 complete** (worker 3): `docs/audit/L2_verification.md` (table of the 57 criteria on 001, findings, legitimate vs style constraints, cost, evaluation v2 proposal, French summary) and `docs/audit/img/L2_summary.png`; line in `docs/STATE.md`.
- **L4 complete** (worker 5): `docs/audit/L4_packaging_hook.md`, `docs/audit/img/L4_summary.png`; workshop skipped by Franco 2026-12-08.
- **L3 complete** (worker 4): `docs/audit/L3_art.md`, `docs/audit/img/L3_contact_1…4.jpg` (138 frames, 1 per 5 s), `L3_closeups.jpg`, `L3_lipsync_5m30.png`, `L3_summary.png`; line in STATE. `final.mp4` is at `wddrive:videos/001-nvidia/final/final.mp4` (thumb: `final/thumb_H.png`). Benchmark of genre channels NOT done (do it in L4).
- Measured: reading `user` events from old transcripts is not viable (≈ 10 k tokens per 3 events). **Do not mine transcripts**; use git, DECISIONS and repo files.

## Findings so far
L4 (done 2026-12-08): F1.1 title/thumbnail/hook = three promises · F1.2 title without curiosity gap (Franco's choice D-79, ask) · F1.3 thumbnail H without tension, ledger absent · F1.4 hook dark, starts on a date, energy drop before bet one 1:23 · F1.5 open loop said last · F1.6 12 thumbnails, no A/B test. Benchmark titles only. Franco validated the hook workshop method (intentions → his OK/retouches → writing), then skipped the workshop: concept 1 and D-53 question open for L5.

L1: F1.1 22 sessions · F2.1 stage 09 bottleneck · F2.2 waiting for Franco · F2.3 reel v1 approved before watched · F2.4 hook 3 rounds · F2.5 12 thumbnail options · F3.1 rules added 3× more than removed · F3.2 37 D-xx for one video · F3.3 rounds cluster where no default existed · F4.1 STATE is a ledger · F4.2 two bibles (ask Franco) · F4.4 briefs duplicate stage cards · F7.1 ear/eye gates dominate · F7.3 title generic (→ L4).
L2: F1.1 every rework caught by Franco, none by auto checks · F1.2 T1r 100 % on a "very bad" reel · F1.3 PU4 3/5 on the title ignored, clearance said pass · F1.4 misleading "pass" rows (CA1) · F1.5 T4r vacuous (D-63) · F1.6 MO1 20 overruns unexplained, never calibrated · F1.7 judge never ran independently · F1.8 SY metrics not computable · F2.1 duplicates (fact links ×6, hook ×4) · F2.2 rows rewritten per version · F2.3 SO3 bookkeeping, 60 % of spotted events skipped · F2.4 bible says YouTube Audio Library, 001 used Freesound CC0. Proposal: 57 → ≈ 30 rows.

L3: F1.1 cast consistent, keep · F1.2 characters need name tags · F1.3 lip-sync OK but 6 close-ups / 137 shots · F1.4 frame-edge cuts, bubble out of frame 9:55, label overlap 5:40 · F2.2 90 % static or slow push-in · F2.3 ≈ 13/138 empty-set frames · F3.1 D-53 deformed sets not visible · F3.2 bare full-screen graphics, blob map · F3.3 Bet ledger = best device, keep · F4.1 39/138 very dark frames, opening included · F4.2 burned-in narration + YouTube captions · F5.1 mix flat LRA 2.4 LU · F5.2 SFX cut to 3 after rework → channel sound kit.

## Next step (worker 6): lot L5 — synthesis
File `docs/audit/L5_synthesis.md` (brief: findings ranked, pipeline v2 before/after diagram, list of decisions for Franco, glossary from brief question 6). Read L1–L4 files and their findings; rank by severity and gain; each proposal that touches a Franco choice is flagged as a question for him. Then French summary + `docs/audit/img/L5_summary.png`, line in STATE, update this handover, send `LOT L5 DONE` to `@parent`. The chain ends after L5.

## Open questions for Franco (none blocking)
- L4: hook concept 1 ("ledger opens on a lost bet") and moving the July 2026 card / Kentucky after bet one (D-53): not validated, workshop skipped. Title format "explained" (D-79) vs contrast/bet title. Analytics screenshots (CTR by source, retention).
- L3 F3.1: reopen D-64 (generated/hand-made backgrounds) or deform the coded sets? F4.2: narration bubble all the way through or only hook/key lines? F1.2: fewer named characters on screen? (for L5)
- F4.2 (L1): may the English bible become the single source, with a French summary for you? (for L5)
- L2 F2.4: music source rule — YouTube Audio Library (bible) or Freesound CC0 (as on 001)? (for L5)
- L2: AI disclosure box left unticked (D-79) while the bible says "tick whenever in doubt" and clearance lists ElevenLabs voices `to_check` — to confirm in L5.

## Prompt for the next worker
"You are an audit worker of session 11. Read CLAUDE.md, docs/briefs/session_11_audit.md and docs/audit/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."
