# 006-openai — handover (block C, session 2: English voice approved, 2026-12-24)

## Franco's decisions
- Long video first; thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- V1, V2, characters, scenes and hook text approved 2026-12-23; dates "in 2026" and "in spring 2026" (N0054). **Script approved** (« Script OK », N0055): `script.json` v7 locked. "For a company that loses money on lunch" is kept.
- **English voice approved** (« Voix anglaise OK », N0056): locked, no line to remake.
- **Not yet given**: his OK on the French spoken text. No French voice before it.

## Done (session 2)
- English voice, 140 lines: `04_audio/lines.json`, `blocks.json`. **793.4 s = 13 min 13 s** (E4: 13–14 min ±10 %). Whisper small.en: 140/140 lines at WER ≤ 3 %, 0 wrong name or figure (E6); this checks words, not acting. 41/41 blocks at −16 LUFS.
- References: one narrator clip per tone; 17 male lines from `NARRATOR_calm`, lowered 1.5 semitones, formants kept; Friar's 3 lines from `FEMALE_calm` / `FEMALE_irony`. Routing: `04_audio/make_voice.py`.
- L12.01.02 lasts **7.24 s** (target 6.6–7.7). Raw takes were too fast (5.4–6.2 s), so the clause "which I'm saying slowly because it isn't my money" is slowed on purpose (tempo 0.74, two 0.22 s pauses).
- Dates with the day first are said "the thirtieth of November" (`spoken.py`); the script text is unchanged.
- Drive `videos/006-openai/04_audio/`: `voice.mp3`, `voice.wav`, `lines/`, `blocks/`, in `media.json`. Full voice: https://drive.google.com/file/d/1Thqt2KkdcLEhtTNfynIyFvzBg2nTm_CV/view . First extract (hook, scene B09.04, jokes): `listen/006_ecoute_1.mp3`.
- French spoken text: `02_story/script_fr_voice.md`, same 140 ids, no stage marks. Estimated 713 s of speech against 672 s in English (+6 %, 4.25 syllables/s from the French clips; real length known only once spoken). Google Doc for Franco: https://docs.google.com/document/d/1D9NyOffIo-_y64jh8D9gCHOrNB12C5FyAjsLdU1xOWg/edit
- Tools: `qwen_takes.py --batch 10 --dtype bfloat16 --line-voices`; all lines in ≈ 25 min on 4 CPU.

## Next step (new session « 006-openai · C 3 », block C step 3: animatic)
1. Animatic at full length (540p) on the real voice timing (`04_audio/blocks.json`, `lines.json`; `voice.wav` and `blocks/` on Drive): shot list with sizes, moves, tempo (`docs/v3/channel/animation.md`, `characters.md`), then `check_reel` (E7). Sessions C 3 and C 4, then `views/V3_review_fr.md` and V3.
2. When Franco gives his OK on the French text: integrate his Google Doc edits into `script_fr_voice.md`, then make the French voice (`channel/narrator_fr/`, male lines from `NARRATOR_FR_male_line`, Friar from `channel/female_fr/`; calm female lines use `FEMALE_FR_sample`, D-115). `qwen_takes.py` says language "English" and `spoken.py` / Whisper `small.en` are English only: add French first.
3. A line to remake: all takes with their checks are on Drive `04_audio/takes/`; `qwen_takes.py` with another `--seed`, then `final_voice.py check` and `assemble`.

## Watch
- "Ten thousand dollars" (L12.01.02): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure. The French one too.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
