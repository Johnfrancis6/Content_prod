# 003-nvidia · handover (block B session 1 → V2), 2026-12-16

## Done (block B, session 1)
- `01_research/facts.json` **v3**: history facts copied from 001 as F072–F079 (sources SRC32–SRC37). Independent quick check (subagent, `01_research/factcheck_B1.md`): 6 confirmed, F072 and F078 corrected (Huang led Nvidia "apart from eleven days"; Kentucky story is "according to a 2012 NPR report").
- `02_story/synopsis_fr.md`: one synopsis on "Jensen is Back", built from Franco's scenes A–H plus the review's fixes, new part I "L'addition", ending question; 17–19 min. E1 pass (59 ids cited, contested ones attributed; `evals.json`).
- `03_cast/cast.json` (system v3, base 1.1): 15 entries. New, `described` (not drawn): Jensen Huang, Colette Kress, Harvey Jones, Trump (silent: posts and quote cards), Malachowsky, Priem (silent), Tim Cook (post avatar). Silhouettes: Alice Huang, Kimberly Powell (NYT page only), Palmer Luckey. Reused: Elon Musk, extras, the base `journalist` as "the press". **Voices: narrator + 3** (V-JENSEN, reusing 001's CH05 sample if Franco agrees; V-F1 Kress; V-M2 shared by all secondary men).
- `02_story/scenes_template_fr.md`: one frame per part, pre-filled with Franco's scene text (✎) and the proposed fixes (→).
- System: `cast.schema.json` accepts v3 casts (`system: "v3"`, base_id, status, description, scenes, voice_group; real people may speak, D-90). CA5 skips v3 casts. `wd-ci` green.
- `state.json`: `V2_pending`.

## Next step
**Update 2026-12-16 (N0020)**: Franco asked to send the story to a new session to write the script with more style, playfulness and a natural, pleasant narration. Block C session 1 opened (`003-nvidia · C 1`); V2 score and the open questions go to that session.

Franco's V2 verdict (synopsis + cast: verdict, score 1–5, sentence, minutes) → record in `validations.json`; on OK, add the approved new characters to `characters.json` (`franco_ok`), draw them, render the sheets (`docs/v3/channel/characters.md` steps 4–5). Then Franco fills `scenes_template_fr.md` → state `scenes_pending` → block C once his scenes are final.

## Open questions for Franco
- The 6 fixes to his scenes (synopsis, last section): accept?
- Keep part I "L'addition"?
- Restaurant Jensen–Alice Huang 2023: still Wikipedia-only; show it as an imagined scene, or drop it?
- Name Kimberly Powell, or only "a vice president"?
- Reuse 001's Jensen voice?

## Next session prompt
« Tu es la session bloc B (suite, après V2) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/B.md, docs/v3/channel/characters.md et videos/003-nvidia/HANDOVER.md. Enregistre le verdict V2 de Franco, puis dessine les personnages approuvés. Parle à Franco en français. »
