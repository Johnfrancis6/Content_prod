# 006-openai — handover (block C, session 3: animatic complete, V3 pending, 2026-12-24)

## Franco's decisions
- Long video first; thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- V1, V2, script (`script.json` v7) and English voice approved and locked. "For a company that loses money on lunch" is kept.
- V3 notes: N0057 (hook not captivating) and N0058 (whole animatic: Crayon Capital's rhythm, mechanism, clear design). Both answered by **animatic v2**, waiting for his verdict.
- **Not yet given**: his V3 verdict on v2; his OK on the French spoken text. No French voice before it.

## Done (session 3)
- **Animatic v2**, full, voice + recorded effects, 270 shots, 41 blocks, 13 min 17 s, 540p: https://drive.google.com/file/d/1sfY1q96ULbGpUpD_iyBwhrOtlbYueGGq/view (`05_production/animatic/006_animatic_v2_540p.mp4`; v1 kept on Drive). Session C 4 is not needed.
- Method: `research_notes/concurrence/crayon_grammaire_montage_2026-12-24_fr.md`. What changed per scene: `views/V3_review_fr.md`. S03, S05, S06, S08 kept (already clear without sound), plus bubbles and effects.
- E7 pass with the render. Checked on frames taken from the film; nobody has listened to the mix yet.
- Direction: `05_production/direction/sNN.py` → `build.py` → `SNN.json`, `animatic.json`, `shot_list.md`. Effects: `autosfx.py` (one per arrival, `EXTRA` by hand), `prep_sfx.py`, sources on Drive `05_production/animatic/sfx/`. Props and sets: `system/remotion/src/v3/ext006.tsx`.

## Next step
1. Franco's V3 answer: verdict, score 1–5, one sentence, minutes, E5. Record it in `validations.json` and `notes.json`. Rejected: one note per point, change only what he named, rebuild (`build.py`), render the touched range (`render_animatic.mjs … from to`), then the full file (≈ 10 min), show again.
2. Approved: lock the picture plan and open block D, session 1 (`docs/v3/blocks/D.md`).
3. When he gives his OK on the French text (https://docs.google.com/document/d/1D9NyOffIo-_y64jh8D9gCHOrNB12C5FyAjsLdU1xOWg/edit): integrate his edits into `script_fr_voice.md`, then the French voice (`channel/narrator_fr/`, male lines `NARRATOR_FR_male_line`, Friar `channel/female_fr/`, calm female lines `FEMALE_FR_sample`, D-115). `qwen_takes.py`, `spoken.py` and Whisper `small.en` are English only: add French first.
4. A line to remake: takes on Drive `04_audio/takes/`; `qwen_takes.py` with another `--seed`, then `final_voice.py check` and `assemble`.

## For block D
- Simple placeholders to finish: SoftBank (B&W person with a sign, no logo head), signs and labels, buildings, booth.
- Voice peak at 0 dBFS on "If" (12:06, L13.01.04), from the locked voice file: tame it in the mix.
- Effects are already placed (needle clicks, lid, whistle, coin on black): check levels by ear, then add his 3 music tracks.

## Watch
- "Ten thousand dollars" (L12.01.02): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure. The French one too.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
