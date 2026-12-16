# 003-nvidia · handover (block A done → block B session 1), 2026-12-16

## Done (block A, session 1)
- Research: `01_research/facts.json` v2 (71 facts, 31 sources, calcs F069–F071, R6 clean); independent fact-check applied (N0001–N0018 closed); `story_fr.html` + `summary_fr.md` in Git and on Drive. E1/E2 pass (`evals.json`).
- **V1 approved 2026-12-16, score 4** (`validations.json`). **Franco's angle: "Jensen is Back"** (N0019, franco_pick). He refused "Onze jours". Hook = the acclaimed return, then rewind (his scene A).
- Franco already wrote handwritten scenes (6 pages, Drive `videos/003-nvidia/02_story/franco_scenes/`, `media.json`). Review with errors and a completed A–I outline: `02_story/scenes_franco_revue_fr.md`. Franco has not answered the review yet.
- Competitor analysis (Big Bet, @BigBetDocs): `research_notes/concurrence/bigbet_2026-12-16_fr.md`.

## Next step: block B (`docs/v3/blocks/B.md`)
1. `synopsis_fr.md` on the angle "Jensen is Back", **built from Franco's scenes** (`scenes_franco_revue_fr.md` §3: his structure A–H, fixes, new part I "L'addition" and conclusion). One synopsis (the angle is chosen). Every turn cites fact ids; history facts from `videos/001-nvidia/01_research/facts.json` (001-F002, F006, F009, F017, F064, F066–F068) must be copied into 003 `facts.json` with a quick independent check (overview rule 2a).
2. `cast.json` from the channel base (`docs/v3/channel/characters.md`): Jensen Huang, Colette Kress, Harvey Jones, Trump, Alice Huang (silhouette, allegation framing), narrator; few voices (D-94).
3. `scenes_template_fr.md`: since Franco already wrote scenes, pre-fill each frame with his scene text, marked as his.
4. Ask V2 in French: synopsis + cast, verdict, score, sentence, minutes.

## Open questions for Franco
- What "Jensen is Back" means against angle 1 (founder value) — ask in one line if the synopsis is unclear.
- His answer on the scene review (accept the fixes? keep part I?).
- Sources still missing: restaurant photo Singapore 2023, Kress all-hands Nov 18 (Wikipedia only); Crayon Capital transcript (YouTube blocked here).

## Next session prompt
« Tu es la session bloc B (session 1) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/B.md, docs/v3/channel/characters.md et videos/003-nvidia/HANDOVER.md. V1 est validée (angle « Jensen is Back »). Parle à Franco en français. »
