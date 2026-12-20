# 003-nvidia · handover (block D session 2 sound → next: D 3 animation refinement, block by block), 2026-12-19

## Done (block D, session 2 — sound)
- **Final picture v4** (current): Drive `05_production/003-nvidia_final_v4_1080p.mp4` (id 1IiHLVrl6dWXNlbK7f5hFeTasYEK3CX_g, `media.json`) = v3 with frames 0–161 re-rendered for the A2 anchor at 0.8 s (C 3, commit 130f340), rest stream-copied; 29,338 frames; voice + anchors. v2/v3 are outdated (still on Drive, Franco not asked yet about deleting them).
- **Sound split changed, D-98** (Franco): he brings **3 music tracks** `MA` (tension), `MB` (story/energy), `MC` (grave), each reused across story turns; **the agent finds effects and ambiences** (recorded, CC0, never code-made).
- **Plan**: `06_sound/build_plan.py` → `sound.plan.json` (95 events, 23 lines, all times from `05_production/animatic.json`) → `sound_plan_fr.md`; Franco's search sheet `sons_ou_chercher_fr.md` (also in Drive `inbox/sounds/003-nvidia/`).
- **Effects**: 20 Freesound CC0 previews (LIC-FS-0001…0020 in `channel/licences.json`), files in Drive `videos/003-nvidia/06_sound/sounds/`. Freesound key re-entered by Franco 2026-12-19 (network secret, header `Authorization: Token`); API works with a non-curl User-Agent; ~60 requests/min.
- **Mix v1** (no music yet): Drive `06_sound/v1/003-nvidia_mix_v1_sfx.mp4` (id 1Y3HeMdXMhVtpzhLg4S3kWV8QEtQPupHj), stems in `06_sound/v1/stems/`; −14.2 LUFS, −1.3 dBTP on the AAC file (`06_sound/measured.json`). `mix_v3.py` now loops short music/ambience, resumes a reused track (`src_at`), skips missing lines, and re-limits until the mp4 is under the true-peak target (≈ 8 min for 978 s).
- Commits 4e2bc4c … f8ce9aa.

## Next: block D session 3 — animation refinement (Franco, 2026-12-19)
Franco: « il y a des erreurs, des incohérences ; cette session doit travailler bloc par bloc pour un meilleur rendu ».
- First ask Franco for **his list of errors** (time codes or block ids); then add your own per-block review.
- Work **one section at a time** (S01 … S10, blocks B01.01 … B10.01): stills/contact sheet of the block (`system/v3/frames_e3.py`, `node v3_stills.mjs Final-003 …`), list defects (wrong character/prop, element overlaps, text off screen, continuity between shots, mouths, poses, symbols popping at the wrong time), fix in `05_production/direction/Snn.json` (or `kit.tsx` for shared look), `make_shots.py`, render **only that block's frame range** (`--frames=a-b`) and check it; show Franco the block when it is a big change.
- **Timing is locked (V3)**: no shot start/end or voice change. If a fix needs it, ask Franco: the sound plan and the lip-sync depend on it.
- At the end: full `Final-003` render as `003-nvidia_final_v5_1080p.mp4` (≈ 18 min, stay in the turn), E7 (`check_v3.py`) and E3 frame check, `media.json`.
- Then sound: when Franco has dropped `MA/MB/MC` in Drive `inbox/sounds/003-nvidia/`, re-run the mix on v5: `python3 videos/003-nvidia/06_sound/make_voice.py DIR` (DIR holds `voice.wav`, `anchors/`), copy `06_sound/sounds/*.wav` and Franco's files into DIR, `python3 system/sound_v3/mix_v3.py videos/003-nvidia/06_sound/sound.plan.json DIR OUT --video v5.mp4`; if the animatic changed, re-run `build_plan.py` first. Register Franco's music in `licences.json`; ask the mix score (1–5); E8.

## Open for Franco
- His error list for the animation pass; his 3 music files (with source); whether to delete final v2/v3 on Drive; B01.02 quote marks vs italics; F006 source gap.

## Next session prompt
« Tu es la session bloc D, session 3 (raffinage des animations) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/D.md, docs/v3/channel/animation.md, docs/v3/channel/characters.md et videos/003-nvidia/HANDOVER.md. L'image finale actuelle est 05_production/003-nvidia_final_v4_1080p.mp4. Franco a vu des erreurs et des incohérences : demande-lui d'abord sa liste, puis travaille bloc par bloc (S01 à S10) : revue en images, corrections dans direction/Snn.json, rendu du seul bloc, vérification ; le timing reste verrouillé. À la fin, rendu complet v5, E7 et E3, puis refais le mix son sur v5 dès que Franco a déposé MA, MB, MC. Reste dans le tour pendant les longs rendus. Committe et pousse sur la branche claude/zealous-hopper-deag6z. Parle à Franco en français. »
