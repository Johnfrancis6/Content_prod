# 003-nvidia · handover (block A session 1 → V1), 2026-12-14

## Done
- Folder created from `_template`; Franco's brief unchanged in `00_brief/brief.md` (commit e81156f).
- Research: `01_research/facts.json` v2, 71 facts, 31 sources (Nvidia 8-Ks Nov 12 / Nov 23 / Dec 9, NT 10-Q Dec 4, 10-Q Q3 FY27, 10-K FY26, Nvidia releases, press, NVDA daily prices CSV). Calcs F069–F071 (`calc/`). `wd-research verify`: R6 clean. Source copies on Drive `videos/003-nvidia/sources/`.
- Independent fact-check (subagent, files only): 46 confirmed, 15 corrected, 4 contested; all applied → notes N0001–N0018 closed in `notes.json`. F005 (Megaspeed origin, Wikipedia only) kept contested and out of the story.
- `story_fr.html` (built by `build_story.py` from `story_fr.src.html`, 68 facts cited with an annex) and `summary_fr.md` (3 angles), in Git and on Drive `videos/003-nvidia/01_research/`.
- `wd-validate video`: R1 pass, K1 pass (E1, E2), written to `evals.json`. State `V1_pending`.

## Next step
Franco's V1: verdict, angle choice, score 1–5, one sentence, minutes → `validations.json` (`gate: "V1"`), angle as `franco_pick` in `notes.json`. Then block B (synopsis + characters, `docs/v3/blocks/B.md`).

## Open questions for Franco
1. Angle: 1 « l'homme que Wall Street ne pouvait pas licencier », 2 « Onze jours » (recommended spine), 3 « le prix de la Chine ».
2. Real people in sensitive roles (Alice Huang, Kimberly Powell, Shuwei Shao): allegations stay attributed; OK to show them as characters?
3. Story ends 2026-12-14; events after that (board investigation result, indictments) would be added at any block (overview rule 2a).

## Not verified
- NVDA prices from the Yahoo chart API (not an exchange record); market-cap figures come from press.
- Megaspeed origin (F005), The Information's 2022 introductions (F006): single secondary source.

## Next session prompt
« Tu es la session bloc B de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/B.md et videos/003-nvidia/HANDOVER.md ; vérifie V1 dans validations.json. Parle à Franco en français. »
