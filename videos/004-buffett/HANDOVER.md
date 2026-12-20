# 004-buffett — handover (B 1, 2026-12-20)

## Done
- V1 checked; block B delivered: `02_story/synopsis_fr.md` (13 parts A–M + ending, 698 words, facts cited, 15–17 min), `03_cast/cast.json`, `02_story/scenes_template_fr.md`.
- ◆ V2 approved 2026-12-20 (`validations.json`, N0013); score, sentence, minutes not given. Defaults kept: death at the end, part C kept.
- **D-99** (Franco at V2): characters no longer speak, they mime; only two voices: narrator + one intermediate voice off screen carrying the characters' words. Written in `docs/DECISIONS.md`, `blocks/B.md`, `blocks/C.md`, `channel/characters.md`; cast: every character `speech: none`, new CH07 `V-INTER`. Role of the intermediate voice = agent's reading, **to confirm with Franco**.
- Buffett drawn (D-92): `warren-buffett` + `seabury-stanton` in `characters.json` (`franco_ok`); base 1.2 adds hair `sidepart`, glasses `thick`, prop `soda` (no logo), `build.belly` (Buffett 0.6, Franco's request), outline for light brows. `check_sheets.py`: 16 sheets ok after `--update` (14 old sheets unchanged at 99 dB). Sheets on Drive `channel/characters/v4/`, listed in `channel/characters/MEDIA.md`. Variants 1964/1985/child defined, not rendered yet.
- Stage `block_B_scenes_pending`.

## Next step
Franco: OK on the Buffett sheet (or changes); brief for the intermediate voice; his scenes in `scenes_template_fr.md`. Block C starts only when the scenes are in (first scene = hook, adapted to deliver the title within 30 s, changes listed).

## Open questions for Franco
1. Intermediate voice: one shared voice for every character's words (my reading), or a second storyteller?
2. V2 score 1–5, sentence, minutes.

## Next session's prompt
"Tu es la session 004-buffett · C 1. Démarre comme docs/v3/sessions.md. Lis videos/004-buffett/HANDOVER.md. Vérifie V2 et les scènes de Franco ; sans scènes, arrête-toi et demande-les. Applique D-99 (personnages muets, narrateur + voix intermédiaire). Ne touche pas à videos/003-nvidia/. Parle à Franco en français."
