# Audit session 11 — handover

Last update: 2026-12-07, worker 4 (`session_01Cw13LddUN5um4fMVkQfw8W`), reason: **LOT L3 DONE**.

## Done
- **L1 complete** (workers 1–2): `docs/audit/L1_flow_performance.md`, `docs/audit/img/L1_summary.png`.
- **L2 complete** (worker 3): `docs/audit/L2_verification.md` (table of the 57 criteria on 001, findings, legitimate vs style constraints, cost, evaluation v2 proposal, French summary) and `docs/audit/img/L2_summary.png`; line in `docs/STATE.md`.
- **L3 complete** (worker 4): `docs/audit/L3_art.md`, `docs/audit/img/L3_contact_1…4.jpg` (138 frames, 1 per 5 s), `L3_closeups.jpg`, `L3_lipsync_5m30.png`, `L3_summary.png`; line in STATE. `final.mp4` is at `wddrive:videos/001-nvidia/final/final.mp4` (thumb: `final/thumb_H.png`). Benchmark of genre channels NOT done (do it in L4).
- Measured: reading `user` events from old transcripts is not viable (≈ 10 k tokens per 3 events). **Do not mine transcripts**; use git, DECISIONS and repo files.

## Findings so far
L1: F1.1 22 sessions · F2.1 stage 09 bottleneck · F2.2 waiting for Franco · F2.3 reel v1 approved before watched · F2.4 hook 3 rounds · F2.5 12 thumbnail options · F3.1 rules added 3× more than removed · F3.2 37 D-xx for one video · F3.3 rounds cluster where no default existed · F4.1 STATE is a ledger · F4.2 two bibles (ask Franco) · F4.4 briefs duplicate stage cards · F7.1 ear/eye gates dominate · F7.3 title generic (→ L4).
L2: F1.1 every rework caught by Franco, none by auto checks · F1.2 T1r 100 % on a "very bad" reel · F1.3 PU4 3/5 on the title ignored, clearance said pass · F1.4 misleading "pass" rows (CA1) · F1.5 T4r vacuous (D-63) · F1.6 MO1 20 overruns unexplained, never calibrated · F1.7 judge never ran independently · F1.8 SY metrics not computable · F2.1 duplicates (fact links ×6, hook ×4) · F2.2 rows rewritten per version · F2.3 SO3 bookkeeping, 60 % of spotted events skipped · F2.4 bible says YouTube Audio Library, 001 used Freesound CC0. Proposal: 57 → ≈ 30 rows.

L3: F1.1 cast consistent, keep · F1.2 characters need name tags · F1.3 lip-sync OK but 6 close-ups / 137 shots · F1.4 frame-edge cuts, bubble out of frame 9:55, label overlap 5:40 · F2.2 90 % static or slow push-in · F2.3 ≈ 13/138 empty-set frames · F3.1 D-53 deformed sets not visible · F3.2 bare full-screen graphics, blob map · F3.3 Bet ledger = best device, keep · F4.1 39/138 very dark frames, opening included · F4.2 burned-in narration + YouTube captions · F5.1 mix flat LRA 2.4 LU · F5.2 SFX cut to 3 after rework → channel sound kit.

## Next step (worker 5): lot L4 — packaging and live hook workshop
File `docs/audit/L4_packaging_hook.md`. Brief question 5 and the D-81 rules apply strictly:
1. Analyse title + thumbnail H (`wddrive:videos/001-nvidia/final/thumb_H.png`, view it small) + hook (0:00–0:45, frames in `docs/audit/img/L3_contact_1.jpg` row 1–2; script `videos/001-nvidia/02_story/script.md`) as one promise. Franco's figure: 342 impressions / 4 views. L3 F4.1: the opening is very dark; F3.3: the Bet ledger could carry the promise.
2. Benchmark 2–3 animated business-documentary channels from public pages only (titles, thumbnails, first 30 s) — never copy.
3. **Live workshop**: send `WAITING FRANCO` to `@parent` and work with Franco in this session: explain in French one hook concept at a time (concept, why it holds, what is seen/heard second by second, match with title and thumbnail), wait for his OK before writing it in full. Any thumbnail generation: describe composition, people, objects, text, logos, colours first and wait for his OK.
4. French summary + `docs/audit/img/L4_summary.png`, line in STATE, update this handover, send `LOT L4 DONE`.

## Open questions for Franco (none blocking)
- L3 F3.1: reopen D-64 (generated/hand-made backgrounds) or deform the coded sets? F4.2: narration bubble all the way through or only hook/key lines? F1.2: fewer named characters on screen? (for L5)
- F4.2 (L1): may the English bible become the single source, with a French summary for you? (for L5)
- L2 F2.4: music source rule — YouTube Audio Library (bible) or Freesound CC0 (as on 001)? (for L5)
- L2: AI disclosure box left unticked (D-79) while the bible says "tick whenever in doubt" and clearance lists ElevenLabs voices `to_check` — to confirm in L5.

## Prompt for the next worker
"You are an audit worker of session 11. Read CLAUDE.md, docs/briefs/session_11_audit.md and docs/audit/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."
