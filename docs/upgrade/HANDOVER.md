# Session 12 upgrade — handover

## Last worker: worker 5, lot U5 Characters and sound kit — HANDOFF (part 1 done, context budget)
- Done: rig v3 (backward compatible, 001 unchanged): `lid`, `pupil`, `skew` in `Pose`; 16 named `EXPRESSIONS` (`rig.ts`); set light `FigLight` / `LIGHT_LAMP` / `LIGHT_DAY` and `HANDS_V3 = 1.3` (`Figure.tsx`); model sheet v3 `anim/ModelSheetV3.tsx`, comps `SheetV3-<id>` for key characters; sheets rendered for CH01, CH02, CH05, CH08 in `docs/previews/u5_sheet_v3_*.png`. Licence pages re-read 2026-12-08 (U5 item 1). Checklist `docs/upgrade/U5.md` (items 1, 6, 7 filled).
- Evidence: commit 4745d62 (+ this handover commit); wd-ci 80 tests OK.
- **Freesound API key still refused** (2026-12-08: proxy injects `Authorization: Bearer`, Freesound answers "Invalid token", same as D-72) → use **Openverse** (CC0, `source=freesound`, previews `cdn.freesound.org/...-hq.mp3`). **Use curl, not Python urllib**: urllib got HTTP 403 (user agent), then 429; curl worked (2026-12-08). Space calls ≥ 4 s; if 429, wait, do not hammer.

## Next step: finish lot U5 (items 2–5, 8–10), then gate U5
1. Sound kit search with curl via Openverse, 2 CC0 candidates (A/B) per **new** sound: workshop room tone, footsteps on wood, cloth, object down on wood, chair, cup, counter tick, dime spin, dime fall (query list in the U5 worker transcript; also fine to redo). **Reuse** the sounds Franco already approved for 001 as kit items, no new search: stamp LIC-OV-0004, paper LIC-OV-0007, office tone AMB_08 LIC-OV-0017, night city AMB_04 LIC-OV-0013, day birds AMB_02 LIC-OV-0011, lamp buzz LGT_01 LIC-OV-0020, riser LGT_02 LIC-OV-0021 + tape stop LGT_03 LIC-OV-0022 (the build → hard stop device). Files to Drive `channel/sound_kit/` (rclone re-downloaded into the scratchpad); manifest `channel/sound_kit.json` (code, role, file, licence id); each new file in `channel/licences.json`; copy the dated licence reading (U5 item 1) into `channel/sound_sources.md`.
2. One listening file (each sound announced in order, A then B; spoken labels can be a tone + on-screen list, or narrator TTS if available), on Drive `channel/sound_kit/` + a short French list.
3. Rules: bible (+ `system/bible.en.md` copy) and card 09 + Evaluation table: kit first; spot by dramatic moment 1–3 per scene; ambience in every scene, a removed bed replaced in the same round; music by scene turn (6–8 cues); 2–4 voice-free moments ≥ 3 s; dime = sonic signature; Q8 both sources. Card 04 (+ 06): model sheet v3 per key character, Franco validates before animation; 3–4 named characters on screen (Q11); give each key character a `mark` in its cast look.
4. Wire rig v3 into the v2 render path: `StoryReelV2` when `v2`: `light={LIGHT_LAMP}` in Lamp sections (`LIGHT_DAY` in daylight), `hands: HANDS_V3`; 001 (v1) stays as is.
5. wd-ci, STATE, commit, push; send `WAITING FRANCO` for gate U5: sheets (`docs/previews/u5_sheet_v3_*.png`), the listening file, and D-73 (« 3 types de bruitages pour toute la vidéo » → « ≤ 3 sons en même temps » ?).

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

## Coordinator note (2026-12-08 13:15 UTC, after worker 5's handoff)
- Seen on `docs/previews/u5_sheet_v3_CH01.png`: the **back and 3/4-back views still draw the hoodie pocket and strings** (front details), and the "Lamp (light from the lamp side)" label sits on the panel's bottom edge. Fix both in `ModelSheetV3.tsx` / the rig (check the other 3 sheets too) and re-render before gate U5.
- Freesound: `curl https://freesound.org/apiv2/search/text/?query=paper` → HTTP 401 `{"detail":"Invalid token"}` (2026-12-08 13:14 UTC, coordinator). Openverse stays the route; for each Freesound sound, the licence must still be read on the sound's own Freesound page (CC0 only) and recorded in `channel/licences.json`.
