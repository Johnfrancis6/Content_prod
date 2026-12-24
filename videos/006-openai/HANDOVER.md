# 006-openai — handover (block C, session 3: animatic v3, V3 pending, 2026-12-24)

## Franco's decisions
- Long video first; thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- v2 **not approved** (N0059): refine narration and animation, timing coherence, methods of big YouTubers. Script and voice are open again for this.
- **Not yet given**: his OK on script v8 (14 lines reworded, proposed) and on animatic v3; his OK on the French spoken text. No French voice before it.

## Done
- **Animatic v3**, 13 min 44 s, 270 shots: https://drive.google.com/file/d/1A_xjjPy136DsIDUIee-e4C5PjrSQwxDQ/view (`05_production/animatic/006_animatic_v3_540p.mp4`; v1, v2 kept). Pack: `views/V3_review_fr.md`; lines before/after: `02_story/script_changes_fr.md`.
- Script v8: `script.md` is the master, `> timing` lines hold the pauses and tempo. Voice remade for 14 lines + "If." (L13.01.04, noise fixed), the 125 others reused; takes on Drive `04_audio/takes/v8_*`.
- Picture: direction files still use v7 times, carried word by word (`meta.json` > `warp`, `04_audio/old_timeline.json`); new times are written `@2~word`. `autoact` adds reactions. Doc: `system/v3/README.md`.
- E7 pass, `check_timing.py` pass, wd-ci OK. Method: `research_notes/concurrence/youtubers_method_timing_2026-12-24.md`, `crayon_grammaire_montage_2026-12-24_fr.md`. Nobody has listened to the mix yet.

## Next step
1. Franco's V3 answer: record in `validations.json`, `notes.json`. Rejected: change only what he names (`script.md` → `wd-validate convert` → `qwen_takes.py` → `final_voice.py assemble --words`; `sNN.py` → `build.py`), `check_timing.py`, render, show again.
2. Approved: script v8 `--locked`, update `state.json` locks, open block D, session 1 (`docs/v3/blocks/D.md`).
3. French: update the Google Doc (https://docs.google.com/document/d/1D9NyOffIo-_y64jh8D9gCHOrNB12C5FyAjsLdU1xOWg/edit) with the 14 lines of `script_fr_voice.md` without losing his edits; after his OK, the French voice (D-115 clips). `qwen_takes.py`, `spoken.py`, Whisper `small.en` are English only: add French first.

## For block D
- Placeholders to finish: SoftBank (B&W person with a sign), signs, buildings, booth. Check effect levels by ear, then add his 3 music tracks.

## Watch
- "Ten thousand dollars" (L12.01.02): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure. The French one too.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
