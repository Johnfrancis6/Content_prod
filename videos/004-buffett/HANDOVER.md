# 004-buffett — handover (end of block B, 2026-12-20)

## Done (block B, session B 1)
- ◆ V2 approved 2026-12-20 (`validations.json`, N0013; score/sentence/minutes not given). `02_story/synopsis_fr.md` (13 parts A–M + ending, 15–17 min).
- **D-99**: characters mime, never speak; two voices only: NARRATOR + **V-INTER**, one shared off-screen voice for every character's words (N0014). Cast: `03_cast/cast.json` (CH00 narrator, CH07 V-INTER, CH01 Buffett, CH02 Stanton, silent others).
- **Buffett drawn and locked** (N0015): `warren-buffett`, `seabury-stanton` in `characters.json`, base **1.2** (hair `sidepart`, glasses `thick`, prop `soda`, `build.belly`, light-brow outline); `check_sheets.py` all ok; sheets Drive `channel/characters/v4/`. Variants 1964/1985/child defined, **not rendered yet**.
- **D-100**: agent wrote the scenes → `02_story/scenes_fr.md`, **approved by Franco** (latest note in `notes.json`): 42 phases A1…Z4, each tagged 2D / 3D / DÉCOR, facts cited, calm and a little playful, characters act (never talk to camera). Each phase = its own composition, rendered and checked alone, then assembled.
- **11 hand-drawn backgrounds** (channel style v2, Gemini by Franco): Drive `videos/004-buffett/05_production/images/painted/` (cropped 1920×1080; originals in `raw/`; B1 v1 rejected in `_rejected/`), `media.json`, `channel/licences.json` LIC-GEM-0003. Phase → file map: `05_production/prompts/gemini_004_fr.md`. Characters stay unchanged (Franco: no hand-drawn filter on them).
- 3D toon tested 2026-12-20: `@remotion/three@4.0.548` + `three@0.170.0` + `@react-three/fiber@9.1.2` render only with `--gl=swangle`; installed `--no-save` only → add to `system/remotion/package.json` in C. 3D objects get thick outlines + flat colours (channel style).
- Licence schema: decision ids may have 3 digits.

## Next step: block C (docs/v3/blocks/C.md, with D-99/D-100)
1. Script in English from `scenes_fr.md` (narrator lines + V-INTER lines), hook delivers the title in 30 s; fact-check of the text (subagent); Braintrust once. Check E3 quote "The dumbest stock I ever bought" (facts.json has only "dumbest stock") — keep or reword.
2. Voices: Franco generates NARRATOR (existing) and the new V-INTER voice (brief to write in `04_audio/`, in French).
3. Animatic: one composition per phase (2D sticker / 3D toon / DÉCOR with parallax), rendered alone, then assembled with the voice.

## Open for Franco
- V2 score 1–5, sentence, minutes (optional).

## Next session's prompt
"Tu es la session 004-buffett · C 1 de Whose Dime (v3.1). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Démarre comme docs/v3/sessions.md ; lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/C.md, docs/v3/channel/animation.md, puis videos/004-buffett/HANDOVER.md. Les scènes sont écrites par l'agent et validées par Franco (D-100, 02_story/scenes_fr.md) : elles remplacent les scènes de Franco comme entrée du bloc C. Applique D-99 (personnages muets ; narrateur + voix commune V-INTER) et D-100 (une animation par phase : 2D, 3D toon, décor dessiné). Fais la session 1 du bloc C : script anglais + fact-check du texte + Braintrust, puis le brief de la voix V-INTER pour Franco. Ne touche pas à videos/003-nvidia/. Reste dans le tour pendant les tâches longues. Committe et pousse sur claude/zealous-hopper-deag6z (git pull --rebase avant). Parle à Franco en français."
