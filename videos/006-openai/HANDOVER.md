# 006-openai — handover (block C, session 1 closed: script approved, 2026-12-23)

## Franco's decisions
- Long video first; thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- V1 and V2 approved 2026-12-23 (« Je valide tout »); hook text approved word for word (synopsis v2 table), dates changed to "in 2026" and "in spring 2026" (« Mets les dates 2026 », N0054); characters « Dessins OK »; scenes approved (« Ajoute tout », « Lance le script »).

## Done
- `02_story/script.md` v3 → `script.json` v7 (`wd-validate convert` OK): 14 parts, 41 blocks, 140 lines, 2,024 words, ≈ 814 s (13 min 34 s) at 160 wpm + silences. Hook ends before 40 s.
- `02_story/script_fr.md`: same 140 lines in French. `script_changes_fr.md`: changes and reasons.
- Checks (independent subagents): `factcheck_C1.md` (first pass 7 major, 12 minor; second pass 1 major, 2 minor), `braintrust_C1.md` (8 major, 6 minor). Every note applied or refused with a reason in `notes.json` N0019–N0053; none open.
- `facts.json` v6: F064–F079 checked. Friar (CH05) = female voice, `speech: free`.
- Google Doc for Franco (French to edit, English for reference): https://docs.google.com/document/d/1lixp2Yu36jORarldOxHnfVo-YIRmj_Y2cXobxnw4sQY/edit

## Script approved
Franco, 2026-12-23: « Script OK » (N0055), no edit in the Google Doc. `script.json` v7 locked. "For a company that loses money on lunch" is kept.

## Next step (new session « 006-openai · C 2 », block C step 2: voice)
1. English voice: narrator per tone (`channel/narrator/`, explain lines from `calm`), male lines lowered ≈ 1.5 semitones, Friar's 3 lines from `channel/female/`. Tools: `system/sound/qwen_takes.py` (one reference per tone, not one for all), `final_voice.py`. Whisper check (E6), real length (E4: 13–14 min ±10 %), `lines.json`, Drive + `media.json`.
2. Franco hears hook, jokes and scene I first.
3. French track: `script_fr.md` is only the readable version (it has stage marks such as "(inventé)"). A spoken French text of the same length must be made and reviewed by Franco before any French voice.
4. Then sessions 3–4: animatic.

## Watch
- "Ten thousand dollars" (B12.01): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
