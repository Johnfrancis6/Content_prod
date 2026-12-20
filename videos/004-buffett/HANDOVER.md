# 004-buffett — handover (B 1, 2026-12-20)

## Done
- V1 checked; block B delivered: `02_story/synopsis_fr.md` (13 parts A–M + ending, 698 words, facts cited, 15–17 min), `03_cast/cast.json`, `02_story/scenes_template_fr.md`.
- ◆ V2 approved 2026-12-20 (`validations.json`, N0013); score, sentence, minutes not given. Defaults kept: death at the end, part C kept.
- **D-99** (Franco at V2): characters no longer speak, they mime; only two voices: narrator + one intermediate voice off screen carrying the characters' words. Written in `docs/DECISIONS.md`, `blocks/B.md`, `blocks/C.md`, `channel/characters.md`; cast: every character `speech: none`, new CH07 `V-INTER`. Intermediate voice = one shared voice for every character (Franco confirmed, N0014).
- Buffett drawn (D-92): `warren-buffett` + `seabury-stanton` in `characters.json` (`franco_ok`); base 1.2 adds hair `sidepart`, glasses `thick`, prop `soda` (no logo), `build.belly` (Buffett 0.6, Franco's request), outline for light brows. `check_sheets.py`: 16 sheets ok after `--update` (14 old sheets unchanged at 99 dB). Sheets on Drive `channel/characters/v4/`, listed in `channel/characters/MEDIA.md`. Variants 1964/1985/child defined, not rendered yet.
- Stage `block_B_scenes_pending`.

- **D-100** (Franco): agent writes 004's scenes → `02_story/scenes_fr.md` (≈ 42 phases A1…Z4, each tagged 2D / 3D / PEINT, facts cited, calm playful narration, characters act instead of facing camera); Gemini prompts for 11 painted backgrounds in `05_production/prompts/gemini_004_fr.md` (Drive `videos/004-buffett/05_production/images/painted/`). 3D toon tested 2026-12-20: `@remotion/three` 4.0.548 + three 0.170 + @react-three/fiber 9.1.2 render with `--gl=swangle` (other gl modes fail); installed with --no-save only, add to package.json in block C. To check in C: E3 quote 'The dumbest stock I ever bought' (facts.json has only 'dumbest stock').

## Next step
Buffett sheet approved (N0015, look locked). Franco generates the shared intermediate voice (block C); Franco reviews `scenes_fr.md` (D-100) and generates the 11 painted backgrounds. Block C starts after his OK on the scenes: script from `scenes_fr.md`, each phase its own composition, rendered and checked alone, then assembled.

## Open questions for Franco
1. V2 score 1–5, sentence, minutes.

## Next session's prompt
"Tu es la session 004-buffett · C 1. Démarre comme docs/v3/sessions.md. Lis videos/004-buffett/HANDOVER.md. Vérifie V2 et l'OK de Franco sur 02_story/scenes_fr.md ; sans OK, arrête-toi et demande-le. Applique D-100 (une animation par phase, 2D/3D/peint). Applique D-99 (personnages muets, narrateur + voix intermédiaire). Ne touche pas à videos/003-nvidia/. Parle à Franco en français."
