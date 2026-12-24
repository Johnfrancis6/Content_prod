# 006-openai — handover (block D session 1 done → V4, 2026-12-24)

## Text for a story without sound (2026-12-24): done, locked again
- Franco (coordination session, both checked): « adapter la redaction a un recit sans sons. Une narration captivante , des partie expliquer clairement », then « je valide » (11:34 UTC) to the 19 lines of `views/narration_sans_son_fr.md`. Written as approved in script v9, recorded, picture carried over.
- **Sound, decided** (11:37 UTC, checked): voice + effects, « non les bruitages sont  authoriser.  il doivent etre fin et bien  integrer »; **no music**. Delete nothing.
- He has not watched animatic v5 yet. He publishes himself; no session uploads to YouTube.

## Franco's decisions
- **V3 approved** (« Valider, moins de pop », D-122): script v8 with its 14 reworded lines, voice, animatic. Score, minutes, E5 not given. He sees the result again at V4.
- Thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- **Not yet given**: his OK on the French spoken text. No French voice before it.

## Done
- **Animatic v5**: script v9, 14 min 16 s, 277 shots, voice + 119 fine effects (were 439; list and levels in `direction/finesfx.py`), few pops: https://drive.google.com/file/d/1CBag9-L4vn-ioSj68EWftc0TR_LVb8DV/view.
- `direction/arrivals.py`: how things enter; `KEEP` = the figures and jokes that still pop. `sNN.py` → `build.py` → `animatic.json`. Old times are carried onto the v9 voice (`meta.json` > `warp`); new ones are written `@2~word`. Doc: `system/v3/README.md`.
- Locks: script 9, audio 3, picture 2. E7, timing, wd-ci pass. Checked by transcription and stills only: nobody has listened to voice or mix.
- "Click." (L12.02.01): Whisper misses it in the line check (status `flagged`), but hears it alone; its start in `words.json` was set by hand (706.55).

## Block D session 1 (2026-12-24): final ready, waiting for V4
- **Final v2**: 1080p, 14 min 16 s, voice + 119 effects, -14.0 LUFS: https://drive.google.com/file/d/1RrzifDHwbnQCtu7ItbJ8HrJrb3VUKIX_/view. v2 = CASH/VALUE label smaller (3:29-3:37), 230 frames spliced in.
- Drive `00_PUBLISH/`: everything to upload, `upload_guide.md`. E3, E7, E9 pass. Nobody has listened to the mix.
- Asked in `views/V4_review_fr.md`: his verdict; a description line saying Claude (Anthropic) helped write it.

## Next step
1. Franco's V4. Text of the last scene: render that `--frames` range only, splice (same time base 1/15360, `.ts` parts), re-mix. Sound only: re-mix.
2. After he publishes: link into `publish.json`, state `published`.
3. French: the Google Doc (https://docs.google.com/document/d/1D9NyOffIo-_y64jh8D9gCHOrNB12C5FyAjsLdU1xOWg/edit) lacks the 14 + 19 new lines of `script_fr_voice.md`; add them without losing his edits. After his OK: French voice (D-115 clips); `qwen_takes.py`, `spoken.py` and Whisper `small.en` are English only.
- Shared code (`kit.tsx`, `make_shots.py`) is also used by 007: do not change a default without telling its session.

## Watch
- "Ten thousand dollars" (L12.01.02): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure. The French one too.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
