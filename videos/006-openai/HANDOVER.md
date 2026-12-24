# 006-openai — handover (block C, session 3: animatic complete, V3 pending, 2026-12-24)

## Franco's decisions
- Long video first; thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- V1, V2, script (`script.json` v7) and English voice approved and locked. "For a company that loses money on lunch" is kept.
- V3, first answer (N0057): the hook is not captivating; take inspiration from Crayon Capital's rhythm, animation and design (asked Gemini). **Hook v2** shown: https://drive.google.com/file/d/1Krl1jNowOGcw5rHRj_EGR1vJ5cl3c9Su/view (`s01.py`; effects: `prep_sfx.py`, Drive `05_production/animatic/sfx/`).
- **Not yet given**: his answer on hook v2 and on the rest of the animatic; his OK on the French spoken text. No French voice before it.

## Done (session 3)
- Full animatic on the real voice, 260 shots, 41 blocks, 13 min 17 s, 540p: https://drive.google.com/file/d/1Anf8_AlYlZ3C6dnXKFNlMIPGyBmEsaHT/view (`05_production/animatic/006_animatic_v1_540p.mp4`, in `media.json`). Session C 4 is not needed.
- E7 pass with the render: 0 fail; one warning, the black end (2.6 s, intended, for the coin sound). Checked on still frames of every shot, not in continuous playback.
- Direction: `05_production/direction/sNN.py` → `build.py` → `SNN.json`, `animatic.json`, `shot_list.md`. Props and sets: `system/remotion/src/v3/ext006.tsx`.
- New option `tail_s` in `meta.json` (seconds after the last voice block).

## Next step
1. His OK on hook v2 → render the full animatic again (the file above still has hook v1; shot numbers after the hook move by +10).
   Then Franco's V3 answer (`views/V3_review_fr.md`): verdict, score 1–5, one sentence, minutes, E5. Record it in `validations.json` and `notes.json`. Rejected: one note per point, change only what he named, rebuild (`build.py`), render only the touched range (`render_animatic.mjs … from to`) to check, then the full file (≈ 8 min), show again.
2. Approved: lock the picture plan and open block D, session 1 (`docs/v3/blocks/D.md`).
3. When he gives his OK on the French text (https://docs.google.com/document/d/1D9NyOffIo-_y64jh8D9gCHOrNB12C5FyAjsLdU1xOWg/edit): integrate his edits into `script_fr_voice.md`, then the French voice (`channel/narrator_fr/`, male lines `NARRATOR_FR_male_line`, Friar `channel/female_fr/`, calm female lines `FEMALE_FR_sample`, D-115). `qwen_takes.py`, `spoken.py` and Whisper `small.en` are English only: add French first.
4. A line to remake: takes on Drive `04_audio/takes/`; `qwen_takes.py` with another `--seed`, then `final_voice.py check` and `assemble`.

## For block D
- Simple placeholders to finish: SoftBank (B&W person with a sign, no logo head), signs and labels, buildings, booth.
- Sounds named in the script `sound` lines: needle click (4), falling lid, whistle, coin on black.

## Watch
- "Ten thousand dollars" (L12.01.02): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure. The French one too.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
