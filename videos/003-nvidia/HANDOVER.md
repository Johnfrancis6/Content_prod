# 003-nvidia · handover (block C done, V3 approved → block D session 1: picture), 2026-12-18

## Done (block C, session 3 — animatic)
- **V3 approved** by Franco on 2026-12-18 (`validations.json`): round 1 on animatic v1 scored 3.5/5 with one note, "revois le hook"; round 2 on animatic v2 got "Je valide la V3". Locks: facts 4, script 2, audio 1. **No timing change after V3** (block D card).
- **Animatic v2** (current reference): Drive `videos/003-nvidia/05_production/003-nvidia_animatic_v2_540p.mp4` (id 1Vokj3l8EY_Vnh9NVehfgcHD4J80Hnz2b), 977.9 s, 235 shots, E7 pass (`05_production/checks/E7.json`).
- **New hook** (Franco's idea, notes.json `target: hook`): a 3 s cold open before the voice (`05_production/direction/meta.json` `voice_offset_s: 3.0`). It shows three TV newscasts with "JENSEN HUANG" lower thirds, then a wall of 9 TVs. A push into the centre screen, which shows the phone, lands on "The whole internet".
- **Cast**: the 7 real people of 003 are in `characters.json` (`franco_ok`, N0058), plus the `ceo@regulator` and `investor@senator` variants.
- **v3 engine**:
  - `system/remotion/src/v3/` holds `kit.tsx` (stations, including `news` and `tvwall`, and elements) and `Animatic.tsx`.
  - `system/v3/make_shots.py` builds `animatic.json` and `shot_list.md` from the direction files and the voice timing.
  - `system/v3/check_v3.py` runs E7.
  - New schemas: `animatic`, `direction`, `check_v3`. The gates V3 and V4 are now known to the schemas and to `wdlib`.

## Next: block D, sessions 1–2 (picture)
- Build the final picture from the animatic. Keep the same shot list and timing: the direction files are the base.
- Upgrade the look: richer sets, and key images per overview rule 4 (describe first; for key images, give Franco the prompt, folder and file name).
- Lip-sync from the final voice: `system/characters/lipsync.py` on `04_audio/lines/*.wav`, then `useLips`/`lipsAt`. Remember the +3.0 s voice offset.
- Render at 1080p. Run E7 (`check_v3.py`) and the E3 frame check of on-screen text.
- Session 3 (sound) needs from Franco: three anchor voices saying "Jensen Huang" (woman, man, woman), placed at 0.25 s, 1.25 s and 2.35 s; optionally a news jingle.

## Open (not blocking)
- E5 (hook clear in 30 s) and V3 minutes were not given separately; the V3 score 3.5 was given on v1.
- Character sheets of the new people are not on Drive `channel/characters/` yet.

## How to work
- To change a shot: edit `05_production/direction/Snn.json`, then run `python3 system/v3/make_shots.py videos/003-nvidia`.
- Voice: `rclone copy wddrive:videos/003-nvidia/04_audio/voice.mp3 system/remotion/public/v3/003-nvidia/`.
- Render, from `system/remotion`: `npx remotion render src/v3/index.ts Animatic-003 out/x.mp4 --scale=0.5 --concurrency=3`. Expect about 9 min at 540p on 4 CPU.
- Stay in the turn during long renders: the container is reclaimed when idle.

## Next session prompt
« Tu es la session bloc D, session 1 (image) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/D.md, docs/v3/channel/animation.md, docs/v3/channel/characters.md et videos/003-nvidia/HANDOVER.md. V3 est validée : construis l'image finale à partir de l'animatic v2 (même liste de plans, même minutage, décalage voix 3,0 s), lip-sync depuis la voix finale, E7 et E3. Reste dans le tour pendant les longs rendus. Committe et pousse sur la branche claude/zealous-hopper-deag6z. Parle à Franco en français. »
