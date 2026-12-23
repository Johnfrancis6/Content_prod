# 006-openai — handover (block C, session 1: script waiting for Franco, 2026-12-23)

## Franco's decisions
- Long video first; thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- V1 and V2 approved 2026-12-23 (« Je valide tout »); hook text approved word for word (synopsis v2 table); characters « Dessins OK »; scenes approved (« Ajoute tout », « Lance le script »).

## Done
- `02_story/script.md` v3 → `script.json` v5 (`wd-validate convert` OK): 14 parts, 41 blocks, 140 lines, 2,024 words, ≈ 814 s (13 min 34 s) at 160 wpm + silences. Hook ends at 38.5 s, unchanged.
- `02_story/script_fr.md`: same 140 lines in French. `script_changes_fr.md`: changes and reasons.
- Checks (independent subagents): `factcheck_C1.md` (first pass 7 major, 12 minor; second pass 1 major, 2 minor), `braintrust_C1.md` (8 major, 6 minor). Every note applied or refused with a reason in `notes.json` N0019–N0053; none open.
- `facts.json` v6: F064–F079 checked. Friar (CH05) = female voice, `speech: free`.
- Google Doc for Franco (French to edit, English for reference): https://docs.google.com/document/d/1lixp2Yu36jORarldOxHnfVo-YIRmj_Y2cXobxnw4sQY/edit

## Waiting for Franco
1. His edits in the Google Doc, then « script OK ».
2. Hook dates: "this year" and "this spring" become wrong if the video is published in 2027. Proposal: "in 2026" and "in spring 2026".
3. "For a company that loses money on lunch": approved joke, a little inexact (the kitchen makes the loss, not the meal). Alternative: "For a restaurant that spends two sixty to make one."

## Next step
1. Read the Google Doc, compare with `script_fr.md`, carry his edits into `script.md` and `script_fr.md`, convert; quick check of any new fact. `script_changes_fr.md` updated.
2. Then session 2, the voices (block C step 2). **No voice before his OK.**

## Watch
- "Ten thousand dollars" (B12.01): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
