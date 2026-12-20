# 004-buffett — handover (B 1, 2026-12-20)

## Done
- Start: setup ok, `wd-ci` green; V1 checked in `validations.json` (approved 2026-12-20, score 4, angle « la règle mal citée », N0012).
- Block B outputs:
  - `02_story/synopsis_fr.md` (698 words): 13 parts A–M + ending, every turn cites `facts.json` v2; frame = the 1985 PBS answer cut in B, finished in F, replayed at the end; target 15–17 min.
  - `03_cast/cast.json`: narrator; **Warren Buffett described, not drawn** (status `described`, variants 1964/1985/child; new parts needed: hair `sidepart`, glasses `thick`, prop `soda`, no logo); Seabury Stanton described (V-M2); interviewer as silhouette (silent); base `investor` (senator) and `journalist` silent; extras. Voices: NARRATOR, new V-BUFFETT, recurring V-M2.
  - `02_story/scenes_template_fr.md`: one frame per part for Franco.
- `state.json` stage `V2_pending`.

## Next step
◆ V2: Franco gives verdict, score 1–5, sentence, minutes on synopsis + cast; OK or changes on Buffett's description (D-92). Two open choices in the synopsis: his death at the end (reco) or as opener; keep or cut part C (childhood).
After V2: record in `validations.json`, `notes.json` (franco_pick); if Buffett OK → add `warren-buffett` (+ `seabury-stanton`) to `characters.json` (`franco_ok`), add the new parts in `parts.tsx`, `check_sheets.py` ok, render `CastSheet-warren-buffett`, upload to Drive `channel/characters/`, `MEDIA.md`, show Franco. Then stage `scenes_pending`; block C waits for Franco's scenes.

## Next session's prompt
"Tu es la session 004-buffett · B 1 (suite) ou C 1. Démarre comme docs/v3/sessions.md. Lis videos/004-buffett/HANDOVER.md. Si V2 est dans validations.json : dessine Buffett (fiche, D-92) puis attends les scènes de Franco ; ne démarre le bloc C qu'avec ses scènes. Ne touche pas à videos/003-nvidia/. Parle à Franco en français."
