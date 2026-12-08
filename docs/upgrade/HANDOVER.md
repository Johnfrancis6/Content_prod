# Session 12 upgrade — handover

## Last worker: worker 4, lot U4 Look and camera — DONE, gate U4 approved by Franco (« Je valide », 2026-12-08)
- Done: look v2 in Remotion (`lib/look.ts` `LOOK_V2_DEFAULT`; `StoryReelV2` prop `v2`; comp `StoryReelLookV2`): Lamp floor (walls ≥ luma 58, lamp ≥ 0.55, lighter vignette/overlay), narration bubble only in hook blocks and `key: true` lines, deformation pass (SVG `#deform` on sets, not figures), shot vocabulary (`snap-zoom` in `reel2.ts` `CAMERA_MOVES`), bubbles moved below the reconstruction card. FR1 extended in `check_reel.ts` (`no-half-character`, `bubble-in-safe-area`, `bubble-clear-of-cards`, `close-up-per-dialogue-scene`, `hold-on-impact`, cutting rate). Bible §6 look v2 line (+ copy), card 08, `evaluation.md` line 26, `next_video_improvements.md` items ticked.
- Evidence: `docs/upgrade/U4.md` (items 1–9 ✓, item 10 pending). Proof `gate_U4_proof.mp4` (60.6 s) in Drive `videos/001-nvidia/reviews/`: Lamp opening 0–15.4 s and dialogue B04.01 135.7–150.6 s, before (published final.mp4 + its mix) / after side by side, then after full screen. Opening luma min 33 → 45, 13/31 → 0/31 frames < 40.
- wd-ci: 80 tests OK. `check_reel` is node (not in wd-ci); run it with `node src/anim/check_reel.mjs [--proof 1]` from `system/remotion` after `npm ci`.

## Next step: lot U5 Characters and sound kit (gate U4 passed)
Start U5 (brief U5 row; L3b; `next_video_improvements.md` "Before production"); create `docs/upgrade/U5.md` first. Gate U5: Franco sees the sheets, hears the kit, answers D-73.

### Gate U4 record (done)
Question for Franco: « OK pour le look v2, ou que changer (lumière, déformation des décors, gros plans, snap zoom, bulle) ? »
- If OK: record his answer in `docs/upgrade/U4.md` item 10 (and in DECISIONS only if he adds a new rule), then start lot **U5 Characters and sound kit** (brief U5 row; L3b; `next_video_improvements.md` "Before production"). Create `docs/upgrade/U5.md` first.
- If changes: the knobs are `V2` in `lib/look.ts` (vignette, darkMax, lampMin, deform), `LAMP_FLOOR`, `SNAP_Z`/`SNAP_S` in `reel2.ts`, `proof_u4_shots.json`; re-render with `npx remotion render src/index.ts StoryReelLookV2 out.mp4 --frames=0-461` (≈ 25 s) and `--frames=4071-4517`, then rebuild the side by side (ffmpeg commands in the U4 worker transcript: `-ss/-t` on final.mp4, scale 944x531, overlay on 1920x1080, drawtext without colons).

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
