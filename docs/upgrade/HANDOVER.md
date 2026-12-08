# Session 12 upgrade — handover

## Last worker: worker 7, lot U6 — LOT U6 DONE
- Done: card 10 packaging method (promise → contrast/bet titles → 2–3 thumbnail options described before generation → PU4 first → AI box as Franco decided → Test & compare); bible v2.3 §4 (Q6, Q7), §10 (Q15); `publish.schema.json` optional `promise`, `thumbnail_options[]`, `test_compare`; `formats.md:231`; `clearance.py` title-form lint replaces the PU4-duplicate item, AI item needs Franco's decision cited; `wd-publish` skill v2; dry run on 001 text only (`docs/upgrade/U6_dry_run.md`). **No image generated.**
- Evidence: `docs/upgrade/U6.md` items 1–10 ✓; wd-ci 82 tests OK.

## Next step: lot U7 Closeout (brief, lot table) — ends at gate U7
Consistency sweep (dead references to old stages, V1–V3b, old briefs), `next_video_improvements.md` reduced to what is not yet in the system, the block A prompt for 002, a French summary + one summary image in French for Franco (describe the image before generating it). Then WAITING FRANCO (gate U7). Questions to put to Franco at U7 are listed below.

## Notes for later lots
- U7: card 06 does not yet name the shot vocabulary (only card 08 + bible §6); add one line pointing to bible §6 if the story reel should use it too. `check_reel` and the luma measurement are not in wd-ci (node + rendered video).
- U7: V1–V3b wording in skills (`wd-sound`, `wd-production`, `wd-braintrust`; `wd-publish` done in U6); `wd-research` SKILL lines 13, 33 (central question "from the brief"; now a working question by A1); CLAUDE.md "Nothing is built yet" is stale.

## Open questions (for Franco, via the coordinator; none blocks the chain)
- D-43 ("one dedicated visual session per video") kept as a step; confirm at gate U7.
- Test & compare: does the channel have « Advanced features » enabled (Studio > Settings > Channel > Feature eligibility)? Ask at U7.
- SY1 target: L2 asked whether Franco wants his time measured at all; v2 keeps SY1 (≤ 16 h for 002, L5 §4) from the gate records. Confirm at gate U7.

## Worker prompt
"You are an upgrade worker of session 12. Read CLAUDE.md, docs/briefs/session_12_upgrade.md and docs/upgrade/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."

## Coordinator note (2026-12-08 13:15 UTC, after worker 5's handoff) — done by worker 6
- Seen on `docs/previews/u5_sheet_v3_CH01.png`: the **back and 3/4-back views still draw the hoodie pocket and strings** (front details), and the "Lamp (light from the lamp side)" label sits on the panel's bottom edge. Fix both in `ModelSheetV3.tsx` / the rig (check the other 3 sheets too) and re-render before gate U5.
- Freesound: `curl https://freesound.org/apiv2/search/text/?query=paper` → HTTP 401 `{"detail":"Invalid token"}` (2026-12-08 13:14 UTC, coordinator). Openverse stays the route; for each Freesound sound, the licence must still be read on the sound's own Freesound page (CC0 only) and recorded in `channel/licences.json`.
