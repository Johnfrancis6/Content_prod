# 003-nvidia · handover (block C session 3 → V3, waiting for Franco), 2026-12-18

## Done (block C, session 3 — animatic)
- **Cast drawn**: the 7 real people of 003 added to `system/remotion/src/characters/characters.json` (`franco_ok` from N0058, descriptions of `cast.json`; Jensen variants `1993`, `child`); `ceo@regulator`, `investor@senator` variants. `check_sheets.py` ok on every old sheet (99 dB); refs updated (the line-up gained the new people).
- **v3 animatic engine** (new): `system/remotion/src/v3/` (`kit.tsx` stations + elements, `Animatic.tsx` one acted world per block + the v3 camera, entry `src/v3/index.ts`), `system/v3/make_shots.py` (direction + real voice timing → `animatic.json` + `shot_list.md`), `system/v3/check_v3.py` (E7). Schemas `animatic`, `direction`, `check_v3`; state stage pattern accepts `V1…V4` (v3 gates); `formats.md` updated.
- **Direction**: `05_production/direction/S01…S10.json`, all 37 blocks, on the real line times (`04_audio/blocks.json`). **231 shots, 14.2/min**, 0 warning (lengths 1–7.5 s by tempo). Playful ideas L01–L49 placed in a simple form (list in `views/V3_review_fr.md`).
- **Render**: full length with voice, 540p, 974.9 s, **8 min 54 s** on 4 CPU (≈ 0.55 s per second). Drive `videos/003-nvidia/05_production/003-nvidia_animatic_v1_540p.mp4` (id 1tZJPxgxTvEX0CwJFaqVFeEcvMq0wFewU), in `media.json`.
- **E7 pass** (`05_production/checks/E7.json`, `evals.json` PI2): 0 fail; 1 warning = the B02.06 black screen (an intended set).
- Review pack: `views/V3_review_fr.md`. `state.json` stage `V3_pending`. `wd-ci` OK.

## V3 round 1 (Franco, 2026-12-18): 3.5/5, 'revois le hook'; validates after the fix
- Animatic **v2**: new hook (N-note in notes.json, last id): 3 TV newscasts + TV wall + zoom into the feed; `direction/meta.json` voice_offset_s 3.0 (whole voice shifted). Drive `003-nvidia_animatic_v2_540p.mp4` (id 1Vokj3l8EY_Vnh9NVehfgcHD4J80Hnz2b), E7 pass (235 shots).
- Franco to bring 3 anchor voices ('Jensen Huang'), placed in block D. On his OK: record V3 in validations.json (score 3.5 given on v1), then block D.

## Not done / limits (say so at V3)
- Animatic look: simplified sets, mouths from line times (no lip-sync yet: block D, `lipsync.py`), no sound effects, no music.
- Character sheets of the new people not yet uploaded to Drive `channel/characters/` (render `CastSheet-<id>` from `src/characters/index.ts` if Franco wants them apart from the animatic).
- Block card planned 2 sessions for the animatic; done in one (session 4 is kept for Franco's V3 changes).

## How to change a shot
Edit `05_production/direction/Snn.json` (format: `make_shots.py` docstring), then from the repo root `python3 system/v3/make_shots.py videos/003-nvidia`; voice: `rclone copy wddrive:videos/003-nvidia/04_audio/voice.mp3 system/remotion/public/v3/003-nvidia/`; render from `system/remotion`: `npx remotion render src/v3/index.ts Animatic-003 out/003-nvidia_animatic_v2_540p.mp4 --scale=0.5 --concurrency=3` (a still: `npx remotion still src/v3/index.ts Animatic-003 out.png --frame=N --scale=0.5`); `python3 system/v3/check_v3.py videos/003-nvidia --video <mp4>`. Stay in the turn during the render (the container is reclaimed when idle).

## Waiting for Franco (V3)
Verdict, score 1–5, one sentence, minutes; E5 (hook clear in 30 s); notes by shot number (shown bottom left of the picture). The 4 defaults in `views/V3_review_fr.md`.

## Next session prompt (after Franco's V3)
« Tu es la session bloc C, session 4 (retouches animatic) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/C.md, docs/v3/channel/animation.md et videos/003-nvidia/HANDOVER.md. Applique les notes V3 de Franco (n° de plan) dans 05_production/direction/, régénère, rends en 540p, E7, mets à jour views/V3_review_fr.md, puis enregistre V3 dans validations.json quand Franco valide. Parle à Franco en français. »
(If Franco approves V3 as is: record it in `validations.json`, then block D session 1.)
