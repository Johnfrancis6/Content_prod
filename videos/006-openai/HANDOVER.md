# 006-openai — handover (block C done, V3 approved → block D session 1, 2026-12-24)

## Text for a story without sound (2026-12-24): done, locked again
- Franco (coordination session, both checked): « adapter la redaction a un recit sans sons. Une narration captivante , des partie expliquer clairement », then « je valide » (11:34 UTC) to the 19 lines of `views/narration_sans_son_fr.md`. Written as approved in script v9, recorded, picture carried over.
- **Sound, decided** (11:37 UTC, checked): voice + effects, « non les bruitages sont  authoriser.  il doivent etre fin et bien  integrer »; **no music**. Delete nothing.
- He has not watched animatic v5 yet. He publishes himself; no session uploads to YouTube.

## Franco's decisions
- **V3 approved** (« Valider, moins de pop », D-122): script v8 with its 14 reworded lines, voice, animatic. Score, minutes, E5 not given. He sees the result again at V4.
- « On finalise ces videos »; his change of style is for later videos, not this one.
- Thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- **Not yet given**: his OK on the French spoken text. No French voice before it.

## Done
- **Animatic v5**: script v9, 14 min 16 s, 277 shots, voice + 119 fine effects (were 439; list and levels in `direction/finesfx.py`), few pops: https://drive.google.com/file/d/1CBag9-L4vn-ioSj68EWftc0TR_LVb8DV/view (v4 stays on Drive).
- `direction/arrivals.py`: how things enter; `KEEP` = the figures and jokes that still pop. `sNN.py` → `build.py` → `animatic.json`. Old times are carried onto the v9 voice (`meta.json` > `warp`); new ones are written `@2~word`. Doc: `system/v3/README.md`.
- Locks: script 9, audio 3, picture 2. E7, timing, wd-ci pass. Checked by transcription and stills only: nobody has listened to voice or mix.
- "Click." (L12.02.01): Whisper misses it in the line check (status `flagged`), but hears it alone; its start in `words.json` was set by hand (706.55).

## Next step (block D, `docs/v3/blocks/D.md`)
1. **Picture**: final look done by D 1 (`fin006.tsx`, d76fb41, 006 only; kept). No lip-sync (D-99: characters mime; `lips/` unused). Now: render `Final-006` in 1080p, E7 and E3. Do not bring pops back.
2. **Sound**: draft plan in `06_sound/` made on v4 with 437 effects: rebuild it with `build_plan.py` from the v5 `animatic.json` (119), drop every music cue, keep effects as low as there. Final -14 LUFS, peak ≤ -1 dBTP.
3. **Packaging**, then V4 (`views/V4_review_fr.md`).
4. French: the Google Doc (https://docs.google.com/document/d/1D9NyOffIo-_y64jh8D9gCHOrNB12C5FyAjsLdU1xOWg/edit) lacks the 14 + 19 new lines of `script_fr_voice.md`; add them without losing his edits. After his OK: French voice (D-115 clips); `qwen_takes.py`, `spoken.py` and Whisper `small.en` are English only.
- Shared code (`kit.tsx`, `make_shots.py`) is also used by 007: do not change a default without telling its session.

## Watch
- "Ten thousand dollars" (L12.01.02): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure. The French one too.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
