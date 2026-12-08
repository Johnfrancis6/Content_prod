# Session 12 upgrade — handover

## Last worker: worker 6, lot U5 part 2 — WAITING FRANCO (gate U5)
- Done: back-view fix of the model sheets (front details hidden on back views, Lamp label inside its panel; 4 sheets re-rendered `docs/previews/u5_sheet_v3_*.png`); rig v3 wired into the v2 render path (`StoryReelV2.tsx` `figLight`, `HANDS_V3`; preview `docs/previews/u5_reel_v2_light.png`; 001 v1 unchanged); channel sound kit: 9 new sounds × A/B (18 CC0 candidates, CC0 read on each Freesound page) + 8 reused 001 sounds, all in Drive `channel/sound_kit/` with the listening file `u5_sound_kit_listening.mp4`; manifest `channel/sound_kit.json` + schema; `licences.json` LIC-OV-0027…0044; `sound_sources.md` dated reading; rules in bible §6–§7 (v2.2) and cards 04, 09.
- Evidence: `docs/upgrade/U5.md` items 1–9 ✓; wd-ci CI OK, 80 tests.
- Drive: rclone download was refused by the session's auto-mode check (2026-12-08); the **Google Drive connector** works for uploads (`create_file` with a `sha256:<hex>:<path>` file reference).

## Next step: gate U5 (Franco), then close U5
Franco answers: (1) the 4 model sheets OK or changes; (2) A or B for each of the 9 new kit sounds (listening file order 1–18); (3) D-73 « 3 types de bruitages pour toute la vidéo » → « ≤ 3 sons en même temps » ?
Then the worker for U5 closure: set `status` approved/rejected per candidate in `channel/sound_kit.json` (and « Not chosen: » prefix in the `licences.json` item of rejected ones, as for 001), record D-73 in `docs/DECISIONS.md` (+ bible §7 / card 09 if changed), tick U5 item 10, STATE, wd-ci, commit, push, `LOT U5 DONE` → U6.

## Notes for later lots
- U7: card 06 does not yet name the shot vocabulary (only card 08 + bible §6); add one line pointing to bible §6 if the story reel should use it too. `check_reel` and the luma measurement are not in wd-ci (node + rendered video).
- U6: clearance item "The title promises what the video delivers" duplicates PU4 (L2 F1.3): drop it or point it at PU4 in `system/publish/clearance.py`.
- U7: V1–V3b wording in skills (`wd-sound`, `wd-production`, `wd-publish`, `wd-braintrust`); `wd-research` SKILL lines 13, 33 (central question "from the brief"; now a working question by A1); CLAUDE.md "Nothing is built yet" is stale.

## Open questions (for Franco, via the coordinator; none blocks the chain)
- D-43 ("one dedicated visual session per video") kept as a step; confirm at gate U7.
- D-73 stays for gate U5.
- SY1 target: L2 asked whether Franco wants his time measured at all; v2 keeps SY1 (≤ 16 h for 002, L5 §4) from the gate records. Confirm at gate U7.

## Worker prompt
"You are an upgrade worker of session 12. Read CLAUDE.md, docs/briefs/session_12_upgrade.md and docs/upgrade/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."

## Coordinator note (2026-12-08 13:15 UTC, after worker 5's handoff) — done by worker 6
- Seen on `docs/previews/u5_sheet_v3_CH01.png`: the **back and 3/4-back views still draw the hoodie pocket and strings** (front details), and the "Lamp (light from the lamp side)" label sits on the panel's bottom edge. Fix both in `ModelSheetV3.tsx` / the rig (check the other 3 sheets too) and re-render before gate U5.
- Freesound: `curl https://freesound.org/apiv2/search/text/?query=paper` → HTTP 401 `{"detail":"Invalid token"}` (2026-12-08 13:14 UTC, coordinator). Openverse stays the route; for each Freesound sound, the licence must still be read on the sound's own Freesound page (CC0 only) and recorded in `channel/licences.json`.
