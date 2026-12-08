# Session 12 upgrade — handover

## Last worker: worker 1, lot U1 Foundations — DONE (2026-12-08)
- Done: English bible v2.0 single source (108 French rules traced, 0 lost, `docs/upgrade/U1_bible_trace.md`); glossary bible §12; French bible → `docs/archive/bible_fr_v1.7.md`; STATE 359 words (log → `docs/archive/STATE_log_2026-12.md`); DECISIONS header rule + 18 per-video picks of 001 → `videos/001-nvidia/notes.json` N0063–N0080; CLAUDE.md (single source, read order, STATE ≤ 450 words, handoff at 35 %); "crochet|accroche" gone from system and video files.
- Evidence: `docs/upgrade/U1.md` (each item with file + line or command output).
- wd-ci: 71 tests OK.

## Next step: lot U2 Pipeline v2
Read the brief's U2 row, `docs/audit/L5_synthesis.md` §2 and §10, `docs/next_video_improvements.md`, then `docs/system/overview.md`, `orchestration.md` and the 10 stage cards. Create `docs/upgrade/U2.md` (checklist) first.
Notes for U2 and later lots:
- The bible (`docs/system/bible.en.md`, then `cp` to `system/bible.en.md`; `wd-ci` checks they are identical and parses the "Tones:" and "Forbidden phrases** (the converter rejects them):" lines — keep their format) still needs the D-84 content changes owned by the lots: Q4 hook workshop / Franco owns the hook and Q5 breather after the first bet (§4, §7 — U2), Q6 title from the promise (U6), Q8 music sources YAL + Freesound CC0 (§7 — U5), Q10 narration bubble hook + key lines only, Q12 Lamp floor and close-ups (§6 — U4), Q11 3–4 named characters (§6 — U5), Q15 AI box unticked (§10 — U6). Add a bible log line for each.
- Use the glossary terms (bible §12) in new text; gates are G1–G4 in pipeline v2 (old V1, V2, V3a, V3b).
- Per-video picks go to `videos/<id>/notes.json` as `franco_pick` notes, not DECISIONS.

## Open questions
- None for Franco from U1. D-73 stays for gate U5.

## Worker prompt
"You are an upgrade worker of session 12. Read CLAUDE.md, docs/briefs/session_12_upgrade.md and docs/upgrade/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."
