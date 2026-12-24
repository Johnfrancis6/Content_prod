# 006-openai — handover (block C done, V3 approved → block D session 1, 2026-12-24)

## Text reopened (2026-12-24, 10:29 UTC): block D waits
- Franco (coordination session, checked): « adapter la redaction a un recit sans sons. Une narration captivante , des partie expliquer clairement ». 19 lines proposed in `views/narration_sans_son_fr.md`; nothing recorded or changed in the script before his OK. After it: script v9, voice of those lines, picture carried onto it (`warp`), animatic v5, then lock again and block D.
- He has not said yet whether the final has soft music or the voice alone: no sound search or mix; delete nothing.
- He publishes himself; no session uploads to YouTube.

## Franco's decisions
- **V3 approved** (« Valider, moins de pop », D-122): script v8 with its 14 reworded lines, voice, animatic. Score, minutes, E5 not given. He sees the result again at V4.
- « On finalise ces videos »; his change of style is for later videos, not this one.
- Thumbnail **F** (gum bubble + needle), title "Sam Altman's $45 Billion Problem"; D and E kept for a thumbnail test.
- **Not yet given**: his OK on the French spoken text. No French voice before it.

## Done
- **Animatic v4** = v3 with fewer pops (204 → 26), 13 min 44 s, 271 shots, voice + effects: https://drive.google.com/file/d/1QrZDW7r6v4ztkfkgp41ZV7zrojQoNb1d/view
- `direction/arrivals.py`: how things enter; `KEEP` = the figures and jokes that still pop. `sNN.py` → `build.py` → `animatic.json`. Old times are carried onto the v8 voice (`meta.json` > `warp`); new ones are written `@2~word`. Doc: `system/v3/README.md`.
- Locks: script v8, audio 2, picture 1: they reopen for these lines only. E7, timing, wd-ci pass. Nobody has listened to the mix.

## Next step (block D, `docs/v3/blocks/D.md`)
1. **Picture**: lip-sync file from `04_audio/voice.wav` → `05_production/lips/voice.lips.json`, add it to `LIPS` in `system/remotion/src/v3/Root.tsx` (`Final-006`). Final look: check `FinalLook` on every set and object of `ext006.tsx`; finish the placeholders (SoftBank: B&W person with a sign; signs, buildings, booth). Render 1080p (`npx remotion render src/v3/index.ts Final-006`), E7 and E3. Do not bring pops back.
2. **Sound**: effects are already placed (433, `autosfx.py`); move them to `06_sound/sound.plan.json`, check levels, mix to −14 LUFS, ≤ −1 dBTP. Music: Drive `channel/music/` does not exist yet; ask Franco for his tracks before the mix, do the rest first.
3. **Packaging**, then V4 (`views/V4_review_fr.md`).
4. French: the Google Doc (https://docs.google.com/document/d/1D9NyOffIo-_y64jh8D9gCHOrNB12C5FyAjsLdU1xOWg/edit) lacks the 14 new lines of `script_fr_voice.md`; add them without losing his edits. After his OK: French voice (D-115 clips); `qwen_takes.py`, `spoken.py` and Whisper `small.en` are English only.
- Shared code (`kit.tsx`, `make_shots.py`) is also used by 007: do not change a default without telling its session.

## Watch
- "Ten thousand dollars" (L12.01.02): the recorded sentence must last 6.6 to 7.7 s; longer = change the figure. The French one too.
- Male lines = narrator, lowered ≈ 1.5 semitones (beats "male line"). Scene I (B09.04): acted scene, clapperboard, closed restaurant; the female voice there is approved for this scene only.
- Leaked accounts and forecasts attributed; F051 "including stock-based pay"; Nvidia's fall never caused by the bubble alone; no private life; no crash prediction.
- D-119: badge once per person (Altman A, Musk and Sutskever C, Friar I). D-117: unnamed people black and white. Look `sticker3`.
- Do not copy Crayon Capital's poker table, pump, hockey stick, red curtain, giants inflating the bubble, or lines.
- Shorts have their own session: do not touch `07_publish/shorts/` or `shorts_fr.md`.
